var app = angular.module("Share", []);

app.controller("SharePost", function ($scope, $http, $timeout, $rootScope) {
    function urlParam(name) {
        var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
        if (results == null) {
            return null;
        }
        else {
            return decodeURI(results[1]) || 0;
        }
    }
    var SharedToReel = "";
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
    $(document).on("click", ".refreshPage", function () {
        window.location.reload();
    })
    $scope.GetLoginInfo = function () {
        $.ajax({
            type: "GET",
            url: "/workplace/GetLoginInfo",
            data: {},
            async: false,
            success: function (response) {
                
                $scope.LoginInfo = response;
                $("#user_FeedChannelID").val($scope.LoginInfo.loginInfo[0].FeedChannelID);
                $("#customer_applicant").val($scope.LoginInfo.loginInfo[0].ContactID);
                $("#EntityTypeID").val($scope.LoginInfo.loginInfo[0].FeedChannelID);
                $("#user_FeedChannelID").val($scope.LoginInfo.loginInfo[0].FeedChannelID);
                $("#user_FeedChannelID").val($scope.LoginInfo.loginInfo[0].FeedChannelID);
                $rootScope.ffmpegpath = $scope.LoginInfo.loginInfo[0].ffmpegpath;
                $rootScope.CDN_PATH = $scope.LoginInfo.loginInfo[0].CDN_ROOT_PATH;

            }
        });

    }
    $scope.GetLoginInfo();
    function GetAllSuggested() {
        $http.get("/workplace/GetAllSuggestedFriends?ContactID=" + urlParam("ContactID")).then(function mySuccess(response) {
            $scope.GetAllSuggestedFriends = response.data;
        });
    }
    GetAllSuggested();

    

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
        if (ParticipantTypeID == "0" && ParticipantName.trim() != "Message" && ParticipantName.trim() != "Share On Messages") {
            FeedTypeID = "1";
        }
        var SearchString = "";
        if (type == "filter") {
            SearchString = $(this).val();
        }
        
        GetAllSharePostToEntities(ParticipantTypeID, ParticipantName.trim(), From, FeedTypeID, SearchString, "1", "1", "20");
        
    });

    $(document).on("click", ".SelectSharePostToEntities,.SelectSharePostToEntitiesFilter,.SelectShareToEntitiesFilter", function () {
        var ParticipantTypeID = $(this).attr("ParticipantTypeID");
        var ParticipantName = $(this).attr("ParticipantName");
        $(".txtSelectShareToEntitiesFilter").val("");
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
        $("#SharePost").attr("ParticipantTypeID", ParticipantTypeID);
        var FeedTypeID = "0";
        if (ParticipantTypeID == "0") {
            FeedTypeID = "1";
            $(".sharepost_popup").attr("IsMessageFeed", "1")
        }
        else {
            FeedTypeID = "0";
            $(".sharepost_popup").attr("IsMessageFeed", "0");
        }
        //$(".pageloader").addClass("showloader");
        var SearchString = "";
        if (type == "filter") {
            SearchString = $(this).prev().val();
        }
        var WhereOneCanPostOnly = "1";
        $("#ShareToPostHeader").attr("ParticipantTypeID", ParticipantTypeID);
        
        $("#ShareToPostHeader").attr("From", From);
        $("#ShareToPostHeader").attr("FeedTypeID", FeedTypeID);
        $("#ShareToPostHeader").attr("ParticipantName", ParticipantName);
        if (ParticipantName.trim() == "Share to Your Story") {
            var ShareText = $("#Share_Text").val();
            var FeedChannelID = $("#user_FeedChannelID").val();
            FeedID = CreateFeedPost("", FeedChannelID, "0", "0", "", "","15","0");
            var NewFeedID = Insert_Crm_Feed_SharePost(FeedID, FeedChannelID, ShareText, "4", "", "0");
            crm_insert_feed_stories("Insert", FeedChannelID, NewFeedID, "72", "0");
            $("#sharepost").modal("close");
            //crm_get_Feed_Stories(SelfStories, PageNo, SearchID, IgnoreHoursToKeepLive, FeedChannelID, PageSize, ListingID, ActivityID)
            //crm_get_Feed_Stories("1", "1", "0", "1", "0", "40", 0, 0);
            M.toast({ html: "Story created..!!" }, 1000);
            setTimeout(function () {
                DeleteTempFiles(FeedChannelID, "");
                $("#toast-container").hide();
                var backurl = urlParam("backpage");
                if (backurl.indexOf("~") != -1) {
                    window.location.href = backurl.replace(/~/g, "&");
                }
                else {
                    window.location.href = backurl.replace(/!/g, "&");
                }
            }, 1000)
        }
        else if (ParticipantName.trim() == "Share To Reel") {
            var ShareText = $("#Share_Text").val();
            var FeedChannelID = $("#user_FeedChannelID").val();
            SharedToReel = "Yes";
            FeedID = CreateFeedPost("", FeedChannelID, "0", "0", "", "", "31","4");

        }
        else {
            if (ParticipantName.trim() == "Share to a Page's Story") {
                $("#sharepostwithother").attr("ShareTo", "Story");
            }
            else {
                $("#sharepostwithother").attr("ShareTo", "Feed");
            }
            //GetAllSharePostToEntities(ParticipantTypeID, ParticipantName.trim(), From, FeedTypeID, "1", SearchString, "1", "20");
            GetAllSharePostToEntities(ParticipantTypeID, ParticipantName, From, FeedTypeID, SearchString, "1", "1", "20")
        }
        //GetAllSharePostToEntities(ParticipantTypeID, ParticipantName, From, FeedTypeID, SearchString, WhereOneCanPostOnly, "1", "20");
    });

    function crm_insert_feed_stories(ActionType, FeedChannelID, FeedID, HourstokeepLive, Muted) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_stories",
            data: { ActionType: ActionType, FeedChannelID: FeedChannelID, FeedID: FeedID, HourstokeepLive: HourstokeepLive, Muted: Muted },
            async: false,
            success: function () {

            }
        });
    }
    $("#onfriendstimeline").scroll(function (e) {



        var windowheight = $("#onfriendstimeline").height();
        var searchfriends = $("#onfriendstimeline").attr("SearchType");
        var documentheight = $(this).find(".modal-content").height();
        var scrolltop = $("#onfriendstimeline").scrollTop();

        var x = windowheight + scrolltop + 5;

        if (x == documentheight || x > documentheight) {
            $("body").addClass("bottomloader");
            var PageNo = $("#onfriendstimeline").find(".ShareToEntity").last().attr("PageNo");
            PageNo = parseInt(PageNo) + 1;
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                var ParticipantTypeID = $("#ShareToPostHeader").attr("ParticipantTypeID"), ParticipantName = $("#ShareToPostHeader").attr("ParticipantName")
                , From = $("#ShareToPostHeader").attr("From"), FeedTypeID = $("#ShareToPostHeader").attr("FeedTypeID");
                GetAllSharePostToEntities(ParticipantTypeID, ParticipantName, From, FeedTypeID, "", "1", PageNo, "20");
            }

        } else {
            // $("body").removeClass("bottomloader");
        }


    });

    function Insert_Crm_Feed_SharePost(FeedID, FeedChannelID, ShareText, VisibilityID, VisibilitySpecificFriendList, IsMessageFeed) {

        var result = "";
        var VisibilityExceptFriendList = "";
        var CustomFriendListID = "";


        $.ajax({
            type: "GET",
            url: "/workplace/Insert_Crm_Feed_ShareJson",
            data: {
                FeedID: FeedID, ShareText: ShareText, FeedChannelID: FeedChannelID,
                VisibilityID: VisibilityID, VisibilityExceptFriendList: VisibilityExceptFriendList,
                VisibilitySpecificFriendList: VisibilitySpecificFriendList, CustomFriendListID: CustomFriendListID, IsMessageFeed: IsMessageFeed
            },
            async: false,
            success: function (response) {
                result = response;
            }
        });
        return result;
    }

    function GetAllSharePostToEntities(ParticipantTypeID, ShareToPostHeader, From, FeedTypeID, SearchString, WhereOneCanPostOnly, PageNo, PageSize) {
        $http.get("/workplace/GetSharePostToEntities?ParticipantTypeID=" + ParticipantTypeID + "&Type=" + From + "&FeedTypeID=" + FeedTypeID + "&SearchString=" + SearchString + "&WhereOneCanPostOnly=" + WhereOneCanPostOnly + "&PageNo=" + PageNo + "&PageSize=" + PageSize).then(function mySuccess(response) {
            if (From == "Share") {

                if (ParticipantTypeID == "1") {
                    $scope.ShareToEntityPeople = response.data;
                }
                else {
                    $scope.ShareToEntity = response.data;
                }
                //$("#ShareToEntity").html(response);
                $(".pageloader").removeClass("showloader");
                setTimeout(function () {
                    
                        $(".ShareToEntity").attr("IsMessageFeed", FeedTypeID);
            
                    $(".sharepost_popup").attr("IsMessageFeed", FeedTypeID);
                }, 2000);
                


            }
            else {
                if (PageNo == "1") {
                    $scope.SharePostToEntities = response.data;
                }
                else {
                    $scope.SharePostToEntities._Feed_Channel_List = $scope.SharePostToEntities._Feed_Channel_List.concat(response.data._Feed_Channel_List);
                }
                //$scope.SharePostToEntities = response.data;
                $("#TaggedShareToEntity").html("");
                $("#onfriendstimeline").modal("open");
                $(".pageloader").removeClass("showloader");
               // $("#SharePostToEntities").html(response);
                
                setTimeout(function () {

                    $(".ShareToEntity").attr("IsMessageFeed", FeedTypeID);
                }, 2000);

            }
            $("#ShareToPostHeader").html(ShareToPostHeader);
        });
        //$.ajax({
        //    type: "GET",
        //    url: "/workplace/GetSharePostToEntities",
        //    data: { ParticipantTypeID: ParticipantTypeID, Type: From,FeedTypeID:FeedTypeID },
        //    async: false,
        //    success: function (response) {
        //        if (From == "Share") {
        //            $("#ShareToEntity").html(response);
        //                $(".sharepost_popup").attr("IsMessageFeed", FeedTypeID);
        //        }
        //        else {
        //            $("#SharePostToEntities").html(response);
        //            $("#ShareToPostHeader").html(ShareToPostHeader);
        //        }
        //    }
        //})
    }

    GetAllSharePostToEntities("1", "Share On Messages", "Share", "0", "1", "", "1", "5");
    $(document).on("click", "#SharePost", function () {
        //$(".pageloader").addClass("showloader");
        $(this).attr("disabled", "disabled");
        $(this).attr("disabled", true);
        M.toast({ html: "Please Wait..." }, 1000);
        var FeedChannelID = "0";
        var WorkTeamID = "0";

        var FormatText = $("#Share_Text").val();
        var FeedObjectTypeID = "15";
        if (urlParam("type") == "ShareImage")
        {
            FeedObjectTypeID = "5";
        }
        var FeedObjectFilePath = "";
        var FeedByID = "1";
        var FeedVisibilityID = "3";
        var ApplicationFeedEventType_ID = "1";
        var Target_ID = "1";
        var BOTID = "0";
        var FeedByContactid = urlParam("ContactID");

        //FeedByContactid = urlParam("ContactID");
        var MemberContactID = $(this).attr("members");
        var ObjectSourceID = "0";
        if (MemberContactID == undefined) {
            MemberContactID = "";
        }
        //if (FeedChannelID == $("#user_feedchannelid").val()) {
        FeedVisibilityID = $(".ShareGroupPrivacyType:checked").val();
        //}
        var VisibilityExceptFriendList = "";
        var VisibilitySpecificFriendList = "";
        var CustomFriendListID = "";
        var Latitude = "0.00";

        var Longitude = "0.00";

        var Place = "";
        //var PlaceTagValue = Place.split(",")[0].trim();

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
        var ParticipantTypeID = $("#SharePost").attr("ParticipantTypeID");
        //var LinkURL = $("#ShareLinkDetail").attr("post_url");
        if ($(".ShareToEntity:Checked").length > 0) {
            $(".ShareToEntity:Checked").each(function () {
                FeedChannelID = $(this).attr("FeedChannelID");
                IsMessageFeed = $(this).attr("IsMessageFeed");
               // if (ParticipantTypeID == "9") {
                WorkTeamID = "0";
                    if (WorkTeamID != undefined) {
                        WorkTeamID = "0";
                    }
                    
                
                crm_Insert_Feed_Post(FeedChannelID, WorkTeamID, FormatText, FeedObjectTypeID, FeedByID, FeedVisibilityID,
                    ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, MemberContactID, "", VisibilityExceptFriendList,
                    VisibilitySpecificFriendList, CustomFriendListID, IsMessageFeed, Place, Latitude, Longitude, ObjectSourceID, "0", "0", "BacktoPage","0");
                
            });
            if (urlParam("type") == "ShareImage") {
                var userFeedChannelID = GetFeedChannelID(urlParam("ContactID"));
                DeleteTempFiles(userFeedChannelID, "");
            }
            
        }
        else {
            FeedChannelID = GetFeedChannelID(urlParam("ContactID"));
            WorkTeamID = "0";
            crm_Insert_Feed_Post(FeedChannelID, WorkTeamID, FormatText, FeedObjectTypeID, FeedByID, FeedVisibilityID,
                ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, MemberContactID, "", VisibilityExceptFriendList,
                VisibilitySpecificFriendList, CustomFriendListID, "0", Place, Latitude, Longitude, ObjectSourceID, "0", "0", "BacktoPage", "0");

            if (urlParam("type") == "ShareImage") {
                //var userFeedChannelID = GetFeedChannelID(urlParam("ContactID"));
                var userFeedChannelID = $("#user_FeedChannelID").val();
                DeleteTempFiles(userFeedChannelID, "");
            }
        }


    });

    function GetFeedChannelID(ContactID) {
        var FeedChannelID = "";
        $.ajax({
            type: "GET",
            url: "/workplace/GetUserInfo",
            data: { ContactID: ContactID },
            async: false,
            success: function (response) {
                FeedChannelID = response.FeedChannelID;
            }
        });
        return FeedChannelID;
    }

    var TempFiles = [];

    function crm_Insert_Feed_Post(FeedChannelID, WorkTeamID, FormatText, FeedObjectTypeID, FeedByID, FeedVisibilityID,
        ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, MemberContactID, Type, VisibilityExceptFriendList,
        VisibilitySpecificFriendList, CustomFriendListID, IsMessageFeed, Place, Latitude, Longitude, ObjectSourceID, ActivityID, ListingID, BackToPage, LanguageID) {
        var FeedID = "";
        $.ajax({
            type: "GET",
            url: "/workplace/crm_Insert_Feed_Post",
            data: {
                FeedChannelID: FeedChannelID, WorkTeamID: WorkTeamID, FormatText: FormatText, FeedObjectTypeID: FeedObjectTypeID, FeedByID: FeedByID,
                FeedVisibilityID: FeedVisibilityID, ApplicationFeedEventType_ID: ApplicationFeedEventType_ID,
                Target_ID: Target_ID, BOTID: BOTID, FeedByContactid: FeedByContactid, MemberContactID: MemberContactID, Type: Type, VisibilityExceptFriendList: VisibilityExceptFriendList,
                VisibilitySpecificFriendList: VisibilitySpecificFriendList,
                CustomFriendListID: CustomFriendListID, IsMessageFeed: IsMessageFeed, IsPosted: "1", ActivityID: ActivityID, ListingID: ListingID, FeedID: "0", LanguageID: LanguageID
            },
            async: false,
            success: function (response) {
                //alert('inserted');
                FeedID = response;
                if (isMobile.any()) {
                    window.location.href = "intent://CheckInFlag=0&FeedID=" + FeedID + "#Intent;scheme=http;";
                }
                if (urlParam("type") == "ShareLink") {
                    var WebsiteURL = $("#ShareLinkDetail").attr("Website");
                    var LinkTitle = $("#ShareLinkDetail").attr("WebsiteTitle");
                    var LinkURL = $("#ShareLinkDetail").attr("post_url");
                    var LinkDescription = $("#ShareLinkDetail").attr("description");
                    var LinkImagePath = $("#ImageLink").attr("src");
                    var WebsiteName = $("#ShareLinkDetail").attr("WebsiteName");
                    $.ajax({
                        type: "GET",
                        url: "/workplace/crm_feed_insert_LinkShare",
                        data: { LinkURL: LinkURL, Blocked: "0", FeedID: FeedID, WebsiteName: WebsiteName },
                        async: false,
                        success: function (response) {
                            if (BackToPage != "") {
                                var backurl = urlParam("backpage");
                                if (backurl.indexOf("~") != -1) {
                                    window.location.href = backurl.replace(/~/g, "&");
                                }
                                else {
                                    window.location.href = backurl.replace(/!/g, "&");
                                }
                            }
                            
                        }

                    })
                }
                else if (urlParam("type") == "ShareImage") {
                    
                        if ($(".PostPhoto").length > 0) {
                            $(".PostPhoto").each(function () {
                                var FeedObjectFilePath = $(this).attr("src");
                                var FileSize = $(this).attr("FileSize");
                                var PlayDuration = $(this).attr("File_Duration");
                                var Width = $(this).attr("Width");
                                var Height = $(this).attr("Height");
                                FeedObjectFilePath = FeedObjectFilePath.replace("https://cdn.grapevine.work/grapevine.work", "").replace("#t=0.5", "");
                                var FeedIDpic = $(this).attr("FeedID");
                                var ObjectID = "0";
                                if (FeedIDpic == "0") {
                                    FeedChannelID = GetFeedChannelID(urlParam("ContactID"));
                                    ObjectID = get_sequence_FeedID(3);
                                    //if (!SharedToReel) {
                                        crm_insert_feed_objects(FeedID, FeedObjectFilePath, FeedChannelID, FileSize, "2", ObjectID, PlayDuration, "", Width, Height);
                                    //}
                                    
                                    //TempFiles.push(FeedObjectFilePath.replace(FeedChannelID, ObjectID));
                                }

                                UpdateObjectTypeID(FeedObjectFilePath, FeedID)
                                if (SharedToReel) {
                                    SharedToReel = "";
                                    UploadVideoToReel(FeedObjectFilePath, FeedID, FileSize, PlayDuration, ObjectID);
                                }
                            });
                            Crm_update_Feed_string(FeedID);

                        }
               
                }
            }
        });
        return FeedID;
    }

    function UploadVideoToReel(url, FeedID, ImageFileLength, files_duration, ObjectID) {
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
        
        var OutPutVideopath = "/" + FeedID + "/SPIN-" + Filename + ".mp4";
        //var VideoHLSPath = "/" + FeedID + "/" + Filename + ".m3u8";
        var VideoHLSPath = "/" + FeedID + "/master.m3u8";
        var VideoMPDPath = "/" + FeedID + "/" + Filename + ".mpd";
        var VideoImagePath = "/" + FeedID + "/thumbnail.jpg"
        crm_insert_feed_object_reel(FeedID, OutPutVideopath, ImageFileLength, "2", "50", files_duration
        , "1", "0", VideoImagePath, "", "0", VideoHLSPath, VideoMPDPath, ObjectID, AudioReference);
        OutPutVideopath = OutPutVideopath.split("/");
        OutPutVideopath = OutPutVideopath.join("\\");
        var VideoStartPoint = 0;
        VideoStartPoint = parseInt(VideoStartPoint);
        var VideoDuration = 30;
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


        var AudioStartPoint = "";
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
            
            $("#toast-container").hide();
            var FeedChannelID = $("#user_FeedChannelID").val();
            DeleteTempFiles(FeedChannelID, "");
            var backurl = urlParam("backpage");
            if (backurl.indexOf("~") != -1) {
                window.location.href = backurl.replace(/~/g, "&");
            }
            else {
                window.location.href = backurl.replace(/!/g, "&");
            }
        }, 1000)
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

    function UpdateObjectTypeID(FeedObjectFilePath, FeedID) {
        var FeedObjectTypeID="";
        var ObjectTypeID="";
        var exten = FeedObjectFilePath.split('.');
        exten = exten[exten.length - 1];
        var ObjectTypeID = "5";
        if (exten == "jpg" || exten == "jpeg" || exten == "png") {

            FeedObjectTypeID = "5";
            ObjectTypeID = "31";
        }
        else if (exten == "mp4" || exten == "mkv" || exten == "gif" || exten == "3gp" || exten == "wmv" || exten == "webm") {
            FeedObjectTypeID = "6";
            ObjectTypeID = "31";
        }
        else if (exten == "xlsx" || exten == "xls" || exten == "doc" || exten == "docx" || exten == "ppt" || exten == "pptx" || exten == "txt" || exten == "pdf") {
            FeedObjectTypeID = "10";
            ObjectTypeID = "10";

        }
        else if (exten == "mp3") {
            FeedObjectTypeID = "13";
            ObjectTypeID = "31";
        }
        if (urlParam("PhotoType") == "FileUploading") {
            ObjectTypeID = "10";
        }
        $.ajax({
            type: "GET",
            url: "/workplace/UpdatePollImageActivityTypeID",
            data: { ActivityImagePath: "", FeedObjectTypeID: ObjectTypeID, ActivityID: "0", FeedID: FeedID },
            async: false,
            success: function (response) {
                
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
    function Crm_update_Feed_string(FeedID) {
        $.ajax({
            type: "GET",
            url: "/workplace/Crm_update_Feed_string",
            data: { WebsiteID: "9", FeedID: FeedID },
            async: false,
            success: function (resposne) {

            }


        })
    }

    $(document).on("click", ".deletetempfilebyid", function () {
        var FeedChannelID = urlParam("FeedChannelID");
        var TempfileID = $(this).attr("FileLink");
        var FeedID = $(this).attr("FeedID");
        var ObjectID = $(this).attr("ObjectID");
        
        $.ajax({
            type: "GET",
            //url: "/workplace/DeleteFileFromBucket",
            url: "/workplace/DeleteFileFromFtp",
            data: { FeedObjectFilePath: TempfileID, FeedChannelID: FeedChannelID },
            async: false,
            success: function (response) {
                //var backurl = urlParam("backpage");
                //if (backurl.indexOf("~") != -1) {
                //    window.location.href = backurl.replace(/~/g, "&");
                //}
                //else {
                //    window.location.href = backurl.replace(/!/g, "&");
                //}
            }
        })
    });
    function DeleteTempFiles(FeedChannelID, FeedObjectFilePath) {
        $.ajax({
            type: "GET",
            //url: "/workplace/DeleteFileFromBucket",
            url: "/workplace/DeleteFileFromFtp",
            data: { FeedChannelID: FeedChannelID, FeedObjectFilePath: FeedObjectFilePath },
            async: false,
            success: function (response) {

           
                    var backurl = urlParam("backpage");
                    if (backurl.indexOf("~") != -1) {
                        window.location.href = backurl.replace(/~/g, "&");
                    }
                    else {
                        window.location.href = backurl.replace(/!/g, "&");
                    }
                
            }
        });
    }
    function crm_insert_feed_objects(FeedID, FeedObjectFilePath, FeedChannelID, FileSize, ObjectSourceID, ObjectID, PlayDuration, VideoType, Width, Height) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_objects",
            data: {
                WebsiteID: "9", FeedID: FeedID, FeedObjectFilePath: FeedObjectFilePath,
                FeedChannelID: FeedChannelID, FileSize: FileSize,
                ObjectSourceID: ObjectSourceID, ObjectID: ObjectID,
                PlayDuration: PlayDuration, VideoType: VideoType,
                videoWidth: Width, videoHeight: Height,
            },
            async: false,
            success: function (response) {

            },
            error: function (response) {

            }
        });
    }

    function crm_insert_feed_object_reel(FeedID, FeedObjectFilePath, FileSize, ObjectSourceID, FeedObjectTypeID, PlayDuration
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
    $(document).on("click", ".ShareGroupPrivacyType", function () {
        $(".ShareGroupPrivacyType").removeAttr("checked");
        $(".ShareGroupPrivacyType").prop("checked", false);
        $(this).attr("checked", true);
        $(this).prop("checked", true);
    })

    $(document).on("click", "#backtohome", function () {
        //$(".pageloader").addClass("showloader");
        var FeedChannelID = urlParam("FeedChannelID");
        DeleteTempFiles(FeedChannelID, "")
        


    });
    $(document).on("click", ".sharepost_popup", function () {
        var members = $(this).attr("members");
        var FeedChannelID = $(this).attr("FeedChannelID");
        var WorkTeamID = $(this).attr("WorkTeamID");
        var IsMessageFeed = $(this).attr("IsMessageFeed");

        var FeedID=CreateFeedPost(members, FeedChannelID, WorkTeamID, IsMessageFeed, $(this), "button","15");
        
        var ShareToPostHeader = $("#ShareToPostHeader").html();
        if (ShareToPostHeader == "Share to a Page's Story") {
            var NewFeedID = Insert_Crm_Feed_SharePost(FeedID, FeedChannelID, ShareText, "4", "", "0");
            crm_insert_feed_stories("Insert", FeedChannelID, NewFeedID, "72", "0");
            $("#sharepost").modal("close");
            //crm_get_Feed_Stories(SelfStories, PageNo, SearchID, IgnoreHoursToKeepLive, FeedChannelID, PageSize, ListingID, ActivityID)
            //crm_get_Feed_Stories("1", "1", "0", "1", "0", "40", 0, 0);
            M.toast({ html: "Story created..!!" }, 1000);
            setTimeout(function () {
                DeleteTempFiles(FeedChannelID, "");
                $("#toast-container").hide();
                var backurl = urlParam("backpage");
                if (backurl.indexOf("~") != -1) {
                    window.location.href = backurl.replace(/~/g, "&");
                }
                else {
                    window.location.href = backurl.replace(/!/g, "&");
                }
            }, 1000)
        }
       
    });

    $(document).on("click", ".OpenWhatsapp", function () {
        var url = $(this).attr("url");
        if (!desktop) {
            window.location.href = "https://wa.me/?text=" + url;
        }
        else {
            url = url.replace("!", "=");
            window.open("https://api.whatsapp.com/send?text=" + url, "_blank");
        }
    })
    //$(document).on("click", ".sharepost_popup", function () {
    //    //var FeedID = $("#SharePost").attr("FeedID");
    //    var FormatText = $("#Share_Text_popup").val();
    //    var VisibilityID = $(".GroupPrivacyType:checked").val();
    //    if (VisibilityID == undefined) {
    //        VisibilityID = $(".ShareGroupPrivacyType:checked").val();
    //    }
    //    var FeedObjectTypeID = "15";
    //    var FeedObjectFilePath = "";
    //    var FeedByID = "1";
    //    var FeedVisibilityID = "3";
    //    var ApplicationFeedEventType_ID = "1";
    //    var Target_ID = "1";
    //    var BOTID = "0";
    //    var FeedByContactid = urlParam("ContactID");

    //    //FeedByContactid = urlParam("ContactID");
    //    var MemberContactID = $(this).attr("members");
    //    var ObjectSourceID = "0";
    //    if (MemberContactID == undefined) {
    //        MemberContactID = "";
    //    }


    //    //var VisibilityID = $(".Crm_FeedVisiblity.active").attr("VisibilityID");
    //    var FeedChannelID = $(this).attr("FeedChannelID");
    //    var VisibilityExceptFriendList = "";
    //    var VisibilitySpecificFriendList = "";
    //    var CustomFriendListID = "";

    //    var Latitude = "0.00";

    //    var Longitude = "0.00";

    //    var Place = "";
    //    if (VisibilityID == "6") {
    //        $(".SpecificFriends:checked").each(function () {
    //            if (VisibilitySpecificFriendList == "") {
    //                VisibilitySpecificFriendList = $(this).attr("contactid");
    //            }
    //            else {
    //                VisibilitySpecificFriendList = VisibilitySpecificFriendList + "," + $(this).attr("contactid");
    //            }
    //        });
    //    }
    //    else if (VisibilityID == "5") {
    //        $(".FriendsExcept:checked").each(function () {
    //            if (VisibilityExceptFriendList == "") {
    //                VisibilityExceptFriendList = $(this).attr("contactid");
    //            }
    //            else {
    //                VisibilityExceptFriendList = VisibilityExceptFriendList + "," + $(this).attr("contactid");
    //            }
    //        });
    //    }
    //    else if (VisibilityID == "8") {
    //        $(".CustomList:checked").each(function () {
    //            if (CustomFriendListID == "") {
    //                CustomFriendListID = $(this).attr("contactid");
    //            }
    //            else {
    //                CustomFriendListID = CustomFriendListID + "," + $(this).attr("contactid");
    //            }
    //        });
    //    }

    //    // if (ParticipantTypeID == "9") {
    //    WorkTeamID = $(this).attr("WorkTeamID");
    //    if (WorkTeamID != undefined) {
    //        WorkTeamID = "0";
    //    }
    //    var IsMessageFeed=$(this).attr("IsMessageFeed");

    //    crm_Insert_Feed_Post(FeedChannelID, WorkTeamID, FormatText, FeedObjectTypeID, FeedByID, VisibilityID,
    //        ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, MemberContactID, "", VisibilityExceptFriendList,
    //        VisibilitySpecificFriendList, CustomFriendListID, IsMessageFeed, Place, Latitude, Longitude, ObjectSourceID, "0", "0", "");
    //    $(this).html("Posted");
    //    $(this).addClass("disabled");
    //});

    function CreateFeedPost(members, FeedChannelID, WorkTeamID, IsMessageFeed, elem, type, FeedObjectTypeID, LanguageID) {
        var FormatText = $("#Share_Text_popup").val();
        var VisibilityID = $(".GroupPrivacyType:checked").val();
        if (VisibilityID == undefined) {
            VisibilityID = $(".ShareGroupPrivacyType:checked").val();
        }
        //var FeedObjectTypeID = "15";
        var FeedObjectFilePath = "";
        var FeedByID = "1";
        var FeedVisibilityID = "3";
        var ApplicationFeedEventType_ID = "1";
        var Target_ID = "1";
        var BOTID = "0";
        var FeedByContactid = urlParam("ContactID");

        //FeedByContactid = urlParam("ContactID");
        var MemberContactID = members;
        var ObjectSourceID = "0";
        if (MemberContactID == undefined) {
            MemberContactID = "";
        }


        //var VisibilityID = $(".Crm_FeedVisiblity.active").attr("VisibilityID");
        var FeedChannelID = FeedChannelID;
        var VisibilityExceptFriendList = "";
        var VisibilitySpecificFriendList = "";
        var CustomFriendListID = "";

        var Latitude = "0.00";

        var Longitude = "0.00";

        var Place = "";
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

        // if (ParticipantTypeID == "9") {
        WorkTeamID = WorkTeamID;
        if (WorkTeamID != undefined) {
            WorkTeamID = "0";
        }
        var IsMessageFeed = IsMessageFeed;

       var FeedID= crm_Insert_Feed_Post(FeedChannelID, WorkTeamID, FormatText, FeedObjectTypeID, FeedByID, VisibilityID,
            ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, MemberContactID, "", VisibilityExceptFriendList,
            VisibilitySpecificFriendList, CustomFriendListID, IsMessageFeed, Place, Latitude, Longitude, ObjectSourceID, "0", "0", "",LanguageID);
        if (type=="button" && !elem) {
            $(elem).html("Posted");
            $(elem).addClass("disabled");
        }
        return FeedID;
    }
    $(document).on("change", ".ShareToEntity", function () {
        $("#TaggedShareToEntity").html("");
        
        $(".ShareToEntity:checked").each(function () {
            $("#TaggedShareToEntity").append("<a href='#!' WorkTeamID='" + $(this).attr("WorkTeamID") + "' FeedChannelID='" + $(this).attr("FeedChannelID") + "' class='c_black center-align mlr8px-im  mw50px padding5px ShareToEntityChecked'>" +
                        "<img src='" + $(this).attr("Profile_Pic") + "' alt_firstleter='" + $(this).attr("Profile_Name").trim().substring(0,1) + "' height='35' width='35' class='vam  circle'>" +
                        "<div class='text_ellipse'>" + $(this).attr("Profile_Name") + "</div>" +
                    "</a>");
        });
        if ($(".ShareToEntity:checked").length == 1) {
            $("a[href='#Destination']").html($($(".ShareToEntity:checked")[0]).attr("Profile_Name"));
        }
        else if ($(".ShareToEntity:checked").length == 2) {
            $("a[href='#Destination']").html($($(".ShareToEntity:checked")[0]).attr("Profile_Name") + " and " + $($(".ShareToEntity:checked")[1]).attr("Profile_Name"));
        }
    });
});


