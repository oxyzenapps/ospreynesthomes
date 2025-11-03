
app.controller("ReviewPagePartial", function ($scope, $http, $timeout, $filter, $compile) {

    //rating
    $scope.Review = {};
    function crm_get_feedchannel_ratings(FeedChannelID) {
        var RatedByFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/crm_get_feedchannel_ratings?FeedChannelID=" + FeedChannelID + "&RatedByFeedChannelID=" + RatedByFeedChannelID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.data.ActionResult.result);
            $scope.RatingReview = obj.table[0];
        });
    }
    $(document).on("click", ".SetValueRecommend", function () {
        var Mode = $(this).attr("Mode");
        var pagename = $(this).attr("pagename");
        var PageLogo = $(this).attr("PageLogo");
        var CanEdit = $(this).attr("CanEdit");
        var FeedChannelID = $(this).attr("FeedChannelID");
        if (FeedChannelID) {
            $scope.Review.logo = PageLogo;
            $scope.Review.pagename = pagename;
            $scope.Review.isadmin = CanEdit;
            $scope.Review.FeedChannelID = FeedChannelID;
        }
        
        if (Mode == "Yes") {
            $(".SharePostRecommended").attr("TagTypeValueID", "365");
            $(".SharePostRecommended").attr("TagTypeValue", "recommends");
            $(".RecommendTextHeader").html("What do you recommend about ");
            $(".RecommendAlert").html("Thanks for Recommending " + pagename);
            $(".RecommendAlertline2").html("Your recommendation help friends discover places you love");
            $("#RecommendText").attr("placeholder", "What were some of the highlights at " + pagename + "?");
        }
        else {
            $(".SharePostRecommended").attr("TagTypeValueID", "366");
            $(".SharePostRecommended").attr("TagTypeValue", "doesn't recommend");
            $(".RecommendTextHeader").html("What don't you recommend about ");
            $("#RecommendText").attr("placeholder", "What are some ways to " + pagename + " could improve?");
            $(".RecommendAlert").html("Thanks for Your Feedback on " + pagename);
            $(".RecommendAlertline2").html("Your opinion helps Pages improve.");
        }
    });
    $(document).on("click", ".SharePostRecommended", function () {
        var TagTypeValueID = $(".SharePostRecommended").attr("TagTypeValueID");
        var TagTypeValue = $(".SharePostRecommended").attr("TagTypeValue");
        Post_FeedReview("1", TagTypeValueID, TagTypeValue, "Reviews");
    });
    function Post_FeedReview(isPost, TagTypeValueID, TagTypeValue, From) {
        var FeedID = "0";
        var FeedChannelID = $scope.Review.FeedChannelID;
        var ActivityID = 0;
        var WorkTeamID = 0;
        var FormatText = $("#RecommendText").val();
        var FeedObjectTypeID = "106";
        var FeedObjectFilePath = "";
        var FeedByID = "1";
        var FeedVisibilityID = "3";
        var ApplicationFeedEventType_ID = "1";
        var Target_ID = "1";
        var BOTID = "0";
        var FeedByContactid = $("#customer_applicant").val();
        var MemberContactID = "";
        var ObjectSourceID = $("#Post_Feed").attr("ObjectSourceID");
        if (ObjectSourceID == undefined) {
            ObjectSourceID = "";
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
        if (FeedID == "0") {
            FeedID = crm_Insert_Feed_Post_Reviews(FeedChannelID, WorkTeamID, FormatText, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID,
                FeedByContactid, MemberContactID, "Feelings", VisibilityExceptFriendList, VisibilitySpecificFriendList, CustomFriendListID, "0", Place, Latitude, Longitude,
                ObjectSourceID, ActivityID, "0", Place_ID, CheckInFlag, PlaceName, isPost, FeedID, LocationID, TagTypeValueID, TagTypeValue);
            if (From == "Reviews") {
                crm_get_feedchannel_ratings(FeedChannelID);
                //ReviewsFeeds(FeedChannelID, "1", "0");
            }
        }
    }
    var view_agent = "";
    function crm_Insert_Feed_Post_Reviews(FeedChannelID, WorkTeamID, FormatText, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, MemberContactID, Type, VisibilityExceptFriendList, VisibilitySpecificFriendList, CustomFriendListID, IsMessageFeed, Place, Latitude, Longitude, ObjectSourceID, ActivityID, ListingID, Place_ID, CheckInFlag, PlaceName, IsPosted, EditFeedID, LocationID, TagTypeValueID, TagTypeValue) {
        var FeedID = "";
        $.ajax({
            type: "GET",
            url: "/workplace/crm_Insert_Feed_Post",
            data: {
                FeedChannelID: FeedChannelID, WorkTeamID: WorkTeamID, FormatText: FormatText, FeedObjectTypeID: FeedObjectTypeID, FeedByID: FeedByID,
                FeedVisibilityID: FeedVisibilityID, ApplicationFeedEventType_ID: ApplicationFeedEventType_ID,
                Target_ID: Target_ID, BOTID: BOTID, FeedByContactid: FeedByContactid, MemberContactID: MemberContactID, Type: Type, VisibilityExceptFriendList: VisibilityExceptFriendList,
                VisibilitySpecificFriendList: VisibilitySpecificFriendList,
                CustomFriendListID: CustomFriendListID, IsMessageFeed: IsMessageFeed, IsPosted: IsPosted, ActivityID: ActivityID, ListingID: ListingID, FeedID: EditFeedID
            },
            async: false,
            success: function (response) {
                FeedID = response;
                InsertFeelingsReview(FeedID, "", "5", TagTypeValueID, TagTypeValue, FeedChannelID);
                var RatedByFeedChannelID = $("#user_FeedChannelID").val();
                var RatingValue = $(".RatingValuedis").html();
                if (RatingValue == undefined || RatingValue == "") {
                    RatingValue = $(".OverallStar:checked").length;
                }
                crm_insert_feedchannel_ratings(FeedChannelID, RatedByFeedChannelID, "0", RatingValue);
                //if (TagTypeValueID == "365") {
                //    crm_insert_feedchannel_ratings(FeedChannelID, RatedByFeedChannelID, "0", RatingValue);
                //}
                //else {
                //    crm_insert_feedchannel_ratings(FeedChannelID, RatedByFeedChannelID, "0", RatingValue);
                //}
                RatingCriteriaInsertion();
                UploadReviewsImages(FeedID);
                //recommends 365,doesn't recommend 366
                Crm_update_Feed_stringReview(FeedID);
            }

        });
        return FeedID;

    }
    function InsertFeelingsReview(FeedID, MemberContactID, TagTypeID, TagValueID, TagValue, FeedTagFeedChannelID) {
        $.ajax({
            type: "GET",
            url: "/workplace/Insert_CRM_FeedTags",
            data: { WebsiteID: "9", FeedID: FeedID, FeedTagTypeID: TagTypeID, FeedTagvalueID: TagValueID, FeedTagValue: TagValue, MemberContactID: MemberContactID, FeedTagFeedChannelID: FeedTagFeedChannelID },
            async: false,
            success: function (resposne) {

            }


        })
    }
    $(document).on("change", "#ReviewsImage", function () {
        var fileUpload = $("#ReviewsImage").get(0);
        var files = fileUpload.files;
        $(".ImagesReviewsDiv").each(function () {
            $(this).find(".PrevDiv").addClass("hide");
        });
        for (var i = 0; i < files.length; i++) {
            $(".ImagesReviewsDiv").append("<div class='col s4 paddinglr5px-im mb10px NewImages' Path='" + URL.createObjectURL(files[i]) + "'>" +
                "<img src='" + URL.createObjectURL(files[i]) + "' class='coversize grey lighten-3 w100 vam' dompx_prop='height' dompx_value='5'>" +
                "</div>");
        }
    });
    function crm_insert_feedchannel_ratings(FeedChannelID, RatedByFeedChannelID, RatingCriterionID, RatingValue) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feedchannel_ratings",
            data: { FeedChannelID: FeedChannelID, RatedByFeedChannelID: RatedByFeedChannelID, RatingCriterionID: RatingCriterionID, RatingValue: RatingValue },
            async: false,
            success: function (resposne) {

            }


        })
    }
    $(document).on("change", ".OverallStar", function () {
        $(this).prop("checked", true).attr("checked", "checked");
        $(this).closest(".cr_toggle").prevAll().find(".OverallStar").prop("checked", true).attr("checked", "checked");
        $(this).closest(".cr_toggle").nextAll().find(".OverallStar").prop("checked", false).removeAttr("checked");
    });
    $(document).on("change", ".CriterionStar", function () {
        $(this).prop("checked", true).attr("checked", "checked");
        $(this).closest(".cr_toggle").prevAll().find(".CriterionStar").prop("checked", true).attr("checked", "checked");
        $(this).closest(".cr_toggle").nextAll().find(".CriterionStar").prop("checked", false).removeAttr("checked");
        var Length = $(".CriterionStar:checked").length;
        var TotalLength = $scope.CriterionList.length;
        var Rating = parseInt(Length) / parseInt(TotalLength);
        $(".OverallStar").each(function () {
            $(this).prop("checked", false).removeAttr("checked");
        })
        if (parseFloat(Rating) < 1 || parseFloat(Rating) == 1) {
            $(".OverallStar[value='1']").prop("checked", true);
            $(".OverallStar[value='2']").prop("checked", true);
        }
        else if (parseFloat(Rating) > 1 && parseFloat(Rating) < 2) {
            $(".OverallStar[value='1']").prop("checked", true);
            $(".OverallStar[value='2']").prop("checked", true);
        }
        else if (parseFloat(Rating) > 2 && parseFloat(Rating) < 3) {
            $(".OverallStar[value='1']").prop("checked", true);
            $(".OverallStar[value='2']").prop("checked", true);
            $(".OverallStar[value='3']").prop("checked", true);
        }
        else if (parseFloat(Rating) > 3 && parseFloat(Rating) < 4) {
            $(".OverallStar[value='1']").prop("checked", true);
            $(".OverallStar[value='2']").prop("checked", true);
            $(".OverallStar[value='3']").prop("checked", true);
            $(".OverallStar[value='4']").prop("checked", true);
        }
        else if (parseFloat(Rating) > 4) {
            $(".OverallStar[value='1']").prop("checked", true);
            $(".OverallStar[value='2']").prop("checked", true);
            $(".OverallStar[value='3']").prop("checked", true);
            $(".OverallStar[value='4']").prop("checked", true);
            $(".OverallStar[value='5']").prop("checked", true);
        }
        $(".RatingValuedis").html(parseFloat(Rating));
    });
    function RatingCriteriaInsertion() {
        var FeedChannelID = $scope.Review.FeedChannelID;
        var RatedByFeedChannelID = $("#user_FeedChannelID").val();
        $(".CriteriaDiv").each(function () {
            var RatingCriterionID = $(this).attr("RatingCriterionID");
            var RatingValue = $(this).find(".CriterionStar:checked").length;
            crm_insert_feedchannel_ratings(FeedChannelID, RatedByFeedChannelID, RatingCriterionID, RatingValue);
        })

    }
    $(document).on("click", ".BindRating", function () {
        var FeedChannelID = $scope.Review.FeedChannelID;
        crm_get_feedchannel_ratingscriterion(FeedChannelID, "0")
    });

    function crm_get_feedchannel_ratingscriterion(FeedChannelID, RatingCriterionID) {
        $http.get("/workplace/crm_get_feedchannel_ratingscriterion?FeedChannelID=" + FeedChannelID + "&RatingCriterionID=" + RatingCriterionID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.CriterionList = Data.table;
        });
    }
    $(document).on("click", ".openAddRating", function () {
        $(".RatingCriterionShowHide").removeClass("hide");
    });
    $(document).on("click", ".SaveRatingCriterion", function () {
        var RatingCriterion = $("#RatingCriterion").val();
        var FeedChannelID = $scope.Review.FeedChannelID;
        $(".RatingCriterionShowHide").addClass("hide");
        if (RatingCriterion.trim() != "") {
            crm_insert_feedchannel_ratingscriterion(FeedChannelID, RatingCriterion);
        }
    });
    function crm_insert_feedchannel_ratingscriterion(FeedChannelID, RatingCriterion) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feedchannel_ratingscriterion",
            data: { FeedChannelID: FeedChannelID, RatingCriterion: RatingCriterion },
            async: false,
            success: function (resposne) {
                //GetRatingCriterion(FeedChannelID);
                crm_get_feedchannel_ratingscriterion(FeedChannelID, "0");
            }
        })
    }
    function UploadReviewsImages(FeedID) {
        var fileUpload = $("#ReviewsImage").get(0);
        var files = fileUpload.files;
        var fileData = new FormData();
        for (var i = 0; i < files.length; i++) {
            fileData.append(files[i].name, files[i]);
        }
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
                    var url = response[i].FileUrl;
                    var duration = "0.0";
                    var ImageFileLength = response[i].ImageFileLength;
                    var FeedObjectTypeID = response[i].FeedObjectTypeID;
                    var ObjectID = get_sequence_FeedID(3);
                    crm_insert_feed_objects(FeedID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "", ImageFileLength, "2", duration, "0", "", "", ObjectID);
                });
                Crm_update_Feed_stringReview(FeedID);
            }
        });
    }
    function Crm_update_Feed_stringReview(FeedID) {
        $.ajax({
            type: "GET",
            url: "/workplace/Crm_update_Feed_stringReview",
            data: { FeedID: FeedID },
            async: false,
            success: function (response) {
                $("#Post_Feed").attr("btnType", "posted");
            }
        })
    }
    //Rating end
});