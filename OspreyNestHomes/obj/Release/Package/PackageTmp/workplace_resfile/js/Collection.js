var CollectionMode = "";
    $(document).on("click", ".OpenCollection", function () {
        CollectionMode = $(this).attr("Mode");
    });
app.controller("CollectionPartial", function ($scope, $http, $timeout, $filter, $compile, $rootScope) {
    $rootScope.Collection = {};
    //1.$scope.CollectionFeedChannelID = "0";
    //2.$scope.CollectionMode = "";
    //3.OpenCollection Class

    //List Req Function in Parent Page
    //1.$rootScope.SearchFriendsPartial
    //2.GetAllAlbums

    //$scope.AddToCollection = function (FeedID, FeedChannelID, AlbumTypeID, Mode) {
    //    $rootScope.CollectionFeedID = FeedID;
    //    $rootScope.CollectionFeedChannelID = FeedChannelID;
    //    $rootScope.CollectionMode = Mode;
    //    $rootScope.AlbumTypeID = AlbumTypeID;
    //    crm_get_feed_album_types(AlbumTypeID);
    //    $("#selected_item_move").modal("open");
    //    $("#selected_item_move").attr("SaveItem", "Add");
    //    $("#saveditem_recnet_more_option").attr("FeedID", FeedID);
    //    $rootScope.GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10", "", "0");
    //}
    $(document).on("click", ".GetAllContributors", function () {
        $rootScope.SearchFriendsPartial("", "0", "0", "1", "20");
    });
    $(document).on("change", ".Collection", function () {
        var value = $(".Collection:checked").attr("value");
        if (value == "11") {
            $rootScope.SearchFriendsPartial("", "0", "0", "1", "20");
            $("#ContributorsDiv").removeClass("disabled");
        }
        else {
            $("#ContributorsDiv").addClass("disabled");
        }
    });
    $(document).on("change", ".PlaylistPrivacy", function () {
        var value = $(".PlaylistPrivacy:checked").attr("value");
        if (value == "11") {
            $rootScope.SearchFriendsPartial("", "0", "0", "1", "20");
            $("#ContributorsPrivacyDiv").removeClass("disabled");
        }
        else {
            $("#ContributorsPrivacyDiv").addClass("disabled");
        }
    });
    $(document).on("click", ".SetContributors", function () {
        $("#SelectedContributors").html("");
        $(".ContributorsFriendsSaved:checked").each(function () {
            $("#SelectedContributors").append("<div class='paddding5px12px modal-trigger d-flex alignv SelectedContributorsValue' FriendFeedChannelID='" + $(this).attr("FriendFeedChannelID") + "'>" +
                "<a href='#!' class='d-flex alignv fg1'>" +
                "<img src='" + $(this).attr("Profile_Pic") + "' height='30' class='vam circle mr8px'>" +
                "<div class='fg1'>" +
                "<div class='c_black f17px bold'>" + $(this).attr("Profile_Name") + "</div>" +
                "</div>" +
                "</a>" +
                "<a href='#!' class='btn-small brds5px btn_smt blue waves-effect lighten-5 bold blue-text ml5px'>Remove</a>" +
                "</div >")
        })
    });

    $(document).on("click", ".CreateCollection", function () {
        var AlbumID = $(this).attr("AlbumID");
        var AlbumName = $("#CollectionName").val();
        var FeedChannelID = $("#user_FeedChannelID").val();
        var VisibilityID = "3";
        if (AlbumID != "0") {
            AlbumName = $("#UpdateCollectionName").val();
            VisibilityID = $(this).attr("VisibilityID");
        }
        var AlbumTypeID = $rootScope.AlbumTypeID;
        if (!AlbumTypeID) {
            VisibilityID = "7";
            AlbumTypeID = $("#post_saved_to").attr("AlbumTypeID");
            if (!AlbumTypeID) {
                AlbumTypeID = "2";
            }
        }
        if (!VisibilityID) {
            VisibilityID = "7";
        }
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_New_Album",
            data: {
                FeedChannelID: FeedChannelID, AlbumID: AlbumID, AlbumName: AlbumName, AlbumDescription: "", AlbumObjectTypeID: "0", AlbumVisibilityID: VisibilityID,
                CustomFriendListID: "0", VisibilityExceptFriendList: "", VisibilitySpecificFriendList: "", AlbumTypeID: AlbumTypeID
            },
            async: false,
            success: function (response) {
                if (AlbumID == "0") {
                    $rootScope.GetAllAlbums("0", "0", "1", "", "0", AlbumTypeID);
                }
                else {
                    $rootScope.GetAllAlbums(AlbumID, "0", "4", "", "0", AlbumTypeID);
                }
            }
        });
    });
    $(document).on("click", ".CreateCollectionSaved", function () {
        var AlbumID = $(this).attr("AlbumID");
        var FeedChannelID = $rootScope.CollectionFeedChannelID;
        if (!FeedChannelID) {
            FeedChannelID = $("#user_FeedChannelID").val();
        }
        var AlbumTypeID = $rootScope.AlbumTypeID;
        if (!AlbumTypeID) {
            M.toast({ html: "Album Type error 1." }, 1000);
            return false;
        }
        //var CreateMode = $(this).attr("CreateMode");
        //var AlbumTypeID = $(this).attr("AlbumTypeID");
        //if (AlbumTypeID == undefined) {
        //    AlbumTypeID = "2";
        //}
        //if (CreateMode == "Home") {
        //    FeedChannelID = $("#user_FeedChannelID").val();
        //}
        //else if (CreateMode == "Page") {
        //    FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
        //}
        //if (CollectionMode == "HomeMusic") {
        //    var PageID = $("#SearchMusicText").attr("FeedChannelPageTypeID");
        //    FeedChannelID = $("#user_FeedChannelID").val();
        //    if (PageID == "14") {
        //        AlbumTypeID = "6";
        //    }
        //    else {
        //        AlbumTypeID = "4";
        //    }
        //}
        var AlbumName = $("#CollectionSavedName").val();
        if (AlbumName == "") {
            M.toast({ html: "Ener Album Name." }, 1000);
            return false;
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
                $rootScope.GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "20", "", "1", "1");
                $("#collection_create_new").modal("close");
            }
        });
    });
    $(document).on("click", "#CreateAlbum", function () {
        var AlbumID = "0";
        var Mode = $(this).attr("Mode");
        if (Mode == "Edit") {
            AlbumID = $(this).attr("AlbumID");
        }
        var FeedChannelID = $rootScope.CollectionFeedChannelID;
        if (!FeedChannelID) {
            FeedChannelID = $("#user_FeedChannelID").val();
        }
        var AlbumName = $("#AlbumName").val();
        var AlbumDescription = $("#AlbumDescription").val();
        var FeedVisibilityID = $(".ShareGroupPrivacyType:checked").val();
        var AddContributorsbtn = $("#AddContributors").prop("checked");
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
        });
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
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_New_Album",
            data: {
                FeedChannelID: FeedChannelID, AlbumID: AlbumID, AlbumName: AlbumName, AlbumDescription: AlbumDescription, AlbumObjectTypeID: "5", AlbumVisibilityID: FeedVisibilityID,
                CustomFriendListID: CustomFriendListID, VisibilityExceptFriendList: VisibilityExceptFriendList, VisibilitySpecificFriendList: VisibilitySpecificFriendList, AlbumTypeID: "1"
            },
            async: false,
            success: function (response) {
                $scope.AlbumName = AlbumName;
                if (FriendFeedChannelID != "") {
                    AddContributors(FeedChannelID, FriendFeedChannelID, FeedVisibilityID, response);
                }
                $rootScope.GetAllAlbums("0", "0", "1", "", "0", "1");
                $(".GroupPrivacyType").attr("checked", false);
                $(".GroupPrivacyType").prop("checked", false);
                $(".GroupPrivacyType[value='4']").attr("checked", true);
                $("#postfeed_album_create_design").modal("close");
                $("#postfeed_album_create").modal("close");
            }
        });
    });
    $(document).on("click", ".DeleteAlbum", function (e) {
        var AlbumID = $(this).attr("AlbumID");
        var AlbumName = $(this).attr("AlbumName");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var FeedChannelID = $rootScope.CollectionFeedChannelID;
        if (!FeedChannelID) {
            FeedChannelID = $("#user_FeedChannelID").val();
        }
        $.ajax({
            type: "GET",
            url: "/workplace/crm_delete_Feed_Album",
            data: { LoginFeedChannelID: LoginFeedChannelID, AlbumID: AlbumID, AlbumName: AlbumName, AlbumTypeID: "1", FeedChannelID: FeedChannelID },
            async: false,
            success: function (response) {
                $("#upload_albums_tab_viewscreen").modal("close");
                $rootScope.GetAllAlbums("0", "0", "1", "", FeedChannelID, "1");
            }
        });
    });

    $(document).on("click", ".SavePostOnCollection", function () {
        var PageName = $(this).attr("PageName");
        var AlbumID = $(this).attr("AlbumID");
        var PrevAlbumID = $(this).attr("PrevAlbumID");
        var EventFeedChannelID = $(this).attr("FeedChannelID");
        var ActivityID = $(this).attr("ActivityID");
        var FeedChannelID = $rootScope.CollectionFeedChannelID;
        if (!FeedChannelID) {
            FeedChannelID = $("#user_FeedChannelID").val();
        }
        //var CreateMode = $(".CreateCollectionSaved").attr("CreateMode");
        //if (CreateMode == "Page") {
        //    FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
        //}
        var ContributorFeedChannelID = $rootScope.ContributorFeedChannelID;
        if (!ContributorFeedChannelID) {
            ContributorFeedChannelID = "";
        }
        var FeedID = $rootScope.CollectionFeedID;
        if (!FeedID) {
            FeedID = $("#saveditem_recnet_more_option").attr("FeedID");
        }
        var Mode = $("#selected_item_move").attr("SaveItem");
        if (Mode == "Move") {
            if (PageName == "EventSinglePage") {
                InsertFeedInCollection(EventFeedChannelID, AlbumID, $(this).attr("FeedID"), "Move", PageName, PrevAlbumID, ContributorFeedChannelID);
            }
            else {
                PrevAlbumID = $(".SingleAlbumDetail").attr("AlbumID");
                $(".SelectItemtoRemove:checked").each(function () {
                    InsertFeedInCollection(FeedChannelID, AlbumID, $(this).attr("FeedID"), "Move", PageName, PrevAlbumID, ContributorFeedChannelID);
                });
            }
        }
        else {
            if ($rootScope.CollectionMode == "AgencyProjColl") {
                $("#WrapProjects").find(".ProjectDet").each(function () {
                    var FeedIds = $(this).attr("FeedID");
                    InsertFeedInCollection(FeedChannelID, AlbumID, FeedIds, "Add", PageName, PrevAlbumID);
                });
            }
            else {
                InsertFeedInCollection(FeedChannelID, AlbumID, FeedID, "Add", PageName, PrevAlbumID);
            }
        }
        if (PageName == "EventSinglePage") {
            crm_get_feed_storage_files(EventFeedChannelID, ActivityID, "3", "0", "0", "0", "1", "10");
        }
        else {
            var AlbumTypeID = "2";
            if (CollectionMode == "HomeMusic") {
                var PageID = $("#SearchMusicText").attr("FeedChannelPageTypeID");
                if (PageID == "14") {
                    AlbumTypeID = "6";
                }
                else {
                    AlbumTypeID = "4";
                }
            }
            $rootScope.GetAllAlbums(PrevAlbumID, "0", "4", "", FeedChannelID, AlbumTypeID, "1", "10", "", "0");
        }
        if (Mode == "Move") {
            M.toast({ html: "Posts are moved." }, 1000);
        }
        else {
            M.toast({ html: "Posts are added." }, 1000);
        }
    });

    $(document).on("click", ".AddContributorsToCollection", function () {
        var FeedChannelID = $("#user_FeedChannelID").val();
        var AlbumID = $(".AddOptionsOfCollection").attr("AlbumID");
        var obj = $filter('filter')($scope.usersallfriends, { status: 1 });
        $.each(obj, function (i) {
            var FriendFeedChannelID = obj[i].FeedChannel_ID;
            AddContributors(FeedChannelID, FriendFeedChannelID, "4", AlbumID);
        });
    })

    $(document).on("click", ".RemoveItemFromCollection", function () {
        var FeedID = $rootScope.CollectionFeedID;
        if (!FeedID) {
            FeedID = $("#saveditem_recnet_more_option").attr("FeedID");
        }
        var PrevAlbumID = $("#saveditem_recnet_more_option").attr("AlbumID");
        var FeedChannelID = $rootScope.CollectionFeedChannelID;
        if (!FeedChannelID) {
            FeedChannelID = $("#user_FeedChannelID").val();
        }
        var ContributorFeedChannelID = $rootScope.ContributorFeedChannelID;
        if (!ContributorFeedChannelID) {
            ContributorFeedChannelID = "0";
        }
        //var FeedChannelID = $("#user_FeedChannelID").val();
        //var CreateMode = $(".CreateCollectionSaved").attr("CreateMode");
        //if (CreateMode == "Page") {
        //    FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
        //}
        InsertFeedInCollection(FeedChannelID, PrevAlbumID, FeedID, "Delete", "", "0", ContributorFeedChannelID);
        M.toast({ html: "Posts are deleted." }, 1000);
    })
    $(document).on("click", ".DeletePostFromCollection", function () {
        var PrevAlbumID = $(".SingleAlbumDetail").attr("AlbumID");
        var FeedChannelID = $rootScope.CollectionFeedChannelID;
        if (!FeedChannelID) {
            FeedChannelID = $("#user_FeedChannelID").val();
        }
        //var FeedChannelID = $("#user_FeedChannelID").val();
        //var CreateMode = $(".CreateCollectionSaved").attr("CreateMode");
        //if (CreateMode == "Page") {
        //    FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
        //}
        $(".SelectItemtoRemove:checked").each(function () {
            InsertFeedInCollection(FeedChannelID, PrevAlbumID, $(this).attr("FeedID"), "Delete", "", "0");
        });
        M.toast({ html: "Posts are deleted." }, 1000);
    })
    $(document).on("click", ".ManagePlaylist", function () {
        var AlbumID = $(this).attr("AlbumID");
        $(".SavePrivacyContributors").attr("AlbumID", AlbumID);
        var AlbumName = $(this).attr("AlbumName");
        $(".SavePrivacyContributors").attr("AlbumName", AlbumName);

        $(".DeletePostFromCollection").attr("DeleteMode", "Home");
        var FeedChannelID = $("#user_FeedChannelID").val();
        var AlbumTypeID = $rootScope.AlbumTypeID;
        if (!AlbumTypeID) {
            M.toast({ html: "Album Type error 2." }, 1000);
            return false;
        }
        //var FeedChannelID = $("#user_FeedChannelID").val();
        //var AlbumTypeID = "2";
        //if (CollectionMode == "HomeMusic") {
        //    var PageID = $("#SearchMusicText").attr("FeedChannelPageTypeID");
        //    if (PageID == "14") {
        //        AlbumTypeID = "6";
        //    }
        //    else {
        //        AlbumTypeID = "4";
        //    }
        //}
        $rootScope.GetAllAlbums(AlbumID, "0", "4", "", FeedChannelID, AlbumTypeID, "1", "20", "", "", "", "0");
    });
    $(document).on("click", ".SavePrivacyContributors", function () {
        var AlbumID = $(".SavePrivacyContributors").attr("AlbumID");
        var AlbumName = $(".SavePrivacyContributors").attr("AlbumName");
        var FeedChannelID = $("#user_FeedChannelID").val();
        var AlbumTypeID = $rootScope.AlbumTypeID;
        if (!AlbumTypeID) {
            M.toast({ html: "Album Type error 2." }, 1000);
            return false;
        }
        //var FeedChannelID = $("#user_FeedChannelID").val();
        var AlbumVisibilityID = $(".PlaylistPrivacy:checked").attr("value");
        //var AlbumTypeID = "2";
        //if (CollectionMode == "HomeMusic") {
        //    var PageID = $("#SearchMusicText").attr("FeedChannelPageTypeID");
        //    if (PageID == "14") {
        //        AlbumTypeID = "6";
        //    }
        //    else {
        //        AlbumTypeID = "4";
        //    }
        //}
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
            data: {
                FeedChannelID: FeedChannelID, AlbumID: AlbumID, AlbumName: AlbumName, AlbumDescription: "", AlbumObjectTypeID: "0", AlbumVisibilityID: AlbumVisibilityID,
                CustomFriendListID: "", VisibilityExceptFriendList: "", VisibilitySpecificFriendList: "", AlbumTypeID: AlbumTypeID
            },
            async: false,
            success: function (response) {
                if (ContributorFeedChannelID != "") {
                    AddContributors(FeedChannelID, ContributorFeedChannelID, AlbumVisibilityID, AlbumID);
                }
            }
        });
    });
    $(document).on("click", ".DeleteCollection", function () {
        //var FeedChannelID = $("#user_FeedChannelID").val();
        var AlbumID = $(this).attr("AlbumID");
        var AlbumName = $(this).attr("AlbumName");
        //var AlbumTypeID = $(this).attr("AlbumTypeID");
        //var CreateMode = $(".CreateCollectionSaved").attr("CreateMode");
        //if (CreateMode == "Page") {
        //    FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
        //}
        var FeedChannelID = $rootScope.CollectionFeedChannelID;
        if (!FeedChannelID) {
            FeedChannelID = $("#user_FeedChannelID").val();
        }
        var AlbumTypeID = $rootScope.AlbumTypeID;
        if (!AlbumTypeID) {
            M.toast({ html: "Album Type error 3." }, 1000);
            return false;
        }
        $.ajax({
            type: "GET",
            url: "/workplace/crm_delete_Feed_Album",
            data: { LoginFeedChannelID: FeedChannelID, AlbumID: AlbumID, AlbumName: AlbumName, AlbumTypeID: AlbumTypeID, FeedChannelID: FeedChannelID },
            async: false,
            success: function (response) {
                //var CreateMode = $(".CreateCollectionSaved").attr("CreateMode");
                //if (CreateMode == "Page") {
                //    FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
                //}
                if (CollectionMode == "HomeMusic") {
                    $rootScope.GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "20", "", "1", "1");
                }
                else {
                    $rootScope.GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID);
                }
                $("#delete_collection,#managecollection").modal("close");
                $("#saved_item_add_screen").modal("close");
                M.toast({ html: "Collection Deleted." }, 1000);
            }
        });
    });
    $(document).on("change", "#UpdateCollectionCoverPhoto", function () {
        var path = [];
        var extn = [];
        resizePhotos(this).then((response) => {
            for (var i = 0; i < $("#UpdateCollectionCoverPhoto").get(0).files.length; ++i) {
                path.push(URL.createObjectURL($("#UpdateCollectionCoverPhoto").get(0).files[i]));
                extn.push($("#UpdateCollectionCoverPhoto").get(0).files[i].name.split(".")[1]);
                $("#CollectionImage").attr("src", path[i]);
            }
            if (window.FormData !== undefined) {
                var fileUpload = $("#UpdateCollectionCoverPhoto").get(0);
                var FeedID = $("#UpdateCollectionCoverPhoto").attr("FeedID");
                var AlbumID = $("#UpdateCollectionCoverPhoto").attr("AlbumID");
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
                    url: '/workplace/SendFileToFTP?FolderPath=' + FeedID,
                    data: fileData,
                    processData: false,
                    contentType: false,
                    complete: function (response) {
                        response = JSON.parse(response.responseText);
                        $.each(response, function (i) {
                            url = response[i].FileUrl;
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
                            crm_insert_feed_objects(FeedID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "", ImageFileLength, "2", "0.0", "0");
                            UpdateCrmFeedObjectTypeID(FeedObjectTypeID, FeedID);
                        });
                        //var AlbumTypeID = "2";
                        //var FeedChannelID = "0";
                        //var CreateMode = $(".CreateCollectionSaved").attr("CreateMode");
                        //if (CreateMode == "Page") {
                        //    FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
                        //    //AlbumTypeID = $(".CreateCollectionSaved").attr("AlbumTypeID");
                        //    AlbumTypeID = $rootScope.AlbumTypeID;
                        //}
                        var FeedChannelID = $rootScope.CollectionFeedChannelID;
                        if (!FeedChannelID) {
                            FeedChannelID = $("#user_FeedChannelID").val();
                        }
                        var AlbumTypeID = $rootScope.AlbumTypeID;
                        if (!AlbumTypeID) {
                            M.toast({ html: "Album Type error 4." }, 1000);
                            return false;
                        }
                        $rootScope.GetAllAlbums(AlbumID, "0", "4", "", FeedChannelID, AlbumTypeID);
                        $("#selectcoverphoto_saveditem").modal("close");
                    }
                });
            }

        })
    });
    $(document).on("click", ".GetAllSavedItems", function (e) {
        var PageName = $(this).attr("PageName");
        var FeedID = $(this).attr("FeedID");
        var AlbumID = $(this).attr("AlbumID");
        //var FeedChannelID = $(this).attr("FeedChannelID");
        var ActivityID = $(this).attr("ActivityID");
        //var AlbumTypeID = $(this).attr("AlbumTypeID");
        //$rootScope.AlbumTypeID = AlbumTypeID;
        //if (AlbumTypeID == undefined) {
        //    AlbumTypeID = "2";
        //}
        var FeedChannelID = $rootScope.CollectionFeedChannelID;
        if (!FeedChannelID) {
            FeedChannelID = $("#user_FeedChannelID").val();
        }
        var AlbumTypeID = $rootScope.AlbumTypeID;
        if (!AlbumTypeID) {
            M.toast({ html: "Album Type error 3.0." }, 1000);
            return false;
        }
        if (PageName == "EventSinglePage") {
            AlbumTypeID = "3";
            setTimeout(function () {
                $(".SavePostOnCollection").attr("PageName", PageName);
                $(".SavePostOnCollection").attr("FeedID", FeedID);
                $(".SavePostOnCollection").attr("PrevAlbumID", AlbumID);
                $(".SavePostOnCollection").attr("FeedChannelID", FeedChannelID);
                $(".SavePostOnCollection").attr("ActivityID", ActivityID);
            }, 2000);
        }
        $(".CreateCollectionSaved").attr("AlbumTypeID", AlbumTypeID);
        if (AlbumTypeID == "2") {
            $(".SavedItemTitle").html("Saved Items");
            $rootScope.GetAllAlbums("0", "0", "2", "", "0", AlbumTypeID, "1", "3", "", "0");
            $rootScope.GetAllAlbums("0", "0", "1", "", "0", AlbumTypeID, "1", "2", "", "0");
        }
        else if (AlbumTypeID == "4") {
            $(".SavedItemTitle").html("Audio Playlists");
            $rootScope.GetAllAlbums("0", "0", "2", "", "0", AlbumTypeID, "1", "3", "", "1");
            $rootScope.GetAllAlbums("0", "0", "1", "", "0", AlbumTypeID, "1", "2", "", "1");
        }
        else if (AlbumTypeID == "6") {
            $(".SavedItemTitle").html("Video Playlists");
            $rootScope.GetAllAlbums("0", "0", "2", "", "0", AlbumTypeID, "1", "3", "", "1");
            $rootScope.GetAllAlbums("0", "0", "1", "", "0", AlbumTypeID, "1", "2", "", "1");
        }
        else {
            $rootScope.GetAllAlbums("0", "0", "1", "", "0", AlbumTypeID, "1", "2", "", "0");
        }
    });
    $(document).on("click", ".SeeAllRecentList", function (e) {
        var FeedChannelID = $rootScope.CollectionFeedChannelID;
        if (!FeedChannelID) {
            FeedChannelID = $("#user_FeedChannelID").val();
        }
        var AlbumTypeID = $rootScope.AlbumTypeID;
        if (!AlbumTypeID) {
            M.toast({ html: "Album Type error 3.1." }, 1000);
            return false;
        }
        $rootScope.GetAllAlbums("0", "0", "2", "", FeedChannelID, AlbumTypeID, "1", "10");
    });
    $(document).on("click", ".SeeAllCollection", function (e) {
        var FeedChannelID = $rootScope.CollectionFeedChannelID;
        if (!FeedChannelID) {
            FeedChannelID = $("#user_FeedChannelID").val();
        }
        var AlbumTypeID = $rootScope.AlbumTypeID;
        if (!AlbumTypeID) {
            M.toast({ html: "Album Type error 3.2." }, 1000);
            return false;
        }
        $rootScope.GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10");
    });
    $(document).on("click", ".GetCollectionDetails", function (e) {
        var ContributorCount = $(this).attr("ContributorCount")
        var AlbumID = $(this).attr("AlbumID");
        var AlbumName = $(this).attr("AlbumName");
        var FeedChannelID = $rootScope.CollectionFeedChannelID;
        if (!FeedChannelID) {
            FeedChannelID = "0";
        }
        var AlbumTypeID = $rootScope.AlbumTypeID;
        if (!AlbumTypeID) {
            M.toast({ html: "Album Type error 3.3." }, 1000);
            return false;
        }
        if (ContributorCount == "1" || ContributorCount == "0") {
            $("#saved_item_add_screen").modal("open");
        }
        else {
            $("#saved_item_add_screenContributor").modal("open");
        }
        $rootScope.GetAllAlbums(AlbumID, "0", "4", "", FeedChannelID, AlbumTypeID);
        $(".SingleAlbumtitle").html(AlbumName);
    });
    $(document).on("change", "#HidePublicAlbums", function (e) {
        var FeedChannelID = $rootScope.CollectionFeedChannelID;
        if (!FeedChannelID) {
            FeedChannelID = "0";
        }
        var AlbumTypeID = $rootScope.AlbumTypeID;
        if (!AlbumTypeID) {
            M.toast({ html: "Album Type error 3.4." }, 1000);
            return false;
        }
        if ($(this).prop("checked") == true) {
            $rootScope.GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10", "", "0");
        }
        else {
            $rootScope.GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10", "", "1");
        }
    });
    $(document).on("change", "#ShowPublicAlbums", function (e) {
        var FeedChannelID = $rootScope.CollectionFeedChannelID;
        if (!FeedChannelID) {
            FeedChannelID = "0";
        }
        var AlbumTypeID = $rootScope.AlbumTypeID;
        if (!AlbumTypeID) {
            M.toast({ html: "Album Type error 3.5." }, 1000);
            return false;
        }
        if ($(this).prop("checked") == true) {
            $rootScope.GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10", "", "1");
        }
        else {
            $rootScope.GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10", "", "0");
        }
    });
    //add item
    $scope.FeedAlbumTypes = function (FeedObjectTypeID) {
        $http.get("/workplace/crm_get_feed_album_types?AlbumTypeID=0&FeedObjectTypeID=" + FeedObjectTypeID).then(function mySuccess(response) {
            $scope.AlbumTypeList = response.data;
        });
    }
    $scope.SetAlbumType = function (AlbumTypeID) {
        $rootScope.AlbumTypeID = AlbumTypeID;
        crm_get_feed_album_types(AlbumTypeID);
        $("#selected_item_move").modal("open");
        $("#selected_item_move").attr("SaveItem", "Add");
        var FeedChannelID = $("#user_FeedChannelID").val();
        $rootScope.GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10", "", "0");
    }
    $(document).on("change", ".AddtoPlaylistFeed", function (e) {
        $rootScope.AlbumTypeID = "";
        $rootScope.CollectionFeedChannelID = "";
        var FeedChannelID = $rootScope.CollectionFeedChannelID;
        if (!FeedChannelID) {
            FeedChannelID = $("#user_FeedChannelID").val();
        }
        var FeedID = $(this).attr("FeedID");
        $rootScope.CollectionFeedID = FeedID;
        var AlbumTypeID = $(this).attr("AlbumTypeID");
        if (!AlbumTypeID) {
            var FeedObjectTypeID = $(this).attr("FeedObjectTypeID");
            if (FeedObjectTypeID) {
                $scope.FeedAlbumTypes(FeedObjectTypeID);
                $("#SelectAlbumType_popup").modal("open");
            }
            else {
                M.toast({ html: "Album Type error.Try Later" }, 1000);
                return false;
            }
        }
        else {
            crm_get_feed_album_types(AlbumTypeID);
            $("#selected_item_move").modal("open");
            $("#selected_item_move").attr("SaveItem", "Add");
            //$("#saveditem_recnet_more_option").attr("FeedID", FeedID);
            $rootScope.GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10", "", "0");
        }        
    });
    $(document).on("change", ".AddtoPlaylist", function (e) {
        //var FeedChannelID = "0";
        //var CreateMode = $(".CreateCollectionSaved").attr("CreateMode");
        //if (CreateMode == "Page") {
        //    FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
        //}
        var FeedChannelID = $rootScope.CollectionFeedChannelID;
        if (!FeedChannelID) {
            FeedChannelID = $("#user_FeedChannelID").val();
        }
        var FeedID = $(this).attr("FeedID");
        var AlbumTypeID = $rootScope.AlbumTypeID;
        if (!AlbumTypeID) {
            AlbumTypeID = $(this).attr("AlbumTypeID");
        }
        //var FeedID = $(this).attr("FeedID");
        //var AlbumTypeID = $rootScope.AlbumTypeID;
        //if (!AlbumTypeID) {
        //    AlbumTypeID = "2";
        //}
        //var FeedObjectTypeID = $(this).attr("FeedObjectTypeID");
        //if (!FeedObjectTypeID) {
        //    FeedObjectTypeID = "0";
        //}
        //if (FeedObjectTypeID == "13") {
        //    AlbumTypeID = "4";
        //}
        crm_get_feed_album_types(AlbumTypeID);
        $("#selected_item_move").modal("open");
        $("#selected_item_move").attr("SaveItem", "Add");
        //$("#saveditem_recnet_more_option").attr("FeedID", FeedID);
        $rootScope.CollectionFeedID = FeedID;
        $rootScope.GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10", "", "0");
    });
    $(document).on("change", ".AddtoMusicPlaylist", function (e) {
        //var FeedChannelID = $("#user_FeedChannelID").val();
        //var FeedID = $(this).attr("FeedID");
        //var FeedChannelPageTypeID = $scope.FeedChannelPageTypeID;
        var FeedChannelID = $rootScope.CollectionFeedChannelID;
        if (!FeedChannelID) {
            FeedChannelID = $("#user_FeedChannelID").val();
        }
        var FeedID = $(this).attr("FeedID");
        $("#selected_item_move").modal("open");
        $("#selected_item_move").attr("SaveItem", "Add");
        //var AlbumTypeID = $(".musicPageType").attr("AlbumTypeID");
        var AlbumTypeID = $rootScope.AlbumTypeID;
        if (!AlbumTypeID) {
            M.toast({ html: "Album Type error 5." }, 1000);
            return false;
        }
        crm_get_feed_album_types(AlbumTypeID);
        //$("#saveditem_recnet_more_option").attr("FeedID", FeedID);
        $rootScope.CollectionFeedID = FeedID;
        $(".PlaylistHeight").attr("PageName", "Music");
        $rootScope.GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10", "", "0");
    });
    $(document).on("click", ".SaveAsQueueToPlaylist", function (e) {
        //var FeedChannelID = $("#user_FeedChannelID").val();
        //var AlbumTypeID = $(".musicPageType").attr("AlbumTypeID");
        var FeedChannelID = $rootScope.CollectionFeedChannelID;
        if (!FeedChannelID) {
            FeedChannelID = $("#user_FeedChannelID").val();
        }
        var AlbumTypeID = $rootScope.AlbumTypeID;
        if (!AlbumTypeID) {
            M.toast({ html: "Album Type error 6." }, 1000);
            return false;
        }
        crm_get_feed_album_types(AlbumTypeID);
        $("#All_item_moveQueue").modal("open");
        $("#All_item_moveQueue").attr("SaveItem", "Add");
        $(".PlaylistHeight").attr("PageName", "Music");
        $rootScope.GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10", "", "0", "0");
    });
    $(document).on("click", ".SaveAllToPlaylist", function (e) {
        var AlbumID = $(this).attr("AlbumID");
        var PrevAlbumID = $(this).attr("PrevAlbumID");
        //var FeedChannelID = $("#user_FeedChannelID").val();
        var QueueDetails = $scope.QueueDetails._FeedMediaQueue;
        //var FeedChannelPageTypeID = $scope.FeedChannelPageTypeID;
        //var AlbumTypeID = "4";
        //if (FeedChannelPageTypeID == "14") {
        //    AlbumTypeID = "6";
        //}
        //else {
        //    AlbumTypeID = "4";
        //}
        var FeedChannelID = $rootScope.CollectionFeedChannelID;
        if (!FeedChannelID) {
            FeedChannelID = $("#user_FeedChannelID").val();
        }
        var AlbumTypeID = $rootScope.AlbumTypeID;
        if (!AlbumTypeID) {
            M.toast({ html: "Album Type error 7." }, 1000);
            return false;
        }
        $.each(QueueDetails, function (i) {
            var FeedID = QueueDetails[i].TrackFeedID;
            InsertFeedInCollection(FeedChannelID, AlbumID, FeedID, "Add", "", PrevAlbumID, AlbumTypeID);
        })
        $rootScope.GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10", "", "0");
    });
    $(document).on("click", ".SetAlbumContributors", function () {
        var ContributorFeedChannelID = $(this).attr("ContributorFeedChannelIDs");
        $.ajax({
            type: "GET",
            url: "/workplace/crm_get_Album_Contributors",
            data: { ContributorFeedChannelID: ContributorFeedChannelID },
            async: false,
            success: function (response) {
                $("#SelectedContributorsPrivacy").html("");
                $.each(response, function (i) {
                    $("#SelectedContributorsPrivacy").append("<div class='paddding5px12px modal-trigger d-flex alignv SelectedContributorsValue' FriendFeedChannelID='" + response[i].FeedChannelID + "'>" +
                        "<a href='#!' class='d-flex alignv fg1'>" +
                        "<img src='" + response[i].Logo + "' class='vam circle mw30px box30px mr8px'>" +
                        "<div class='fg1'>" +
                        "<div class='c_black f17px bold'>" + response[i].Details + "</div>" +
                        "</div>" +
                        "</a>" +
                        "<a href='#!' class='btn-small brds5px btn_smt blue waves-effect lighten-5 bold blue-text ml5px' Applicant_ID='" + response[i].Applicant_ID + "'>Remove</a>" +
                        "</div >");
                });
            }
        })
    });

    //Add item end
    function InsertFeedInCollection(FeedChannelID, AlbumID, FeedID, ActionType, PageName, OldAlbumID, ContributorFeedChannelID) {
        //if (!AlbumTypeID) {
        //    AlbumTypeID = "2";
        //}
        //if (CollectionMode == "HomeMusic") {
        //    var PageID = $("#SearchMusicText").attr("FeedChannelPageTypeID");
        //    if (PageID == "14") {
        //        AlbumTypeID = "6";
        //    }
        //    else {
        //        AlbumTypeID = "4";
        //    }
        //}
        var AlbumTypeID = $rootScope.AlbumTypeID;
        if (!AlbumTypeID) {
            M.toast({ html: "Album Type error 8." }, 1000);
            return false;
        }
        var ContributorFeedChannelID = $rootScope.ContributorFeedChannelID;
        if (!ContributorFeedChannelID) {
            ContributorFeedChannelID = "";
        }
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_Album_Objects",
            data: {
                FeedChannelID: FeedChannelID, AlbumID: AlbumID, FeedID: FeedID, ObjectID: "0", ActionType: ActionType, AlbumTypeiD: AlbumTypeID, OldAlbumID: OldAlbumID,
                ContributorFeedChannelID: ContributorFeedChannelID
            },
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
                        $rootScope.GetAllAlbums("0", "0", "2", "", "0", "2");
                        $rootScope.GetAllAlbums("0", "0", "1", "", "0", "2");
                    }
                    else {
                        if (CollectionMode == "HomeMusic") {
                            $rootScope.GetAllAlbums(PrevAlbumID, "0", "4", "", FeedChannelID, AlbumTypeID, "1", "10", "", "1","1");
                        }
                        else {
                            $rootScope.GetAllAlbums(PrevAlbumID, "0", "4", "", FeedChannelID, AlbumTypeID, "1", "10");
                        }
                    }
                }
            }
        });
    }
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
                    Line2 = "Createa new private " + response[response.length - 1].AlbumTypes;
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
    $("#saveditem_recnet_see_all").scroll(function (e) {
        var windowheight = $(this).height();
        var documentheight = $(this).find(".RecentAllDivHeight").height();
        var scrolltop = $(this).scrollTop();
        var x = windowheight + scrolltop + 5;
        if (x == documentheight || x > documentheight) {
            $("#saveditem_recnet_see_all").addClass("bottomloader");
            var PageNo = $(".PageNo").last().attr("PageNo");
            PageNo = parseInt(PageNo) + 1;
            //var FeedChannelID = $("#user_FeedChannelID").val();
            //var Mode = $(".CreateCollectionSaved").attr("CreateMode");
            //if (Mode == "Page") {
            //    FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
            //}
            var FeedChannelID = $rootScope.CollectionFeedChannelID;
            if (!FeedChannelID) {
                FeedChannelID = $("#user_FeedChannelID").val();
            }
            var AlbumTypeID = $rootScope.AlbumTypeID;
            if (!AlbumTypeID) {
                M.toast({ html: "Album Type error 9." }, 1000);
                return false;
            }
            if (CountLoad == 0) {
                $rootScope.GetAllAlbums("0", "0", "2", "", FeedChannelID, AlbumTypeID, PageNo, "10");
                CountLoad = PageNo;
            }
            if (CountLoad != PageNo) {
                $rootScope.GetAllAlbums("0", "0", "2", "", FeedChannelID, AlbumTypeID, PageNo, "10");
                CountLoad = PageNo;
            }
            $("#saveditem_recnet_see_all").removeClass("bottomloader");
        } else {
            $("#saveditem_recnet_see_all").removeClass("bottomloader");
        }


    });
    $("#saved_item_add_screen").scroll(function (e) {

        var windowheight = $(this).height();
        var documentheight = $(this).find(".SingleCollectionHeight").height();
        var scrolltop = $(this).scrollTop();

        var x = windowheight + scrolltop + 5;

        if (x == documentheight || x > documentheight) {
            $("#saved_item_add_screen").addClass("bottomloader");
            var PageNo = $(".SingleCollectionHeight").find(".PageNo").last().attr("PageNo");
            var AlbumID = $(".SingleCollectionHeight").find(".PageNo").attr("AlbumID");
            PageNo = parseInt(PageNo) + 1;
            //var FeedChannelID = $("#user_FeedChannelID").val();
            //var Mode = $(".CreateCollectionSaved").attr("CreateMode");
            //if (Mode == "Page") {
            //    FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
            //}
            //var AlbumTypeID = $rootScope.AlbumTypeID;
            //if (AlbumTypeID == undefined) {
            //    AlbumTypeID = "4";
            //}
            var FeedChannelID = $rootScope.CollectionFeedChannelID;
            if (!FeedChannelID) {
                FeedChannelID = $("#user_FeedChannelID").val();
            }
            var AlbumTypeID = $rootScope.AlbumTypeID;
            if (!AlbumTypeID) {
                M.toast({ html: "Album Type error 10." }, 1000);
                return false;
            }
            if (CountLoad == 0) {
                $rootScope.GetAllAlbums(AlbumID, "0", "4", "", FeedChannelID, AlbumTypeID, PageNo, "10");
                CountLoad = PageNo;
            }
            if (CountLoad != PageNo) {
                $rootScope.GetAllAlbums(AlbumID, "0", "4", "", FeedChannelID, AlbumTypeID, PageNo, "10");
                CountLoad = PageNo;
            }
            $("#saved_item_add_screen").removeClass("bottomloader");

        } else {
            $("#saved_item_add_screen").removeClass("bottomloader");
        }

    });
    $("#saveditem_collection_see_all").scroll(function (e) {
        var windowheight = $(this).height();
        var documentheight = $(this).find(".CollectionSeeAllDivHeight").height();
        var scrolltop = $(this).scrollTop();
        var x = windowheight + scrolltop + 5;
        if (x == documentheight || x > documentheight) {
            $("#saveditem_collection_see_all").addClass("bottomloader");
            var PageNo = $(".CollectionSeeAllDivHeight").find(".GetCollectionDetails").last().attr("PageNo");
            PageNo = parseInt(PageNo) + 1;
            //var FeedChannelID = $("#user_FeedChannelID").val();
            //var Mode = $(".CreateCollectionSaved").attr("CreateMode");
            //if (Mode == "Page") {
            //    FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
            //}
            //var AlbumTypeID = $rootScope.AlbumTypeID;
            var FeedChannelID = $rootScope.CollectionFeedChannelID;
            if (!FeedChannelID) {
                FeedChannelID = $("#user_FeedChannelID").val();
            }
            var AlbumTypeID = $rootScope.AlbumTypeID;
            if (!AlbumTypeID) {
                M.toast({ html: "Album Type error 11." }, 1000);
                return false;
            }
            if (CountLoad == 0) {
                $rootScope.GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, PageNo, "10");
                CountLoad = PageNo;
            }
            if (CountLoad != PageNo) {
                $rootScope.GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, PageNo, "10");
                CountLoad = PageNo;
            }
            $("#saveditem_collection_see_all").removeClass("bottomloader");

        } else {
            $("#saveditem_collection_see_all").removeClass("bottomloader");
        }
    });
    $("#selected_item_move").scroll(function (e) {
        var windowheight = $(this).height();
        var documentheight = $(this).find(".PlaylistHeight").height();
        var scrolltop = $(this).scrollTop();
        var x = windowheight + scrolltop + 5;
        if (x == documentheight || x > documentheight) {
            $("#selected_item_move").addClass("bottomloader");
            var PageNo = $(".PlaylistHeight").find(".SavePostOnCollection").last().attr("PageNo");
            PageNo = parseInt(PageNo) + 1;
            //var FeedChannelID = $("#user_FeedChannelID").val();
            //var Mode = $(".CreateCollectionSaved").attr("CreateMode");
            //if (Mode == "Page") {
            //    FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
            //}
            //var AlbumTypeID = $rootScope.AlbumTypeID;
            var FeedChannelID = $rootScope.CollectionFeedChannelID;
            if (!FeedChannelID) {
                FeedChannelID = $("#user_FeedChannelID").val();
            }
            var AlbumTypeID = $rootScope.AlbumTypeID;
            if (!AlbumTypeID) {
                M.toast({ html: "Album Type error 12." }, 1000);
                return false;
            }
            if (CountLoad == 0) {
                $rootScope.GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, PageNo, "10", "", "0");
                CountLoad = PageNo;
            }
            if (CountLoad != PageNo) {
                $rootScope.GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, PageNo, "10", "", "0");
                CountLoad = PageNo;
            }
            $("#selected_item_move").removeClass("bottomloader");
        } else {
            $("#selected_item_move").removeClass("bottomloader");
        }
    });
    $(document).on("keyup", "#SearchRecentList", function (e) {
        var SearchString = $("#SearchRecentList").val();
        var FeedChannelID = $rootScope.CollectionFeedChannelID;
        if (!FeedChannelID) {
            FeedChannelID = "0";
        }
        var AlbumTypeID = $rootScope.AlbumTypeID;
        if (!AlbumTypeID) {
            M.toast({ html: "Album Type error 7." }, 1000);
            return false;
        }
        if (SearchString.length > 2) {
            $rootScope.GetAllAlbums("0", "0", "2", "", FeedChannelID, AlbumTypeID, "1", "10", SearchString);
        }
        else if (SearchString.length < 1) {
            $rootScope.GetAllAlbums("0", "0", "2", "", FeedChannelID, AlbumTypeID, "1", "10", "");
        }
    });

    $(document).on("keyup", "#SearchCollectionList", function (e) {
        var SearchString = $("#SearchCollectionList").val();
        var FeedChannelID = $rootScope.CollectionFeedChannelID;
        if (!FeedChannelID) {
            FeedChannelID = "0";
        }
        var AlbumTypeID = $rootScope.AlbumTypeID;
        if (!AlbumTypeID) {
            M.toast({ html: "Album Type error 7." }, 1000);
            return false;
        }
        if (SearchString.length > 2) {
            $rootScope.GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10", SearchString);
        }
        else if (SearchString.length < 1) {
            $rootScope.GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10", "");
        }
    });

    $(document).on("click", ".GetAllFeedsOverObjecttype,#SearchFeedGrapevine", function (e) {
        var FeedObjectTypeID = $("#saveditem_recnet_more_option").attr("FeedObjectTypeID");
        GetAllFeedsOverObjecttype("0", "1", "0", FeedObjectTypeID);
    });
    function GetAllFeedsOverObjecttype(FeedChannelID, PageNo, SearchID, ObjectTypeID) {
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllFeeds",
            data: { FeedChannelID: FeedChannelID, ContactID: "", FeedBy: "", PageNo: PageNo, SearchID: SearchID, FeedID: "0", ActivityID: "0", ObjectTypeID: ObjectTypeID, ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0" },
            async: false,
            success: function (response) {
                $("#searchedAllFeedsOverObjectTypeID").html(response);
            }
        });
    }

    $(document).on("click", ".ShowItemOnObjectType", function (e) {
        var FeedObjectTypeID = $(this).attr("FeedObjectTypeID");
        if (FeedObjectTypeID == "0") {
            $(".FilterItem").removeClass("hide-im");
        }
        else if (FeedObjectTypeID != "Uncategory") {
            $(".FilterItem").addClass("hide-im");
            $(".FilterItem[FeedObjectTypeID='" + FeedObjectTypeID + "']").removeClass("hide-im");
        }
        else {
            $(".FilterItem").removeClass("hide-im");
            $(".FilterItem[FeedObjectTypeID='5']").addClass("hide-im");
            $(".FilterItem[FeedObjectTypeID='6']").addClass("hide-im");
            $(".FilterItem[FeedObjectTypeID='15']").addClass("hide-im");
            $(".FilterItem[FeedObjectTypeID='1']").addClass("hide-im");
            $(".FilterItem[FeedObjectTypeID='15']").addClass("hide-im");
        }
        e.stopImmediatePropagation();
    });
    $scope.ShowAddSavedItemPopup = function (AlbumId) {
        $(".AddItemsToCollection").attr("AlbumId", AlbumId);
        $(".SearchGrapevineforItemsToCollection").attr("AlbumId", AlbumId);
    }
    $(document).on("click", ".GetFeedObjectsForCollection", function () {
        var ObjectTypeID = $(this).attr("FeedObjectTypeId");
        var FeedObjectTypeName = $(this).attr("FeedObjectTypeName");
        var FeedChannelID = $("#user_FeedChannelID").val();
        var FeedChannelParticipantTypeID = $(this).attr("FeedChannelParticipantTypeID");
        if (FeedChannelParticipantTypeID == undefined) {
            FeedChannelParticipantTypeID = "0";
        }
        $(".FeedObjectTypeName").html(FeedObjectTypeName);
        $(".FeedObjectTypeName").attr("FeedObjectTypeid", ObjectTypeID);
        GetAllFeedsDetailsForJson("0", FeedChannelID, FeedChannelParticipantTypeID, ObjectTypeID, "0", "0");
    });
    $(document).on("click", ".AddFeedObjectToCollection", function () {
        if ($(this).is(":checked")) {
            var AlbumID = $(".SearchGrapevineforItemsToCollection").attr("AlbumId");
            var FeedID = $(this).attr("feedid");
            var FeedChannelID = $("#user_FeedChannelID").val();
            var AlbumTypeID = $(".FeedObjectTypeName").attr("FeedObjectTypeid");
            InsertFeedInCollection(FeedChannelID, AlbumID, FeedID, "Add", "", "", AlbumTypeID);
        }
    });
    $(document).on("click", ".ItemsForCollection", function (e) {
        var SelectedItemsForCollectionCount = 0;
        $(".ItemsForCollection").each(function () {
            if ($(this).is(":checked")) {
                SelectedItemsForCollectionCount++;
            }
        })
        if (SelectedItemsForCollectionCount == 0) {
            $("#AddItemsToCollectionCount").html("");
        }
        else {
            $("#AddItemsToCollectionCount").html(SelectedItemsForCollectionCount);
        }

        var AlbumID = $(".AddItemsToCollection").attr("AlbumId");
        var FeedChannelID = $("#user_FeedChannelID").val();
        var FeedID = $(this).attr("FeedID");
        var AlbumTypeID = "2"
        if (!$(this).is(":checked")) {
            InsertFeedInCollection(FeedChannelID, AlbumID, FeedID, "Delete", "", "", AlbumTypeID);
        }
    });
    $(document).on("click", ".AddItemsToCollection", function (e) {
        var AlbumID = $(".AddItemsToCollection").attr("AlbumId");
        var FeedChannelID = $("#user_FeedChannelID").val();
        var AlbumTypeID = "2"
        $(".ItemsForCollection").each(function () {
            var FeedID = $(this).attr("FeedID");
            if ($(this).is(":checked")) {
                InsertFeedInCollection(FeedChannelID, AlbumID, FeedID, "Add", "", "", AlbumTypeID);
            }
        })
        M.toast({ html: "Items Added To Collection" }, 1000);
        $rootScope.GetAllAlbums(AlbumID, "0", "4", "", FeedChannelID, AlbumTypeID);


    });

    $("#add_saveditem").scroll(function (e) {

        var windowheight = $(this).height();
        var documentheight = $(this).find(".SavedItemRecentsHeight").height();
        var scrolltop = $(this).scrollTop();

        var x = windowheight + scrolltop + 5;

        if (x == documentheight || x > documentheight) {
            $("#add_saveditem").addClass("bottomloader");
            var PageNo = $(".AddItemsToCollection").attr("PageNo");
            var AlbumID = $(".AddItemsToCollection").attr("AlbumId");
            PageNo = parseInt(PageNo) + 1;
            var FeedChannelID = $("#user_FeedChannelID").val();

            var AlbumTypeID = $scope.AlbumTypeID;
            if (AlbumTypeID == undefined) {
                AlbumTypeID = "2";
            };

            if (CountLoad == 0) {
                $rootScope.GetAllAlbums(AlbumID, "0", "4", "", FeedChannelID, AlbumTypeID, PageNo, "10");
                CountLoad = PageNo;
            }
            if (CountLoad != PageNo) {
                $rootScope.GetAllAlbums(AlbumID, "0", "4", "", FeedChannelID, AlbumTypeID, PageNo, "10");
                CountLoad = PageNo;
            }
            $("#add_saveditem").removeClass("bottomloader");
            $(".AddItemsToCollection").attr("PageNo", PageNo);

        } else {
            $("#add_saveditem").removeClass("bottomloader");
        }

    });

    function GetAllFeedsDetailsForJson(FeedID, FeedChannelID, ParticipantTypeID, ObjectTypeID, ExcludeContactID, DateUpto, ActivityID, PageNo, TaggedOnly, ContactID, ExcludeFeedChannelID) {
        if (ObjectTypeID == undefined) {
            ObjectTypeID = "0";
        }
        if (ActivityID == undefined) {
            ActivityID = "0";
        }

        if (PageNo == undefined || PageNo == "" || PageNo == null) {
            PageNo = "1";
        }

        if (TaggedOnly == "" || TaggedOnly == null || TaggedOnly == undefined) {
            TaggedOnly = "0";
        }

        if (ContactID == "" || ContactID == null || ContactID == undefined) {
            ContactID = "";
        }

        if (ExcludeFeedChannelID == "" || ExcludeFeedChannelID == null || ExcludeFeedChannelID == undefined) {
            ExcludeFeedChannelID = "0";
        }
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/GetAllFeedsDetailsForJson?SearchID=0&WebsiteID=9&LoginContactID=" + $("#customer_applicant").val() + "&EntityTypeID=" + $("#EntityTypeID").val() + "&EntityID=" + $("#EntityID").val() + "&FeedChannelID=" + FeedChannelID + "&ContactID=" + ContactID + "&ActivityID=" + ActivityID + "&FeedBy=&PageNo=" + PageNo + "&FeedID=" + FeedID + "&SearchString=&ParticipantTypeID=" + ParticipantTypeID + "&ObjectTypeID=" + ObjectTypeID + "&Isposted=1&ExcludeContactID=" + ExcludeContactID + "&DateUpto=" + DateUpto + "&LoginFeedChannelID=" + LoginFeedChannelID + "&TaggedOnly=" + TaggedOnly + "&ExcludeFeedChannelID=" + ExcludeFeedChannelID).then(function mySuccess(response) {
            $scope.AllFeeds = response.data;
        });
    }

});