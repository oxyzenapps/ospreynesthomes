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
var app = angular.module("Jobs", ['angular.filter']).config([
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

app.controller("JobsPage", function ($scope, $http, $timeout, $filter, $compile, $rootScope) {
    $scope.LoginUserImage = $("#user_image").val();
    var user_address = $("#user_address").val();
    $("#jobPagelocation").html(user_address);
    var ListingByFeedChannelID = $("#user_FeedChannelID").val();
    var From = urlParam("From");
    var ListingID = urlParam("ListingID");
    if (From == "Share") {
        GetJobsShare("0", ListingID, "0", "1", "1", "0", "");
        setTimeout(function () {
            $("#GravinejobsSingle_Apply").modal("open");
        }, 100);
    }
    else if (From == "Offer") {
        var ResponseByFeedChannelID = $("#user_FeedChannelID").val();
        if (ResponseByFeedChannelID != "" && ResponseByFeedChannelID != undefined && ResponseByFeedChannelID != null) {
            GetJobPageResponse("0", "1", ResponseByFeedChannelID, "0");
            setTimeout(function () {
                $("#myjoboffers").modal("open");
            }, 100);
        }
    }
    else if (From == "Status") {
        var ResponseByFeedChannelID = $("#user_FeedChannelID").val();
        if (ResponseByFeedChannelID != "" && ResponseByFeedChannelID != undefined && ResponseByFeedChannelID != null) {
            GetJobPageResponse("0", "1", ResponseByFeedChannelID, "0");
            setTimeout(function () {
                $("#myjobapplication").modal("open");
            }, 100);
        }
    }
    else if (From == "Apply") {
        var ResponseByFeedChannelID = "0";
        var ListingID = urlParam("ListingID");
        GetJobPageResponse("0", "1", ResponseByFeedChannelID, ListingID);

        var ListingByFeedChannelID = $("#user_FeedChannelID").val();
        GetJobs(ListingByFeedChannelID, "0", "0", "0", "0", "1", "");
        //Get_listing_response_preferences(ListingByFeedChannelID) 
        setTimeout(function () {
            $("#jobslistingresponse").modal("open");
        }, 100);
    }
    if (ListingByFeedChannelID != "" && ListingByFeedChannelID != undefined && ListingByFeedChannelID != null) {
        BindListingOnPrefrences(ListingByFeedChannelID);
    }
    else {
        $(".ApplyShowHide").addClass("hide");
    }
    if (From == "Create") {
        setTimeout(function () {
            $("#createdjobs").modal("open");
        }, 100);
    }
    else {
        GetJobs("0", "0", "1", "1", "1", "0", "");
        GetJobs("0", "0", "1", "1", "1", "1", "");
        SingleUserStoriesPartial();
        LoadChat_Message_Partial();
    }
    
    setTimeout(function () {
        //initializepubnub();
        loadGoogleChartsAPI();
    }, 2000);
    $(document).on("click", ".iframeClose", function () {
        window.location.href = "https://www.grapevine.work/Grapevine/Index.html";
    });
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
    
    get_Units();
    crm_feed_ListingContractType();
    Getcrm_feed_ListTopic("1", "1", "0", "");
    function urlParam(name) {
        var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
        if (results == null) {
            return null;
        }
        else {
            return decodeURI(results[1]) || 0;
        }
    }
    $(document).on("click", ".Getpreferences", function (e) {
        GetListing_user_preferences();
        var ListingByFeedChannelID = $("#SelectResponsePageGroup").attr("FeedChannel_ID");
        if (ListingByFeedChannelID == undefined || ListingByFeedChannelID == "" || ListingByFeedChannelID == "0" || ListingByFeedChannelID == "null") {
            ListingByFeedChannelID = $("#user_FeedChannelID").val();
        }
        GetJobs(ListingByFeedChannelID, "0", "0", "0", "0", "1", "");
        //Get_listing_response_preferences(ListingByFeedChannelID) 
    });
    function BindListingOnPrefrences(FeedChannelID) {
        window.location.href = "intent://CheckInFlag=0&FeedID=0#Intent;scheme=http;";
        $http.get("/workplace/Get_listing_response_preferences?ActionType=Get&FeedChannelID=" + FeedChannelID + "&ListingCategoryID=1").then(function mySuccess(response) {
            $scope.ListingPreferences = response.data;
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
            InternalPrefrenceJobs("0", "0", ListingTopicPreference, PreferredBrandFeedChannelIDs, ListingContractTypeID, ListingValueFrom, ListingValueTo, GlobalLocation, RadiusKm, Lat, Lng, FilterOnPreferences,"1","1","1");
        });
    }
    
    function InternalPrefrenceJobs(ListingByFeedChannelID, ListingID, ListingTopicPreferences, PreferredBrandFeedChannelIDs, ListingContractTypeID, ListingValueFrom, ListingValueTo, GlobalLocation, RadiusKm, Lat, Lng, FilterOnPreferences, IgnoreMyListings, OnlyNonExpiredListingID, IsPosted) {
        $http.get("/workplace/GetAllListingJobs?ListingByFeedChannelID=" + ListingByFeedChannelID + "&ListingCategoryID=1&ListingID=" + ListingID + "&ListingTopicPreferences=" + ListingTopicPreferences + "&PreferredBrandFeedChannelIDs=" + PreferredBrandFeedChannelIDs + "&ListingContractTypeID=" + ListingContractTypeID + "&ListingValueFrom=" + ListingValueFrom + "&ListingValueTo=" + ListingValueTo + "&GlobalLocation=" + GlobalLocation + "&RadiusKm=" + RadiusKm + "&Lat=" + Lat + "&Lng=" + Lng + "&FilterOnPreferences=" + FilterOnPreferences+"&IgnoreMyListings=" + IgnoreMyListings + "&OnlyNonExpiredListingID=" + OnlyNonExpiredListingID + "&IsPosted=" + IsPosted).then(function mySuccess(response) {
            
            $scope.InternalPrefrenceForYouJobs = response.data;
            setTimeout(function () {
                dom_pxvalue();
            }, 500);
            setTimeout(function () { screenlavel($("#singlecardcarousel")); }, 500)
        });
    }
    $(document).on("click", ".SelectFilterTopic", function (e) {
        var ListingTopicPreferences = "";
        $(".SelectFilterTopic:checked").each(function () {
            if (ListingTopicPreferences == "") {
                ListingTopicPreferences = $(this).attr("FeedListTopic");
            }
            else {
                ListingTopicPreferences = ListingTopicPreferences + "," + $(this).attr("FeedListTopic");
            }
        })
        $(".DivTopic").html(ListingTopicPreferences);
        M.updateTextFields();
    });
    $(document).on("click", ".ResumeSelectFilterTopic", function (e) {
        var ListingTopicPreferences = "";
        $(".ResumeSelectFilterTopic:checked").each(function () {
            if (ListingTopicPreferences == "") {
                ListingTopicPreferences = $(this).attr("FeedListTopic");
            }
            else {
                ListingTopicPreferences = ListingTopicPreferences + "," + $(this).attr("FeedListTopic");
            }
        })
        $(".ResumeDivTopic").html(ListingTopicPreferences);
        M.updateTextFields();
    });
    function Get_listing_response_preferences(FeedChannelID) {
        $http.get("/workplace/Get_listing_response_preferences?ActionType=Get&FeedChannelID=" + FeedChannelID + "&ListingCategoryID=1").then(function mySuccess(response) {
            $scope.VehicleListingPreferences = response.data;
            var Data = $scope.VehicleListingPreferences;
            if (Data.length > 0) {                
                if (Data[0].LastUsedFeedChannelID == "0" || Data[0].LastUsedFeedChannelID == "" || Data[0].LastUsedFeedChannelID == undefined) {
                    var user_FeedChannelID = $("#user_FeedChannelID").val();
                    var user_name = $("#user_name").val();
                    var user_image = $("#user_image").val();
                    $("#SelectResponsePageGroup").attr("feedchannel_id", user_FeedChannelID);
                    $("#SelectResponsePageGroup").html(user_name);
                    $("#ChannelLogo").attr("src", user_image);
                }
                else {
                    $("#SelectResponsePageGroup").attr("feedchannel_id", Data[0].LastUsedFeedChannelID);
                    $("#SelectResponsePageGroup").html(Data[0].LastUsedFeedChannelTitle);
                    $("#ChannelLogo").attr("src", Data[0].LastUsedFeedChannelLogo);
                }
                var ListingByFeedChannelID = Data[0].FeedChannelID;
                if (ListingByFeedChannelID == undefined || ListingByFeedChannelID == "" || ListingByFeedChannelID == "0" || ListingByFeedChannelID == "null") {
                    ListingByFeedChannelID = $("#user_FeedChannelID").val();
                }
                GetJobs(ListingByFeedChannelID, "0","0","0","0","1","");
            }
            else {
                var user_FeedChannelID = $("#user_FeedChannelID").val();
                var user_name = $("#user_name").val();
                var user_image = $("#user_image").val();
                $("#SelectResponsePageGroup").attr("feedchannel_id", user_FeedChannelID);
                $("#SelectResponsePageGroup").html(user_name);
                $("#ChannelLogo").attr("src", user_image);
                var ListingByFeedChannelID = $("#user_FeedChannelID").val();
                GetJobs(ListingByFeedChannelID, "0", "0", "0", "0","1","");
            }
        });
    }
    var TitleList = "";
    var TopicIDList = "";
    var BrandFeedChannelIDList = "";
    var ContractType = "";
    var ValueFrom = "";
    var ValueTo = "";
    var Global = "";
    var DynRadius = "";
    var DynLat = "";
    var DynLng = "";
    var DynGender = "0";
    var DynAgeFrom = "";
    var DynAgeTo = "";
    $(document).on("click", ".ApplyFilterListing", function (e) {
        $("#FilterValues").html("");
        var ListingByFeedChannelID = $("#user_FeedChannelID").val();
        var ListingTitlePreferences = "";
        $(".FilterDivSelectTitle").find(".AppendTitle").each(function () {
            if (ListingTitlePreferences == "") {
                ListingTitlePreferences = $(this).attr("value");
            }
            else {
                ListingTitlePreferences = ListingTitlePreferences + "," + $(this).attr("value");
            }
        });
        TitleList = ListingTitlePreferences;
        if (ListingTitlePreferences != "") {
        $("#FilterValues").append("<div value='" + ListingTitlePreferences + "' class='mr10px brds5px paddingtb10px mwfc bg_tran_white_light whitespace_nowrap  fc_inherit point-flex f15px mr10px mb10px' removeme=''>" +
            "<span class='paddinglr10px' > " + ListingTitlePreferences + " </span>" +
            "<a href='#!' class='material-icons waves-effect cirlce waves-light white-text f20px mr5px close FilterAgain' FilterType='Title' remove=''>close</a>" +
            "</div>");
        }
        var ListingTopicPreferences = "";
        var ListingTopicPreferencesText = "";
        $(".SelectFilterTopic:checked").each(function() {
            if (ListingTopicPreferences == "") {
                ListingTopicPreferences = $(this).attr("value");
                ListingTopicPreferencesText = $(this).attr("FeedListTopic");
            }
            else {
                ListingTopicPreferences = ListingTopicPreferences + "," + $(this).attr("value");
                ListingTopicPreferencesText = ListingTopicPreferencesText + "," + $(this).attr("FeedListTopic");
            }
           
        })
        if (ListingTopicPreferences != "") {
            $("#FilterValues").append("<div value='" + ListingTopicPreferences + "' class='mr10px brds5px paddingtb10px mwfc bg_tran_white_light whitespace_nowrap  fc_inherit point-flex f15px mr10px mb10px' removeme=''>" +
                "<span class='paddinglr10px' > " + ListingTopicPreferencesText + " </span>" +
                "<a href='#!' class='material-icons waves-effect cirlce waves-light white-text f20px mr5px close FilterAgain' FilterType='Topic' remove=''>close</a>" +
                "</div>");
        }
        TopicIDList = ListingTopicPreferences;
        var PreferredBrandFeedChannelIDs = "";
        var PreferredBrandFeedChannelText = "";
        $(".DivBrand").find(".FilterBrandAppend").each(function () {
            if (PreferredBrandFeedChannelIDs == "") {
                PreferredBrandFeedChannelIDs = $(this).attr("value");
                PreferredBrandFeedChannelText = $(this).attr("Text");

            }
            else {
                PreferredBrandFeedChannelIDs = PreferredBrandFeedChannelIDs + "," + $(this).attr("value");
                PreferredBrandFeedChannelText = PreferredBrandFeedChannelText + "," + $(this).attr("Text");
            }
            
        })
        BrandFeedChannelIDList = PreferredBrandFeedChannelIDs;
        if (PreferredBrandFeedChannelIDs!="") {
            $("#FilterValues").append("<div value='" + PreferredBrandFeedChannelIDs + "' class='mr10px brds5px paddingtb10px mwfc bg_tran_white_light whitespace_nowrap  fc_inherit point-flex f15px mr10px mb10px' removeme=''>" +
                "<span class='paddinglr10px' > " + PreferredBrandFeedChannelText + " </span>" +
                "<a href='#!' class='material-icons waves-effect cirlce waves-light white-text f20px mr5px close FilterAgain' FilterType='Brand' remove=''>close</a>" +
                "</div>");
        }
        var ListingContractTypeID = $("#FilterContractType option:selected").attr("listingcontracttypeid");
        var ListingContractType = $("#FilterContractType option:selected").attr("jobtypeattr");
        if (ListingContractTypeID != undefined) {
            $("#FilterValues").append("<div value='" + ListingContractTypeID + "' class='mr10px brds5px paddingtb10px mwfc bg_tran_white_light whitespace_nowrap  fc_inherit point-flex f15px mr10px mb10px' removeme=''>" +
                "<span class='paddinglr10px' > " + ListingContractType + " </span>" +
                "<a href='#!' class='material-icons waves-effect cirlce waves-light white-text f20px mr5px close FilterAgain' FilterType='ContractType' remove=''>close</a>" +
                "</div>");
        }
        else {
            ListingContractTypeID = "0";
        }
        ContractType = ListingContractTypeID;
        var ListingValueFrom = $(".Filtersalaryrangemin").attr("value");
        var ListingValueTo = $(".Filtersalaryrangemax").attr("value");
        if (ListingValueTo != undefined) {
            $("#FilterValues").append("<div class='mr10px brds5px paddingtb10px mwfc bg_tran_white_light whitespace_nowrap  fc_inherit point-flex f15px mr10px mb10px' removeme=''>" +
                "<span class='paddinglr10px' > Rs. " + ListingValueFrom + "-" + ListingValueTo + " </span>" +
                "<a href='#!' class='material-icons waves-effect cirlce waves-light white-text f20px mr5px close FilterAgain' FilterType='Salary' remove=''>close</a>" +
                "</div>");
        }
        else {
            ListingValueFrom = "0";
            ListingValueTo = "100000000";
        }
        ValueFrom = ListingValueFrom;
        ValueTo = ListingValueTo;
        var GlobalLocation = $("#FilterGlobal").prop("checked");
        if (GlobalLocation == true) {
            GlobalLocation = "1";
        }
        else {
            GlobalLocation = "0";
        }
        Global = GlobalLocation;
        var RadiusKm = $("#FilterDistanceKm").val();        
        var Lat = $("#Latitude").val();
        var Lng = $("#Longitude").val();
       
        if (GlobalLocation != "1") {
            $("#FilterValues").append("<div value='" + RadiusKm + "' class='mr10px brds5px paddingtb10px mwfc bg_tran_white_light whitespace_nowrap  fc_inherit point-flex f15px mr10px mb10px' removeme=''>" +
                "<span class='paddinglr10px' > " + RadiusKm+" Km</span>" +
                "<a href='#!' class='material-icons waves-effect cirlce waves-light white-text f20px mr5px close FilterAgain' FilterType='Distance' remove=''>close</a>" +
                "</div>");
             Lat = $("#FilterLatLng").attr("Latitude");
             Lng = $("#FilterLatLng").attr("Longitude");
        }
        
        if (Lat == undefined) {
            Lat = $("#Latitude").val();
            Lng = $("#Longitude").val();
        }
        DynRadius = RadiusKm;
        DynLat = Lat;
        DynLng = Lng;
        var FilterOnPreferences = "0";
        
        var PreferredGender = $(".FilterPreferredGender:checked").attr("value");
        DynGender = PreferredGender;
        if (PreferredGender == "1") {
            $("#FilterValues").append("<div value='1' class='mr10px brds5px paddingtb10px mwfc bg_tran_white_light whitespace_nowrap  fc_inherit point-flex f15px mr10px mb10px' removeme=''>" +
                "<span class='paddinglr10px' > Male </span>" +
                "<a href='#!' class='material-icons waves-effect cirlce waves-light white-text f20px mr5px close FilterAgain' FilterType='Gender' remove=''>close</a>" +
                "</div>");
        }
        else if (PreferredGender == "2") {
            $("#FilterValues").append("<div value='2' class='mr10px brds5px paddingtb10px mwfc bg_tran_white_light whitespace_nowrap  fc_inherit point-flex f15px mr10px mb10px' removeme=''>" +
                "<span class='paddinglr10px' > Female </span>" +
                "<a href='#!' class='material-icons waves-effect cirlce waves-light white-text f20px mr5px close FilterAgain' FilterType='Gender' remove=''>close</a>" +
                "</div>");
        }
        //var PreferredAgeFrom = $("#FilterAgeFrom").val();
        //var PreferredAgeTo = $("#FilterAgeTo").val();
        var PreferredAgeFrom = "0";
        DynAgeFrom = PreferredAgeFrom;
        var PreferredAgeTo = "100";
        DynAgeTo = PreferredAgeTo;
        if (PreferredAgeTo != undefined) {
            $("#FilterValues").append("<div class='mr10px brds5px paddingtb10px mwfc bg_tran_white_light whitespace_nowrap  fc_inherit point-flex f15px mr10px mb10px' removeme=''>" +
                "<span class='paddinglr10px' > Age " + PreferredAgeFrom + "-" + PreferredAgeTo + " </span>" +
                "<a href='#!' class='material-icons waves-effect cirlce waves-light white-text f20px mr5px close FilterAgain' FilterType='Age' remove=''>close</a>" +
                "</div>");
        }
        FilterJobs("0", "0", ListingTopicPreferences, PreferredBrandFeedChannelIDs, ListingContractTypeID, ListingValueFrom, ListingValueTo, GlobalLocation, RadiusKm, Lat, Lng, FilterOnPreferences, "1", "1", "1", ListingTitlePreferences, PreferredGender, PreferredAgeFrom, PreferredAgeTo);
    });
    $(document).on("click", ".FilterAgain", function () {
        var FilterType = $(this).attr("FilterType");
        var FilterOnPreferences = "0";
        if (FilterType == "Title") {
            TitleList = "";
            $(".FilterDivSelectTitle").html("");
            $(".FilterDivTitle").val("");
        }
        else if (FilterType == "Topic") {
            TopicIDList = "";
            $(".SelectFilterTopic:checked").each(function () {
                $(this).prop("checked", false);
            });
            $(".DivTopic").html("");
        }
        else if (FilterType == "Brand") {
            BrandFeedChannelIDList = "";
            $(".DivBrand").html("");
            $(".Employers").html("");
        }
        else if (FilterType == "ContractType") {
            ContractType = "0";
            $("#FilterContractType").formSelect();
        }
        else if (FilterType == "Salary") {
            ValueFrom = "0";
            ValueTo = "100000000";
            $(".Filtersalaryrangemin").html("10000");
            $(".Filtersalaryrangemax").html("500000");

        }
        else if (FilterType == "Distance") {
            Global = "1";
            DynRadius = "0";
            $("#FilterGlobal").prop("checked", true);
            $(".FilterGlobalSearchDistance").addClass("disabled-content");
            $("#FilterDistanceKm").val(0);
        }
        else if (FilterType == "Gender") {
            DynGender = "0";
            $(".FilterPreferredGender[value='0']").prop("checked", true);
        }
        else if (FilterType == "Age") {
            DynAgeFrom = "0";
            DynAgeTo = "70";
            $("#FilterAgeFrom").val(14);
            $("#FilterAgeTo").val(70);
            $(".Filter_agemin").html("14");
            $(".Filter_agemax").html("70");
        }
        FilterJobs("0", "0", TopicIDList, BrandFeedChannelIDList, ContractType, ValueFrom, ValueTo, Global, DynRadius, DynLat, DynLng, FilterOnPreferences, "1", "1", "1", TitleList, DynGender, DynAgeFrom, DynAgeTo, "0");//all jobs
        FilterJobs("0", "0", TopicIDList, BrandFeedChannelIDList, ContractType, ValueFrom, ValueTo, Global, DynRadius, DynLat, DynLng, FilterOnPreferences, "1", "1", "1", TitleList, DynGender, DynAgeFrom, DynAgeTo, "1");//New Added jobs

    });
    var scropdir = 0;
    $("#GrapevineJobsAlllisting").scroll(function (e) {
        var sctop = $("#GrapevineJobsAlllisting").scrollTop();
        if (sctop > scropdir) {
            $(".ViewModify:not(.viewed)").each(function () {
                var pos = $(this).get(0).getBoundingClientRect();
                var Height = $("#GrapevineJobsAlllisting").height();
                if (pos.bottom < Height) {
                    $(this).addClass("viewed");
                    var FeedChannelID = $("#user_FeedChannelID").val();
                    var FeedID = $(this).attr("FeedID");
                    Homes_Insert_Feed_Views(FeedID, FeedChannelID);
                }
            });
            scropdir = sctop;
        }

        var windowheight = $(this).height();
        var documentheight = $(this).find(".modal-content").height();
        var scrolltop = $(this).scrollTop();
        var x = windowheight + scrolltop + 5;
        if (x == documentheight || x > documentheight) {
            $("body").addClass("bottomloader");
            var PageNo = $scope.AllJobs.PageID;
            PageNo = parseInt(PageNo) + 1;
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                var FilterOnPreferences = "0";
                FilterJobs("0", "0", TopicIDList, BrandFeedChannelIDList, ContractType, ValueFrom, ValueTo, Global, DynRadius, DynLat, DynLng, FilterOnPreferences, "1", "1", "1", TitleList, DynGender, DynAgeFrom, DynAgeTo, "0", PageNo);//all jobs

            }
        } else { }
    });
    function FilterJobs(ListingByFeedChannelID, ListingID, ListingTopicPreferences, PreferredBrandFeedChannelIDs, ListingContractTypeID, ListingValueFrom, ListingValueTo, GlobalLocation, RadiusKm, Lat, Lng, FilterOnPreferences, IgnoreMyListings, OnlyNonExpiredListingID, IsPosted, ListingTitlePreferences, PreferredGender, PreferredAgeFrom, PreferredAgeTo, SortOption, PageID) {
        $http.get("/workplace/GetAllListingJobs?ListingByFeedChannelID=" + ListingByFeedChannelID + "&ListingCategoryID=1&ListingID=" + ListingID + "&ListingTopicPreferences=" + ListingTopicPreferences + "&PreferredBrandFeedChannelIDs=" + PreferredBrandFeedChannelIDs + "&ListingContractTypeID=" + ListingContractTypeID + "&ListingValueFrom=" + ListingValueFrom + "&ListingValueTo=" + ListingValueTo + "&GlobalLocation=" + GlobalLocation + "&RadiusKm=" + RadiusKm + "&Lat=" + Lat + "&Lng=" + Lng + "&FilterOnPreferences=" + FilterOnPreferences + "&IgnoreMyListings=" + IgnoreMyListings + "&OnlyNonExpiredListingID=" + OnlyNonExpiredListingID + "&IsPosted=" + IsPosted + "&ListingTitlePreferences=" + ListingTitlePreferences + "&PreferredGender=" + PreferredGender + "&PreferredAgeFrom=" + PreferredAgeFrom + "&PreferredAgeTo=" + PreferredAgeTo + "&SortOption=" + SortOption + "&PageID=" + PageID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (SortOption == "1") {
                $scope.NewAddedJobs = response.data;
                $scope.NewAddedJobs.PageID = response.data.PageID;
            }
            else {
                if (PageID == "1") {
                    $scope.AllJobs = response.data;
                    $scope.AllJobs.PageID = response.data.PageID;
                }
                else {
                    $scope.AllJobs._BindJobListingValueUnit = $scope.AllJobs._BindJobListingValueUnit.concat(response.data._BindJobListingValueUnit);
                    $scope.AllJobs.PageID = response.data.PageID;
                }
                
            }
            //$scope.AllJobs = response.data;
            M.toast({ html: "Filter Applied." }, 1000);
            $("#filterjobs").modal("close");
            setTimeout(function () {
                dom_pxvalue();
            }, 500);
            setTimeout(function () { screenlavel($("#singlecardcarousel")); }, 500)
        });
    }

    function Homes_Insert_Feed_Views(FeedID, FeedChannelID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_Insert_Feed_Views",
            data: { FeedID: FeedID, FeedChannelID: FeedChannelID },
            //async:false,
            success: function (response) {

            }
        })
    }

    $(document).on("click", ".MainSearchJob", function () {
        var SearchString = $("#MainSearchJobText").val();       
        GetJobs("0", "0", "1", "1", "1", "0", SearchString);
        GetJobs("0", "0", "1", "1", "1", "1", SearchString);
    });
    
    function GetJobs(ListingByFeedChannelID, ListingID, IgnoreMyListings, OnlyNonExpiredListingID, IsPosted, SortOption, SearchString) {
        $http.get("/workplace/GetAllListingJobs?ListingByFeedChannelID=" + ListingByFeedChannelID + "&ListingCategoryID=1&ListingID=" + ListingID + "&IgnoreMyListings=" + IgnoreMyListings + "&OnlyNonExpiredListingID=" + OnlyNonExpiredListingID + "&IsPosted=" + IsPosted + "&SortOption=" + SortOption + "&SearchString=" + SearchString).then(function mySuccess(response) {
            if (IgnoreMyListings == "0") {
                $scope.JobsDetail = response.data;
            }
            else {
                if (SortOption == "1") {
                    $scope.NewAddedJobs = response.data;
                }
                else {
                    $scope.AllJobs = response.data;
                }
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }           
            setTimeout(function () { screenlavel($("#singlecardcarousel")); }, 500)
        });
    }
    function GetJobsShare(ListingByFeedChannelID, ListingID, IgnoreMyListings, OnlyNonExpiredListingID, IsPosted, SortOption, SearchString) {
        $http.get("/workplace/GetAllListingJobs?ListingByFeedChannelID=" + ListingByFeedChannelID + "&ListingCategoryID=1&ListingID=" + ListingID + "&IgnoreMyListings=" + IgnoreMyListings + "&OnlyNonExpiredListingID=" + OnlyNonExpiredListingID + "&IsPosted=" + IsPosted + "&SortOption=" + SortOption + "&SearchString=" + SearchString).then(function mySuccess(response) {
            
            $scope.SinglePageApply = response.data._BindJobListingValueUnit[0];
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            var Data = $scope.SinglePageApply;
            var FeedChannelID = Data.ListingByFeedChannelID;
            var JobBrandbyFeedChannelID = Data.JobBrandbyFeedChannelID;
            if (JobBrandbyFeedChannelID == "0" || JobBrandbyFeedChannelID == "" || JobBrandbyFeedChannelID == null) {
            }
            else {
                FeedChannelID = JobBrandbyFeedChannelID;
            }
            crm_feed_Get_FeedChannel_Details(FeedChannelID);
            var Latitude = Data._BindJobFeedIDLocation.Latitude;
            var Longitude = Data._BindJobFeedIDLocation.Longitude;
            if (Latitude != "" && Latitude != undefined && Latitude != null) {
                initializeMap(Latitude, Longitude);
            }
            setTimeout(function () { screenlavel($("#singlecardcarousel")); }, 500)

            var LoginFeedChannelID = $("#user_FeedChannelID").val();
            if (LoginFeedChannelID != undefined) {
                if (LoginFeedChannelID == Data.ListingByFeedChannelID) {
                    $(".ApplyShowHide").addClass("hide");
                }
            }
            else {
                $(".ApplyShowHide").addClass("hide");
            }
        });
    }
    //create Jobs
    $(document).on("keyup", "#SearchTitle", function () {
        var Title = $(this).val();
        if (Title.length > 1) {
            JobTitleFilter(Title);
        }
        
    });
    function JobTitleFilter(SearchText) {
        $http.get("/workplace/JobTitleFilter?SearchText=" + SearchText).then(function mySuccess(response) {
            $scope.JobTitleFilter_data = response.data;
        });
    }
    function crm_Feed_Listing_TitleOptionsProcedure(SearchText) {
        $http.get("/workplace/crm_Feed_Listing_TitleOptionsProcedure?FeedListCategoryID=1&ListingTitleOptions=" + SearchText).then(function mySuccess(response) {
        });
    }
    $(document).on("click", ".CreateSelectTitle", function () {
        var Title = $(this).attr("Title");
        $("#SearchTitle").val(Title);
    });
    $(document).on("click", ".ConfirmSelectTitle", function () {
        var Title = $("#SearchTitle").val();
        Title = Title.trim();
        $("#JobTitle").val(Title);
        $("#JobTitle").html(Title);
        M.updateTextFields();
        setTimeout(function () { M.textareaAutoResize($('#JobTitle')); }, 500);
        crm_Feed_Listing_TitleOptionsProcedure(Title);
    });
    $(document).on("click", ".JobCategory", function () {
        var FeedListCategoryID = "1";
        var SearchString = "";
        var LeafLevelOnly = 1;
        var TopLevelOnly = 0;
        Getcrm_feed_ListTopic(FeedListCategoryID, LeafLevelOnly, TopLevelOnly, SearchString);
    });
    $(document).on("click", ".SearchBtnJobCategory", function () {
        var FeedListCategoryID = "1";
        var SearchString = $("#SearchTextJobCategory").val();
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
    $(document).on("click", ".SearchBtnJobCategory", function () {
        get_Units();
    });
    function get_Units() {
        $http.get("/workplace/get_Units").then(function mySuccess(response) {
            $scope.get_Units_data = response.data;
            setTimeout(function () {
                $("#Jobsallarytype").formSelect();
                $("#Resumesallarytype").formSelect();
                $("#JobsallarytypePrefrences").formSelect();
            }, 500);
        });
    }
    function crm_feed_ListingContractType() {
        $http.get("/workplace/Getcrm_feed_ListingContractType?FeedListCategoryID=1").then(function mySuccess(response) {
            $scope.crm_feed_ListingContractType_data = response.data;
            setTimeout(function () {
                $("#jobtype").formSelect();
                $("#FilterContractType").formSelect()
                $("#ResumeFilterContractType").formSelect()
            }, 500);
        });
    }
    $(document).on("change", "#JobExpiryStatus", function () {
        if ($(this).prop("checked")) {
            $(".ExpireDateShowHide").removeClass("hide");
        }
        else {
            $(".ExpireDateShowHide").addClass("hide");
        }
    });
    $(document).on("change", "#JobCoverPhoto", function () {
        var fileUpload = $(this).get(0);
        var files = fileUpload.files;
        //$(this).parent().addClass("Image");
        $("#JobCoverPhotosrc").attr("src", URL.createObjectURL(files[0]));
        var ListingId=$("#JobCoverPhoto").attr("ListingID");
        var FeedID=$("#JobCoverPhoto").attr("FeedID");
        //UpdatePageCoverPic(FeedID, ListingId);
    });
    $(document).on("change", ".SelectJobCategory", function () {
        var FeedListTopic = $(this).attr("FeedListTopic");
        $("#DescriptionJob").html(FeedListTopic);
        $("#DescriptionJob").val(FeedListTopic);
        M.updateTextFields();
        setTimeout(function () { M.textareaAutoResize($('#DescriptionJob')); }, 500);
    });
    $(document).on("change", ".SelectBrandFeedchannelID", function () {
        var FeedChannel_ID = $(this).attr("FeedChannel_ID");
        var FeedChannelTitle = $(this).attr("FeedChannelTitle");
        $("#jobForBrand").attr("FeedChannel_ID", FeedChannel_ID);
        $("#jobForBrand").text(FeedChannelTitle);
        $("#jobForBrand").val(FeedChannelTitle);
        M.updateTextFields();
    });
    $(document).on("click", "#confirmemail", function () {
        var friendemailContactID = "";
        var FeedChannelID = "";
        var FriendName = "";
        $(".friendemail").each(function () {
            if ($(this).prop("checked") == true) {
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
                $(".AddEmailShowhide").addClass("hide");
                $(".AddEmailShoeHideValue").removeClass("hide");
            }
            //else {
            //    $(".AddEmailShowhide").removeClass("hide");
            //    $(".AddEmailShoeHideValue").addClass("hide");
            //}
        });

        $("#jobemail").attr("FeedChannelID", FeedChannelID);
        $("#jobemail").text(FriendName);
        $("#jobemail").val(FriendName);
        M.updateTextFields();
    });
    $scope.EditJob = function () {
        $scope.EditJobDetail = this.x;
        var Data = $scope.EditJobDetail;
        $("#JobTitle").val(Data.ListingTitle);
        $('#DescriptionJob').html(Data._BindJobFeedIDTable3.FeedListTopic);
        $("#JobDescription").html(Data.ListingDescription);
        $("#JobDescription").val(Data.ListingDescription);
        $("#jobPagelocation").html(Data._BindJobFeedIDLocation.Locality + "," + Data._BindJobFeedIDLocation.City);
        $("#LocationAutoComplete").attr("Latitude", Data._BindJobFeedIDLocation.Latitude);
        $("#LocationAutoComplete").attr("Longitude", Data._BindJobFeedIDLocation.Longitude);
        $("#Jobsallarytype [sallrytypeattr='" + Data.ListingValueUnit + "']").prop("selected", true);
        $("#Jobsallarytype").formSelect();
        $("#jobtype [jobtypeattr='" + Data.ListingContractType + "']").prop("selected", true);
        if (Data._BindImages.length > 0) {
            $("#JobCoverPhotosrc").attr("src", Data._BindImages[0].FeedObjectFilePath);
        }
        $("#JobCoverPhoto").attr("ListingID", Data.ListingID);
        $("#JobCoverPhoto").attr("FeedID", Data.FeedID);
        $("#jobtype").formSelect();

        $("#sallaryfrom").val(Data.ListingValueFrom);
        $("#sallaryto").val(Data.ListingValueTo);

        setTimeout(function () { M.textareaAutoResize($('#DescriptionJob')); }, 500);
        $(".SelectJobCategory [FeedListTopicID='" + Data._BindJobFeedIDTable3.ListingTopicID + "']").prop("checked", true);
    }
    $(document).on("click", "#post", function () {
        var insertmode = 0;
        var JobTitle = $("#JobTitle").val();
        var JobCategory = $(".SelectJobCategory:checked").attr("FeedListTopicID");
        var JobDescription = $("#JobDescription").val();
        var JobScheduleDate = $("#JobScheduleDate").val();
        if (JobScheduleDate == "") {
            JobScheduleDate = GetTodayDate();
        }
        else {
            JobScheduleDate = JobScheduleDate.replace(",", "");
            JobScheduleDate = JobScheduleDate.split(" ");
            var index = jQuery.inArray(JobScheduleDate[0].trim(), month);
            index = index + 1;
            if (index < 10) {
                index = "0" + (index);
            }
            JobScheduleDate = JobScheduleDate[2] + "-" + index + "-" + JobScheduleDate[1];
        }


        var JobExpiryDate = $("#JobExpiryDate").val();
        JobExpiryDate = JobExpiryDate.replace(",", "");
        JobExpiryDate = JobExpiryDate.split(" ");
        var index = jQuery.inArray(JobExpiryDate[0].trim(), month);
        index = index + 1;
        if (index < 10) {
            index = "0" + (index);
        }
        JobExpiryDate = JobExpiryDate[2] + "-" + index + "-" + JobExpiryDate[1];
        var JobExpiryStatus = $("#JobExpiryStatus").prop("checked")
        if (JobExpiryStatus == true) {
            JobExpiryStatus = 1

        }
        else {

            JobExpiryStatus = 0;
            JobExpiryDate = "";
        }

        //var ListingTopicsIDList = $("#TopicListForJobs").attr("feedlisttopicid");
        var ListingTopicsIDList = $(".SelectJobCategory:checked").attr("FeedListTopicID");
        if (JobTitle == "") {
            M.toast({ html: 'Job posts require a job title to be published!', completeCallback: function () { $("#post").removeClass("disabled") } }, 1000);
            $("#post").addClass("disabled");
            return false;
        }
        var joblocation = $("#jobPagelocation").html();
        //if (joblocation == '') {
        //    M.toast({ html: 'Please include a location for the job you hiring for', completeCallback: function () { $("#post").removeClass("disabled") } }, 1000);
        //    $("#post").addClass("disabled");
        //    return false;
        //}
        var sallfrom = $("#sallaryfrom").val();
        if (sallfrom == undefined) {

            M.toast({ html: 'Please Fill Salary for job published', completeCallback: function () { $("#post").removeClass("disabled") } }, 1000);
            $("#post").addClass("disabled");
            return false;
        }
        var sallto = $("#sallaryto").val();

        var sallrytypespan = $("#Jobsallarytype option:selected").attr("unitid");
        if (sallrytypespan == "" || sallrytypespan == undefined) {
            M.toast({ html: 'please fill salary Type', completeCallback: function () { $("#post").removeClass("disabled") } }, 1000);
            $("#post").addClass("disabled");
            return false;

        }
        var jobtypespan = $("#jobtype option:selected").attr("jobtypeattr");
        if (jobtypespan == undefined) {
            M.toast({ html: 'please fill job type Type', completeCallback: function () { $("#post").removeClass("disabled") } }, 1000);
            $("#post").addClass("disabled");
            return false;
        }
        var jobemail = $("#jobemail").attr("FeedChannelID");

        var friendsNameJob = $("#jobemail").val();
        var addquestion = "";
        var avilablestart = "";
        var addqqqqqqq = "";
        var jobId = "1";//ListingCategoryID
        var FeedChannelID = $("#SelectResponsePageGroup").attr("FeedChannel_ID");
        if (FeedChannelID == undefined || FeedChannelID == "" || FeedChannelID == "null") {
            FeedChannelID = $("#user_FeedChannelID").val();
        }
        if (urlParam("From") == "Create") {
            FeedChannelID = urlParam("FeedChannelID");
        }
        var listingcontracttypeid = $("#jobtype option:selected").attr("listingcontracttypeid");
        var ResponseContactFeedChannelID = $("#jobemail").attr("FeedChannelID");
        var Latitude = $("#LocationAutoComplete").attr("Latitude");
        if (Latitude == undefined) {
            Latitude = $("#Latitude").val();
        }
        var Longitude = $("#LocationAutoComplete").attr("Longitude");
        if (Longitude == undefined) {
            Longitude = $("#Longitude").val();
        }
        var Place = $("#LocationAutoComplete").val();
        //$('#joblocation').val(Place);
        //$('#joblocation').attr('value', Place);
        //$('#joblocation').text(Place);
        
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

        var unitid = $("#Jobsallarytype option:selected").attr("unitid");
        var AllowReponseDocument = "";
        if ($("#ResumeYesNo").prop("checked") == true) {
            AllowReponseDocument = 1;
        } else {
            AllowReponseDocument = 0;
        }
        var IsPosted = "0";
        var BrandByFeedChannelID = $("#jobForBrand").attr("FeedChannel_ID");
        if (BrandByFeedChannelID == undefined || BrandByFeedChannelID == "null" || BrandByFeedChannelID == "") {
            BrandByFeedChannelID = FeedChannelID;
        }
        var AgeFrom = $("#JobAgeFrom").val();
        var AgeTo = $("#JobAgeTo").val();
        var PreferredGenderID = $(".selectgenderoption:checked").attr("value");
        $.ajax({
            type: "POST",
            url: "/workplace/insertjobs",
            data: {
                insertmode: insertmode, JobTitle: JobTitle, JobDescription: JobDescription, joblocation: joblocation, sallrytypespan: unitid, jobtypespan: jobtypespan, jonem: jobemail,
                addquestion: addquestion, avilablestart: avilablestart, addqqqqqqq: addqqqqqqq, jobId: jobId, FeedChannelID: FeedChannelID, sallfrom: sallfrom, sallto: sallto,
                listingcontracttypeid: listingcontracttypeid, ResponseContactFeedChannelID: ResponseContactFeedChannelID, Latitude: Latitude, Longitude: Longitude,
                LocalityID: LocalityID, Place: Place, place_id: place_id, CheckInFlag: CheckInFlag, PlaceName: PlaceName, friendsNameJob: friendsNameJob,
                unitid: unitid, AllowReponseDocument: AllowReponseDocument, JobScheduleDate: JobScheduleDate, JobExpiryDate: JobExpiryDate, JobExpiryStatus: JobExpiryStatus,
                ListingTopicsIDList: ListingTopicsIDList, IsPosted: IsPosted, BrandByFeedChannelID: BrandByFeedChannelID, AgeFrom: AgeFrom, AgeTo: AgeTo, PreferredGenderID: PreferredGenderID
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
                    UpdatePageCoverPic(response.FeedID, ListingId);
                    UpdateMoreImages(response.FeedID, ListingId);

                    $("#JobTitle").val(""); $("#JobDescription").val(""); $("#joblocation").val(""); $("#sallrytypespan").val(""); $("#jobtypespan").val(""); $("#jonem").attr("value", "");
                    $("#jobemail").text(''); $("#joblocation").val(); $("#addquestion").val(""); $("#addquestion").text(""); $("#avilablestart").val(""); $("#addqqqqqqq").val(""); $("#addqqqqqqq").text("");
                    $("#jobtextarea").val(""); $("#jobtit").text(""); $("#sallfrom").attr("value", ""); $("#sallfrom").val(""); $("#sallto").text(""); $("#sallto").attr("value", "");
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
                    //BindPostedJobs(PostFeedChannelID, 0, 0, 0, 0);
                    //PostJobShowonProfile(PostFeedChannelID);
                    M.toast({ html: "Job Saved in Drafts." }, 1000);
                }
                else {
                    M.toast({ html: "Something went wrong." }, 1000);
                }
            },
            error: function (data) {
                alert("Something Went Wrong...");

            }
        });

    });
    $(document).on("click", ".SetUploadImage", function () {
        var Index = $(this).attr("Index");
        $("#saleoldproduct_addmedia").find("[Index]").each(function () {
            $("#saleoldproduct_addmedia").find("[Index]").addClass("hide");
        });
        $("#saleoldproduct_addmedia").find("[Index='" + Index + "']").removeClass("hide");
    });
    $(document).on("change", "#VehicleImage1", function () {
        var Index = $(this).attr("Index");
        var fileUpload = $(this).get(0);
        var files = fileUpload.files;
        $(this).parent().addClass("Image");
        $("#VehicleImageSection").find(".SetUploadImage[Index='" + Index + "']").find(".ImageVehiclesrc").attr("src", URL.createObjectURL(files[0]));
    });
    $(document).on("change", "#VehicleImage2", function () {
        var Index = $(this).attr("Index");
        var fileUpload = $(this).get(0);
        var files = fileUpload.files;
        $(this).parent().addClass("Image");
        $("#VehicleImageSection").find(".SetUploadImage[Index='" + Index + "']").find(".ImageVehiclesrc").attr("src", URL.createObjectURL(files[0]));
    });
    $(document).on("change", "#VehicleImage3", function () {
        var Index = $(this).attr("Index");
        var fileUpload = $(this).get(0);
        var files = fileUpload.files;
        $(this).parent().addClass("Image");
        $("#VehicleImageSection").find(".SetUploadImage[Index='" + Index + "']").find(".ImageVehiclesrc").attr("src", URL.createObjectURL(files[0]));
    });
    $(document).on("change", "#VehicleImage4", function () {
        var Index = $(this).attr("Index");
        var fileUpload = $(this).get(0);
        var files = fileUpload.files;
        $(this).parent().addClass("Image");
        $("#VehicleImageSection").find(".SetUploadImage[Index='" + Index + "']").find(".ImageVehiclesrc").attr("src", URL.createObjectURL(files[0]));
    });
    $(document).on("change", "#VehicleImage5", function () {
        var Index = $(this).attr("Index");
        var fileUpload = $(this).get(0);
        var files = fileUpload.files;
        $(this).parent().addClass("Image");
        $("#VehicleImageSection").find(".SetUploadImage[Index='" + Index + "']").find(".ImageVehiclesrc").attr("src", URL.createObjectURL(files[0]));
    });
    $(document).on("change", "#VehicleImage6", function () {
        var Index = $(this).attr("Index");
        var fileUpload = $(this).get(0);
        var files = fileUpload.files;
        $(this).parent().addClass("Image");
        $("#VehicleImageSection").find(".SetUploadImage[Index='" + Index + "']").find(".ImageVehiclesrc").attr("src", URL.createObjectURL(files[0]));
    });
    $(document).on("change", "#VehicleImage7", function () {
        var Index = $(this).attr("Index");
        var fileUpload = $(this).get(0);
        var files = fileUpload.files;
        $(this).parent().addClass("Image");
        $("#VehicleImageSection").find(".SetUploadImage[Index='" + Index + "']").find(".ImageVehiclesrc").attr("src", URL.createObjectURL(files[0]));
    });
    $(document).on("change", "#VehicleImage8", function () {
        var Index = $(this).attr("Index");
        var fileUpload = $(this).get(0);
        var files = fileUpload.files;
        $(this).parent().addClass("Image");
        $("#VehicleImageSection").find(".SetUploadImage[Index='" + Index + "']").find(".ImageVehiclesrc").attr("src", URL.createObjectURL(files[0]));
    });
    $(document).on("change", "#VehicleImage9", function () {
        var Index = $(this).attr("Index");
        var fileUpload = $(this).get(0);
        var files = fileUpload.files;
        $(this).parent().addClass("Image");
        $("#VehicleImageSection").find(".SetUploadImage[Index='" + Index + "']").find(".ImageVehiclesrc").attr("src", URL.createObjectURL(files[0]));
    });

    function UpdateMoreImages(FeedID, ListingId) {
        $("#saleoldproduct_addmedia").find(".ImageList").each(function () {
            if ($(this).hasClass("Image")) {
                var Index = $(this).attr("Index");
                var From = "#VehicleImage" + Index;
                var fileUpload = $(From).get(0);
                var FileName = "";
                var files = fileUpload.files;
                if (files.length > 0) {
                    if (window.FormData !== undefined) {
                        // Create FormData object
                        var fileData = new FormData();

                        // Looping over all files and add it to FormData object
                        for (var i = 0; i < files.length; i++) {
                            fileData.append(files[i].name, files[i]);

                            FileName = files[i].name;
                        }
                        $.ajax({
                            url: "/workplace/SendFileToFTPByUser?FolderPath=" + FeedID + "&website_id=9&FileName=" + FileName,
                            type: "POST",
                            contentType: false, // Not to set any content header
                            processData: false, // Not to process data
                            data: fileData,
                            success: function (result) {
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
                            },
                            error: function (err) {
                            }
                        });
                    }
                }
            }
        });

    }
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
                //        //location.reload()
            }
        });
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
    function UpdatePageCoverPic(FeedID, ListingId) {
        var FeedchannelId = $("#SelectResponsePageGroup").attr("FeedChannel_ID");
        var fileUpload = $("#JobCoverPhoto").get(0);
        var FeedObjectFilePath = $(this).prev().attr("src");
        var files = fileUpload.files;
        if (window.FormData !== undefined) {
            var fileUpload = $("#JobCoverPhoto").get(0);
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
        var fileUpload = $("#JobCoverPhoto").get(0);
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
            contentType: false, // Not to set any content header
            processData: false, // Not to process data
            data: fileData,
            success: function (result) {
                $("#createdjobs_settings").modal("close");
                $("#createdjobs").modal("close");
                var ListingByFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
                if (ListingByFeedChannelID == undefined) {
                    ListingByFeedChannelID = $("#user_FeedChannelID").val();
                }
                GetJobs(ListingByFeedChannelID, "0", "0", "0", "0","1","");
            },
            error: function (err) {
                
            }
        });


    }
    function formatBytes(bytes, decimals) {
        if (bytes === 0) return '0 Bytes';

        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];

        const i = Math.floor(Math.log(bytes) / Math.log(k));

        return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
    }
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
    var SelectedCohosts = []; var RecipientsMembers = [];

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
    //End create Jobs
    //Other

    $(document).on("click", ".BindOnListingID", function (e) {
        var ListingID = $(this).attr("ListingID");
            $http.get("/workplace/GetAllListingJobs?ListingByFeedChannelID=0&ListingCategoryID=1&ListingID=" + ListingID + "&IgnoreMyListings=0&OnlyNonExpiredListingID=0&IsPosted=1").then(function mySuccess(response) {
                $scope.SinglePageApply = response.data._BindJobListingValueUnit[0];
                crm_feed_Get_FeedChannel_Details($scope.SinglePageApply.JobBrandbyFeedChannelID);
                //$(".ApplyShowHide").addClass("hide");
                var Latitude = $scope.SinglePageApply._BindJobFeedIDLocation.Latitude;
                var Longitude = $scope.SinglePageApply._BindJobFeedIDLocation.Longitude;
                if (Latitude != "" && Latitude != undefined && Latitude != null) {
                    initializeMap(Latitude, Longitude);
                }
                setTimeout(function () { screenlavel($("#singlecardcarousel")); }, 500)
            });        
    });
    //
    $scope.ListingByDetails = function () {
        $scope.ListedDetails = this.x;
        var Data = $scope.ListedDetails;
        var FeedChannelID = Data.ListingByFeedChannelID;
        crm_feed_Get_FeedChannel_Details(FeedChannelID);
        GetListingByJobs(Data.ListingByFeedChannelID, "0", "1", "1", "1", "0", "");
    }
    function GetListingByJobs(ListingByFeedChannelID, ListingID, IgnoreMyListings, OnlyNonExpiredListingID, IsPosted, SortOption, SearchString) {
        $http.get("/workplace/GetAllListingJobs?ListingByFeedChannelID=" + ListingByFeedChannelID + "&ListingCategoryID=1&ListingID=" + ListingID + "&IgnoreMyListings=" + IgnoreMyListings + "&OnlyNonExpiredListingID=" + OnlyNonExpiredListingID + "&IsPosted=" + IsPosted + "&SortOption=" + SortOption + "&SearchString=" + SearchString).then(function mySuccess(response) {
                $scope.ListingByJobs = response.data;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            setTimeout(function () { screenlavel($("#singlecardcarousel")); }, 500)
        });
    }
    //Manage Jobs
    $(document).on("click", ".PostJobListing", function (e) {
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
            data: { ListingID: ListingID, ActionId: ActionId, Active: Active, RenewScheduleDate: RenewScheduleDate, RenewExpiryDate: RenewExpiryDate, ExpiryStatus: ExpiryStatus},
            success: function (data) {
                M.toast({ html: "Listing Updated." }, 1000);
                var FeedChannelID = $("#SelectResponsePageGroup").attr("FeedChannel_ID");
                GetJobs(FeedChannelID, "0", "0", "0", "0", "1", "");
            }
        });
    }
    $scope.OpenMangeJob = function () {
        $scope.SinglePageDetail = this.x;
        
        var Data = $scope.SinglePageDetail;
        $(".SinglePageDetailsShowHide").removeClass("hide");
        $(".BindApplication").attr("From", "ManageJob");
        $(".BindApplication").attr("ListingID", Data.ListingID);
        $(".MakeOffer").attr("ListingID", Data.ListingID);
        $(".BindStatus").attr("ListingID", Data.ListingID);
        $(".BindStatus").attr("ListingByFeedChannelID", Data.ListingByFeedChannelID);
        $(".SearchCandidates").attr("ListingID", Data.ListingID);
        $(".ApplyCandidateFilter").attr("ListingID", Data.ListingID);
        $(".ClearCandidateFilter").attr("ListingID", Data.ListingID);
        var Latitude = Data._BindJobFeedIDLocation.Latitude;
        var Longitude = Data._BindJobFeedIDLocation.Longitude;
        if (Latitude != "" && Latitude != undefined && Latitude != null) {
            initializeMap(Latitude, Longitude);
        }
        matcarousel($('#ImagesJobsSingle'));
    }
    $scope.SingleJob = function () {
        $scope.SinglePageApply = this.x;
        var Data = $scope.SinglePageApply;
        var FeedChannelID = Data.ListingByFeedChannelID;
        var JobBrandbyFeedChannelID = Data.JobBrandbyFeedChannelID;
        if (JobBrandbyFeedChannelID == "0" || JobBrandbyFeedChannelID == "" || JobBrandbyFeedChannelID == null) {
        }
        else {
            FeedChannelID = JobBrandbyFeedChannelID;
        }
        crm_feed_Get_FeedChannel_Details(FeedChannelID);
        var Latitude = Data._BindJobFeedIDLocation.Latitude;
        var Longitude = Data._BindJobFeedIDLocation.Longitude;
        if (Latitude != "" && Latitude != undefined && Latitude != null) {
            initializeMap(Latitude, Longitude);
        }
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        if (LoginFeedChannelID != undefined) {
            $(".ApplyShowHide").removeClass("hide");
        }
        else {
            $(".ApplyShowHide").addClass("hide");
        }
        matcarousel($('#ImagesJobsApplySingle'));

    }
    $scope.SavedJob = function () {
        $scope.SinglePageApply = this.x._Listings._BindJobListingValueUnit[0];
        var Data = $scope.SinglePageApply;
        var FeedChannelID = Data.ListingByFeedChannelID;
        var JobBrandbyFeedChannelID = Data.JobBrandbyFeedChannelID;
        if (JobBrandbyFeedChannelID == "0" || JobBrandbyFeedChannelID == "" || JobBrandbyFeedChannelID == null) {
        }
        else {
            FeedChannelID = JobBrandbyFeedChannelID;
        }
        crm_feed_Get_FeedChannel_Details(FeedChannelID);
        var Latitude = Data._BindJobFeedIDLocation.Latitude;
        var Longitude = Data._BindJobFeedIDLocation.Longitude;
        if (Latitude != "" && Latitude != undefined && Latitude != null) {
            initializeMap(Latitude, Longitude);
        }
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        if (LoginFeedChannelID != undefined) {
            $(".ApplyShowHide").removeClass("hide");
        }
        else {
            $(".ApplyShowHide").addClass("hide");
        }
    }

    $scope.ApplyApplicationPage = function () {
        $scope.ApplyApplication = this.SinglePageApply;
        var Data = $scope.ApplyApplication;
        var user_name = $("#user_name").val();
        var user_email = $("#user_email").val();
        var user_image = $("#user_image").val();
        $("#JobApplicationImage").attr("src", user_image);
        $("#SendJobButton").attr("ListingID", Data.ListingID);
        $("#SendJobButton").attr("ListingByFeedChannelID", Data.ListingByFeedChannelID);
        $("#JobApplicationTitle").val(user_name);
        $("#JobApplicationEmail").val(user_email);
        M.updateTextFields();
        crm_Get_feed_Profile_PageDataforJobBind();
        WorkDetailForJobApply();
        EducationDetailForJobApply();
    }
    function crm_feed_Get_FeedChannel_Details(FeedChannelID) {
        $http.get("/workplace/crm_feed_Get_FeedChannel_Details?EntityFeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.FeedChannel_Details = response.data;
        });
    }
    function crm_Get_feed_Profile_PageDataforJobBind(ContactID) {
        if (ContactID == null || ContactID == undefined) {
            ContactID = "";
        }
        $http.get("/workplace/crm_Get_feed_Profile_PageDataforJobBind?ContactID=" + ContactID).then(function mySuccess(response) {
            $scope.crm_Get_feed_Profile_PageDataforJobBind_data = response.data;
            M.updateTextFields();
        });
    }

    function WorkDetailForJobApply(ContactID) {
        if (ContactID == null || ContactID == undefined) {
            ContactID = "";
        }
        $http.get("/workplace/WorkDetailForJobApply?ContactID=" + ContactID).then(function mySuccess(response) {
            $scope.WorkDetailForJobApply_data = response.data;
            M.updateTextFields();
        });
    }

    function EducationDetailForJobApply(ContactID) {
        if (ContactID == null || ContactID == undefined) {
            ContactID = "";
        }
        $http.get("/workplace/EducationDetailForJobApply?ContactID=" + ContactID).then(function mySuccess(response) {
            $scope.EducationDetailForJobApply_data = response.data;
            M.updateTextFields();
        });
    }
    $(document).on("click", ".BindStatus", function () {
        crm_get_feed_listing_Response_Status();
    });
    function crm_get_feed_listing_Response_Status() {        
        $http.get("/workplace/crm_get_feed_listing_Response_Status?ListCategoryID=1").then(function mySuccess(response) {
            $scope.Response_Status = response.data;
        });
    }
    $(document).on("click", ".SearchCandidates", function () {       
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var ListingID = $(this).attr("ListingID");
        SearchCandidates(LoginFeedChannelID, ListingID,"0","1","","","0","0","200","0","0","1000000000","0","","","1");
    });
    $(document).on("click", ".ClearCandidateFilter", function () {
        $("#FilterValues").html("");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var ListingID = $(this).attr("ListingID");
        SearchCandidates(LoginFeedChannelID, ListingID, "0", "1", "", "", "0", "0", "200", "0", "0", "1000000000", "0", "", "", "1");
    });
    var CandidateTitleList = "";
    var CandidateTopicIDList = "";
    var CandidateBrandFeedChannelIDList = "";
    var CandidateContractType = "0";
    var CandidateSalaryType = "0";
    var CandidateValueFrom = "0";
    var CandidateValueTo = "10000000";
    var CandidateDynLat = "";
    var CandidateDynLng = "";
    var CandidateDynGender = "0";
    var CandidateDynAgeFrom = "0";
    var CandidateDynAgeTo = "70";
    $(document).on("click", ".ApplyCandidateFilter", function () {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var ListingID = $(this).attr("ListingID");
        var ListingTitlePreferences = "";
        $(".ResumeFilterDivSelectTitle").find(".AppendTitle").each(function () {
            if (ListingTitlePreferences == "") {
                ListingTitlePreferences = $(this).attr("value");
            }
            else {
                ListingTitlePreferences = ListingTitlePreferences + "," + $(this).attr("value");
            }
        });
        if (ListingTitlePreferences != "") {
            $("#CandidateFilterValues").append("<div value='" + ListingTitlePreferences + "' class='mr10px brds5px paddingtb10px mwfc bg_tran_white_light whitespace_nowrap  fc_inherit point-flex f15px mr10px mb10px' removeme=''>" +
                "<span class='paddinglr10px' > " + ListingTitlePreferences + " </span>" +
                "<a href='#!' class='material-icons waves-effect cirlce waves-light white-text f20px mr5px close CandidateFilterAgain' FilterType='Title' remove=''>close</a>" +
                "</div>");
        }
        CandidateTitleList = ListingTitlePreferences;
        var ListingTopicPreferences = "";
        var ListingTopicPreferencesText = "";
        $(".ResumeSelectFilterTopic:checked").each(function () {
            if (ListingTopicPreferences == "") {
                ListingTopicPreferences = $(this).attr("value");
                ListingTopicPreferencesText = $(this).attr("FeedListTopic");
            }
            else {
                ListingTopicPreferences = ListingTopicPreferences + "," + $(this).attr("value");
                ListingTopicPreferencesText = ListingTopicPreferencesText + "," + $(this).attr("FeedListTopic");
            }

        })
        if (ListingTopicPreferences != "") {
            $("#CandidateFilterValues").append("<div value='" + ListingTopicPreferences + "' class='mr10px brds5px paddingtb10px mwfc bg_tran_white_light whitespace_nowrap  fc_inherit point-flex f15px mr10px mb10px' removeme=''>" +
                "<span class='paddinglr10px' > " + ListingTopicPreferencesText + " </span>" +
                "<a href='#!' class='material-icons waves-effect cirlce waves-light white-text f20px mr5px close CandidateFilterAgain' FilterType='Topic' remove=''>close</a>" +
                "</div>");
        }
        CandidateTopicIDList = ListingTopicPreferences;
        var PreferredBrandFeedChannelIDs = $(".ResumeFilterBrands:checked").attr("FeedChannel_ID");
        var PreferredBrandFeedChannelText = $(".ResumeFilterBrands:checked").attr("FeedChannelTitle");
        
        CandidateBrandFeedChannelIDList = PreferredBrandFeedChannelIDs;
        if (PreferredBrandFeedChannelIDs != "" && PreferredBrandFeedChannelIDs != undefined) {
            $("#CandidateFilterValues").append("<div value='" + PreferredBrandFeedChannelIDs + "' class='mr10px brds5px paddingtb10px mwfc bg_tran_white_light whitespace_nowrap  fc_inherit point-flex f15px mr10px mb10px' removeme=''>" +
                "<span class='paddinglr10px' > " + PreferredBrandFeedChannelText + " </span>" +
                "<a href='#!' class='material-icons waves-effect cirlce waves-light white-text f20px mr5px close CandidateFilterAgain' FilterType='Brand' remove=''>close</a>" +
                "</div>");
        }
        else {
            CandidateBrandFeedChannelIDList = "";
        }
        var sallarytypeID = $("#Resumesallarytype option:selected").attr("unitid");
        var sallarytype = $("#Resumesallarytype option:selected").attr("sallrytypeattr");
        if (sallarytypeID != "" && sallarytypeID != undefined) {
            $("#CandidateFilterValues").append("<div value='" + sallarytypeID + "' class='mr10px brds5px paddingtb10px mwfc bg_tran_white_light whitespace_nowrap  fc_inherit point-flex f15px mr10px mb10px' removeme=''>" +
                "<span class='paddinglr10px' > " + sallarytype + " </span>" +
                "<a href='#!' class='material-icons waves-effect cirlce waves-light white-text f20px mr5px close CandidateFilterAgain' FilterType='SalaryUnit' remove=''>close</a>" +
                "</div>");
        }
        else {
            sallarytypeID = "0";
        }
        CandidateSalaryType = sallarytypeID;
        var ListingContractTypeID = $("#ResumeFilterContractType option:selected").attr("listingcontracttypeid");
        var ListingContractType = $("#ResumeFilterContractType option:selected").attr("jobtypeattr");
        if (ListingContractTypeID != undefined) {
            $("#CandidateFilterValues").append("<div value='" + ListingContractTypeID + "' class='mr10px brds5px paddingtb10px mwfc bg_tran_white_light whitespace_nowrap  fc_inherit point-flex f15px mr10px mb10px' removeme=''>" +
                "<span class='paddinglr10px' > " + ListingContractType + " </span>" +
                "<a href='#!' class='material-icons waves-effect cirlce waves-light white-text f20px mr5px close CandidateFilterAgain' FilterType='ContractType' remove=''>close</a>" +
                "</div>");
        }
        else {
            ListingContractTypeID = "0";
        }
        CandidateContractType = ListingContractTypeID;
        var ListingValueFrom = $(".ResumeFiltersalarymin").attr("value");
        var ListingValueTo = $(".ResumeFiltersalarymax").attr("value");
        if (ListingValueTo != undefined) {
            $("#CandidateFilterValues").append("<div class='mr10px brds5px paddingtb10px mwfc bg_tran_white_light whitespace_nowrap  fc_inherit point-flex f15px mr10px mb10px' removeme=''>" +
                "<span class='paddinglr10px' > Rs. " + ListingValueFrom + "-" + ListingValueTo + " </span>" +
                "<a href='#!' class='material-icons waves-effect cirlce waves-light white-text f20px mr5px close CandidateFilterAgain' FilterType='Salary' remove=''>close</a>" +
                "</div>");
        }
        else {
            ListingValueFrom = "0";
            ListingValueTo = "100000000";
        }
        CandidateValueFrom = ListingValueFrom;
        CandidateValueTo = ListingValueTo;
        var PreferredGender = $(".ResumeFilterPreferredGender:checked").attr("value");
        CandidateDynGender = PreferredGender;
        if (PreferredGender == "1") {
            $("#CandidateFilterValues").append("<div value='1' class='mr10px brds5px paddingtb10px mwfc bg_tran_white_light whitespace_nowrap  fc_inherit point-flex f15px mr10px mb10px' removeme=''>" +
                "<span class='paddinglr10px' > Male </span>" +
                "<a href='#!' class='material-icons waves-effect cirlce waves-light white-text f20px mr5px close CandidateFilterAgain' FilterType='Gender' remove=''>close</a>" +
                "</div>");
        }
        else if (PreferredGender == "2") {
            $("#CandidateFilterValues").append("<div value='2' class='mr10px brds5px paddingtb10px mwfc bg_tran_white_light whitespace_nowrap  fc_inherit point-flex f15px mr10px mb10px' removeme=''>" +
                "<span class='paddinglr10px' > Female </span>" +
                "<a href='#!' class='material-icons waves-effect cirlce waves-light white-text f20px mr5px close CandidateFilterAgain' FilterType='Gender' remove=''>close</a>" +
                "</div>");
        }
         var PreferredAgeFrom = $("#ResumeAgeFrom").val();
        var PreferredAgeTo = $("#ResumeAgeTo").val();
        CandidateDynAgeFrom = PreferredAgeFrom;
        CandidateDynAgeTo = PreferredAgeTo;
        if (PreferredAgeTo != undefined) {
            $("#CandidateFilterValues").append("<div class='mr10px brds5px paddingtb10px mwfc bg_tran_white_light whitespace_nowrap  fc_inherit point-flex f15px mr10px mb10px' removeme=''>" +
                "<span class='paddinglr10px' > Age " + PreferredAgeFrom + "-" + PreferredAgeTo + " </span>" +
                "<a href='#!' class='material-icons waves-effect cirlce waves-light white-text f20px mr5px close CandidateFilterAgain' FilterType='Age' remove=''>close</a>" +
                "</div>");
        }
        var Lat = $("#ResumeFilterLatLng").attr("Latitude");
        var Lng = $("#ResumeFilterLatLng").attr("Longitude");
        if (Lat == undefined) {
            Lat = "";
            Lng = "";
        }
        CandidateDynLat = Lat;
        CandidateDynLng = Lng;

        SearchCandidates(LoginFeedChannelID, ListingID, CandidateBrandFeedChannelIDList, "0", CandidateTopicIDList, CandidateTitleList, CandidateDynGender, CandidateDynAgeFrom, CandidateDynAgeTo, CandidateContractType, CandidateValueFrom, CandidateValueTo, CandidateSalaryType, Lat, Lng, "1");
    });
    $(document).on("click", ".CandidateFilterAgain", function () {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var ListingID = $(".ApplyCandidateFilter").attr("ListingID");
        var FilterType = $(this).attr("FilterType");
        var FilterOnPreferences = "0";
        if (FilterType == "Title") {
            CandidateTitleList = "";
        }
        else if (FilterType == "Topic") {
            CandidateTopicIDList = "";
        }
        else if (FilterType == "Brand") {
            CandidateBrandFeedChannelIDList = "";
        }
        else if (FilterType == "ContractType") {
            CandidateContractType = "0";
        }
        else if (FilterType == "Salary") {
            CandidateValueFrom = "0";
            CandidateValueTo = "100000000";
        }
        else if (FilterType == "SalaryUnit") {
            CandidateSalaryType = "0";
        }       
        else if (FilterType == "Gender") {
            CandidateDynGender = "0";
        }
        else if (FilterType == "Age") {
            CandidateDynAgeFrom = "0";
            CandidateDynAgeTo = "70";
        }
        SearchCandidates(LoginFeedChannelID, ListingID, CandidateBrandFeedChannelIDList, "0", CandidateTopicIDList, CandidateTitleList, CandidateDynGender, CandidateDynAgeFrom, CandidateDynAgeTo, CandidateContractType, CandidateValueFrom, CandidateValueTo, CandidateSalaryType, CandidateDynLat, CandidateDynLng, "1");
    });
    function SearchCandidates(LoginFeedChannelID, ListingID, BrandFeedChannelID, FilterOnPreferences, ListingTopicPreferences, ListingTitlePreferences, ListingGenderID, ListingAgeFrom, ListingAgeTo, ListingContractTypeID, ListingValueFrom, ListingValueTo, ListingValueUnitID, Lat, Lng, PageID) {
        $http.get("/workplace/SearchCandidates?LoginFeedChannelID=" + LoginFeedChannelID + "&ListingID=" + ListingID + "&BrandFeedChannelID=" + BrandFeedChannelID + "&FilterOnPreferences=" + FilterOnPreferences + "&ListingTopicPreferences=" + ListingTopicPreferences + "&ListingTitlePreferences=" + ListingTitlePreferences + "&ListingGenderID=" + ListingGenderID + "&ListingAgeFrom=" + ListingAgeFrom + "&ListingAgeTo=" + ListingAgeTo + "&ListingContractTypeID=" + ListingContractTypeID + "&ListingValueFrom=" + ListingValueFrom + "&ListingValueTo=" + ListingValueTo + "&ListingValueUnitID=" + ListingValueUnitID + "&Lat=" + Lat + "&Lng=" + Lng + "&PageID=" + PageID).then(function mySuccess(response) {
            $scope.SearchCandidatesDetails = response.data;
        });
    }
    $(document).on("change", ".MarkComplete", function () {
        var Data = $scope.SinglePageDetail;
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
        
        //ScheduleDate = ScheduleDate.replace("-", " ");
        //ScheduleDate = ScheduleDate.replace("-", " ");
        ScheduleDate = ScheduleDate.replace("/", " ");
        ScheduleDate = ScheduleDate.replace("/", " ");
        ScheduleDate = ScheduleDate.split(" ");
        ScheduleDate = ScheduleDate[2] + "-" + ScheduleDate[0] + "-" + ScheduleDate[1];
        if ($(this).prop("checked")) {
            var ExpiryDate = GetTodayDateTime();
            var Expires = "1";
            //UpdateJobs(ListingID, FeedID, ListingByFeedChannelID, ListingTitle, ListingDescription, Isposted, ScheduleDate, Expires, ExpiryDate, "")
        }
        else {
            var ExpiryDate = "";
            var Expires = "0";
            //UpdateJobs(ListingID, FeedID, ListingByFeedChannelID, ListingTitle, ListingDescription, Isposted, ScheduleDate, Expires, ExpiryDate, "")
        }
        var ActionId = "5";
        $.ajax({
            type: "GET",
            url: "/workplace/crm_update_feed_listing_for_job",
            data: { ListingID: ListingID, ActionID: ActionId, RenewExpiryDate: ExpiryDate, ExpiryStatus: Expires },
            success: function (data) {
                //M.toast({ html: "Job Posted." }, 1000);
                //var FeedChannelID = $("#SelectResponsePageGroup").attr("FeedChannel_ID");
                //GetJobs(FeedChannelID, "0", "0", "0", "0", "1", "");
            }
        });
    });
    function UpdateJobs(ListingId, FeedID, FeedChannelID, ListingTitle, ListingDescription, Isposted, ScheduleDate, Expires, ExpiryDate, ListingTopicsIDList) {
        $.ajax({
            type: "GET",
            url: "/workplace/UpdateJobListing",
            async: false,
            data: {
                ListingId: ListingId, FeedID: FeedID, FeedChannelID: FeedChannelID, ListingCategoryID: "1", ListingTitle: ListingTitle, ListingHeadline: "",
                ListingDescription: ListingDescription, Isposted: Isposted, ScheduleDate: ScheduleDate, Expires: Expires, ExpiryDate: ExpiryDate, ListingTopicsIDList: ListingTopicsIDList
            },
            success: function (response) {                
            }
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
        var ResponseButtonID = "20";        
        var LabelID = "1";
        var ResponseText = "";
        var ResponseName = $(".EmployeeDetails").attr("Name");
        var ResponseEmail = $(".EmployeeDetails").attr("Email");
        var ResponseMobile = $(".EmployeeDetails").attr("Mobile");
        var ResponseByFeedChannelID = $(".EmployeeDetails").attr("FeedChannel_ID");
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
                        if (ResponseStatusID != "7") {
                            //var ListingByFeedChannelID = $(".BindStatus").attr("ListingByFeedChannelID");
                            var Title = $("#user_name").val();
                            var Photo = $("#user_image").val();
                            var FeedChannel_Detail = GetUserName(ResponseByFeedChannelID);
                            var FeedChannel_Name = FeedChannel_Detail.full_name;
                            var Message = "Please find updated status of your application  for following listing.!~" + ListingID + "~" + Response;
                            var UserFeedChannelID = ResponseByFeedChannelID;
                            
                            var FeedChannelID = $("#user_FeedChannelID").val();
                           
                            //Message = Message.split("!");
                            //$("#TextMessage").val(Message[0]);
                            var ContactID = FeedChannel_Detail.ContactID;
                            var ParticipantTypeID = FeedChannel_Detail.ParticipantTypeID;
                            $("#SendMessage").attr("sendToFeedChannelID", ResponseByFeedChannelID);
                            $("#SendMessage").attr("sendToFeedChannelGroupID", ContactID);
                            $("#SendMessage").attr("participanttypeid", ParticipantTypeID);
                            //PostFeed("SendMessage");
                            var MessageEmail = "Please find updated status of your application  for following listing.";
                            SendMessageNotification(FeedChannelID, UserFeedChannelID, Message, "Jobs", "0", "0", Photo, Title);
                            SendgrapevineEmail(ResponseEmail, ResponseName, ListingID, ResponseByFeedChannelID, MessageEmail, "Status");
                            SinglePageApplyMessage("Status", MessageEmail);
                        }
                    }
                }
            });
        }
    }
    function SinglePageApplyMessage(From,Message) {
        var Data = $scope.SinglePageApply;
        $("#TextMessage").val('<div>' + Message+'</div>'+
            '<div class= "brds5px white  mb10px relative w100" > ' +
            '<a href="https://www.grapevine.work/workplace/JobsPage?ListingID=' + Data.ListingID + '&From=' + From+'" class= "wh100 absolute waves-effect topleft0px modal-trigger waves-effect" ng-click="SingleJob()" ></a>' +
            '<div class="d-flex black-text alignv padding5px10px">' +
            '<div class="fg1">' +
            '<img src="' + Data.JobBrandByFeedChannelLogo+'" class="box40px vam mw40px coversize circle mr10px">' +
            '<div class="f10px">' + Data.JobBrandByFeedChannelTitle +'</div>' +
            '                    </div>'+
            ' <div class="right-align">' +
            '     <img src="'+ Data.FeedChannellogo +'" class="box40px mw40px  vam coversize circle ml10px">' +
            '         <div class="f10px">' + Data.FeedChannelTitle+'</div>' +
            '                     </div>' +
            ' </div>' +
            ' <div class="paddinglr10px">' +
            '     <div class="d-flex alignv">' +
            '        <div class="black-text f17px text_ellipse1lines bold fg1"> ' + Data.ListingTitle +'</div>' +
            '        <div class="padding5px10px brds30px bold4 lighten-5 purple blue-text text-darken-6">' + Data.ListingContractType +'</div>' +
            '    </div>' +
            '     <div class="grey-text text-darken-1 f14px text_ellipse1lines">' + Data._BindJobFeedIDTable3.FeedListTopic+'</div>' +
            '     <div class="grey-text text-darken-1 bold f13px text_ellipse1lines"><span>' + Data.ListingCommercial +'</span></div>' +
            ' </div>' +
            ' <div class="d-flex alignv grey-text text-darken-2 paddinglr10px">' +
            '     <div class="fg1 f14px text_ellipse1lines d-flex alignv"><i class="material-icons mr5px f14px">place</i>'+ Data._BindJobFeedIDLocation.Locality + ',' + Data._BindJobFeedIDLocation.City +'</div>' +
            '     <div class=" f14px text_ellipse1lines">' + Data.DurationforSinglePage +'</div>' +
            ' </div>' +
            //" <div class='d-flex alignv grey-text text-darken-2 paddinglr10px'>" +
            //"     <div class='fg1 f14px text_ellipse1lines d-flex alignv'><i class='fa fa-thumb-tack center-align mr5px f14px mw20px mt5 blue-text text-darken-6'></i>" + Data.ResponseStatus + " | " + Data.StatusUpdateDateTime + "</div>" +
            
            //" </div>" +
            ' <div class="w100 bottomleft0px feedback-response_inherit blue-text text-darken-6 padding5px borderbottom1pxed">' +
            '        <div class="d-flex alignv" ' +
            '           <div class="fg1">' +
            '               <div>' +
            '                  <a href="#!" class="d-flex alignv fc_inherit">' +
            '                       <span class="imgellupse sm">' +
            '                          <img src="'+Data._Feed_Like_Reactions._FeedLikeTypes[0].FeedLikeIcon+'" class="vam">' +
            '                                      </span>' +
            '                          <span class="f13px d-inline ml5px">' + Data._Feed_Like_Reactions.vLikeCount+'</span>' +
            '                                  </a>' +
            '                              </div>' +
            '              </div>' +
            '              <a href="#!" class="ml5px fc_inherit">' +
            
            '                  <span class="withdot_after">' + Data._Feed_Like_Reactions.vCommentsCount+'</span>' +
            '                  <span class="">' +
            '                      '+Data._Feed_Like_Reactions.vSeenCount +'' +
            '                 </span>' +
            '             </a>' +
            '         </div>' +
            
            '    </div >' +
            '     </div>');
        PostFeed("SendMessage");
    }
   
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

    $(document).on("click", ".OpenJobUserProfile", function () {
        var FeedChannelID = $("#user_FeedChannelID").val();
        crm_feed_Get_FeedChannel_Details(FeedChannelID)
        crm_Get_feed_Profile_PageDataforJobBind();
        WorkDetailForJobApply();
        EducationDetailForJobApply();
        $(".SettingShowHIde").removeClass("hide");
        $(".ForProfileShowHide").removeClass("hide");
        $(".UpdateStatusShowHIde").removeClass("hide");
        $(".ForManageShowHide").addClass("hide");
        $(".ForResumeShowHide").addClass("hide");
        $(".AddMediaShowHide").removeClass("hide");
        $(".ForUserShowHide").addClass("hide");
        Get_ProfileStatuspreferences(FeedChannelID);
        GetSkillRating(FeedChannelID, "0", "0", FeedChannelID);

    });
    $(document).on("click", ".OpenJobEmployeeProfile", function () {
        var From = $(this).attr("From");
        var Starred = $(this).attr("Starred");
        var ResponseStatusID = $(this).attr("ResponseStatusID");
        var ResponseStatus = $(this).attr("ResponseStatus");
        $("#StarredResponse").attr("ResponseStatus", ResponseStatus);
        $("#StarredResponse").attr("ResponseStatusID", ResponseStatusID);
        if (Starred == "1") {
            $("#StarredResponse").prop("checked", true);
        }
        else {
            $("#StarredResponse").prop("checked", false);
        }
        var ContactID = $(this).attr("ContactID");
        var FeedChnnelID = $(this).attr("FeedChnnelID");
        GetSkillRating(FeedChnnelID, "0", "0", FeedChnnelID);
        crm_feed_Get_FeedChannel_Details(FeedChnnelID)
        crm_Get_feed_Profile_PageDataforJobBind(ContactID);
        WorkDetailForJobApply(ContactID);
        EducationDetailForJobApply(ContactID);
        $(".AddMediaShowHide").addClass("hide");
        if (From == "Resumes") {
            $(".SettingShowHIde").addClass("hide");
            $(".ForProfileShowHide").addClass("hide");
            $(".UpdateStatusShowHIde").addClass("hide");
            $(".ForManageShowHide").addClass("hide");
            $(".ForResumeShowHide").removeClass("hide");
            $(".MakeOffer").attr("FeedChnnelID", FeedChnnelID);
            $(".MakeOffer").attr("ContactID", ContactID);
        }
        else {
            $(".SettingShowHIde").addClass("hide");
            $(".ForProfileShowHide").addClass("hide");
            $(".UpdateStatusShowHIde").addClass("hide");
            $(".ForResumeShowHide").addClass("hide");
            $(".ForManageShowHide").removeClass("hide");
        }
        $(".ForUserShowHide").removeClass("hide");

        Get_ProfileStatuspreferences(FeedChnnelID);
    });
    $(document).on("click", ".MakeOffer", function () {
        var ListingID = $(this).attr("ListingID");
        var ResponseButtonID = "20";
        var ResponseStatusID = "23";//offered
        var ResponsebyListingID = "0";
        var ResponseByResponseStatusID = "0";
        var Starred = "0";
        var LabelID = "1";
        var ResponseText = "";
        var ResponseByFeedChannelID = $(".MakeOffer").attr("FeedChnnelID");
        var FeedChannel_Detail = GetUserName(ResponseByFeedChannelID);
        var ResponseName = FeedChannel_Detail.full_name;
        var ResponseEmail = FeedChannel_Detail.email;
        var ResponseMobile = FeedChannel_Detail.mobile;
        if (ListingID == "" || ListingID == null || ListingID == undefined) {
            alert("Some Thing Wrong");
            return;
        }
        else {
            $.ajax({

                url: "/workplace/SaveUserResponse",
                data: {
                    ListingID: ListingID, ResponseByFeedChannelID: ResponseByFeedChannelID, ResponsebyListingID: ResponsebyListingID, ResponseButtonID: ResponseButtonID,
                    ResponseStatusID: ResponseStatusID, ResponseByResponseStatusID: ResponseByResponseStatusID, Starred: Starred, LabelID: LabelID, ResponseText: ResponseText,
                    ResponseName: ResponseName, ResponseEmail: ResponseEmail, ResponseMobile: ResponseMobile
                },
                success: function (Response) {
                    M.toast({ html: "Offer Sent" }, 1000);
                    var Title = $("#user_name").val();
                    var Photo = $("#user_image").val();
                    var FeedChannel_Detail = GetUserName(ResponseByFeedChannelID);
                    var FeedChannel_Name = FeedChannel_Detail.full_name;
                    var Message = "Please find updated status of your application  for following listing.!~" + ListingID + "~" + Response;
                    var UserFeedChannelID = ResponseByFeedChannelID;

                    var FeedChannelID = $("#user_FeedChannelID").val();
                    var ContactID = FeedChannel_Detail.ContactID;
                    var ParticipantTypeID = FeedChannel_Detail.ParticipantTypeID;
                    $("#SendMessage").attr("sendToFeedChannelID", ResponseByFeedChannelID);
                    $("#SendMessage").attr("sendToFeedChannelGroupID", ContactID);
                    $("#SendMessage").attr("participanttypeid", ParticipantTypeID);
                    SendMessageNotification(FeedChannelID, UserFeedChannelID, Message, "Jobs", "0", "0", Photo, Title);
                    var MessageEmail = "You have received an offer for following listing. You may apply for the same. Check job offers in your app.";
                    SendgrapevineEmail(ResponseEmail, ResponseName, ListingID, ResponseByFeedChannelID, MessageEmail, "Offer");
                    SinglePageApplyMessage("Offer", MessageEmail);
                }
            });
        }
    });
    function SendgrapevineEmail(email, Name, ListingID, ResponseByFeedChannelID, Message,From) {
        $.ajax({
            type: "GET",
            url: "/workplace/SendEmailListingJob",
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
    $(document).on("click", "#SendJobButton", function () {
        var ListingID = $(this).attr("ListingID");
        var ResponseButtonID = "20";
        var ResponseStatusID = "1";
        var ResponsebyListingID = "0";
        var ResponseByResponseStatusID = "0";        
        var Starred = "0";
        var LabelID = "1";
        var ResponseText = "";
        var ResponseName = $("#user_name").val();
        var ResponseEmail = $("#user_email").val();
        var ResponseMobile = $("#user_mobile").val();
        var ResponseByFeedChannelID = $("#user_FeedChannelID").val();
        if (ListingID == "" || ListingID == null || ListingID == undefined) {
            alert("Some Thing Wrong");
            return;
        }
        else {
            $.ajax({

                url: "/workplace/SaveUserResponse",
                data: { ListingID: ListingID, ResponseByFeedChannelID: ResponseByFeedChannelID, ResponsebyListingID: ResponsebyListingID, ResponseButtonID: ResponseButtonID, ResponseStatusID: ResponseStatusID, ResponseByResponseStatusID: ResponseByResponseStatusID, Starred: Starred, LabelID: LabelID, ResponseText: ResponseText, ResponseName: ResponseName, ResponseEmail: ResponseEmail, ResponseMobile: ResponseMobile },
                success: function (Response) {
                    UploadResume(ListingID, Response);
                    M.toast({ html: "Applied." }, 1000);
                    $("#jobapplication").modal("close");
                    var ListingByFeedChannelID = $("#SendJobButton").attr("ListingByFeedChannelID");
                    var Title = $("#user_name").val();
                    var Photo = $("#user_image").val();
                    var FeedChannel_Detail = GetUserName(ListingByFeedChannelID);
                    var FeedChannel_Name = FeedChannel_Detail.full_name;
                    var FeedChannel_email = FeedChannel_Detail.email;
                    var Profile_Pic = FeedChannel_Detail.Profile_Pic;
                    var Message = "You have received an application from " + ResponseName +" for the following Listing:" + "!~" + ListingID + "~" + Response;

                    var UserFeedChannelID = $("#user_FeedChannelID").val();
                    SendMessageNotification(UserFeedChannelID, ListingByFeedChannelID, Message, "Jobs", "0", "0", Photo, Title);
                    //Message = Message.split("!");
                    //$("#TextMessage").val(Message[0]);
                    var ContactID = FeedChannel_Detail.ContactID;
                    var ParticipantTypeID = FeedChannel_Detail.ParticipantTypeID;
                    $("#SendMessage").attr("sendToFeedChannelID", ListingByFeedChannelID);
                    $("#SendMessage").attr("sendToFeedChannelGroupID", ContactID);
                    $("#SendMessage").attr("participanttypeid", ParticipantTypeID);
                    //PostFeed("SendMessage");
                    var MessageEmail = "You have received an application from " + ResponseName +" for the following Listing:";
                    SendgrapevineEmail(FeedChannel_email, FeedChannel_Name, ListingID, ResponseByFeedChannelID, MessageEmail, "Apply");
                    SinglePageApplyMessage("Apply", MessageEmail);
                }
            });
        }

    });
    $(document).on("change", "#FilterSalaryFrom", function () {
        var value = $(this).val();
        if (value == "1") {
            $(".Filtersalaryrangemin").html("10000");
            $(".Filtersalaryrangemin").attr("value", "10000");
        }
        else if (value == "2") {
            $(".Filtersalaryrangemin").html("15000");
            $(".Filtersalaryrangemin").attr("value", "15000");
        }
        else if (value == "3") {
            $(".Filtersalaryrangemin").html("20000");
            $(".Filtersalaryrangemin").attr("value", "20000");
        }
        else if (value == "4") {
            $(".Filtersalaryrangemin").html("25000");
            $(".Filtersalaryrangemin").attr("value", "25000");
        }
        else if (value == "5") {
            $(".Filtersalaryrangemin").html("35000");
            $(".Filtersalaryrangemin").attr("value", "35000");
        }
        else if (value == "6") {
            $(".Filtersalaryrangemin").html("50000");
            $(".Filtersalaryrangemin").attr("value", "50000");
        }
        else if (value == "7") {
            $(".Filtersalaryrangemin").html("75000");
            $(".Filtersalaryrangemin").attr("value", "75000");
        }
        else if (value == "8") {
            $(".Filtersalaryrangemin").html("100000");
            $(".Filtersalaryrangemin").attr("value", "100000");
        }
        else if (value == "9") {
            $(".Filtersalaryrangemin").html("150000");
            $(".Filtersalaryrangemin").attr("value", "150000");
        }
        else if (value == "10") {
            $(".Filtersalaryrangemin").html("200000");
            $(".Filtersalaryrangemin").attr("value", "200000");
        }
        else if (value == "11") {
            $(".Filtersalaryrangemin").html("250000");
            $(".Filtersalaryrangemin").attr("value", "250000");
        }
        else if (value == "12") {
            $(".Filtersalaryrangemin").html("300000");
            $(".Filtersalaryrangemin").attr("value", "300000");
        }
        else if (value = "13") {
            $(".Filtersalaryrangemin").html("400000");
            $(".Filtersalaryrangemin").attr("value", "400000");
        }
        else if (value = "14") {
            $(".Filtersalaryrangemin").html("500000");
            $(".Filtersalaryrangemin").attr("value", "500000");
        }
    });
    $(document).on("change", "#FilterSalaryTo", function () {
        var value = $(this).val();
        if (value == "1") {
            $(".Filtersalaryrangemax").html("10000");
            $(".Filtersalaryrangemax").attr("value", "10000");
        }
        else if (value == "2") {
            $(".Filtersalaryrangemax").html("15000");
            $(".Filtersalaryrangemax").attr("value", "15000");
        }
        else if (value == "3") {
            $(".Filtersalaryrangemax").html("20000");
            $(".Filtersalaryrangemax").attr("value", "20000");
        }
        else if (value == "4") {
            $(".Filtersalaryrangemax").html("25000");
            $(".Filtersalaryrangemax").attr("value", "25000");
        }
        else if (value == "5") {
            $(".Filtersalaryrangemax").html("35000");
            $(".Filtersalaryrangemax").attr("value", "35000");
        }
        else if (value == "6") {
            $(".Filtersalaryrangemax").html("50000");
            $(".Filtersalaryrangemax").attr("value", "50000");
        }
        else if (value == "7") {
            $(".Filtersalaryrangemax").html("75000");
            $(".Filtersalaryrangemax").attr("value", "75000");
        }
        else if (value == "8") {
            $(".Filtersalaryrangemax").html("100000");
            $(".Filtersalaryrangemax").attr("value", "100000");
        }
        else if (value == "9") {
            $(".Filtersalaryrangemax").html("150000");
            $(".Filtersalaryrangemax").attr("value", "150000");
        }
        else if (value == "10") {
            $(".Filtersalaryrangemax").html("200000");
            $(".Filtersalaryrangemax").attr("value", "200000");
        }
        else if (value == "11") {
            $(".Filtersalaryrangemax").html("250000");
            $(".Filtersalaryrangemax").attr("value", "250000");
        }
        else if (value == "12") {
            $(".Filtersalaryrangemax").html("300000");
            $(".Filtersalaryrangemax").attr("value", "300000");
        }
        else if (value == "13") {
            $(".Filtersalaryrangemax").html("400000");
            $(".Filtersalaryrangemax").attr("value", "400000");
        }
        else if (value == "14") {
            $(".Filtersalaryrangemax").html("500000");
            $(".Filtersalaryrangemax").attr("value", "500000");
        }
    });
    $(document).on("change", "#ResumeFilterSalaryFrom", function () {
        var value = $(this).val();
        if (value == "1") {
            $(".ResumeFiltersalarymin").html("10000");
            $(".ResumeFiltersalarymin").attr("value", "10000");
        }
        else if (value == "2") {
            $(".ResumeFiltersalarymin").html("15000");
            $(".ResumeFiltersalarymin").attr("value", "15000");
        }
        else if (value == "3") {
            $(".ResumeFiltersalarymin").html("20000");
            $(".ResumeFiltersalarymin").attr("value", "20000");
        }
        else if (value == "4") {
            $(".ResumeFiltersalarymin").html("25000");
            $(".ResumeFiltersalarymin").attr("value", "25000");
        }
        else if (value == "5") {
            $(".ResumeFiltersalarymin").html("35000");
            $(".ResumeFiltersalarymin").attr("value", "35000");
        }
        else if (value == "6") {
            $(".ResumeFiltersalarymin").html("50000");
            $(".ResumeFiltersalarymin").attr("value", "50000");
        }
        else if (value == "7") {
            $(".ResumeFiltersalarymin").html("75000");
            $(".ResumeFiltersalarymin").attr("value", "75000");
        }
        else if (value == "8") {
            $(".ResumeFiltersalarymin").html("100000");
            $(".ResumeFiltersalarymin").attr("value", "100000");
        }
        else if (value == "9") {
            $(".ResumeFiltersalarymin").html("150000");
            $(".ResumeFiltersalarymin").attr("value", "150000");
        }
        else if (value == "10") {
            $(".ResumeFiltersalarymin").html("200000");
            $(".ResumeFiltersalarymin").attr("value", "200000");
        }
        else if (value == "11") {
            $(".ResumeFiltersalarymin").html("250000");
            $(".ResumeFiltersalarymin").attr("value", "250000");
        }
        else if (value == "12") {
            $(".ResumeFiltersalarymin").html("300000");
            $(".ResumeFiltersalarymin").attr("value", "300000");
        }
        else if (value = "13") {
            $(".ResumeFiltersalarymin").html("400000");
            $(".ResumeFiltersalarymin").attr("value", "400000");
        }
        else if (value = "14") {
            $(".ResumeFiltersalarymin").html("500000");
            $(".ResumeFiltersalarymin").attr("value", "500000");
        }
    });
    $(document).on("change", "#ResumeFilterSalaryTo", function () {
        var value = $(this).val();
        if (value == "1") {
            $(".ResumeFiltersalarymax").html("10000");
            $(".ResumeFiltersalarymax").attr("value", "10000");
        }
        else if (value == "2") {
            $(".ResumeFiltersalarymax").html("15000");
            $(".ResumeFiltersalarymax").attr("value", "15000");
        }
        else if (value == "3") {
            $(".ResumeFiltersalarymax").html("20000");
            $(".ResumeFiltersalarymax").attr("value", "20000");
        }
        else if (value == "4") {
            $(".ResumeFiltersalarymax").html("25000");
            $(".ResumeFiltersalarymax").attr("value", "25000");
        }
        else if (value == "5") {
            $(".ResumeFiltersalarymax").html("35000");
            $(".ResumeFiltersalarymax").attr("value", "35000");
        }
        else if (value == "6") {
            $(".ResumeFiltersalarymax").html("50000");
            $(".ResumeFiltersalarymax").attr("value", "50000");
        }
        else if (value == "7") {
            $(".ResumeFiltersalarymax").html("75000");
            $(".ResumeFiltersalarymax").attr("value", "75000");
        }
        else if (value == "8") {
            $(".ResumeFiltersalarymax").html("100000");
            $(".ResumeFiltersalarymax").attr("value", "100000");
        }
        else if (value == "9") {
            $(".ResumeFiltersalarymax").html("150000");
            $(".ResumeFiltersalarymax").attr("value", "150000");
        }
        else if (value == "10") {
            $(".ResumeFiltersalarymax").html("200000");
            $(".ResumeFiltersalarymax").attr("value", "200000");
        }
        else if (value == "11") {
            $(".ResumeFiltersalarymax").html("250000");
            $(".ResumeFiltersalarymax").attr("value", "250000");
        }
        else if (value == "12") {
            $(".ResumeFiltersalarymax").html("300000");
            $(".ResumeFiltersalarymax").attr("value", "300000");
        }
        else if (value == "13") {
            $(".ResumeFiltersalarymax").html("400000");
            $(".ResumeFiltersalarymax").attr("value", "400000");
        }
        else if (value == "14") {
            $(".ResumeFiltersalarymax").html("500000");
            $(".ResumeFiltersalarymax").attr("value", "500000");
        }
    });
    $(document).on("change", "#ListingValueFromPrefrences", function () {
        var value = $(this).val();
        if (value == "1") {
            $(".Preference_Salarymin").html("10000");
            $(".Preference_Salarymin").attr("value", "10000");
        }
        else if (value == "2") {
            $(".Preference_Salarymin").html("15000");
            $(".Preference_Salarymin").attr("value", "15000");
        }
        else if (value == "3") {
            $(".Preference_Salarymin").html("20000");
            $(".Preference_Salarymin").attr("value", "20000");
        }
        else if (value == "4") {
            $(".Preference_Salarymin").html("25000");
            $(".Preference_Salarymin").attr("value", "25000");
        }
        else if (value == "5") {
            $(".Preference_Salarymin").html("35000");
            $(".Preference_Salarymin").attr("value", "35000");
        }
        else if (value == "6") {
            $(".Preference_Salarymin").html("50000");
            $(".Preference_Salarymin").attr("value", "50000");
        }
        else if (value == "7") {
            $(".Preference_Salarymin").html("75000");
            $(".Preference_Salarymin").attr("value", "75000");
        }
        else if (value == "8") {
            $(".Preference_Salarymin").html("100000");
            $(".Preference_Salarymin").attr("value", "100000");
        }
        else if (value == "9") {
            $(".Preference_Salarymin").html("150000");
            $(".Preference_Salarymin").attr("value", "150000");
        }
        else if (value == "10") {
            $(".Preference_Salarymin").html("200000");
            $(".Preference_Salarymin").attr("value", "200000");
        }
        else if (value == "11") {
            $(".Preference_Salarymin").html("250000");
            $(".Preference_Salarymin").attr("value", "250000");
        }
        else if (value == "12") {
            $(".Preference_Salarymin").html("300000");
            $(".Preference_Salarymin").attr("value", "300000");
        }
        else if (value = "13") {
            $(".Preference_Salarymin").html("400000");
            $(".Preference_Salarymin").attr("value", "400000");
        }
        else if (value = "14") {
            $(".Preference_Salarymin").html("500000");
            $(".Preference_Salarymin").attr("value", "500000");
        }
    });
    $(document).on("change", "#ListingValueToPrefrences", function () {
        var value = $(this).val();
        if (value == "1") {
            $(".Preference_Salarymax").html("10000");
            $(".Preference_Salarymax").attr("value", "10000");
        }
        else if (value == "2") {
            $(".Preference_Salarymax").html("15000");
            $(".Preference_Salarymax").attr("value", "15000");
        }
        else if (value == "3") {
            $(".Preference_Salarymax").html("20000");
            $(".Preference_Salarymax").attr("value", "20000");
        }
        else if (value == "4") {
            $(".Preference_Salarymax").html("25000");
            $(".Preference_Salarymax").attr("value", "25000");
        }
        else if (value == "5") {
            $(".Preference_Salarymax").html("35000");
            $(".Preference_Salarymax").attr("value", "35000");
        }
        else if (value == "6") {
            $(".Preference_Salarymax").html("50000");
            $(".Preference_Salarymax").attr("value", "50000");
        }
        else if (value == "7") {
            $(".Preference_Salarymax").html("75000");
            $(".Preference_Salarymax").attr("value", "75000");
        }
        else if (value == "8") {
            $(".Preference_Salarymax").html("100000");
            $(".Preference_Salarymax").attr("value", "100000");
        }
        else if (value == "9") {
            $(".Preference_Salarymax").html("150000");
            $(".Preference_Salarymax").attr("value", "150000");
        }
        else if (value == "10") {
            $(".Preference_Salarymax").html("200000");
            $(".Preference_Salarymax").attr("value", "200000");
        }
        else if (value == "11") {
            $(".Preference_Salarymax").html("250000");
            $(".Preference_Salarymax").attr("value", "250000");
        }
        else if (value == "12") {
            $(".Preference_Salarymax").html("300000");
            $(".Preference_Salarymax").attr("value", "300000");
        }
        else if (value == "13") {
            $(".Preference_Salarymax").html("400000");
            $(".Preference_Salarymax").attr("value", "400000");
        }
        else if (value == "14") {
            $(".Preference_Salarymax").html("500000");
            $(".Preference_Salarymax").attr("value", "500000");
        }
    });
    //$(document).on("input", ".BindRangeValues", function () {
    //    var value = $(this).val();
    //    if (value = "1") {
            
    //    }
    //    if (value < 24999) {
    //        $(this).attr("step", "5000");
    //    }
    //    else if (value >= 25000 && value < 35000) {
    //        $(this).attr("step", "10000");
    //    }
    //    else if (value >= 35000 && value < 50000) {
    //        $(this).attr("step", "15000");
    //    }
    //    else if (value >= 50000 && value < 100000) {
    //        $(this).attr("step", "25000");
    //    }
    //    else if (value >= 100000 && value < 30000) {
    //        $(this).attr("step", "50000");
    //    }
    //    else if (value >= 300000 && value < 500000) {
    //        $(this).attr("step", "100000");
    //    }
    //});

    //$(document).on("change", "#FilterSalary", function () {
    //    var value = $(this).val();
    //    var Min = 10000;
    //    var Max = 50000;
    //    if (value < 6) {
    //        var Mul = value / 10;
    //        Max = 10000 + 80000 * Mul;
    //    }
    //    else {
    //        var Mul = (value-5) / 10;
    //        Min = 50000;
    //        Max = 50000 + 900000 * (Mul);
    //    }
    //    $(".salaryrangemin").html(Min);
    //    $(".salaryrangemin").attr("value", Min);
    //    $(".salaryrangemax").html(Max);
    //    $(".salaryrangemax").attr("value", Max);

    //    //var Min = 10000 + 80000 * 0.5;
    //    //var Max = 50000 + 900000 * (0.5);
    //});
    //$(document).on("change", "#ResumeSalary", function () {
    //    var value = $(this).val();
    //    var Min = 10000;
    //    var Max = 50000;
    //    if (value < 6) {
    //        var Mul = value / 10;
    //        Max = 10000 + 80000 * Mul;
    //    }
    //    else {
    //        var Mul = (value - 5) / 10;
    //        Min = 50000;
    //        Max = 50000 + 900000 * (Mul);
    //    }
    //    $(".Resumesalaryrangemin").html(Min);
    //    $(".Resumesalaryrangemin").attr("value", Min);
    //    $(".Resumesalaryrangemax").html(Max);
    //    $(".Resumesalaryrangemax").attr("value", Max);

    //    //var Min = 10000 + 80000 * 0.5;
    //    //var Max = 50000 + 900000 * (0.5);
    //});
    function UploadResume(ListingID, ResponseID) {
        var fileUpload = $("#UploadJobResume").get(0);
        var files = fileUpload.files;
        var fileData = new FormData();
        var file_name = "";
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
        if (window.FormData !== undefined) {
            $.ajax({
                cache: false,
                type: "POST",
                url: '/workplace/SendFileToFTP?FolderPath=Wallpaper/' + ListingID,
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
                        crm_update_feed_listing_ResponseDocuments(ListingID, ResponseID, "Resumes", url.replace("https://cdn.grapevine.work/grapevine.work", ""));
                    })
                }
            })
        }
    }
    function crm_update_feed_listing_ResponseDocuments(ListingID, ResponseID, DocumentName, DocumentPath) {
        $.ajax({
            url: "/workplace/crm_update_feed_listing_ResponseDocuments",
            type: "GET",
            data: {
                ListingID: ListingID, ResponseID: ResponseID, DocumentName: DocumentName, DocumentPath: DocumentPath,
            },
            async: false,
            success: function (response) {
            }
        });
    }
    
    //End MAnage Jobs
    ////select channel

    //$(document).on("click", ".ManageGetTimeLines", function () {
    //    var grouptab = $(this).attr("grouptab");
    //    var feedchannelparticipanttypeid = $(this).attr("feedchannelparticipanttypeid");
    //    var type = "ManageResponse";
    //    var SearchString = ""
    //    $(".SearchGroupPage").attr("grouptab", grouptab);
    //    $(".SearchGroupPage").attr("feedchannelparticipanttypeid", feedchannelparticipanttypeid);
    //    $(".SearchGroupPage").attr("type", type);
    //    GetAllGroupandPages(grouptab, feedchannelparticipanttypeid, type, SearchString);

    //})
    //$(document).on("click", ".GetTimeLineType", function () {
    //    var grouptab = $(this).attr("grouptab");
    //    var feedchannelparticipanttypeid = $(this).attr("feedchannelparticipanttypeid");
    //    $(".SearchGroupPage").attr("grouptab", grouptab);
    //    $(".bindFriendEmail").attr("grouptab", grouptab);
    //    $(".SearchGroupPage").attr("feedchannelparticipanttypeid", feedchannelparticipanttypeid);
    //    var type = "CreateJobs";
    //    var SearchString = ""
    //    GetAllGroupandPages(grouptab, feedchannelparticipanttypeid, type, SearchString);
    //})

    //function GetAllGroupandPages(grouptab, feedchannelparticipanttypeid, type, SearchString) {
    //    if (type == "ManageResponse") {
    //        if (feedchannelparticipanttypeid == "7") {
    //            $(".pageheadertitleSelect").html("");
    //            $(".pageheadertitleSelect").html("Select Your Group");
    //            type = "Group";
    //            $.ajax({
    //                type: "GET",
    //                url: "/workplace/ShowAllGroupandPages",
    //                data: { FeedChannelParticipantTypeID: feedchannelparticipanttypeid, grouptab: grouptab, CommunityGroupTypeID: "0", SearchString: SearchString },
    //                async: false,
    //                success: function (response) {
    //                    $(".ShowAllGroupandPages").html(" ");
    //                    $.each(response, function (i) {
    //                        $(".ShowAllGroupandPages").append(' <div class="col s12 paddingno">' +
    //                            '<div class="mt5 alignv relative padding12px">' +
    //                            '<a  href="#!" feedchannellogo="' + response[i].Logo + '"  FeedChannelParticiapntTypeID="' + response[i].FeedChannelParticiapntTypeID + '" FeedChannelContactID="' + response[i].FeedChannelContactID + '" FeedChannel_ID="' + response[i].FeedChannel_ID + '" FeedChannelTitle="' + response[i].FeedChannelTitle + '" Logo="' + response[i].Logo + '" firstleter="' + response[i].FeedChannelTitle.slice(0, 1) + '"  class="c_black d-flex alignv padding12px SelectGroupPageForManage">' +
    //                            '<img src="' + response[i].Logo + '" alt_firstleter="' + response[i].FeedChannelTitle.slice(0, 1) + '" height="60" width="60" class="circle actualsize border1pxf1">' +
    //                            '<div class="fg1 ml10px">' +
    //                            '<div class="f15px  c_black bold">' + response[i].FeedChannelTitle + '</div>' +
    //                            '</div>' +
    //                            '<div class="mlr4px">' + type + '</div> </a> </div></div>');
    //                    });
    //                }
    //            })
    //            $("#ShowAllGroupandPages").modal("open");
    //        }
    //        else if (feedchannelparticipanttypeid == "9") {
    //            $(".pageheadertitleSelect").html("");
    //            $(".pageheadertitleSelect").html("Select Your Work Team");
    //            type = "Work Team";
    //            $.ajax({
    //                type: "GET",
    //                url: "/workplace/ShowAllGroupandPages",
    //                data: { FeedChannelParticipantTypeID: feedchannelparticipanttypeid, grouptab: grouptab, CommunityGroupTypeID: "0", SearchString: SearchString },
    //                async: false,
    //                success: function (response) {
    //                    $(".ShowAllGroupandPages").html(" ");

    //                    $.each(response, function (i) {

    //                        $(".ShowAllGroupandPages").append(' <div class="col s12 paddingno">' +
    //                            '<div class="mt5 alignv relative padding12px">' +
    //                            '<a  href="#!" feedchannellogo="' + response[i].Logo + '"  FeedChannelParticiapntTypeID="' + response[i].FeedChannelParticiapntTypeID + '" FeedChannelContactID="' + response[i].FeedChannelContactID + '" FeedChannel_ID="' + response[i].FeedChannel_ID + '" FeedChannelTitle="' + response[i].FeedChannelTitle + '" Logo="' + response[i].Logo + '" firstleter="' + response[i].FeedChannelTitle.slice(0, 1) + '" class="c_black d-flex alignv padding12px SelectGroupPageForManage">' +
    //                            '<img src="' + response[i].Logo + '" alt_firstleter="' + response[i].FeedChannelTitle.slice(0, 1) + '" height="60" width="60" class="circle actualsize border1pxf1">' +
    //                            '<div class="fg1 ml10px">' +
    //                            '<div class="f15px  c_black bold">' + response[i].FeedChannelTitle + '</div>' +
    //                            '</div>' +
    //                            '<div class="mlr4px">' + type + '</div> </a> </div></div>');
    //                    });

    //                }
    //            })
    //            $("#ShowAllGroupandPages").modal("open");
    //        }
    //        else if (feedchannelparticipanttypeid == "15") {
    //            $(".pageheadertitleSelect").html("");
    //            $(".pageheadertitleSelect").html("Select Your Page");
    //            type = "Page";
    //            $.ajax({
    //                type: "GET",
    //                url: "/workplace/ShowAllGroupandPages",
    //                data: { FeedChannelParticipantTypeID: feedchannelparticipanttypeid, grouptab: grouptab, CommunityGroupTypeID: "0", SearchString: SearchString },
    //                async: false,
    //                success: function (response) {
    //                    $(".ShowAllGroupandPages").html(" ");

    //                    $.each(response, function (i) {

    //                        $(".ShowAllGroupandPages").append(' <div class="col s12 paddingno">' +
    //                            '<div class="mt5 alignv relative padding12px">' +
    //                            '<a  href="#!" feedchannellogo="' + response[i].Logo + '"  FeedChannelParticiapntTypeID="' + response[i].FeedChannelParticiapntTypeID + '" FeedChannelContactID="' + response[i].FeedChannelContactID + '" FeedChannel_ID="' + response[i].FeedChannel_ID + '" FeedChannelTitle="' + response[i].FeedChannelTitle + '" Logo="' + response[i].Logo + '" firstleter="' + response[i].FeedChannelTitle.slice(0, 1) + '" class="c_black d-flex alignv padding12px modal-close SelectGroupPageForManage">' +
    //                            '<img src="' + response[i].Logo + '" alt_firstleter="' + response[i].FeedChannelTitle.slice(0, 1) + '" height="60" width="60" class="circle actualsize border1pxf1">' +
    //                            '<div class="fg1 ml10px">' +
    //                            '<div class="f15px  c_black bold">' + response[i].FeedChannelTitle + '</div>' +
    //                            '</div>' +
    //                            '<div class="mlr4px">' + type + '</div> </a> </div></div>');
    //                    });

    //                }
    //            })
    //            $("#ShowAllGroupandPages").modal("open");
    //        }
    //        else if (feedchannelparticipanttypeid == "1") {
    //            type = "MyTimeLine";
    //            $(".pageheadertitleSelect").html("");
    //            $(".pageheadertitleSelect").html("Select My Timeline");
    //            $.ajax({
    //                type: "GET",
    //                url: "/workplace/crm_Get_feed_Profile_PageDataforJobBind",
    //                data: {},
    //                async: false,
    //                success: function (response) {
    //                    $(".ShowAllGroupandPages").html(" ");
    //                    $(".ShowAllGroupandPages").append(' <div class="col s12 paddingno">' +
    //                        '<div class="mt5 alignv relative padding12px">' +
    //                        '<a  href="#!" feedchannellogo="' + response.Logo + '"  FeedChannelParticiapntTypeID="1" FeedChannelContactID="' + response.ContactID + '" FeedChannel_ID="' + response.FeedChannel_ID + '" FeedChannelTitle="' + response.FeedChannelTitle + '" Logo="' + response.Logo + '" firstleter="' + response.FeedChannelTitle.slice(0, 1) + '" class="c_black d-flex alignv padding12px SelectGroupPageForManage">' +
    //                        '<img src="' + response.Logo + '" alt_firstleter="' + response.FeedChannelTitle.slice(0, 1) + '" height="60" width="60" class="circle actualsize border1pxf1">' +
    //                        '<div class="fg1 ml10px">' +
    //                        '<div class="f15px  c_black bold">' + response.FeedChannelTitle + '</div>' +
    //                        '</div>' +
    //                        '<div class="mlr4px">' + type + '</div> </a> </div></div>');


    //                }
    //            })
    //            $("#ShowAllGroupandPages").modal("open");

    //        }
    //    }


    //    else {

    //        if (feedchannelparticipanttypeid == "7") {

    //            type = "Group";
    //            $(".pageheadertitleSelect").html("");
    //            $(".pageheadertitleSelect").html("Select Your Group");
    //            $.ajax({
    //                type: "GET",
    //                url: "/workplace/ShowAllGroupandPages",
    //                data: { FeedChannelParticipantTypeID: feedchannelparticipanttypeid, grouptab: grouptab, CommunityGroupTypeID: "0", SearchString: SearchString },
    //                async: false,
    //                success: function (response) {
    //                    $(".ShowAllGroupandPages").html(" ");

    //                    $.each(response, function (i) {

    //                        $(".ShowAllGroupandPages").append(' <div class="col s12 paddingno">' +
    //                            '<div class="mt5 alignv relative padding12px">' +
    //                            '<a  href="#!" feedchannellogo="' + response[i].Logo + '"  FeedChannelParticiapntTypeID="' + response[i].FeedChannelParticiapntTypeID + '" FeedChannelContactID="' + response[i].FeedChannelContactID + '" FeedChannel_ID="' + response[i].FeedChannel_ID + '" FeedChannelTitle="' + response[i].FeedChannelTitle + '" class="c_black d-flex alignv padding12px selectPagesworkteamgroup">' +
    //                            '<img src="' + response[i].Logo + '" alt_firstleter="' + response[i].FeedChannelTitle.slice(0, 1) + '" height="60" width="60" class="circle actualsize border1pxf1">' +
    //                            '<div class="fg1 ml10px">' +
    //                            '<div class="f15px  c_black bold">' + response[i].FeedChannelTitle + '</div>' +
    //                            '</div>' +
    //                            '<div class="mlr4px">' + type + '</div> </a> </div></div>');
    //                    });

    //                }
    //            })
    //            $("#ShowAllGroupandPages").modal("open");

    //        }
    //        else if (feedchannelparticipanttypeid == "9") {

    //            type = "Work Team";
    //            $(".pageheadertitleSelect").html("");
    //            $(".pageheadertitleSelect").html("Select Your Work Team");
    //            $.ajax({
    //                type: "GET",
    //                url: "/workplace/ShowAllGroupandPages",
    //                data: { FeedChannelParticipantTypeID: feedchannelparticipanttypeid, grouptab: grouptab, CommunityGroupTypeID: "0", SearchString: SearchString },
    //                async: false,
    //                success: function (response) {
    //                    $(".ShowAllGroupandPages").html(" ");

    //                    $.each(response, function (i) {

    //                        $(".ShowAllGroupandPages").append(' <div class="col s12 paddingno">' +
    //                            '<div class="mt5 alignv relative padding12px">' +
    //                            '<a  href="#!" feedchannellogo="' + response[i].Logo + '"  FeedChannelParticiapntTypeID="' + response[i].FeedChannelParticiapntTypeID + '" FeedChannelContactID="' + response[i].FeedChannelContactID + '" FeedChannel_ID="' + response[i].FeedChannel_ID + '" FeedChannelTitle="' + response[i].FeedChannelTitle + '" class="c_black d-flex alignv padding12px selectPagesworkteamgroup">' +
    //                            '<img src="' + response[i].Logo + '" alt_firstleter="' + response[i].FeedChannelTitle.slice(0, 1) + '" height="60" width="60" class="circle actualsize border1pxf1">' +
    //                            '<div class="fg1 ml10px">' +
    //                            '<div class="f15px  c_black bold">' + response[i].FeedChannelTitle + '</div>' +
    //                            '</div>' +
    //                            '<div class="mlr4px">' + type + '</div> </a> </div></div>');
    //                    });

    //                }
    //            })
    //            $("#ShowAllGroupandPages").modal("open");
    //        }
    //        else if (feedchannelparticipanttypeid == "15") {

    //            type = "Page";
    //            $(".pageheadertitleSelect").html("");
    //            $(".pageheadertitleSelect").html("Select Your Page");
    //            $.ajax({
    //                type: "GET",
    //                url: "/workplace/ShowAllGroupandPages",
    //                data: { FeedChannelParticipantTypeID: feedchannelparticipanttypeid, grouptab: grouptab, CommunityGroupTypeID: "0", SearchString: SearchString },
    //                async: false,
    //                success: function (response) {
    //                    $(".ShowAllGroupandPages").html(" ");

    //                    $.each(response, function (i) {

    //                        $(".ShowAllGroupandPages").append(' <div class="col s12 paddingno">' +
    //                            '<div class="mt5 alignv relative padding12px">' +
    //                            '<a  href="#!" feedchannellogo="' + response[i].Logo + '"  FeedChannelParticiapntTypeID="' + response[i].FeedChannelParticiapntTypeID + '" FeedChannelContactID="' + response[i].FeedChannelContactID + '" FeedChannel_ID="' + response[i].FeedChannel_ID + '" FeedChannelTitle="' + response[i].FeedChannelTitle + '" class="c_black d-flex alignv padding12px selectPagesworkteamgroup">' +
    //                            '<img src="' + response[i].Logo + '" alt_firstleter="' + response[i].FeedChannelTitle.slice(0, 1) + '" height="60" width="60" class="circle actualsize border1pxf1">' +
    //                            '<div class="fg1 ml10px">' +
    //                            '<div class="f15px  c_black bold">' + response[i].FeedChannelTitle + '</div>' +
    //                            '</div>' +
    //                            '<div class="mlr4px">' + type + '</div> </a> </div></div>');
    //                    });

    //                }
    //            })
    //            $("#ShowAllGroupandPages").modal("open");
    //        }
    //        else if (feedchannelparticipanttypeid == "1") {
    //            type = "MyTimeLine";
    //            $(".pageheadertitleSelect").html("");
    //            $(".pageheadertitleSelect").html("Select My Timeline");
    //            $.ajax({
    //                type: "GET",
    //                url: "/workplace/crm_Get_feed_Profile_PageDataforJobBind",
    //                data: {},
    //                async: false,
    //                success: function (response) {
    //                    $(".ShowAllGroupandPages").html(" ");
    //                    $(".ShowAllGroupandPages").append(' <div class="col s12 paddingno">' +
    //                        '<div class="mt5 alignv relative padding12px">' +
    //                        '<a  href="#!" feedchannellogo="' + response.Logo + '"  FeedChannelParticiapntTypeID="1" FeedChannelContactID="' + response.ContactID + '" FeedChannel_ID="' + response.FeedChannel_ID + '" FeedChannelTitle="' + response.FeedChannelTitle + '" class="c_black d-flex alignv padding12px selectPagesworkteamgroup">' +
    //                        '<img src="' + response.Logo + '" alt_firstleter="' + response.FeedChannelTitle.slice(0, 1) + '" height="60" width="60" class="circle actualsize border1pxf1">' +
    //                        '<div class="fg1 ml10px">' +
    //                        '<div class="f15px  c_black bold">' + response.FeedChannelTitle + '</div>' +
    //                        '</div>' +
    //                        '<div class="mlr4px">' + type + '</div> </a> </div></div>');
    //                }
    //            })
    //            $("#ShowAllGroupandPages").modal("open");

    //        }
    //    }
    //}

    $(document).on("click", ".SelectGroupPageForManage", function () {
        var FeedChannelParticiapntTypeID = $(this).attr("feedchannelparticiapnttypeid");
        var FeedChannelContactID = $(this).attr("feedchannelcontactid");
        var FeedChannel_ID = $(this).attr("feedchannel_id");
        var FeedChannelTitle = $(this).attr("feedchanneltitle");
        var Logo = $(this).attr("Logo");
        var alt_firstleter = $(this).attr("firstleter");
        $("#SelectResponsePageGroup").html(FeedChannelTitle);
        $("#SelectResponsePageGroup").attr("FeedChannel_ID", FeedChannel_ID);
        $("#SelectResponsePageGroup").attr("FeedChannelParticiapntTypeID", FeedChannelParticiapntTypeID);
        $("#SelectResponsePageGroup").attr("FeedChannelContactID", FeedChannelContactID);
        $("#SelectResponsePageGroup").attr("FeedChannelTitle", FeedChannelTitle);
        $("#ChannelLogo").attr("src", Logo);
        $("#ChannelLogo").attr("alt_firstleter", alt_firstleter);
        var ListingFeedChannelID = FeedChannel_ID;
        InsertListing_user_preferences(FeedChannel_ID);
        //crm_insert_feed_listing_response_preferences();
        //GetAllListing(ListingFeedChannelID, "10", "0", "0");
        $("#ShowAllGroupandPages").modal("close");
    });
    //end channel
    function InsertListing_user_preferences(ManageFeedChannelID) {
        var FeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/InsertListing_user_preferences?ActionType=insert&FeedChannelID=" + FeedChannelID + "&ListingCategoryID=1&ManageFeedChannelID=" + ManageFeedChannelID + "&ListingID=0").then(function mySuccess(response) {

        });
    }
    function GetListing_user_preferences() {
        var FeedChannelID = $("#user_FeedChannelID").val();
        $.ajax({
            type: "GET",
            url: "/workplace/GetListing_user_preferences",
            data: { ActionType: "get", FeedChannelID: FeedChannelID, ListingCategoryID: "1", ManageFeedChannelID: "0", ListingID: "0" },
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

    $(document).on("change", "#FilterGlobal", function () {
        if ($(this).prop("checked") == true) {
            $(".FilterGlobalSearchDistance").addClass("disabled-content");
            $("#FilterDistanceKm").val(0);
        }
        else {
            $(".FilterGlobalSearchDistance").removeClass("disabled-content");
        }
    });
    ///Preferences
    $(document).on("change", "#GlobalSearchJob", function () {
        if ($(this).prop("checked") == true) {
            $(".GlobalSearchDistance").addClass("disabled-content");
            $("#JobDistanceKm").val(0);
        }
        else {
            $(".GlobalSearchDistance").removeClass("disabled-content");
        }
    });
    $(document).on("click", ".SaveSettings", function () {
        crm_insert_feed_listing_response_preferences();
    });
    function crm_insert_feed_listing_response_preferences() {
        var Global = $("#GlobalSearchJob").prop("checked");
        var DistanceinKM = $("#JobDistanceKm").val();
        var lat = $("#Latitude").val();
        var Lng = $("#Longitude").val();
        if (Global == true) {
            DistanceinKM = "0";
            Global = "1";
        }
        else {
            Global = "0";
            lat = $("#JobPreferences").attr("Latitude");
            Lng = $("#JobPreferences").attr("Longitude");
            if (lat == undefined || lat == "" || lat == "0" || lat == null) {
                lat = $("#Latitude").val();
                Lng = $("#Longitude").val();
            }
        }
        var FeedChannelID = $("#user_FeedChannelID").val();
        //var FeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
        //if (FeedChannelID == "null" || FeedChannelID == "" || FeedChannelID == undefined || FeedChannelID == "0") {
        //    FeedChannelID = $("#user_FeedChannelID").val();
        //}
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
        var ListingCategoryID = "1";
        var LastUsedFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
        if (LastUsedFeedChannelID == "null" || LastUsedFeedChannelID == "" || LastUsedFeedChannelID == undefined || LastUsedFeedChannelID == "0") {
            LastUsedFeedChannelID = $("#user_FeedChannelID").val();
        }
        var PreferredBrandFeedchannelIDs = "";
        $(".AppendBrandPrefrences").find(".AppendBrands").each(function () {
            if (PreferredBrandFeedchannelIDs == "") {
                PreferredBrandFeedchannelIDs = $(this).attr("value");
            }
            else {
                PreferredBrandFeedchannelIDs = PreferredBrandFeedchannelIDs + "," + $(this).attr("value");
            }
        });
        
        var ListingContractType = [];
        $(".SelectJobTypePrefrences:checked").each(function () {
            var value = $(this).attr("listingcontracttypeid");
            ListingContractType.push(value);
        });
        var ListingContractTypeID = ListingContractType.join(",");
        var ListingValuefrom = $(".Preference_Salarymin").attr("value");
        var ListingValueTo = $(".Preference_Salarymax").attr("value");
        var ListingValueUnit = $("#JobsallarytypePrefrences option:selected").attr("unitid");
        var ProfileStatus = $(".JobProfileStatusPrefrences:checked").attr("value");
        var LocalityID = $("#JobPreferences").attr("LocalityID");
        var CityID = $("#JobPreferences").attr("CityID");
        var HideMyProfile = $("#HideMyProfileJob").prop("checked");
        if (HideMyProfile == true) {
            HideMyProfile = "1";
        }
        else {
            HideMyProfile = "0";
        }
        var currentLocationFlag = $("#CurrentLocationSlider").prop("checked");
        if (currentLocationFlag == true) {
            currentLocationFlag = "1";
        }
        else {
            currentLocationFlag = "0";
        }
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
        $.ajax({
            url: "/workplace/crm_insert_feed_listing_response_preferences",
            type: "GET",
            data: {
                ActionType: "Insert", FeedChannelID: FeedChannelID, ListingTitlePreferences: ListingTitlePreferences, ListingTopicPreferences: ListingTopicPreferences,
                DistanceinKM: DistanceinKM, Global: Global, ListingCategoryID: ListingCategoryID, LastUsedFeedChannelID: LastUsedFeedChannelID,
                PreferredBrandFeedchannelIDs: PreferredBrandFeedchannelIDs, ListingContractTypeID: ListingContractTypeID, ListingValueCurrency: 'INR', ListingValuefrom: ListingValuefrom,
                ListingValueTo: ListingValueTo, lat: lat, Lng: Lng, ListingValueUnit: ListingValueUnit, ProfileStatus: ProfileStatus, LocalityID: LocalityID, CityID: CityID, HideMyProfile: HideMyProfile,
                MediaFeedID: "0", currentLocationFlag: currentLocationFlag
            },
            async: false,
            success: function (response) {
                M.toast({ html: "Setting Saved." }, 1000);
                Get_ProfileStatuspreferences(FeedChannelID);
            }
        });
    }
    function InsertCandidateMedia(MediaFeedID) {
        var FeedChannelID = $("#user_FeedChannelID").val();
        $.ajax({
            url: "/workplace/crm_insert_feed_listing_response_preferences",
            type: "GET",
            data: {
                ActionType: "Insert", FeedChannelID: FeedChannelID, ListingTitlePreferences: "", ListingTopicPreferences: "",
                DistanceinKM: "0", Global: "1", ListingCategoryID: "1", LastUsedFeedChannelID: "",
                PreferredBrandFeedchannelIDs: "", ListingContractTypeID: "", ListingValueCurrency: "", ListingValuefrom: "0",
                ListingValueTo: "0", lat: "", Lng: "", ListingValueUnit: "0", ProfileStatus: "", LocalityID: "0", CityID: "0", HideMyProfile: "0"
                , MediaFeedID: MediaFeedID
            },
            async: false,
            success: function (response) {
            }
        });
    }
    $(document).on("change", ".SettingPrefrenceBrands", function () {
        var Text = $(this).attr("FeedChannelTitle");
        var value = $(this).attr("FeedChannel_ID");
        $(".AppendBrandPrefrences").append("<div class='chip d-flex-inline alignv AppendBrands' value='" + value + "'><div>" + Text + "</div> <i class='material-icons ml5px close'>close</i></div>")

    });
    
    $(document).on("keyup", ".SearchTitleSettings", function () {
        var Title = $(this).val();
        if (Title.length > 1) {
            JobTitleFilter(Title);
        }
    });
    $(document).on("change", ".SettingSelectTitle", function () {
        var Text = $(this).attr("Title");
        var value = $(this).attr("Title");
        $(".DivSelectTitle").append("<div class='chip d-flex-inline alignv AppendTitle' value='" + value + "'><div>" + Text + "</div> <i class='material-icons ml5px close'>close</i></div>")

    });
    $(document).on("change", ".ResumeFilterSelectTitle", function () {
        var Text = $(this).attr("Title");
        var value = $(this).attr("Title");
        var ListingTitlePreferences = "";
        $(".ResumeFilterDivSelectTitle").append("<div class='chip d-flex-inline alignv AppendTitle' value='" + value + "'><div>" + Text + "</div> <i class='material-icons ml5px close'>close</i></div>")
        $(".ResumeFilterDivSelectTitle").find(".AppendTitle").each(function () {
            if (ListingTitlePreferences == "") {
                ListingTitlePreferences = $(this).attr("value");
            }
            else {
                ListingTitlePreferences = ListingTitlePreferences + "," + $(this).attr("value");
            }
        });
        $(".ResumeDivTitle").val("");
        $(".ResumeDivTitle").val(ListingTitlePreferences.trim());
        M.updateTextFields();
    });
    $(document).on("change", ".FilterSelectTitle", function () {
        var Text = $(this).attr("Title");
        var value = $(this).attr("Title");
        if ($(this).prop("checked")) {
            $(".FilterDivSelectTitle").append("<div class='chip d-flex-inline alignv AppendTitle' value='" + value + "'><div>" + Text + "</div> <i class='material-icons ml5px close'>close</i></div>")
            //$("#FilterValues").append("<div value='" + value + "' class='mr10px brds5px paddingtb10px mwfc bg_tran_white_light whitespace_nowrap  fc_inherit point-flex f15px mr10px mb10px' removeme=''>" +
            //    "<span class='paddinglr10px' > " + Text + " </span>" +
            //    "<a href='#!' class='material-icons waves-effect cirlce waves-light white-text f20px mr5px close' remove=''>close</a>" +
            //    "</div>");
        }
        else {
            //$("#FilterValues").find("[value='" + value + "']").remove();
        }
        var ListingTitlePreferences = "";
        $(".FilterDivSelectTitle").find(".AppendTitle").each(function () {
            if (ListingTitlePreferences == "") {
                ListingTitlePreferences = $(this).attr("value");
            }
            else {
                ListingTitlePreferences = ListingTitlePreferences + "," + $(this).attr("value");
            }
        });
        $(".FilterDivTitle").val("");
        $(".FilterDivTitle").val(ListingTitlePreferences.trim());
        M.updateTextFields();
    });
    $(document).on("click", ".clearFilter", function () {
        $("#FilterValues").html("");
        var ListingByFeedChannelID = $("#user_FeedChannelID").val();
        BindListingOnPrefrences(ListingByFeedChannelID);
    });
    $(document).on("change", ".FilterBrands", function () {
        var Text = $(this).attr("FeedChannelTitle");
        var value = $(this).attr("FeedChannel_ID");
        $(".DivBrand").append("<div class='chip d-flex-inline alignv FilterBrandAppend' value='" + value + "' Text='" + Text + "'><div>" + Text + "</div> <i class='material-icons ml5px close'>close</i></div>")
        $(".Employers").append(Text + ",");
        M.updateTextFields();
    });
    $(document).on("change", ".ResumeFilterBrands", function () {
        var Text = $(this).attr("FeedChannelTitle");
        var FeedChannel_ID = $(this).attr("FeedChannel_ID");
        $(".ResumeEmployers").html(Text);
        $(".ResumeEmployers").attr("FeedChannel_ID", FeedChannel_ID);
        M.updateTextFields();
    });
    $(document).on("click", ".BindDetails", function (e) {
        var FeedChannelID = $("#user_FeedChannelID").val();
        Get_preferences(FeedChannelID);
    });
    $(document).on("change", ".JobProfileStatusPrefrences", function (e) {
        crm_insert_feed_listing_response_preferences();
    });
    function Get_ProfileStatuspreferences(FeedChannelID) {
        $http.get("/workplace/Get_listing_response_preferences?ActionType=Get&FeedChannelID=" + FeedChannelID + "&ListingCategoryID=1").then(function mySuccess(response) {
            $scope.ProfileStatus = response.data;
            var ProfileStatus = $scope.ProfileStatus[0].ProfileStatus;
            if (ProfileStatus == "1") {
                $(".AvaiLableStatus").html("Available");
            }
            else if (ProfileStatus == "2") {
                $(".AvaiLableStatus").html("Working");
            }
            else if (ProfileStatus == "3") {
                $(".AvaiLableStatus").html("Serving Notice");
            }
            else {
                $(".AvaiLableStatus").html("");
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
    $(document).on("keyup", ".SetJobPreferenceLocation", function () {
        var PlaceName = $(this).attr("PlaceName");
        var CityID = $(this).attr("CityID");
        var LocalityID = $(this).attr("LocalityID");
        $("#JobSettingMapLocalityCityID").attr("LocalityID", LocalityID);
        $("#JobSettingMapLocalityCityID").attr("CityID", CityID);
        $("#JobSettingMapLocalityCityID").html("");
        $("#JobSettingMapLocalityCityID").html(PlaceName);
    });
    $(document).on("click", ".SetFilterDetails", function (e) {
        window.location.href = "intent://CheckInFlag=0&FeedID=0#Intent;scheme=http;";
        ode_get_current_location();
        var FeedChannelID = $("#user_FeedChannelID").val();
        //Get_preferencesOnLoad(FeedChannelID);
    });
    function Get_preferencesOnLoad(FeedChannelID) {
        $http.get("/workplace/Get_listing_response_preferences?ActionType=Get&FeedChannelID=" + FeedChannelID + "&ListingCategoryID=1").then(function mySuccess(response) {
            $scope.PreferenceOnLoad = response.data;
            var Data = $scope.PreferenceOnLoad[0];
            if (Data.CurrentLocationFlag == "0") {
                var Lat = Data.Lat;
                var Lng = Data.Lng;
                if (Data.Locality != "") {
                    $("#FilterLatLng").val(Data.Locality + "," + Data.City + "," + Data.State + "," + Data.Country);
                }
                else {
                    $("#FilterLatLng").val(Data.City + "," + Data.State + "," + Data.Country);
                }
                initializeMap(Lat, Lng);
            }
            else {
                window.location.href = "intent://CheckInFlag=0&FeedID=0#Intent;scheme=http;";
                ode_get_current_location();
            }
        });
    }
    function Get_preferences(FeedChannelID) {
        $http.get("/workplace/Get_listing_response_preferences?ActionType=Get&FeedChannelID=" + FeedChannelID + "&ListingCategoryID=1").then(function mySuccess(response) {
            $scope.SettingPreferences = response.data;
            var Data = $scope.SettingPreferences;
            if (Data.length > 0) {
                var HideMyProfile = Data[0].HideMyProfile;
                if (HideMyProfile == "True") {
                    $("#HideMyProfileJob").prop("checked", true);
                }
                else {
                    $("#HideMyProfileJob").prop("checked", false);
                }
                var Global = Data[0].Global;
                var DistanceinKM = Data[0].DistanceinKM;
                if (Global == "True") {
                    $("#GlobalSearchJob").prop("checked", true);
                    $(".GlobalSearchDistance").addClass("disabled-content");
                }
                else {
                    $("#GlobalSearchJob").prop("checked", false);
                    $(".GlobalSearchDistance").removeClass("disabled-content");
                }
                var CurrentLocationFlag = Data[0].CurrentLocationFlag;
                if (CurrentLocationFlag == "0") {
                    $("#GlobalSearchVehicle").prop("checked", false);
                }
                else {
                    $("#GlobalSearchVehicle").prop("checked", true);
                }
                $("#JobDistanceKm").val(DistanceinKM);
                $(".jobs_mxdistance").html(DistanceinKM);
                $(".Preference_Salarymin").html(Data[0].ListingValueFrom);
                $(".Preference_Salarymax").html(Data[0].ListingValueTo);
                $("#JobPreferences").attr("Latitude", Data[0].Lat);
                $("#JobPreferences").attr("Longitude", Data[0].Lng);
                initializeMap(Data[0].Lat, Data[0].Lng);
                $("#JobSettingMapLocalityCityID").attr("LocalityID", Data[0].LocalityID);
                $("#JobSettingMapLocalityCityID").attr("CityID", Data[0].CityID);
                var ListingValueUnit = Data[0].ListingValueUnit;
                if (ListingValueUnit != null) {
                    $("#JobsallarytypePrefrences option[unitid='" + ListingValueUnit+"']").attr("selected","selected");
                    $("#JobsallarytypePrefrences").formSelect();
                }
                var ProfileStatus = Data[0].ProfileStatus;
                if (ProfileStatus != null) {
                    //$("#JobProfileStatusPrefrences option[value='" + ProfileStatus + "']").attr("selected", "selected");
                    //$("#JobProfileStatusPrefrences").formSelect();
                    $(".JobProfileStatusPrefrences[value='" + ProfileStatus + "']").prop("checked", true);
                }
                $.each(Data[0]._ListingTopicPreference, function (i) {
                    $(".SelectTopicPreferences[value='" + Data[0]._ListingTopicPreference[i].ListingTopicPreferences + "']").prop("checked", true);
                })
                if (Data[0].ListingContractTypeID != null) {
                    $(".SelectJobTypePrefrences[listingcontracttypeid='" + Data[0].ListingContractTypeID + "']").prop("checked", true);
                }

            }
        });
    }
    $(document).on("click", ".BindBrandPages", function (e) {
        var Posts = "0";
        var FeedChannels = "1";
        var ParticipantTypeID = "15";
        get_SearchGrapevine("", Posts, FeedChannels, ParticipantTypeID, "0", "1", "1", "20");
    });
    
    $(document).on("keyup", "#SearchPagesJobs", function (e) {
        var Posts = "0";
        var FeedChannels = "1";
        var ParticipantTypeID = "15";
        var SearchString = $(this).val();
        if (SearchString.length > 2) {
            get_SearchGrapevine(SearchString, Posts, FeedChannels, ParticipantTypeID, "0", "1", "1", "20");
        }
        e.stopImmediatePropagation();
    });
    $("#jobpreference_employers").scroll(function (e) {
        var windowheight = $("#jobpreference_employers").height();
        var documentheight = $("#jobpreference_employers").find(".modal-content").height();
        var scrolltop = $("#jobpreference_employers").scrollTop();
        var x = windowheight + scrolltop + 5;

        if (x == documentheight || x > documentheight) {
            $("body").addClass("bottomloader");
            var PageNo = $("#jobpreference_employers").find(".PageNo").last().attr("PageNo");
            PageNo = parseInt(PageNo) + 1;
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                var ParticipantTypeID = "15";                
                get_SearchGrapevine($("#SearchPagesJobs").val(), "0", "1", ParticipantTypeID, "0", "1", PageNo, "20");
            }
        }
    });
    $(document).on("keyup", "#SearchBrandPages", function (e) {
        var Posts = "0";
        var FeedChannels = "1";
        var ParticipantTypeID = "15";
        var SearchString = $(this).val();
        if (SearchString.length > 2) {
            get_SearchGrapevine(SearchString, Posts, FeedChannels, ParticipantTypeID, "0", "1", "1", "20");
        }
        e.stopImmediatePropagation();
    });
    $("#SearchBrandPage").scroll(function (e) {
        var windowheight = $("#SearchBrandPage").height();
        var documentheight = $("#SearchBrandPage").find(".modal-content").height();
        var scrolltop = $("#SearchBrandPage").scrollTop();
        var x = windowheight + scrolltop + 5;

        if (x == documentheight || x > documentheight) {
            $("body").addClass("bottomloader");
            var PageNo = $("#SearchBrandPage").find(".PageNo").last().attr("PageNo");
            PageNo = parseInt(PageNo) + 1;
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                var ParticipantTypeID = "15";
                get_SearchGrapevine($("#SearchBrandPages").val(), "0", "1", ParticipantTypeID, "0", "1", PageNo, "20");
            }
        }
    });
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
                }, 1000);

                $(".pageloader").removeClass("showloader");
            }

        });

    }

    //end Pref
    $(document).on("click", ".GetContactSkillRating", function () {
        var FeedChannelID = $("#user_FeedChannelID").val();
        GetSkillRating(FeedChannelID, "0", "0", FeedChannelID);
    });
    function GetSkillRating(FeedChannelID, SkillID, Rating, RatedByFeedChannelID) {
        $http.get("/workplace/GetMySkill?FeedChannelID=" + FeedChannelID + "&SkillID=" + SkillID + "&Rating=" + Rating + "&RatedByFeedChannelID=" + RatedByFeedChannelID).then(function mySuccess(response) {
            $scope.ContactSkills = response.data;

        });
    }
    $(document).on("change", "#ShowStarResponses", function () {
        if ($(this).prop("checked")) {
            $(".AllResponsesDivShowHide").addClass("hide");
            $(".StarredDivShowHide").removeClass("hide");
        }
        else {
            $(".AllResponsesDivShowHide").removeClass("hide");
            $(".StarredDivShowHide").addClass("hide");
        }
    })
    $(document).on("click", ".CallUser", function (e) {
        var Mobile = $(this).attr("mobile");
        window.location.href = "tel:" + Mobile;
    });
    //Application Employee
    $(document).on("click", ".BindApplication", function (e) {
        var ResponseByFeedChannelID = $("#user_FeedChannelID").val();
        var ListingID = "0";
        var From = $(this).attr("From");
        if (From == "Profile") {
            ResponseByFeedChannelID = $("#user_FeedChannelID").val();
        }
        else {
            ResponseByFeedChannelID = "0";
            ListingID = $(this).attr("ListingID");
        }
        GetJobPageResponse("0", "1", ResponseByFeedChannelID, ListingID);
    });
    function GetJobResponseJson(ListingByFeedChannelID, ListingCategoryID, ResponseByFeedChannelID, ListingID) {
        $http.get("/workplace/GetJobResponseJson?ListingByFeedChannelID=" + ListingByFeedChannelID + "&ListingCategoryID=" + ListingCategoryID + "&ResponseByFeedChannelID=" + ResponseByFeedChannelID + "&ListingID=" + ListingID).then(function mySuccess(response) {
            $scope.EmployeeApplication = response.data;
            if ($scope.EmployeeApplication._WorkDetailForJobApply.length > 0) {
                $(".DivResponseNodata").addClass("hide");
            }
            else {
                $(".DivResponseNodata").removeClass("hide");
            }
        });
    }
    function GetJobPageResponse(ListingByFeedChannelID, ListingCategoryID, ResponseByFeedChannelID, ListingID) {
        $http.get("/workplace/GetJobPageResponse?ListingByFeedChannelID=" + ListingByFeedChannelID + "&ListingCategoryID=" + ListingCategoryID + "&ResponseByFeedChannelID=" + ResponseByFeedChannelID + "&ListingID=" + ListingID).then(function mySuccess(response) {
            $scope.EmployeeApplication = response.data;
            if ($scope.EmployeeApplication._WorkDetailForJobApply.length > 0) {
                $(".DivResponseNodata").addClass("hide");
            }
            else {
                $(".DivResponseNodata").removeClass("hide");
            }
        });
    }
    //Application Employee End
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

    //PlayList or Bookmarks or save
    $(document).on("change", ".AddtoJobCollection", function (e) {
        var FeedChannelID = $("#user_FeedChannelID").val();
        var FeedID = $(this).attr("FeedID");
        var AlbumTypeID = "26";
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
        var AlbumTypeID = "26";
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

        //if (PageName == "EventSinglePage") {
        //    crm_get_feed_storage_files(EventFeedChannelID, ActivityID, "3", "0", "0", "0", "1", "10");
        //}
        //else {
        //    GetAllAlbums(PrevAlbumID, "0", "4", "", "0", "2", "1", "10", "", "0");
        //}
        GetAllAlbums(PrevAlbumID, "0", "4", "", "0", "2", "1", "10", "", "0");

        if (Mode == "Move") {
            M.toast({ html: "Posts are moved." }, 1000);
        }
        else {
            M.toast({ html: "Job added." }, 1000);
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
        var AlbumTypeID = "26";
        GetAllAlbums("0", "0", "1", "", "0", AlbumTypeID, "1", "5", "", "0");
    });
    $(document).on("click", ".GetAlbumListing", function (e) {
        var AlbumTypeID = "26";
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
        $http.get("/workplace/GetAlbumsListingJobs?FeedChannelID=" + FeedChannelID + "&AlbumID=" + AlbumID + "&Uploads=" + Uploads + "&AlbumMode=" + AlbumMode + "&AlbumName=" + AlbumName + "&AlbumTypeID=" + AlbumTypeID + "&PageID=" + PageID + "&PageSize=" + PageSize + "&SearchString=" + SearchString + "&IncludePublicAlbum=" + IncludePublicAlbum + "&ExcludeMediaAlbum=" + ExcludeMediaAlbum).then(function mySuccess(response) {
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
            if (document.getElementById('mapJobPageDisplay') != null) {
                map = new google.maps.Map(document.getElementById('mapJobPageDisplay'), mapOptions);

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
            if (document.getElementById('mapJobPage') != null) {
                map = new google.maps.Map(document.getElementById('mapJobPage'), mapOptions);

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
            if (document.getElementById('mapFilterPage') != null) {
                map = new google.maps.Map(document.getElementById('mapFilterPage'), mapOptions);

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
            if (document.getElementById('JobSettingMap') != null) {
                map = new google.maps.Map(document.getElementById('JobSettingMap'), mapOptions);
                marker.Circle = new google.maps.Circle({
                    center: new google.maps.LatLng(lat, long),
                    radius: 1000,
                    map: map,
                   color:'Red'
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
            if (document.getElementById('LocationShowMap') != null) {
                map = new google.maps.Map(document.getElementById('LocationShowMap'),
                    mapOptions);
                //map = new google.maps.Map(document.getElementById('PageLocation'), {
                //    center: { lat: lat, lng: long },
                //    zoom: 13
                //});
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
            if (document.getElementById('SinglePageJobMap') != null) {
                map = new google.maps.Map(document.getElementById('SinglePageJobMap'),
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
            if (document.getElementById('LocationShowMap') != null) {
                map = new google.maps.Map(document.getElementById('LocationShowMap'),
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
    $(document).on("click", ".Getcurrentlocation", function (e) {
        var ContactID = $("#customer_applicant").val();
        //window.location.href = "intent://CheckInFlag=0&FeedID=0&ContactID=" + ContactID + "#Intent;scheme=http;";
        window.location.href = "intent://GetCurrentLocation&FeedID=0&ContactID=" + ContactID + "#Intent;scheme=http;";
        setTimeout(function () {
            ode_get_current_location();
        }, 1000);
        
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
                $("#LocationAutoComplete").attr("Latitude",latitude);
                $("#LocationAutoComplete").attr("Longitude", longitude);
                $("#LocationAutoComplete").val(Address);
                $("#jobPagelocation").html(Address);
                $("#FilterLatLng").val(Address);
                initializeMap(latitude, longitude);
            },
            error: function (response) {
            }
        })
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
    //function initializepubnub() {
    //    pubnub = new PubNub({
    //        publishKey: 'pub-c-08e3ac34-7c3e-46ea-be2e-ae7b94b2ac1d',
    //        subscribeKey: 'sub-c-d582c810-2da1-11ea-9e12-76e5f2bf83fc',
    //        uuid: $("#user_FeedChannelID").val()
    //    }); // Your PubNub keys here. Get them from https://dashboard.pubnub.com.
    //    globalChannel = 'grapevine-channel';
    //    ftpChannel = "ftp." + $("#user_FeedChannelID").val();
    //    SpinChannel = "SPIN-" + $("#user_FeedChannelID").val();
    //    box = document.getElementById("box"), input = document.getElementById("TextMessage"), channel = 'grapevine';
    //    //pubnub.subscribe({ channels: [channel], withPresence: true });
    //    pubnub.subscribe({
    //        channels: [globalChannel, ftpChannel, SpinChannel],
    //        withPresence: true
    //    });
    //    //let box = document.getElementById("box"),
    //    //input = document.getElementById("input"),

    //    typingIndicator = document.getElementById("typing-indicator"),
    //        typingUserId = document.getElementById("typing-user-id");
    //    chatMessageChannel = 'chat-signals-example',
    //        timeoutCache = 0,
    //        isTyping = false,
    //        isTypingChannel = 'is-typing';
    //    //pubnub.subscribe({ channels: [channel, isTypingChannel], withPresence: true });
    //    let hideTypingIndicator = () => {
    //        isTyping = false;
    //        $("#typingstatus").hide();
    //        var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
    //        var ParticipantTypeID = $("#SendMessage").attr("participanttypeid");
    //        var User_FeedChannelID = $("#user_FeedChannelID").val();
    //        //var FeedChannelID = $(this).attr("sendToFeedChannelID");
    //        var pubnubchannel = "";
    //        if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
    //            pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
    //        }
    //        else {
    //            pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
    //        }
    //        if (ParticipantTypeID != "1") {
    //            pubnubchannel = FeedChannelID;
    //        }
    //        var isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);
    //        if (isBlocked == 0) {
    //            getOnlineStatus(pubnubchannel, FeedChannelID);
    //        }
    //        // typingIndicator.style = "visibility:hidden;";
    //    };

    //    // Subscribe to a channel.
    //    pubnub.addListener({
    //        message: function (m) {
    //            var isForMe = false;
    //            if (SpinChannel == m.channel) {
    //                //alert(m.message);
    //                var message = m.message;
    //                var FeedID = message.FeedID;
    //                var OutPutVideopath = message.outputfilepath;
    //                OutPutVideopath = OutPutVideopath.split("\\");
    //                OutPutVideopath = OutPutVideopath.join("/");
    //                var files_duration = message.durationofvideo;
    //                var Message = message.Message;
    //                var ObjectID = message.ObjectID;
    //                var FileSize = message.FileSize;
    //                var Reference = message.AudioReference;
    //                if (Message == "Video created") {
    //                }
    //                else {
    //                }
    //                return false;
    //            }

    //            var currentTime = GetTime();
    //            pubnub_FeedChannelID = m.channel.split(".");
    //            var UserFeedChannelID = "";
    //            var User_FeedChannelID = $("#user_FeedChannelID").val();
    //            $.each(pubnub_FeedChannelID, function (i) {
    //                if (User_FeedChannelID == pubnub_FeedChannelID[i]) {
    //                    isForMe = true;
    //                }
    //            });
    //            var FeedChannelID2 = "";
    //            var following = false;
    //            if (m.channel.indexOf(".") == -1) {
    //                FeedChannelID2 = m.channel;
    //                following = GetFollowingGroupStatus(m.channel) > 0;
    //            }
    //            else {
    //                var Channel = m.channel.split(".");
    //                var index = Channel.findIndex(x => x == User_FeedChannelID);
    //                if (index == 1) {
    //                    FeedChannelID2 = Channel[index - 1];
    //                }
    //                else if (index != -1) {

    //                    FeedChannelID2 = Channel[index + 1];
    //                }
    //                following = Channel.findIndex(x => x == User_FeedChannelID) > -1;
    //            }
    //            var IsBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID2);
    //            if (following && (m.publisher == User_FeedChannelID || IsBlocked == 0)) {
    //                if (!$("#grapevine_videocall").hasClass("open")) {
    //                    if (m.channel != "global-channel" && m.channel.indexOf("$webRTC") == -1 && m.channel.indexOf("LV.") == -1) {
    //                        hideTypingIndicator(); // When a message has been sent, hide the typing indicator
    //                        //box.innerHTML = ('' + m.message).replace(/[<>]/g, '') + '<br>' + box.innerHTML; // Add message to page.
    //                        if (m.message.indexOf("~") != -1) {
    //                            var FeedID = m.message.split("~");
    //                            var msg = FeedID[1];
    //                            var Reply = "";
    //                            if (FeedID.length == 3) {
    //                                Reply = "Reply";
    //                            }
    //                            FeedID = FeedID[0];
    //                            if (msg == undefined) {
    //                                msg = FeedID[0];
    //                            }
    //                            msg = htmlForTextWithEmbeddedNewlines(msg);
    //                            var ContactID = $("#SendMessage").attr("sendToFeedChannelGroupID");

    //                            if (msg != undefined && msg != "Forward" && msg != "Video Recording" && msg != "Current Location" && msg != "Location" && msg != "Contact" && msg != "Document" && msg != "Audio" && msg != "images" && msg != "Record Audio") {
    //                                var groupFeedChannelID = "";
    //                                var FeedChannelID = "";
    //                                var group_user_detail = '';
    //                                var UserDetail = GetUserName(m.publisher);
    //                                if (m.channel.indexOf(".") != -1) {
    //                                    var channels = m.channel.split(".");
    //                                    var index = channels.findIndex(x => x == User_FeedChannelID);
    //                                    if (index == 1) {
    //                                        FeedChannelID = channels[index - 1];
    //                                    }
    //                                    else {
    //                                        FeedChannelID = channels[index + 1];
    //                                    }
    //                                    group_user_detail = "";
    //                                }
    //                                else {
    //                                    FeedChannelID = m.channel;
    //                                    isFollowing = GetFollowingGroupStatus(FeedChannelID);
    //                                    group_user_detail = ' <div class="d-flex alignv f14px mb8px">' +
    //                                        '<span class="red-text fg1">' + UserDetail.full_name.trim() + '</span>' +
    //                                        '<a href="tel:' + UserDetail.mobile.trim() + '" target="noaction" class="c_light_black mr8px">~ <span>' + UserDetail.mobile.trim() + '</span></a>' +
    //                                        ' </div>';
    //                                }
    //                                if (Reply == "Reply") {
    //                                    GetAllMessages(FeedChannelID, "0", "1", "", "0", "0", Reply);
    //                                    return;
    //                                }
    //                                var GroupDetail = GetUserName(FeedChannelID);
    //                                if (m.publisher == User_FeedChannelID) {

    //                                    if ($(".comp_msg[id='msgref_" + FeedID + "']").length > 0) {
    //                                        GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");
    //                                    }
    //                                    else {
    //                                        $("#AllMessages").append('<div class="comp_msg" id="msgref_' + FeedID + '"><div class="mymsg right-align"><div class="sender msg"> ' +
    //                                            group_user_detail +
    //                                            '<div class="" feedid="' + FeedID + '">' +
    //                                            '<div class="chat_mymsg" feedbycontact_name="' + UserDetail.full_name.trim() + '" feedbyfeedchannelid="' + User_FeedChannelID + '" feedid=' + FeedID + '>' +
    //                                            msg
    //                                            + '</div>' +
    //                                            '<div class="msg_status" feedid="' + FeedID + '">' +
    //                                            '<span starmsg="0" class="fa fa-star d-none-im"></span>' +
    //                                            '<span>' + currentTime + ' </span>' +
    //                                            '<span msgstatus="delivered"></span>' +
    //                                            '</div>' +
    //                                            '</div>' +
    //                                            '</div></div></div>');
    //                                    }

    //                                    if ($(".MessageThroughNoti[ChannelName='" + m.channel + "']").length > 0) {
    //                                        $(".MessageThroughNoti[ChannelName='" + m.channel + "']").append("<div class='d-flex alignv padding5px10px gotofeedsgroup'  FeedID='" + FeedID + "' type='Feed' ParticipantTypeID='" + UserDetail.ParticipantTypeID + "' FeedChannelBanner='" + UserDetail.Cover_Photo + "' FeedChannelID='" + UserDetail.FeedChannelID + "' feedchannellogo='" + UserDetail.Profile_Pic + "' feedchanneltitle='" + UserDetail.full_name.trim() + "' feedchannelgroupid='" + UserDetail.ContactID + "'>" +
    //                                            "<img src='" + UserDetail.Profile_Pic + "' alt_firstleter='" + UserDetail.full_name.trim().substring(0, 1) + "' height='40' width='40' class='circle coversize vam mr8px'>" +
    //                                            "<div class='fg1'>" +
    //                                            "     <div class='bold f13px black-text'>" + UserDetail.full_name + "</div>" +
    //                                            "      <div class='bold f12px grey-text'>" + msg + "</div>" +
    //                                            "   </div>" +
    //                                            "</div>");
    //                                    }
    //                                }
    //                                else {
    //                                    $("#AllMessages").append('<div class="comp_msg" id="msgref_' + FeedID + '"><div class="mymsg left-align"><div class="receiver msg"> ' +
    //                                        group_user_detail +
    //                                        '<div class="" feedid="' + FeedID + '">' +
    //                                        '<div class="chat_mymsg" feedbycontact_name="' + UserDetail.full_name + '" feedbyfeedchannelid="' + UserDetail.FeedChannelID + '" feedid=' + FeedID + '>' +
    //                                        msg
    //                                        + '</div>' +
    //                                        '<div class="msg_status" feedid=' + FeedID + '>' +
    //                                        '<span starmsg="0" class="fa fa-star d-none-im"></span>' +
    //                                        '<span>' + currentTime + ' </span>' +
    //                                        '<span msgstatus="delivered"></span>' +
    //                                        '</div>' +
    //                                        '</div>' +
    //                                        '</div></div></div>');
    //                                    if ($(".MessageThroughNoti[ChannelName='" + m.channel + "']").length > 0) {
    //                                        $(".MessageThroughNoti[ChannelName='" + m.channel + "']").append("<div class='d-flex alignv padding5px10px gotofeedsgroup'  FeedID='" + FeedID + "' type='Feed' ParticipantTypeID='" + GroupDetail.ParticipantTypeID + "' FeedChannelBanner='" + GroupDetail.Cover_Photo + "' FeedChannelID='" + GroupDetail.FeedChannelID + "' feedchannellogo='" + GroupDetail.Profile_Pic + "' feedchanneltitle='" + GroupDetail.full_name.trim() + "' feedchannelgroupid='" + GroupDetail.ContactID + "'>" +
    //                                            "<img src='" + UserDetail.Profile_Pic + "' alt_firstleter='" + UserDetail.full_name.trim().substring(0, 1) + "' height='40' width='40' class='circle coversize vam mr8px'>" +
    //                                            "<div class='fg1'>" +
    //                                            "     <div class='bold f13px black-text'>" + UserDetail.full_name + "</div>" +
    //                                            "      <div class='bold f12px grey-text'>" + msg + "</div>" +
    //                                            "   </div>" +
    //                                            "</div>");
    //                                        window.location.href = "intent://InComingMessageNotification#Intent;scheme=http;";
    //                                    }
    //                                }
    //                            }
    //                            else {
    //                                $.each(pubnub_FeedChannelID, function (i) {
    //                                    if (User_FeedChannelID != pubnub_FeedChannelID[i]) {
    //                                        GetAllMessages(pubnub_FeedChannelID[i], "0", "1", "", "0", "0");

    //                                    }
    //                                });

    //                            }
    //                        }
    //                    }
    //                }
    //                else {

    //                    $.each(pubnub_FeedChannelID, function (i) {
    //                        if (User_FeedChannelID != pubnub_FeedChannelID[i]) {
    //                            VideoCallMessages(pubnub_FeedChannelID[i], "0", "1", "", "0", "");
    //                        }
    //                    });
    //                }
    //            }
    //            function VideoCallMessages(FeedChannelID, SearchID, PageNo, SearchString, CustomFriendListID, FeedID) {
    //                $.ajax({
    //                    type: "GET",
    //                    url: "/workplace/VideoCallMessages",
    //                    data: { FeedChannelID: FeedChannelID, SearchID: SearchID, PageNo: PageNo, SearchString: SearchString, CustomFriendListID: CustomFriendListID, FeedID: FeedID },
    //                    async: false,
    //                    success: function (response) {
    //                        $("#AllLiveMessages").html(response);
    //                    }
    //                })
    //            }
    //        },
    //        signal: function (s) {
    //            if (s.channel == ftpChannel) {
    //                var perc = parseInt(s.message);
    //                $(".FileProgressInPerc").css({ "width": perc + "%" });
    //                $(".FileProgressInPerc_").html(perc + "%");
    //                if (perc < 100) {

    //                }
    //                else {
    //                    $(".FileProgress[progresstype='Loading']").addClass("d-none");
    //                    $(".FileProgress[progresstype='Complete']").removeClass("d-none");
    //                    $(".FileProgress[progresstype='Error']").addClass("d-none");
    //                    setTimeout(function () {
    //                        $("#filedownload_progress").modal("close");
    //                    }, 2000)
    //                }
    //            }
    //            if (s.channel == globalChannel) {
    //                var message = s.message.split(".");
    //                if ((message[1] == "VCR" || message[1] == "ACR") && message[2] == pubnub.getUUID()) {

    //                    $("iframe[name=gravine_browser]").html("")
    //                    $("iframe[name=gravine_browser]").removeAttr("src");
    //                    $("body").css("overflow", "scroll");
    //                    M.toast({ html: "Call Rejected" }, 1000);
    //                    $('#gravine_browser').modal("close");
    //                    window.location.href = "intent://EndCall#Intent;scheme=http;";
    //                }
    //                if ((message[1] == "VCS" || message[1] == "ACS") && message[2] == pubnub.getUUID()) {


    //                    var StartDate = today.toShortFormat();

    //                    var FormatAmPm = formatAMPM(new Date());
    //                    StartDate = StartDate + " " + FormatAmPm;

    //                    $('#gravine_browser').modal("open");
    //                    var Signal = "";
    //                    if (message[1] == "VCS") {
    //                        Signal = "!101.VCS." + message[2] + "." + message[3];
    //                    }
    //                    else if (message[1] == "ACS") {
    //                        Signal = "!201.ACS." + message[2] + "." + message[3];
    //                    }
    //                    if (message[3] == "ms") {
    //                        $("iframe[name=gravine_browser]").attr("src", "/workplace/VideoCallWithServer?MyFeedChannelID=" + pubnub.getUUID() + "&UserFeedChannelID=" + s.publisher + "&MyRole=Publisher&Signal=" + Signal + "&FeedID=" + message[4] + "&StartDate=" + StartDate);
    //                    }
    //                    else {
    //                        $("iframe[name=gravine_browser]").attr("src", "/workplace/VideoCall?MyFeedChannelID=" + pubnub.getUUID() + "&UserFeedChannelID=" + s.publisher + "&MyRole=Publisher&Signal=" + Signal + "&FeedID=" + message[4] + "&StartDate=" + StartDate);
    //                    }
    //                    $("body").css("overflow", "hidden");
    //                    $(".SendMessageToLive").attr("Fromuuid", s.publisher);
    //                    $(".SendMessageToLive").attr("VideoType", "VideoCall");


    //                    document.getElementById('gravine_browser_iframe').onload = function () {
    //                        var close_video1 = $("iframe[name=gravine_browser]").contents().find("#close-video1");
    //                        var close_video = $("iframe[name=gravine_browser]").contents().find("#close-video");
    //                        var remote_video = $("iframe[name=gravine_browser]").contents().find("#Slidervideos");
    //                        var reject_call = $("iframe[name=gravine_browser]").contents().find("#reject-call");
    //                        var CloseByNotify = $("iframe[name=gravine_browser]").contents().find("#CloseByNotify");
    //                        var MinimizeScreen = $("iframe[name=gravine_browser]").contents().find("#MinimizeScreen");
    //                        var OpenLiveVideoChatMessage = $("iframe[name=gravine_browser]").contents().find("#OpenLiveVideoChatMessage");
    //                        var CloseByNotify = $("iframe[name=gravine_browser]").contents().find("#CloseByNotify");
    //                        var MinimizeFrame = $("iframe[name=gravine_browser]").contents().find("#MinimizeFrame");
    //                        $(MinimizeFrame).click(function () {
    //                            $('#gravine_browser').removeClass("floatmodal");
    //                        });
    //                        $(CloseByNotify).click(function () {

    //                            $("iframe[name=gravine_browser]").html("")
    //                            $("iframe[name=gravine_browser]").removeAttr("src");
    //                            $("body").css("overflow", "scroll");
    //                            $('#gravine_browser').modal("close");
    //                            window.location.href = "intent://EndCall#Intent;scheme=http;";
    //                        });
    //                        $(OpenLiveVideoChatMessage).click(function () {
    //                            $('#floatmessages').modal("open");
    //                        });
    //                        $(MinimizeScreen).click(function () {
    //                            $('#gravine_browser').addClass("floatmodal");
    //                        });
    //                        $(remote_video).click(function () {
    //                            $('.gravine_browser').removeClass("floatmodal");
    //                        });
    //                        $(close_video1).click(function () {

    //                            $("iframe[name=gravine_browser]").html("")
    //                            $("iframe[name=gravine_browser]").removeAttr("src");
    //                            $("body").css("overflow", "scroll");
    //                            $('#gravine_browser').modal("close");
    //                            window.location.href = "intent://EndCall#Intent;scheme=http;";
    //                        });

    //                        $(close_video).click(function () {

    //                            $("iframe[name=gravine_browser]").html("")
    //                            $("iframe[name=gravine_browser]").removeAttr("src");
    //                            $("body").css("overflow", "scroll");
    //                            $('#gravine_browser').modal("close");
    //                            window.location.href = "intent://EndCall#Intent;scheme=http;";
    //                        });
    //                        $(reject_call).click(function () {
    //                            $('#gravine_browser').modal("close");
    //                            $("iframe[name=gravine_browser]").html("")
    //                            $("iframe[name=gravine_browser]").removeAttr("src");
    //                            window.location.href = "intent://EndCall#Intent;scheme=http;";
    //                        })
    //                    };
    //                    window.location.href = "intent://InComingCall#Intent;scheme=http;";
    //                }

    //                if (message[1] == "DISC" && message[2] == pubnub.getUUID()) {
    //                    $('#gravine_browser').modal("close");
    //                    $("iframe[name=gravine_browser]").html("")
    //                    $("iframe[name=gravine_browser]").removeAttr("src");
    //                    $("body").css("overflow", "scroll");
    //                }
    //                if (message[0] == "#600" && ChatMessageChannel == "") {
    //                    var messagevalue = message[1];
    //                    var FeedID = messagevalue.split("~");
    //                    messagevalue = FeedID[1];
    //                    FeedID = FeedID[0];
    //                    if (messagevalue == undefined) {
    //                        messagevalue = FeedID[1];
    //                        FeedID = "0";
    //                    }
    //                    messagevalue = htmlForTextWithEmbeddedNewlines(messagevalue);

    //                    var isFollowing = "0";
    //                    var FeedChannelID = "";
    //                    var User_FeedChannelID = $("#user_FeedChannelID").val();
    //                    var myFeedChannelID = "";
    //                    var groupFeedChannelID = "";
    //                    if (message[2].indexOf("!") != -1) {
    //                        var channels = message[2].split("!");
    //                        var index = channels.findIndex(x => x == User_FeedChannelID);

    //                        if (index == 1) {
    //                            myFeedChannelID = channels[index];
    //                            FeedChannelID = channels[index - 1];
    //                        }
    //                        else if (index != -1) {
    //                            myFeedChannelID = channels[index];
    //                            FeedChannelID = channels[index + 1];
    //                        }

    //                    }
    //                    else {
    //                        FeedChannelID = s.publisher;
    //                        groupFeedChannelID = message[2];
    //                        myFeedChannelID = User_FeedChannelID;
    //                        isFollowing = GetFollowingGroupStatus(groupFeedChannelID);
    //                    }
    //                    var IsBlocked = "0";

    //                    if (groupFeedChannelID == "") {
    //                        IsBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);
    //                    }
    //                    if (IsBlocked == "0") {
    //                        if (myFeedChannelID == pubnub.getUUID() || isFollowing == "1") {

    //                            var pubnubchannel = "";

    //                            var FeedChannelBanner = "";
    //                            var ChannelFeedChannelID = "";
    //                            var feedchannellogo = "";
    //                            var feedchanneltitle = "";
    //                            var feedchannelgroupid = "";
    //                            var GroupDetail = "";
    //                            var result = "";
    //                            if (isFollowing == "1") {
    //                                var GroupDetail = GetUserName(groupFeedChannelID);
    //                                result = GetUserName(FeedChannelID);
    //                                pubnubchannel = groupFeedChannelID;
    //                                ParticipantTypeID = GroupDetail.ParticipantTypeID;
    //                                FeedChannelBanner = GroupDetail.Cover_Photo;
    //                                ChannelFeedChannelID = GroupDetail.FeedChannelID;
    //                                feedchannellogo = GroupDetail.Profile_Pic;
    //                                feedchanneltitle = GroupDetail.full_name.trim();
    //                                feedchannelgroupid = GroupDetail.ContactID;
    //                                result.full_name = result.full_name + "@" + feedchanneltitle;
    //                            }
    //                            else {
    //                                result = GetUserName(FeedChannelID);
    //                                pubnubchannel = message[2].replace("!", ".");
    //                                ParticipantTypeID = result.ParticipantTypeID;
    //                                FeedChannelBanner = result.Cover_Photo;
    //                                ChannelFeedChannelID = result.FeedChannelID;
    //                                feedchannellogo = result.Profile_Pic;
    //                                feedchanneltitle = result.full_name.trim();
    //                                feedchannelgroupid = result.ContactID;
    //                            }

    //                            if ($(".MessageThroughNoti[ChannelName='" + pubnubchannel + "']").length > 0) {
    //                                $(".MessageThroughNoti[ChannelName='" + pubnubchannel + "']").append("<div class='d-flex alignv padding5px10px gotofeedsgroup'  FeedID='" + FeedID + "' type='Feed' ParticipantTypeID='" + ParticipantTypeID + "' FeedChannelBanner='" + FeedChannelBanner + "' FeedChannelID='" + ChannelFeedChannelID + "' feedchannellogo='" + feedchannellogo + "' feedchanneltitle='" + feedchanneltitle + "' feedchannelgroupid='" + feedchannelgroupid + "'>" +
    //                                    "<img src='" + result.Profile_Pic + "' alt_firstleter='" + result.full_name.trim().substring(0, 1) + "' height='40' width='40' class='circle coversize vam mr8px'>" +
    //                                    "<div class='fg1'>" +
    //                                    "     <div class='bold f13px black-text'>" + result.full_name + "</div>" +
    //                                    "      <div class='bold f12px grey-text'>" + messagevalue + "</div>" +
    //                                    "   </div>" +
    //                                    "</div>");
    //                                window.location.href = "intent://InComingMessageNotification#Intent;scheme=http;";
    //                            }
    //                            else {
    //                                $("#chat_notification").append("<div class='grey lighten-5  upwardeffect brds5px overflow-hidden mb15px' tg_on_off>" +
    //                                    "<a href='#!' ChannelName='" + pubnubchannel + "' class='grey-text pull-right box20px mw20px point-flex mr5px waves-effect circle bold RemovNotificationItem'><i class='fa fa-trash-o c_red vam f17px'></i></a>" +
    //                                    "<div class='" + FeedID + " MessageThroughNoti' ChannelName='" + pubnubchannel + "'>" +
    //                                    "<div class='d-flex alignv padding5px10px gotofeedsgroup'  FeedID='" + FeedID + "' type='Feed' ParticipantTypeID='" + ParticipantTypeID + "' FeedChannelBanner='" + FeedChannelBanner + "' FeedChannelID='" + ChannelFeedChannelID + "' feedchannellogo='" + feedchannellogo + "' feedchanneltitle='" + feedchanneltitle + "' feedchannelgroupid='" + feedchannelgroupid + "'>" +
    //                                    "<img src='" + result.Profile_Pic + "' alt_firstleter='" + result.full_name.trim().substring(0, 1) + "' height='40' width='40' class='circle coversize vam mr8px'>" +
    //                                    "<div class='fg1'>" +
    //                                    "     <div class='bold f13px black-text'>" + result.full_name + "</div>" +
    //                                    "      <div class='bold f12px grey-text'>" + messagevalue + "</div>" +
    //                                    "   </div>" +
    //                                    "</div></div>" +
    //                                    "<div class='paddinglr10px mb5px d-flex align'>" +
    //                                    "<div class='fg1'>" +
    //                                    "     <a href='#!' class='f13px paddinglr5px waves-effect brds5px tg_on_off'>Reply <i class='on_drp_switch material-icons vam f13px'>expand_more</i></a>" +
    //                                    "  </div>" +
    //                                    "   <a href='#!' FeedID='" + FeedID + "' class='f13px paddinglr5px waves-effect brds5px MarkRead'>Mark as Read</a>" +
    //                                    "</div>" +
    //                                    "<div class='off_switch'>" +
    //                                    "   <div class='d-flex   alignv white  paddinglr10px upwardeffect'>" +
    //                                    "        <textarea class='materialize-textarea shadow_none border_none mzero ReplyInput' FeedID='" + FeedID + "'  placeholder='Reply'></textarea>" +
    //                                    "         <a href='#!' FeedID='" + FeedID + "' ParticipantTypeID='" + ParticipantTypeID + "' FeedChannelGroupID='" + feedchannelgroupid + "' SendToFeedChannelID='" + ChannelFeedChannelID + "' class='box35px mw35px point-flex circle brds5px ml8px waves-effect waves-light-white blue-text ReplyFromNotification'><i class='material-icons' aria-hidden='true'>send</i></a>" +
    //                                    "      </div>" +
    //                                    "   </div>" +
    //                                    "</div>");
    //                            }

    //                        }
    //                        else {
    //                            var User_FeedChannelID = $("#user_FeedChannelID").val();
    //                            var currentTime = GetTime();
    //                            //var FeedChannelID = message[2];
    //                            if (s.publisher == User_FeedChannelID) {

    //                                var name = $("#user_name").val();
    //                                if ($(".comp_msg[id='msgref_" + FeedID + "']").length > 0) {
    //                                    GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");
    //                                }
    //                                else {
    //                                    $("#AllMessages").append('<div class="comp_msg" id="msgref_' + FeedID + '"><div class="mymsg right-align"><div class="sender msg"> ' +
    //                                        '<div class="" feedid="' + FeedID + '">' +
    //                                        '<div class="chat_mymsg" feedbycontact_name="' + name + '" feedbyfeedchannelid="' + User_FeedChannelID + '" feedid=' + FeedID + '>' +
    //                                        messagevalue
    //                                        + '</div>' +
    //                                        '<div class="msg_status" feedid="' + FeedID + '">' +
    //                                        '<span starmsg="0" class="fa fa-star d-none-im"></span>' +
    //                                        '<span>' + currentTime + ' </span>' +
    //                                        '<span msgstatus="delivered"></span>' +
    //                                        '</div>' +
    //                                        '</div>' +
    //                                        '</div></div></div>');
    //                                }

    //                            }
    //                        }
    //                        $("#chat_notification").modal("open");
    //                        window.location.href = "intent://InComingMessageNotification#Intent;scheme=http;";
    //                    }
    //                }
    //            }

    //            if (s.channel != globalChannel && s.channel != ftpChannel && s.channel != SpinChannel) {
    //                clearTimeout(timeoutCache);
    //                var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
    //                if (s.publisher == FeedChannelID) {

    //                    $("#typingstatus").show();
    //                    $("#typingstatus").html("is typing...");
    //                }
    //                timeoutCache = setTimeout(hideTypingIndicator, 5000) // 10 seconds
    //                if (s.message === '0') {
    //                    hideTypingIndicator();
    //                }
    //            }

    //        },

    //    });
    //    function htmlForTextWithEmbeddedNewlines(text) {
    //        var htmls = [];
    //        var lines = text.split(/\n/);
    //        var tmpDiv = jQuery(document.createElement('div'));
    //        for (var i = 0; i < lines.length; i++) {
    //            htmls.push(tmpDiv.text(lines[i]).html());
    //        }
    //        return htmls.join("<br>");
    //    }

    //    input.addEventListener('keyup', function (e) {
    //        // Publish new PubNub message when return key is pressed.

    //        var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
    //        var isBlocked = $("#SendMessage").attr("isBlocked");
    //        var User_FeedChannelID = $("#user_FeedChannelID").val();
    //        //var FeedChannelID = $(this).attr("sendToFeedChannelID");
    //        var pubnubchannel = "";
    //        if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
    //            pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
    //        }
    //        else {
    //            pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
    //        }
    //        const inputHasText = input.value.length > 0;
    //        // Publish new PubNub signal: Typing Indicator ON (1) or OFF (2)
    //        if ((inputHasText && !isTyping) || (!inputHasText && isTyping)) {
    //            isTyping = !isTyping;
    //            if (isBlocked == "0") {
    //                pubnub.signal({
    //                    channel: pubnubchannel,
    //                    message: inputHasText ? '1' : '0'
    //                });
    //            }
    //        }

    //        var evt = e ? e : event;
    //        if ((evt.keyCode && evt.keyCode != 13) || evt.which != 13)
    //            return;
    //        var elm = evt.target ? evt.target : evt.srcElement;
    //        var lines = elm.value.split("\n");
    //        for (var i = 0; i < lines.length; i++)
    //            elm.value = lines.join("\n");
    //    });
    //}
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

    //add Media
    $(document).on("click", ".SetValueMedia", function () {
        var FeedID = $(this).attr("FeedID");
        var ListingId = $(this).attr("ListingId");
        $("#UploadJobPics").attr("FeedID", FeedID);
        $("#UploadJobPics").attr("ListingId", ListingId);
        $("#SendImages").attr("ListingId", ListingId);
        $("#PostSpinVideo").attr("ListingId", ListingId);
        var Mode = $(this).attr("Mode");
        $("#SendImages").attr("Mode", Mode);
    });
    $(document).on("change", "#UploadJobPics", function () {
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
        $("#SendImages").attr("UploadTo", "JobPhoto");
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
        var ListingID = "0";
        if (UploadTo == "JobAudio" || UploadTo == "JobPhoto") {
            //FeedID = $(this).attr("FeedID");
            FeedChannelID = User_FeedChannelID;
            TextMessage = "";
            FeedVisibilityID = "3";
            FeedByContactid = $("#customer_applicant").val();
            pubnubchannel = "";
            isPosted = "0";
            ListingID = $(this).attr("ListingId");
        }
        var isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);
        var isPosted = "1";
        if (UploadTo == "Story" || UploadTo == "StoryWithMusic") {
            FeedChannelID = User_FeedChannelID;
            TextMessage = "";
            FeedVisibilityID = "7";
            FeedByContactid = $("#customer_applicant").val();
            pubnubchannel = "";
            isPosted = "0";
        }


        crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "File", "0", ListingID, CustomListID, FeedID, isPosted);

        var url = uploadfiles(FeedID, FeedChannelID, "Image", pubnubchannel);
        crm_insert_feed_stories("Insert", FeedChannelID, FeedID, "72", "0");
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
        var Mode = $(this).attr("Mode");
        if (Mode=="JobProfile") {
            InsertCandidateMedia(FeedID);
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
        var ListingID = "0";
        //if (UploadTo == "Story") {
            FeedChannelID = User_FeedChannelID;
            TextMessage = "";
            FeedVisibilityID = "7";
            FeedByContactid = $("#customer_applicant").val();
            pubnubchannel = "";
            isPosted = "0";
            ListingID = $scope.ListingIDLogin;
        //}
        crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID,
            Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "File", "0", ListingID, CustomListID, FeedID, isPosted);

        //if (UploadTo == "Story") {
            crm_insert_feed_stories("Insert", FeedChannelID, FeedID, "72", "0");
        //}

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
                    fileUpload = $("#UploadJobPics").get(0);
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
                        if (uploadto == "JobAudio") {
                            var ListingId = $("#SendImages").attr("ListingId");
                            UploadAudioStory(FeedID, url, "0", ImageFileLength);
                            UpdateTheJobActivityDetails(FeedID, ListingId);
                        }
                        if (uploadto == "JobPhoto") {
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

        if (UploadTo == "Story") {
            //crm_insert_feed_stories("Insert", FeedChannelID, FeedID, "72", "0");
        }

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
                if (UploadTo == "Story") {
                    crm_insert_feed_stories("Insert", FeedChannelID, FeedID, "72", "0");
                }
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
        $("#SendImages").attr("UploadTo", "JobAudio");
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
        //var Mode = $(this).attr("Mode");
        //if (Mode == "Anthem") {
        //    $("#AddmusicMode").attr("Mode", "Anthem");
        //}
        //var FeedID = $(this).attr("FeedID");
        //$("#SendImages").attr("FeedID", FeedID);
        //var ListingId = $(this).attr("ListingId");
        //$("#SendImages").attr("ListingId", ListingId);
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
    //add media end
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
    //Share
    $(document).on("click", ".ShareJobs", function () {
        var FeedID = $(this).attr("FeedID");
        var ListingID = $(this).attr("ListingID");
        $(".ShareFeed").attr("FeedID", FeedID);
        $(".SelectSharePostToEntities").attr("ListingID", ListingID);
        $(".ShareJobsMoreOption").attr("href", "intent://ShareToAnother&https://www.grapevine.work/workplace/JobsPage?ListingID=" + ListingID + "&From=Share#Intent;scheme=https;");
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
        //GetAllSharePostToEntities(ParticipantTypeID, ParticipantName.trim(), From, FeedTypeID, "1", SearchString, "1", "20");
        e.stopImmediatePropagation();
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
        var TextMessage = "https://www.grapevine.work/workplace/JobsPage?ListingID=" + ListingID + "&From=Share";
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
    
});