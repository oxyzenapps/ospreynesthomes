var GetStories = 0;
app.controller("SingleStoryController", function ($scope, $http, $timeout, $filter, $compile) {

    $(document).on("click", ".get_UserSingleStories", function () {
        var ListingID = $(this).attr("ListingID");
        var FeedChannelID = $(this).attr("FeedChannelID");
        GetStories = 1;
        var SelfStories = $(this).attr("SelfStories");
        if (SelfStories == undefined) {
            SelfStories = "0";
        }
        var IgnoreHoursToKeepLive = $(this).attr("IgnoreHoursToKeepLive");
        if (IgnoreHoursToKeepLive == undefined) {
            IgnoreHoursToKeepLive = "0";
        }
        crm_get_Feed_Stories(SelfStories, "1", "0", IgnoreHoursToKeepLive, FeedChannelID, "40", ListingID, "0");
        setTimeout(function run() {
            if (GetStories == 1) {
                setTimeout(run, 1000);
            }
            else {
                basicModal($("#myuploadstoryslider_single"));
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
        }, 1000);

    });
    function crm_get_Feed_Stories(SelfStories, PageNo, SearchID, IgnoreHoursToKeepLive, FeedChannelID, PageSize, ListingID, ActivityID) {
        $http.get("/workplace/crm_get_Feed_Stories?SelfStories=" + SelfStories + "&PageNo=" + PageNo + "&SearchID=" + SearchID +
        "&IgnoreHoursToKeepLive=" + IgnoreHoursToKeepLive + "&FeedChannelID=" + FeedChannelID + "&PageSize=" + PageSize +
        "&ListingID=" + ListingID + "&ActivityID=" + ActivityID).then(function mySuccess(response) {
            GetStories = 0;
            $scope.User_single_Stories = $.parseJSON(response.data.ActionResult.result).table1;
            $scope.Stories_Single_SearchID = $.parseJSON(response.data.ActionResult.result).table2[0].searchid;
            if ($scope.User_single_Stories.length > 0) {
                setTimeout(function () {

                    $(".tabs").tabs();
                    dom_pxvalue();
                    screenlavel();
                }, 700);
            }

        });
    }
})