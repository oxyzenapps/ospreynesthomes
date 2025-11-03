app.controller("CreateStoryContorller", function ($scope, $http, $timeout, $filter, $compile, $rootScope, CreateStoryFactory) {
    var refreshsuggested = 0;
    $(document).on("click", "#ShareToStory", function () {
        var FeedChannelID = $("#user_FeedChannelID").val();
        var FormatText = "";
        var FeedObjectTypeID = "";
        if (($("#Share_Story_Comment").is(":visible") || $("#Share_Story_Comment").parent().html().trim() != "") && $("#Share_Story_Comment").contents().text().trim() != "") {
            FormatText = $("#Share_Story_Comment").html();
            FeedObjectTypeID = "1";
            FormatText = $("#Share_Story_Comment").parent().html();
            FormatText = FormatText.replace(/contenteditable="true"/g, "");
            FormatText = FormatText.replace(/id="Share_Story_Comment"/g, "");
            FormatText = FormatText.replace(/grpvtextpost/g, "");
            FormatText = FormatText.replace(/timline_background_style/g, "");
            FeedObjectTypeID = "11";
        }
        else {
            M.toast({ html: "Enter some text to add in story..!!" }, 1000);
            setTimeout(function () {
                $("#toast-container").hide();
            }, 1000);
            return;
        }
        var FeedByID = "1";
        var FeedVisibilityID = $(".ShareGroupPrivacyType:checked").val();
        var ApplicationFeedEventType_ID = "1";
        var Target_ID = "1";
        var BOTID = "0";
        var FeedByContactid = $("#customer_applicant").val();
        var MemberContactID = "";
        var Type = "Text";
        var VisibilityExceptFriendList = "";
        var VisibilitySpecificFriendList = "";
        var IsMessageFeed = "0";
        var ActivityID = "0";
        var ListingID = "";
        var CustomFriendListID = "0";
        var FeedID = get_sequence_FeedID(1);
        crm_Insert_Feed_Post(FeedChannelID, "0", FormatText, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID,
        FeedByContactid, MemberContactID, Type, VisibilityExceptFriendList, VisibilitySpecificFriendList, IsMessageFeed, Type, ActivityID, ListingID,
        CustomFriendListID, FeedID, "1", "0");
        var HourstokeepLive = "72";
        var Muted = "0";
        crm_insert_feed_stories("Insert", FeedChannelID, FeedID, HourstokeepLive, Muted);
        M.toast({ html: "Story created..!!" }, 1000);
        setTimeout(function () {
            $("#toast-container").hide();
        }, 1000)
        $("#grapevine_texteditor").modal("close");
        $("#crearemystory").modal("close");
        $rootScope.crm_get_Feed_Stories("1", "1", "0", "1", "0", "40", 0, 0);
    });
    $rootScope.crm_get_Feed_Stories=function (SelfStories, PageNo, SearchID, IgnoreHoursToKeepLive, FeedChannelID, PageSize, ListingID, ActivityID) {

        //$http.get("/workplace/crm_get_Feed_Stories_new?SelfStories=" + SelfStories + "&PageNo=" + PageNo + "&SearchID=" + SearchID +
        //"&IgnoreHoursToKeepLive=" + IgnoreHoursToKeepLive + "&FeedChannelID=" + FeedChannelID + "&PageSize=" + PageSize +
        //"&ListingID=" + ListingID + "&ActivityID=" + ActivityID)
        CreateStoryFactory.crm_get_Feed_Stories(SelfStories, PageNo, SearchID, IgnoreHoursToKeepLive, FeedChannelID, PageSize, ListingID, ActivityID).then(function mySuccess(response) {
            refreshsuggested = 1;
            var table1 = $.parseJSON(response.ActionResult.result).table1;
            if (FeedChannelID == "0") {
                if (SelfStories == "1") {

                    if (IgnoreHoursToKeepLive == "0") {
                        $rootScope.LoginUser_Stories = table1;
                    }
                    else {
                        $rootScope.LoginUserAll_Stories = table1;
                    }
                    var PollFeedIDs = $.parseJSON(response.ActionResult.result).table;
                    $.each(PollFeedIDs, function (i) {
                        if (PollFeedIDs[i].activityid != "0") {
                            $rootScope.crm_get_feed_activitiesJson(PollFeedIDs[i].feedchannelid, PollFeedIDs[i].feedid, PollFeedIDs[i].activitytypeid, "0", i, "Login");
                        }
                    })
                }
                else {
                    $rootScope.User_Stories = table1;
                    var PollFeedIDs = $.parseJSON(response.ActionResult.result).table;
                    $.each(PollFeedIDs, function (i) {
                        if (PollFeedIDs[i].activityid != "0") {
                            $rootScope.crm_get_feed_activitiesJson(PollFeedIDs[i].feedchannelid, PollFeedIDs[i].feedid, PollFeedIDs[i].activitytypeid, "0", i, "User");
                        }
                    })
                }
                var searchid = $.parseJSON(response.ActionResult.result).table2
                if (searchid != undefined && searchid.length > 0 && table1.length > 0) {
                    $rootScope.Stories_SearchID = searchid[0].searchid;
                }
                if (table1.length > 0) {
                    $rootScope.Stories_PageNo = PageNo;
                }


            }
            else {
                $rootScope.User_single_Stories = $.parseJSON(response.ActionResult.result).table1;
                $rootScope.Stories_Single_SearchID = $.parseJSON(response.ActionResult.result).table2[0].searchid;
            }
            setTimeout(function () {
                $(".tabs").tabs();
                dom_pxvalue();
                screenlavel();
            }, 700);
        });
    }
    $rootScope.Login_Poll_Details = [];
    $rootScope.User_Poll_Details = [];
    $rootScope.crm_get_feed_activitiesJson = function (FeedChannelID, FeedID, ActivityTypeID, OptionID, index, PollFor) {
        $http.get("/workplace/crm_get_feed_activitiesJson?FeedChannelID=" + FeedChannelID + "&FeedID=" + FeedID + "&ActivityTypeID=" + ActivityTypeID +
        "&OptionID=" + OptionID).then(function mySuccess(response) {
            if (PollFor == "Login") {
                if (index == 0) {
                    $rootScope.Login_Poll_Details = [];
                }
                $rootScope.Login_Poll_Details.push(response.data);
            }
            else {
                if (index == 0) {
                    $rootScope.User_Poll_Details = [];
                }
                $rootScope.User_Poll_Details.push(response.data);
            }
        });
    }

    $(document).on("change", "#UploadSpinVideo", function () {
        var FeedChannelID = $("#user_FeedChannelID").val();
        if (urlParam("From") == "RealState") {
            FeedChannelID = urlParam("FeedChannelID");
        }
        $("#UploadSpinVideo").attr("FeedChannelID", FeedChannelID);
        var UploadTo = $(this).attr("UploadTo");
        if (window.FormData !== undefined) {
            SearchGrapevineResult = 0;
            get_SearchGrapevine("", "0", "1", "0", "0", "1", "1", "20");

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
                $(".previewscreen_video").attr('src', fileURL);
                $("#previewscreen").modal();
                $("#previewscreen").modal('open');
                $(".UploadTrimmedVideo").css({ "z-index": "9" });
            }

        }
    });
    $rootScope.GetFeedChannels = function () {
        $("#ManageResPonsecreate_grapvinelisting").modal("open");
        $(".GetTimeLineType").attr("SpinVideos", "Story");
    }
    $rootScope.Selected_Spin_Channel = "SPIN";
    $(document).on("click", ".grouppagelisting[Story='Story']", function () {
        var FeedChannelID = $(this).attr("feedchannel_id");

        $("#UploadSpinVideo").attr("FeedChannelID", FeedChannelID);
        var feedchanneltitle = $(this).attr("feedchanneltitle");
        $scope.$apply(function () {
            $rootScope.Selected_Spin_Channel = feedchanneltitle;
        });
        $("#ManageResPonsecreate_grapvinelisting").modal("close");
        $("#ShowAllGroupandPages").modal("close");
    });
    
    function crm_insert_feed_media_user_settings(ActionType, LoginFeedChannelID, LanguageIDList, HomeLocationLocalityID, FeedObjectTypeiD) {
        $http.get("/workplace/crm_insert_feed_media_user_settings?ActionType=" + ActionType + "&LoginFeedChannelID=" + LoginFeedChannelID + "&LanguageIDList=" + LanguageIDList + "&HomeLocationLocalityID=" + HomeLocationLocalityID + "&FeedObjectTypeiD=" + FeedObjectTypeiD).then(function mySuccess(response) {
            if (ActionType == "Get Settings") {
                $rootScope.SelectedLanguage = JSON.parse(response.data.ActionResult.result[0]).table1;

                var LanguageObj = $filter('filter')($rootScope.SelectedLanguage, { languagestatus: 1 });

                if (LanguageObj.length > 0) {
                    LanguageSetting = 2;
                    $rootScope.Selected_Spin_LanguageID = 4;
                    $rootScope.Selected_Spin_Language = "Hindi";
                  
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
        $rootScope.Selected_Spin_Language = Language;
        $rootScope.Selected_Spin_LanguageID = LanguageID;
        $(".Selected_Spin_Language").html(Language);
    });
    $("#seeallfeatured").scroll(function (e) {



        var windowheight = $(this).height();

        var documentheight = $(this).find(".modal-content").height();
        var scrolltop = $(this).scrollTop();

        var x = windowheight + scrolltop + 5;

        if (x == documentheight || x > documentheight) {
            $("body").addClass("bottomloader");
            var PageNo = $rootScope.All_Featured_HashTagsPage_SeeMore.PageID;
            PageNo = parseInt(PageNo) + 1;
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                M.toast({ html: "Loading" }, 1000);
                setTimeout(function () {
                    $("#toast-container").remove();
                }, 1000)
                var FeedObjectTypeID = "50";
                var parent = $("#latest_spin_trendingmedia").closest("#feedpostwithphoto");
                if (parent.length > 0) {
                    FeedObjectTypeID = "6";
                }
                GetAllHashTags("0", "", "100317", PageNo, "20", 1, 0, "", FeedObjectTypeID, "SeeMore");
            }

        } else {

        }


    });



    $rootScope.Get_See_More_FeaturedHashTag = function () {
        var FeedObjectTypeID = "50";
        var parent = $("#latest_spin_trendingmedia").closest("#feedpostwithphoto");
        if (parent.length > 0) {
            FeedObjectTypeID = "6";
        }
        GetAllHashTags("0", "", "100317", "1", "20", 1, 0, "", FeedObjectTypeID, "SeeMore");
    }
    function GetAllHashTags(HashtagID, SearchString, HashTagforFeedChannelID, PageID, PageSize, OnlyFeaturedHashTags, ExcludeZeroCount, type, FeedObjectTypeID, SeeMore) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/crm_get_feed_HashTags?LoginFeedChannelID=" + LoginFeedChannelID + "&FeedObjectTypeID=" + FeedObjectTypeID + "&HashtagID=" + HashtagID + "&ExcludeZeroCount=" + ExcludeZeroCount + "&OnlyFeaturedHashTags=" + OnlyFeaturedHashTags + "&SearchString=" + SearchString + "&HashTagforFeedChannelID=" + HashTagforFeedChannelID + "&PageID=" + PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
            refreshsuggested = 0;

            if (OnlyFeaturedHashTags == 0) {
                if (type != "Category") {
                    if (HashTagforFeedChannelID == "0") {
                        if (PageID == "1") {
                            $rootScope.AllHashTags = response.data;
                        }
                        else {
                            $rootScope.AllHashTags = $rootScope.AllHashTags.concat(response.data);
                        }

                    }
                    else {
                        if (PageID == "1") {
                            $rootScope.AllHashTagsPage = response.data;
                            var ind = $rootScope.AllHashTagsPage.findIndex(x=>x.HashTag == "#awesome");
                            $rootScope.AllHashTagsPage[ind].status = 1;

                        }
                        else {
                            $rootScope.AllHashTagsPage = $rootScope.AllHashTagsPage.concat(response.data);

                        }
                        if ($rootScope.AllHashTagsPage != undefined && $rootScope.AllHashTagsPage.length > 0) {
                            $rootScope.AllHashTagsPage.TotalHashTag = $rootScope.AllHashTagsPage[$rootScope.AllHashTagsPage.length - 1].TotalHashTag;
                        }

                    }
                }
                else {
                    if (PageID == "1") {
                        if (PageSize == "5") {
                            $rootScope.AllHashTagsPageCategory = response.data;
                        }

                        $rootScope.AllHashTagsPageCategoryMore = response.data;

                    }
                    else {
                        $rootScope.AllHashTagsPageCategoryMore = $rootScope.AllHashTagsPageCategoryMore.concat(response.data);

                    }
                    $rootScope.AllHashTagsPageCategoryMore.PageID = PageID;

                }

            }
            else {
                if (PageID == "1" && SeeMore != "SeeMore") {
                    $rootScope.All_Featured_HashTagsPage = response.data;
                }
                else if (PageID == "1" && SeeMore == "SeeMore") {
                    $rootScope.All_Featured_HashTagsPage_SeeMore = $rootScope.All_Featured_HashTagsPage.concat(response.data);
                    $rootScope.All_Featured_HashTagsPage_SeeMore.PageID = PageID;
                }
                else if (PageID != "1" && SeeMore != "SeeMore") {
                    $rootScope.All_Featured_HashTagsPage = $rootScope.All_Featured_HashTagsPage.concat(response.data);
                }
                else if (PageID != "1" && SeeMore == "SeeMore") {
                    $rootScope.All_Featured_HashTagsPage_SeeMore = $rootScope.All_Featured_HashTagsPage_SeeMore.concat(response.data);
                    if (response.data.length > 0) {
                        $rootScope.All_Featured_HashTagsPage_SeeMore.PageID = PageID;
                    } else {
                        $rootScope.All_Featured_HashTagsPage_SeeMore.PageID = (PageID - 1);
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

            }, 1000);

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
                    basicModal($("#ChannelsSection").find(".modal"));
                }, 1000);
            }
        });
    }
    ChannelPartial();
    $(document).on("click", ".UploadTrimmedVideo", function () {
        $("#PostSpinVideo").attr("disabled", false);
        $("#grapevine_camera").modal("close");
        $("#shortvedioopost").modal();
        $("#shortvedioopost").modal("open");
        $(".SpinPrivacy").attr("PrivacyID", "3");
        $(".SpinPrivacy").html('<img src="https://cdn.grapevine.work/grapevine.work/FeedVisibilityLogo/pri_public.png" height="20" width="20" class="mr5px">Public');
        $(".ShareGroupPrivacyType").removeAttr("checked");
        $(".ShareGroupPrivacyType").prop("checked", false);
        $(".ShareGroupPrivacyType[value='3']").prop("checked", true);
        var SelectFrom = $("#previewscreen").attr("SelectFrom");
        var fileUpload = $("#UploadSpinVideo").get(0);
        $("#UploadSpinVideo").attr("FeedChannelID", "100317");
        

        $rootScope.Selected_Spin_Channel = "SPIN";
        //$(".cbSpinLanguage").prop("checked", false);
        //$(".cbSpinLanguage[language='English']").prop("checked", true);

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

    $(document).on("click", "#CancelSpinVideo", function () {
       
            $("#select_workteam_group").modal("close");
    });
    var vid = document.createElement('video');
    function formatBytes(bytes, decimals) {
        if (bytes === 0) return '0 Bytes';

        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];

        const i = Math.floor(Math.log(bytes) / Math.log(k));

        return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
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
        var SelectFrom = $("#previewscreen").attr("SelectFrom");
        var UploadTo = $("#previewscreen").attr("UploadTo");
        var FeedChannelID = $("#UploadSpinVideo").attr("FeedChannelID");
        var fileUpload = $("#UploadSpinVideo").get(0);
        var FeedID = 0;
        var ObjectID = 0;

        FeedID = get_sequence_FeedID(1);
        ObjectID = get_sequence_FeedID(3);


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

        if (FileSize > 100000) {
            $("#filedownload_progress").modal("open");
        }

        FileSize = formatBytes(FileSize, 2);
        if (file_name != undefined) {
            $(".FileProgressFileName").html(file_name);
        }

        if (FileSize != "NaN") {
            $(".FileProgressSize").html(FileSize);
        }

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


        var LanguageID = $rootScope.Selected_Spin_LanguageID;
        if (LanguageID == "0" || LanguageID == null || LanguageID == undefined) {
            LanguageID = "4";
        }
        $("#UploadSpinVideo").val('');

        $.ajax({
            cache: false,
            type: "POST",
            url: '/workplace/SendFileToFTP?FolderPath=' + FeedID,
            data: fileData,
            processData: false,
            contentType: false,
            complete: function (response) {
                $("#PostSpinVideo").attr("disabled", false);
                response = JSON.parse(response.responseText);
                var url = response[0].FileUrl;
                var ImageFileLength = response[0].ImageFileLength;
                var IsPosted = "0";
                if (UploadTo == "Story") {
                    IsPosted = "1";
                }
                crm_Insert_Feed_Post(FeedChannelID, "0", FormatText, "31", "1", VisibilityID, "1", "1",
                    "0", "", "", "", VisibilityExceptFriendList, VisibilitySpecificFriendList, "0", "Text", "0", "0", CustomFriendListID, FeedID, IsPosted, LanguageID);
                if (UploadTo == "Story") {
                    crm_insert_feed_stories("Insert", FeedChannelID, FeedID, "72", "0");
                }
                Crm_update_Feed_string(FeedID);
                $(".FileProgressInPerc").css({ "width": "100%" });
                $(".FileProgressInPerc_").html("100%");
                $(".FileProgress[progresstype='Loading']").addClass("d-none");
                $(".FileProgress[progresstype='Complete']").removeClass("d-none");
                $(".FileProgress[progresstype='Error']").addClass("d-none");
                $(".pageloader").removeClass("showloader");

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
                if ($rootScope.SingleAudio && $rootScope.SingleAudio._FeedObjectFilePath.length > 0) {
                    audioPath = $rootScope.SingleAudio._FeedObjectFilePath.findIndex(x => x.FeedObjectType == 'Audio Clip');
                    FeedObjectAccessTypeID = $rootScope.SingleAudio._FeedObjectFilePath[audioPath].FeedObjectAccessTypeiD;
                    audioPath = $rootScope.SingleAudio._FeedObjectFilePath[audioPath].FeedObjectFilePath.replace("https://cdn.grapevine.work/grapevine.work", "");
                    if ($rootScope.SingleAudio.FeedText.trim() != "") {
                        AudioReference = $rootScope.SingleAudio.FeedText.trim();
                    }
                    if (FeedObjectAccessTypeID == "1") {
                        audioPath = audioPath.replace("https://cdn.grapevine.work/grapevine.work", "");
                        audioPath = audioPath.split("/");
                        audioPath = audioPath.join("\\");
                    }
                }
                var OutPutVideopath = "/" + FeedID + "/SPIN-" + Filename + ".mp4";
                //var VideoHLSPath = "/" + FeedID + "/" + Filename + ".m3u8";
                var VideoHLSPath = "/" + FeedID + "/master.m3u8";
                var VideoMPDPath = "/" + FeedID + "/" + Filename + ".mpd";
                var VideoImagePath = "/" + FeedID + "/thumbnail.jpg"
                crm_insert_feed_object(FeedID, OutPutVideopath, ImageFileLength, "2", "6", files_duration[0]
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
                var AudioDuration = 60;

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
                var ffmpeg_path = $rootScope.CDN_PATH + $rootScope.ffmpegpath;
                var BatchFileParametres = '"' + ffmpeg_path + '"' + ' ' + '"' + VideoStartPoint + '"' + ' ' + '"' + VideoDuration + '"' + ' ' + '"' + $rootScope.CDN_PATH + '\\grapevine.work\\' + FeedID + '"' + ' ' + '"' + Filename + '.mp4"' + ' ' + '"' + AudioStartPoint + '"' + ' ' + '"' + AudioDuration + '"' + ' ' + '"' + audioPath + '"' + ' ' + '"' + ObjectID + '"';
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

                //if (UploadTo == "Story") {
                //    crm_get_Feed_Stories("1", "1", "0", "1", "0", "40");
                //}

                M.toast({ html: "Your video is under review and will be published in next 5-10  minutes.!!" }, 1000);
                setTimeout(function () {
                    $("#toast-container").remove();
                }, 1000)
                window.location.href = "intent://CheckInFlag=0&FeedID=" + FeedID + "#Intent;scheme=http;";
                $("#previewscreen").modal("close");
                $("#grapevine_camera").modal("close");
                $("#shortvedioopost").modal("close");
                FeedID = 0;
                ObjectID = 0;
            },
            error: function (data) {
                alert("Something Went Wrong...");
                $(".FileProgress[progresstype='Loading']").addClass("d-none");
                $(".FileProgress[progresstype='Complete']").addClass("d-none");
                $(".FileProgress[progresstype='Error']").removeClass("d-none");
            }
        });
    });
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
                    if ($("#shortvideos").hasClass("open") || $("#UploadSpinVideo").attr("UploadTo") == "Story" || urlParam("Mode") == "Edit") {
                        //$(".SelectFeedChannelForActivity").attr("spin", "spin");
                        $(".Cancel").attr("spin", "spin");
                    }
                }, 1000);

                $(".pageloader").removeClass("showloader");
            }

        });

    }

    var LoginFeedChannelID = $("#user_FeedChannelID").val();
    crm_insert_feed_media_user_settings("Get Settings", LoginFeedChannelID, "0", "0", "50");
    LanguageSetting = 0;
    setTimeout(function run() {
        if (LanguageSetting == 1) {
            $("#select_languages_mini").modal("open");
            $(".SaveNewsSettings").attr("SaveFor", "Story");
        }
        else if (LanguageSetting == 0) {
            setTimeout(run, 1000);
        }
    }, 1000);
    var FeedObjectTypeID = "50";
    var parent = $("#latest_spin_trendingmedia").closest("#feedpostwithphoto");
    if (parent.length > 0) {
        FeedObjectTypeID = "6";
    }

    $(document).on("click", "#SendImages[UploadTo='Story'],#UploadChatImages[UploadTo='Story']", function (e) {
        var TextMessage = $("#ImageText").html();
        if (!TextMessage) {
            TextMessage = "";
        }
        else {
            TextMessage = TextMessage.trim();
        }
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
        if (UploadTo == "Story" || UploadTo == "StoryWithMusic" || UploadTo == "StoryWithPoll") {
            FeedChannelID = User_FeedChannelID;
            TextMessage = "";
            FeedVisibilityID = "7";
            FeedByContactid = $("#customer_applicant").val();
            pubnubchannel = "";
            isPosted = "1";
            IsMessageFeed = "0";
        }
        if (UploadTo != "StoryWithPoll") {
            crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", IsMessageFeed, "File", "0", "0", CustomListID, FeedID, isPosted, "0");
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
        if (UploadTo == "Story" || UploadTo == "StoryWithPoll") {
            crm_insert_feed_stories("Insert", FeedChannelID, FeedID, "72", "0");
            $("#SelectContactForMedia").modal("close");

            if (UploadTo == "Story") {
                $rootScope.crm_get_Feed_Stories("1", "1", "0", "1", "0", "40", 0, 0);
            }
        }
        
        $("#TextMessage").val("");
        e.stopImmediatePropagation();
    });

    function Get_RandomNumber() {
        return Math.floor(100000 + Math.random() * 900000);
    }
    $(document).on("change", "#UploadImageToStory", function () {
        var name = [];
        var path = [];
        resizePhotos(this).then((response) => {
            $(".BigImageShow").html("");
            $(".sliderimgshow").html("");
            var id = $("#UploadImageToStory").attr("id");
            $("#SendImages").attr("UploadTo", "Story");
            for (var i = 0; i < $("#UploadImageToStory").get(0).files.length; ++i) {
                name.push($("#UploadImageToStory").get(0).files[i].name);
                path.push(URL.createObjectURL($("#UploadImageToStory").get(0).files[i]));
                draimgbig(URL.createObjectURL($("#UploadImageToStory").get(0).files[i]));
                if (i == 0) {
                    $(".BigImageShow").append("<img src='" + path[i] + "' class='galleryimgscreen'>");
                }
                $(".showon_galleryimgscreen").append("<img src='" + path[i] + "' org_src='" + path[i] + "' class='galleryimgscreen waves-effect'>");

                $(".showon_galleryimgscreen > img:first-child").addClass("active");
            }
            $("#gallerysendpick").modal("open");
        });
    });
   
    $(document).on("click", ".storycamera", function () {
        var TextMessage = "";
        var UploadTo = $(this).attr("UploadTo");
        if (UploadTo == "Chat")
        {
            
            return false;
        }
        if ($(this).hasClass("cameraMode_video")) {
            return;
        }
        //var myCamera = GrpvWebCamera({cameratype:'user'});
        //myCamera.then(function (value) {
        //    if (value.sts) {
        //        GrpvWebCamera({ caction: "close" });
        //        var path = value.url;

        //        var res = GrpvImgEditing([{ imgurl: value.url, caption: "Hello" }]);
        //        res.then(function (value) {
        //            if (value.sts == true) {

        //                var imgdata = value.img[0].imgurl;
        //                var caption = value.img[0].caption;

        //            }
        //        });
        //    }
        //    else if (!value.sts) {
        //        alert(value.error);
        //    }
        //});
        //return false;
        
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
        
    });
    function insert_Feed_Poll_story(FeedChannelID, ActivityTypeID, ActivityDescription, ActivityDetails, PaidActivity, Currency, ParticipationAmount,
        ScheduleDateTime, ExpiryDateTime, AllowMultipleAnswers, AddOptionbyOthers, FeedVisibilityID, VisibilityExceptFriendList,
        VisibilitySpecificFriendList, CustomFriendListID, ObjectSourceID, MemberContactID, Place, Latitude, Longitude,
        ActivityQuestion, GuestCanInvite, CohostsFeedChannelID, Attendees, activityID, TicketLink, OnlyAdminCanPost,
        PostToBeApprovedByAdmin, EventPassword, CoHostOption, FeedID) {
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
                CustomFriendListID: CustomFriendListID, ActivityQuestion: ActivityQuestion,
                CoHostsFeedChannelID: CohostsFeedChannelID,
                GuestCanInviteFriends: GuestCanInvite, Attendees: Attendees, activityID: activityID,
                TicketLink: TicketLink, OnlyAdminCanPost: OnlyAdminCanPost,
                PostToBeApprovedByAdmin: PostToBeApprovedByAdmin,
                IsPosted: "1",
                EventPassword: EventPassword,
                CoHostOption: CoHostOption, FeedID: FeedID
            },
            async: false,
            success: function (response) {
                var FeedID = "";
                var ActivityID = "";
                response = response.split("-");
                FeedID = response[0];
                ActivityID = response[1];
                $("#SendImages").attr("ActivityID", ActivityID);
                $("#gallerysendpick").find(".story_poll_option").each(function (i) {
                    crm_insert_Feed_Activity_Option(FeedChannelID, ActivityID, i + 1, $(this).html(), "Add");
                });
            }
        });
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

    function video_from_recording(File, fname) {
        var formdata = new FormData();
        formdata.append(fname, File);
        return formdata;
    }
    function SendRecordedVideo(FileSize, file_name, fileData, FeedID, pubnubchannel) {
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
            url: '/workplace/SendFileToFTP?FolderPath=' + FeedID + '&website_id=9',
            data: fileData,
            processData: false,
            contentType: false,
            complete: function (response) {
                var url = response;
                response = JSON.parse(response.responseText);
                $.each(response, function (i) {
                    url = response[i].FileUrl;
                    var ImageFileLength = response[i].ImageFileLength;
                    var FeedObjectTypeID = response[i].FeedObjectTypeID;
                    FeedObjectTypeID = "31";
                    crm_insert_feed_objects(FeedID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "", ImageFileLength, "2", "0.0");
                    UpdateCrmFeedObjectTypeID(FeedObjectTypeID, FeedID);
                });
                $(".pageloader").removeClass("showloader");
                var CustomFriendListID = $("#SendMessage").attr("sendToCustomListID");
                var isBlocked = $("#SendMessage").attr("isBlocked");
                var msgtype = "Video Recording";
                if (CustomFriendListID != undefined) {
                    FeedChannelID = "0";
                }
                else {
                    SendMessage(pubnubchannel, msgtype, FeedID);
                }
                GetAllMessages(FeedChannelID, "0", "1", "", CustomFriendListID, "0");
            }
        });
    }
    var files_duration = [];
    var vid = document.createElement('video');

    //function image_from_canvas(FeedChannelID) {
    //    var dataURL = $(".galleryimgscreen.active").attr("src");
    //    if ($("#grapevine_camera").attr("UploadTo") == "Story") {
    //        dataURL = $("#grapevine_camera").attr("capture_data");
    //    }
    //    var bytes = atob(dataURL.split(',')[1])
    //    var arr = new Uint8Array(bytes.length);
    //    for (var i = 0; i < bytes.length; i++) {
    //        arr[i] = bytes.charCodeAt(i);
    //    }
    //    var File = new Blob([arr], { type: 'image/png' });
    //    return File;
    //}
    function image_from_canvas(FeedChannelID, dataURL) {

        //var dataURL = $(".galleryimgscreen.active").attr("src");
        if ($("#grapevine_camera").attr("UploadTo") == "Story") {
            dataURL = $("#grapevine_camera").attr("capture_data");
        }
        var bytes = atob(dataURL.split(',')[1])
        var arr = new Uint8Array(bytes.length);
        for (var i = 0; i < bytes.length; i++) {
            arr[i] = bytes.charCodeAt(i);
        }
        var File = new Blob([arr], { type: 'image/jpeg' });
        return File;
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
                    fileUpload = $("#UploadImageToStory").get(0);
                }
                files = fileUpload.files;
                if (files.length != $(".galleryimgscreen").length) {
                    var fname = FeedChannelID + "_" + Get_RandomNumber() + ".jpg";
                    var dataURL="";
                    $(".galleryimgscreen").each(function () {
                        dataURL = $(this).attr("src");
                        if (dataURL.indexOf("data:image/jpeg") != -1) {
                            //fname = FeedChannelID + "_" + Get_RandomNumber() + ".jpg";
                            var file = image_from_canvas(FeedChannelID, dataURL);
                            fileData.append(fname, file);
                            files_duration.push("0.0");
                        }

                    })

                    //if (dataURL.indexOf("data:image/png") != -1) {
                    //    var file = image_from_canvas(FeedChannelID);
                    //    fileData.append(fname, file);
                    //}
                    //files_duration.push("0.0");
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
                        vid.ondurationchange = function () {
                            files_duration.push(this.duration);
                            alert(this.duration);
                        };
                        fileData.append(files[i].name, files[i]);
                    }
                    else {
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

            if (FileUploadExtra != "") {
                var FilesExtra = FileUploadExtra.files;
                if (FilesExtra.length > 0) {
                    for (var i = 0; i < FilesExtra.length; i++) {
                        if (FilesExtra[i].type.indexOf("video") != -1 || FilesExtra[i].type.indexOf("audio") != -1) {
                            var fileURL = URL.createObjectURL(FilesExtra[i]);
                            vid.src = fileURL;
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
                        var uploadto = $("#SendImages").attr("UploadTo");
                        var ActivityID = $("#SendImages").attr("ActivityID");
                        if (uploadto == "StoryWithPoll") {
                            FeedObjectTypeID = "17";
                            $.ajax({
                                type: "GET",
                                url: "/workplace/UpdatePollImageActivityTypeID",
                                data: { FeedObjectTypeID: "17", ActivityImagePath: url.replace("https://cdn.grapevine.work/grapevine.work", ""), ActivityID: ActivityID, FeedID: FeedID },
                                async: false,
                                success: function () {
                                }
                            })
                        }
                        UpdateCrmFeedObjectTypeID(FeedObjectTypeID, FeedID);
                        if (uploadto == "StoryWithMusic" && i == 0) {
                            UploadAudioStory(FeedID, url, "0", ImageFileLength);
                        }
                    });
                    $(".pageloader").removeClass("showloader");
                    var CustomFriendListID = $("#SendMessage").attr("sendToCustomListID");
                    var isBlocked = $("#SendMessage").attr("isBlocked");
                    var msgtype = "";
                    if (pubnubchannel == "") {
                        $("#gallerysendpick").modal("close");
                        $rootScope.crm_get_Feed_Stories("1", "1", "0", "1", "0", "40", 0, 0);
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
    $scope.Get_BackgroundImages = function () {
        $(".ShareGroupPrivacyType").removeAttr("checked");
        $(".ShareGroupPrivacyType").prop("checked", false);
        $(".ShareGroupPrivacyType[value='7']").prop("checked", true);
        $http.get("/workplace/Get_BackGroundImages_JSON").then(function mySuccess(response) {
            $scope.BackgroundImages = response.data;
        });
        GetAllSpinVideosJson("0", "13", "", "0", "1", "");
    }

    $(document).on("change", "#UploadImageForAudiotory", function () {
        var path = [];
        var extn = [];
        var file_name = "";
        var FileSize = "";
        var FeedID = get_sequence_FeedID(1);
        var ObjectID = "0";

        if ($(this).get(0).files.length > 0) {
            ObjectID = get_sequence_FeedID(3);
            for (var i = 0; i < $(this).get(0).files.length; ++i) {

                path.push(URL.createObjectURL(event.target.files[i]));
                extn.push(event.target.files[i].name.split(".")[1]);
                $("#CollectionImage").attr("src", path[i]);
            }
            if (window.FormData !== undefined) {
                var fileUpload = $("#UploadImageForAudiotory").get(0);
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
                        var url = response[0].FileUrl;
                        var ImageFileLength = response[0].ImageFileLength;
                        UploadAudioStory(FeedID, url, ObjectID, ImageFileLength);
                        $(".audioclipdone").removeClass("hide");
                        $("#UploadImageForAudiotory").parent().addClass("hide");
                    }
                });
            }
        }
        else {
            UploadAudioStory(FeedID, "", "0");
            $(".audioclipdone").removeClass("hide");
            $("#UploadImageForAudiotory").parent().addClass("hide");
        }
    });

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
            "0", "", "", "", VisibilityExceptFriendList, VisibilitySpecificFriendList, "0", "Text", "0", "0", CustomFriendListID, FeedID, "1", "0");
        if (ObjectID != "0") {
            crm_insert_feed_object(FeedID, PhotoPath, ImageFileLength, "2", "5", "0.0"
                , "1", "0", "", "", "0", "", "", ObjectID, "");
        }
        var AudioObjectID = get_sequence_FeedID(3);
        var OutPutVideopath = "/" + FeedID + "/SPIN-" + AudioObjectID + ".mp3";

        crm_insert_feed_object(FeedID, OutPutVideopath, "0.0", "2", "13", duration
            , "1", "0", "", "", "0", "", "", AudioObjectID, "");
        if (UploadTo == "Story") {
            crm_insert_feed_stories("Insert", FeedChannelID, FeedID, "72", "0");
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
            $rootScope.crm_get_Feed_Stories("1", "1", "0", "1", "0", "40", 0, 0);
        }
        $("#selectaudio_duration").modal("close");
    }

    $(document).on("click", ".AddAnthemToStory", function () {
        var FeedID = $(this).attr("FeedID");
        var Files = GetAllFeedsDetailsForJsonFeeds("", "", "", FeedID);
        $scope.$apply(function () {
            $scope.SingleAudio = Files._AllFeeds[0];
        });
        var _FeedObjectFilePath = [];
        var id = FeedID;
        var Text = "";
        Text = Files._AllFeeds[0].FeedText;
        if (Text == "") {
            Text = Files._AllFeeds[0]._FeedObjectFilePath.findIndex(x => x.FeedObjectType == "Audio Clip");
            Text = Files._AllFeeds[0]._FeedObjectFilePath[Text].FileName;
        }
        var index = $scope.SingleAudio._FeedObjectFilePath.findIndex(x => x.FeedObjectType == "Photo");
        if (index == -1) {
            $scope.SingleAudio._FeedObjectFilePath.push({ FeedObjectType: "Photo", FeedObjectFilePath: "https://grapevine.work/workplace_resfile/images/mp3_play_img.gif" });
        }

        $("#selectaudio_duration").modal("open");
        $(".audioclipdone").attr("actioncallbtnclass", "StoryWithMusic");
        $("#UploadImageForAudiotory").parent().removeClass("hide");
        $("#MyanthemDatingText").html(Text);
        $("#MyanthemDatingText").attr("AnthemID", id);
    })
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
            $("#UploadImageForAudiotory").parent().removeClass("hide");
            $("#MyanthemDatingText").html(Text);
            $("#MyanthemDatingText").attr("AnthemID", id);
        }
        else if (Mode == "Anthem") {
            $("#addMusic").modal("close")
            $("#MyanthemDatingText").html(Text);
            $("#MyanthemDatingText").attr("AnthemID", id);
        }
    }
    $(document).on("click", ".StoryWithMusic", function () {
        $("#SendImages").attr("UploadTo", "StoryWithMusic");
        var Image = $scope.SingleAudio._FeedObjectFilePath.findIndex(x => x.FeedObjectType == "Photo");
        Image = "https://cors-anywhere.herokuapp.com/" + $scope.SingleAudio._FeedObjectFilePath[Image].FeedObjectFilePath;
        var Artist = $scope.SingleAudio._FeedObjectFilePath.findIndex(x => x.FeedObjectType == "Artist");
        if (Artist > -1) {
            Artist = $scope.SingleAudio._FeedObjectFilePath[Artist].FeedText;
        }
        else {
            Artist = "";
        }
        var FeedText = $scope.SingleAudio._FeedObjectFilePath[0].FeedText;
        if (FeedText == "") {
            FeedText = $scope.SingleAudio.FeedText;
        }
        if (FeedText == "") {
            FeedText = $scope.SingleAudio._FeedObjectFilePath.findIndex(x => x.FeedObjectType == "Audio Clip");
            FeedText = $scope.SingleAudio._FeedObjectFilePath[FeedText].FileName;
        }
        var path = "../workplace_resfile/images/music.png";
        draimgbig(path);

        $(".showon_galleryimgscreen").html("");
        $(".showon_galleryimgscreen").append("<img src='" + path + "' org_src='" + path + "' class='galleryimgscreen waves-effect'>");
        $(".showon_galleryimgscreen > img:first-child").addClass("active");
        $("#gallerysendpick").modal("open");
        storysongscreen(Image, FeedText, Artist);
    });
    GetAllHashTags("0", "", "100317", "1", "20", 0, 0, "", FeedObjectTypeID);
})

app.factory('CreateStoryFactory', function ($http, $timeout, $q) {
    return {
        crm_get_Feed_Stories: function (SelfStories, PageNo, SearchID, IgnoreHoursToKeepLive, FeedChannelID, PageSize, ListingID, ActivityID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'SelfStories': SelfStories, 'PageNo': PageNo, 'SearchID': SearchID,
                'IgnoreHoursToKeepLive': IgnoreHoursToKeepLive, 'FeedChannelID': FeedChannelID, 'PageSize': PageSize,
                'ListingID': ListingID, 'ActivityID': ActivityID
            });
            $http({ method: 'POST', url: '/workplace/crm_get_Feed_Stories_new', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
    }
});