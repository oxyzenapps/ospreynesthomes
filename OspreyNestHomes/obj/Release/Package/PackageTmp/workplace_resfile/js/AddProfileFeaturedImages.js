
app.controller("AddProfileFeaturedImages", function ($scope, $http, $timeout, $filter, $compile, $rootScope) {

    function urlParam(name) {
        var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
        if (results == null) {
            return null;
        }
        else {
            return decodeURI(results[1]) || 0;
        }
    }

    
    //----------------------BindFeaturedSetList---------------------------
    BindFeaturedSetList();

    

    function BindFeaturedSetList() {
        var ActionType = "Get Featured Set";
        var FeedChannelID = urlParam('FeedChannelID');

        var OldFeaturedSetTitle = "";
        var FeaturedSetTitle = "";
        var ObjectID = "";


        var Contact_ID = $("#customer_applicant").val();
        var urlParam_Contact_ID = urlParam('Contact_ID');
        if (Contact_ID != "" && Contact_ID != null && Contact_ID != undefined) {
            if (Contact_ID == urlParam_Contact_ID) {
                $scope.Mode = "Edit";
            }
            else {
                $scope.Mode = "Display";
            }
        }
        else {
            $scope.Mode = "";
        }

        var url = window.location.href.toLowerCase();

        if (url.indexOf("edit_user_profile") > -1) {
            $scope.FromPage = "Edit_User_Profile";
        }
        else {
            $scope.FromPage = "User_Profile";
        }
        
        
        $http.get("/workplace/GetContact_Fetured_Images?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID + "&OldFeaturedSetTitle=" + OldFeaturedSetTitle + "&FeaturedSetTitle=" + FeaturedSetTitle + "&ObjectID=" + ObjectID).then(
            function mySuccess(response) {
                $scope.BindFeaturedSetList = $.parseJSON(response.data.ActionResult.result);
                setTimeout(dom_pxvalue, 1000);
            });

    }
  //----------------------BindFeaturedSetList---------------------------

    $scope.GetFeaturedImagesStory = function (FeaturedSetTitle) {
        var ActionType = "get";
        var ObjectID = "";
        var CoveredImagePath = "";
        $scope.FeaturedImagesStoriesTitle = FeaturedSetTitle;

        var FeedChannelID = urlParam("FeedChannelID");

        $http.get("/workplace/GetContact_Fetured_Images?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID + "&OldFeaturedSetTitle=" + FeaturedSetTitle + "&FeaturedSetTitle=" + FeaturedSetTitle + "&ObjectID=" + ObjectID).then(
            function mySuccess(response) {
                $scope.FeaturedImagesStoriesSlider = $.parseJSON(response.data.ActionResult.result);

            });

    }

    //----------------------featured images----------
    

    $scope.BindAlbumListFeaturedPage = function (type) {
        var FeedChannelID = urlParam("FeedChannelID");
        $scope.User_single_Stories = null;
        $scope.User_feed_photoandAlbum = null;
        if (type == "new") {
            $scope.chkfeaturedimageslist = null;
            $("#FeaturedSetTitle").val("");
            $(".SaveFeaturedSetImages").removeClass("disablestylebtn");

            $("#Featured_delete_bottom_popup").attr("ObjectID", "");
            $("#Featured_delete_bottom_popup").attr("FeaturedSetTitle", "");
            $("#Featured_delete_bottom_popup").attr("CoveredImagePath", "");
        }
        else if (type == "new") {
            $(".SaveFeaturedSetImages").addClass("disablestylebtn");
        }



        crm_get_Feed_StoriesProfile("1", "1", "0", "1", FeedChannelID, 50, "0", "0");
        crm_get_feed_photoandAlbum(FeedChannelID, "0", "", "2", "", "1", "1", "50");

    }

    function crm_get_Feed_StoriesProfile(SelfStories, PageNo, SearchID, IgnoreHoursToKeepLive, FeedChannelID, PageSize, ListingID, ActivityID) {
        $http.get("/workplace/crm_get_Feed_Stories_new?SelfStories=" + SelfStories + "&PageNo=" + PageNo + "&SearchID=" + SearchID +
            "&IgnoreHoursToKeepLive=" + IgnoreHoursToKeepLive + "&FeedChannelID=" + FeedChannelID + "&PageSize=" + PageSize +
            "&ListingID=" + ListingID + "&ActivityID=" + ActivityID).then(function mySuccess(response) {

                $scope.User_single_Stories = $.parseJSON(response.data.ActionResult.result).table1;

            });
    }

    function crm_get_feed_photoandAlbum(FeedChannelID, AlbumID, Uploads, AlbumMode, AlbumName, AlbumTypeID, PageID, PageSize) {
        $http.get("/workplace/GetAllAlbums?FeedChannelID=" + FeedChannelID + "&AlbumID=" + AlbumID + "&Uploads=" + Uploads +
            "&AlbumMode=" + AlbumMode + "&AlbumName=" + AlbumName + "&AlbumTypeID=" + AlbumTypeID + "&PageID=" + PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
                console.log(response);
                $scope.User_feed_photoandAlbum = response.data._AllPhotosAndUploads;

            });
    }

    $scope.AddFeaturedCollection_page = function () {
        var selectedfeaturedimages = [];
        var selectedfeaturedcoverimage = [];
        $scope.chkfeaturedimageslist = null;

        var SaveFeaturedSetImagesMode = $(".SaveFeaturedSetImages").attr("mode");

        $('.chkfeaturedimages').each(function (i) {
            if ($(this).is(":checked")) {
                var ObjectId = $(this).attr("objectid");
                var ImageSrc = $(this).attr("imagesrc");


                selectedfeaturedimages.push(
                    {
                        objectid: ObjectId,
                        imagepath: ImageSrc
                    })
            }
        })

        if (selectedfeaturedimages.length > 0) {
            selectedfeaturedcoverimage.push(
                {
                    ObjectId: selectedfeaturedimages[0].objectid,
                    ImageSrc: selectedfeaturedimages[0].imagepath,
                    Title: ""
                })
        }
        $scope.chkfeaturedcoverimage = selectedfeaturedcoverimage;



        $('.finalchkfeaturedimages').each(function (i) {
            if ($(this).is(":checked")) {
                var ObjectId = $(this).attr("objectid");
                var ImageSrc = $(this).attr("imagesrc");


                selectedfeaturedimages.push(
                    {
                        objectid: ObjectId,
                        imagepath: ImageSrc
                    })
            }
        })


        if (SaveFeaturedSetImagesMode == "Edit") {

        }
        else {
            $("#FeaturedSetTitle").val("");
        }

        $scope.chkfeaturedimageslist = selectedfeaturedimages;
        $("#AddtoFeatured_page").modal("close");

    }

    $scope.chkfeaturedimages = function () {
        if ($('.chkfeaturedimages:checked').length > 0) {
            $(".AddFeaturedCollection_pageNext").removeClass("disablestylebtn");
        }
        else {
            $(".AddFeaturedCollection_pageNext").addClass("disablestylebtn");
        }
    }


    $scope.SaveFeaturedSetImages = function () {
        var FeaturedSetTitle = $("#FeaturedSetTitle").val();
        var FeaturedActionType = "Insert Featured Set";
        var ObjectID = $(".finalchkfeaturedcoverimages").attr("objectid");

        if (FeaturedSetTitle == "" || FeaturedSetTitle == undefined || FeaturedSetTitle == null) {
            M.toast({ html: "Enter Title" }, 1000);
            return false;
        }
        else {

            SaveFeaturedSetImagesTitle(FeaturedActionType, FeaturedSetTitle, FeaturedSetTitle, ObjectID)

            $('.finalchkfeaturedimages').each(function (i) {
                var ActionType = "insert";
                var ObjectId = $(this).attr("objectid");
                var ImageSrc = $(this).attr("imagesrc");
                if ($(this).is(":checked")) {


                    SaveFeaturedSetImagesTitle(ActionType, FeaturedSetTitle, FeaturedSetTitle, ObjectId)
                }
                else {
                    SaveFeaturedSetImagesTitle("Delete", FeaturedSetTitle, FeaturedSetTitle, ObjectId)
                }
            })

            //--------to update featured coverimage path------------

            
            //--------to update featured coverimage path------------

            setTimeout(function () {

                var FeaturedCoverObjectId = $('.finalchkfeaturedcoverimages').attr("objectid");
                SaveFeaturedSetImagesTitle(FeaturedActionType, FeaturedSetTitle, FeaturedSetTitle, FeaturedCoverObjectId)

                M.toast({ html: "Featured Collection Created" }, 1000);
                $("#EditFeaturedCollection_page").modal("close");
                $("#AddtoFeatured_page").modal("close");
                $("#FeaturedSetTitle").val("");
                $scope.chkfeaturedimageslist = null;
                $scope.chkfeaturedcoverimage = null;
                $("#FeaturedSetTitle").val("");
                $(".SaveFeaturedSetImages").attr("mode", "");
                
                BindFeaturedSetList();

            }, 500);
        }
    }

    function SaveFeaturedSetImagesTitle(ActionType, OldFeaturedSetTitle, FeaturedSetTitle, ObjectID) {

        var FeedChannelID = urlParam("FeedChannelID");

        $http.get("/workplace/Save_Contact_Fetured_Images?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID + "&OldFeaturedSetTitle=" + OldFeaturedSetTitle + "&FeaturedSetTitle=" + FeaturedSetTitle + "&ObjectID=" + ObjectID).then(
            function mySuccess(response) {

            });
    }

    $scope.GetFeaturedSetTitle = function (objectid, FeaturedSetTitle, CoveredImagePath) {

        $("#Featured_delete_bottom_popup").attr("ObjectID", objectid);
        $("#Featured_delete_bottom_popup").attr("FeaturedSetTitle", FeaturedSetTitle);
        $("#Featured_delete_bottom_popup").attr("CoveredImagePath", CoveredImagePath);

        $(".SaveFeaturedSetImages").removeClass("disablestylebtn");
    }

    $scope.DeleteFeaturedSet = function () {
        var FeaturedSetTitle = $("#Featured_delete_bottom_popup").attr("FeaturedSetTitle");
        var ActionType = "Delete Featured Set";

        var r = confirm("Do you want to delete featured collection?");
        if (r == true) {

        }

        else {
            return false;
        }

        SaveFeaturedSetImagesTitle(ActionType, FeaturedSetTitle, FeaturedSetTitle, "");
        setTimeout(function () {
            M.toast({ html: "Featured Collection Deleted" }, 1000);
            $("#Featured_delete_bottom_popup").modal("close");
            BindFeaturedSetList();
        }, 500);

    }

    function GetContact_Fetured_Images(ActionType, OldFeaturedSetTitle, FeaturedSetTitle, ObjectID) {

        var FeedChannelID = urlParam("FeedChannelID");

        $http.get("/workplace/GetContact_Fetured_Images?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID + "&OldFeaturedSetTitle=" + OldFeaturedSetTitle + "&FeaturedSetTitle=" + FeaturedSetTitle + "&ObjectID=" + ObjectID).then(
            function mySuccess(response) {
                $scope.chkfeaturedimageslist = $.parseJSON(response.data.ActionResult.result);

            });
    }


    $scope.EditFeaturedSet = function () {
        var selectedfeaturedcoverimage = [];
        var ActionType = "get";
        var objectid = $("#Featured_delete_bottom_popup").attr("ObjectID");
        var FeaturedSetTitle = $("#Featured_delete_bottom_popup").attr("FeaturedSetTitle");
        var CoveredImagePath = $("#Featured_delete_bottom_popup").attr("CoveredImagePath");
        $(".SaveFeaturedSetImages").attr("mode", "Edit");

        selectedfeaturedcoverimage.push(
            {
                ObjectId: objectid,
                ImageSrc: CoveredImagePath,
                Title: FeaturedSetTitle
            })


        GetContact_Fetured_Images(ActionType, FeaturedSetTitle, "", "")
        $scope.chkfeaturedcoverimage = selectedfeaturedcoverimage;
        $("#FeaturedSetTitle").val(FeaturedSetTitle);
        $("#Featured_delete_bottom_popup").modal("close");
    }


    $scope.setchkfeaturedcoverimages = function (objectid, imagesrc, FeaturedSetTitle) {
        var selectedfeaturedcoverimage = [];

        $(".setchkfeaturedcoverimages").not(this).prop('checked', false);
        $(this).prop('checked', true);

        selectedfeaturedcoverimage.push(
            {
                ObjectId: objectid,
                ImageSrc: imagesrc,
                Title: FeaturedSetTitle
            })
        $scope.chkfeaturedcoverimage = selectedfeaturedcoverimage;

        $("#FeaturedSetTitle").val(FeaturedSetTitle);
    }


    $scope.finalchkfeaturedimages = function () {
        var FeaturedSetTitle = $("#Featured_delete_bottom_popup").attr("FeaturedSetTitle");
        var selectedfeaturedimages = [];
        var selectedfeaturedcoverimage = [];

        $('.finalchkfeaturedimages').each(function (i) {
            if ($(this).is(":checked")) {
                var ObjectId = $(this).attr("objectid");
                var ImageSrc = $(this).attr("imagesrc");


                selectedfeaturedimages.push(
                    {
                        objectid: ObjectId,
                        imagepath: ImageSrc
                    })
            }
        })

        if (selectedfeaturedimages.length > 0) {
            $(".SaveFeaturedSetImages").removeClass("disablestylebtn");
            selectedfeaturedcoverimage.push(
                {
                    ObjectId: selectedfeaturedimages[0].objectid,
                    ImageSrc: selectedfeaturedimages[0].imagepath,
                    Title: FeaturedSetTitle
                })
        }
        else {
            $(".SaveFeaturedSetImages").addClass("disablestylebtn");
        }
        $scope.chkfeaturedcoverimage = selectedfeaturedcoverimage;
        $("#FeaturedSetTitle").val(FeaturedSetTitle);
    }

    $scope.finalchkfeaturedcoverimages = function () {
        var selectedfeaturedimages = [];
        $('.finalchkfeaturedimages').each(function (i) {
            if ($(this).is(":checked")) {
                var ObjectId = $(this).attr("objectid");
                var ImageSrc = $(this).attr("imagesrc");


                selectedfeaturedimages.push(
                    {
                        objectid: ObjectId,
                        imagepath: ImageSrc
                    })
            }
        })
        $scope.chkfeaturedimageslist = selectedfeaturedimages;
    }




    //----------------------featured images----------

});