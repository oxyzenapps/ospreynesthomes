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
var app = angular.module("Music", ['angular.filter']).config([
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

app.controller("MusicPage", function ($scope, $http, $timeout, $filter, $compile) {
    ///Music start
    //100415--2073
    var MusicFrom = urlParam("MusicFrom");
    $scope.LoginUserImage = $("#user_image").val();
    OpenMusic();
    function urlParam(name) {
        var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
        if (results == null) {
            return null;
        }
        else {
            return decodeURI(results[1]) || 0;
        }
    }
    $(document).on("click", ".OpenMusicProfileLiked", function (e) {
        var FeedChannelID = urlParam("FeedChannelID");
        var PageID = "2073";
        $http.get("/workplace/GetPageDetails?FeedChannelID=100415&LoginFeedChannelID=" + FeedChannelID).then(function mySuccess(response) {

            $scope.SinglePageRecord = $.parseJSON(response.data.ActionResult.result);
            $scope.SinglePageData = $scope.SinglePageRecord.table[0];
            $("#SearchMusicText").attr("FeedChannelPageID", PageID);
            var PageName = $scope.SinglePageData.pagename;
            var Logo = $scope.SinglePageData.logo;;
            $(".musicImage").attr("src", Logo);
            $(".musicName").html(PageName);
        });
        var SearchString = $("#SearchMusicText").val();
        var OnlySearch = "0";
        var SearchID = $(this).attr("rowid");
        var ResultTypeID = $(this).attr("ResultTypeID");
        var ID = $(this).attr("id");
        ScrollAtrist = "LikedSongs";
        $(".ContentDivAlbum").addClass("hide");
        $(".LoaderDivAlbum").removeClass("hide");
        crm_get_feed_media_search(FeedChannelID, PageID, SearchString, OnlySearch, SearchID, ResultTypeID, ID);
    });

    
    function OpenMusic() {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var FeedChannelID = "100415";
        var PageID = "2073";
        if (MusicFrom == "SinglePage") {
            FeedChannelID = urlParam("FeedChannelID");
        }
        $http.get("/workplace/GetPageDetails?FeedChannelID=" + FeedChannelID+"&LoginFeedChannelID=" + LoginFeedChannelID).then(function mySuccess(response) {

            $scope.SinglePageRecord = $.parseJSON(response.data.ActionResult.result);
            $scope.SinglePageData = $scope.SinglePageRecord.table[0];
            $scope.SinglePageData._FeedChannelPageCategory = $scope.SinglePageRecord.table1;
            $scope.FeedChannelPageTypeID = $scope.SinglePageData.feedchannelpagetypeid;
            $(".musicPageType").attr("AlbumTypeID", $scope.SinglePageData._FeedChannelPageCategory[0].albumtypeid);
            if (MusicFrom == "SinglePage") {
                PageID = $scope.SinglePageData.feedchannelpageid;
            }
            $("#SearchMusicText").attr("FeedChannelPageID", PageID);
            var PageName = $scope.SinglePageData.pagename;
            var Banner = $scope.SinglePageData.banner;
            var Logo = $scope.SinglePageData.logo;
            var FeedChannelPageCategoryID = $scope.SinglePageData._FeedChannelPageCategory[0].feedchannelpagecategoryid;
            var FeedChannelPageCategory = $scope.SinglePageData._FeedChannelPageCategory[0].feedchannelpagecategory;
            $scope.FeedChannelPageCategoryID = FeedChannelPageCategoryID;
            $(".musicBanner").attr("src", Banner);
            $(".musicImage").attr("src", Logo);
            $(".musicName").html(PageName);
            $(".musicPageType").html(FeedChannelPageCategory);
        });
        if (MusicFrom == "SinglePage") {
            crm_get_feed_media_homepage(PageID,"0","0");
        }
        else {
            crm_get_feed_media_homepage(0, 15, 48);
        }
    }   

    $(document).on("click", ".OpenMusicplaylist", function (e) {
        var FeedChannelID = $("#user_FeedChannelID").val();
        GetAllAlbums("0", "0", "1", "", FeedChannelID, "4", "1", "20", "", "1", "1");

        var PageID = "2073";
        if (MusicFrom == "SinglePage") {
            PageID = $scope.SinglePageData.feedchannelpageid;
        }
        var FeedChannelPageTypeID = $scope.FeedChannelPageTypeID;
        var FeedChannelPageCategoryID = $scope.FeedChannelPageCategoryID;
        crm_get_feed_likes_mediapage(PageID, FeedChannelPageTypeID, FeedChannelPageCategoryID);
    });
    function crm_get_feed_likes_mediapage(PageID, FeedChannelPageTypeID, FeedChannelPageCategory) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/crm_get_feed_likes_mediapage?LoginFeedChannelID=" + LoginFeedChannelID + "&PageID=" + PageID + "&FeedChannelPageTypeID=" + FeedChannelPageTypeID + "&FeedChannelPageCategory=" + FeedChannelPageCategory).then(function mySuccess(response) {
            $scope.likes_mediapage = response.data;

        });
    }
    $(document).on("click", "#SearchMusicBtn", function (e) {
        var PageID = "2073";
        if (MusicFrom == "SinglePage") {
            PageID = $scope.SinglePageData.feedchannelpageid;
        }
        var SearchString = $("#SearchMusicText").val();
        var OnlySearch = "1";
        var SearchID = "0";
        var ResultTypeID = "0";
        var ID = "";
        var LoginFeedChannelID = $("#user_FeedChannelID").val();

        crm_get_feed_media_search(LoginFeedChannelID, PageID, SearchString, OnlySearch, SearchID, ResultTypeID, ID);

        e.stopImmediatePropagation();
    });
    $(document).on("click", ".SearchArtists", function (e) {
        var Artists = $(this).attr("Artists");
        var PageID = "2073";
        if (MusicFrom == "SinglePage") {
            PageID = $scope.SinglePageData.feedchannelpageid;
        }
        var SearchString = Artists;
        $("#SearchMusicText").val(Artists);
        var OnlySearch = "1";
        var SearchID = "0";
        var ResultTypeID = "0";
        var ID = "";
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        crm_get_feed_media_search(LoginFeedChannelID, PageID, SearchString, OnlySearch, SearchID, ResultTypeID, ID);

        e.stopImmediatePropagation();
    });
    $(document).on("change", ".AddtoMusicPlaylist", function (e) {
        var FeedChannelID = $("#user_FeedChannelID").val();
        var FeedID = $(this).attr("FeedID");
        var FeedChannelPageTypeID = $scope.FeedChannelPageTypeID;

        $("#selected_item_move").modal("open");
        $("#selected_item_move").attr("SaveItem", "Add");
        var AlbumTypeID = $(".musicPageType").attr("AlbumTypeID");
        crm_feed_album_types(AlbumTypeID);
        $("#saveditem_recnet_more_option").attr("FeedID", FeedID);
        $(".PlaylistHeight").attr("PageName", "Music");
        GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10", "", "0");
        e.stopImmediatePropagation();
    });
    

    $(document).on("change", ".musicCategory", function () {
        var FeedChannelPageCategory = $(this).attr("FeedChannelPageCategory");
        var FeedChannelPageCategoryID = $(this).attr("FeedChannelPageCategoryID");
        var AlbumTypeID = $(this).attr("AlbumTypeID");
        $(".musicPageType").html(FeedChannelPageCategory);
        $(".musicPageType").attr("FeedChannelPageCategoryID", FeedChannelPageCategoryID);
        $(".musicPageType").attr("AlbumTypeID", AlbumTypeID);

    });
    $(document).on("click", ".SaveAsQueueToPlaylist", function (e) {
        var FeedChannelID = $("#user_FeedChannelID").val();
        var AlbumTypeID = $(".musicPageType").attr("AlbumTypeID");

        crm_feed_album_types(AlbumTypeID);
        $("#All_item_moveQueue").modal("open");
        $("#All_item_moveQueue").attr("SaveItem", "Add");
        $(".PlaylistHeight").attr("PageName", "Music");
        GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10", "", "", "", "0");
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".SaveAllToPlaylist", function (e) {
        var AlbumID = $(this).attr("AlbumID");
        var PrevAlbumID = $(this).attr("PrevAlbumID");
        var FeedChannelID = $("#user_FeedChannelID").val();
        var QueueDetails = $scope.QueueDetails._FeedMediaQueue;
        var FeedChannelPageTypeID = $scope.FeedChannelPageTypeID;
        var AlbumTypeID = "4";
        if (FeedChannelPageTypeID == "14") {
            AlbumTypeID = "6";
        }
        else {
            AlbumTypeID = "4";
        }
        $.each(QueueDetails, function (i) {
            var FeedID = QueueDetails[i].TrackFeedID;
            InsertFeedInCollection(FeedChannelID, AlbumID, FeedID, "Add", "", PrevAlbumID, AlbumTypeID);
        })

        
        GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10", "", "0");
        e.stopImmediatePropagation();
    });
    $("#musicplaylist").scroll(function (e) {
        if ($("#musicplaylist_personal").hasClass("active")) {
            var windowheight = $(this).height();
            var documentheight = $(this).find("#musicplaylist_personal").height();
            var scrolltop = $(this).scrollTop();
            var x = windowheight + scrolltop + 5;

            if (x == documentheight || x > documentheight) {
                $("#musicplaylist").addClass("bottomloader");
                var PageNo = $scope.PageNoMusicPriPlaylist;
                PageNo = parseInt(PageNo) + 1;
                var FeedChannelID = $("#user_FeedChannelID").val();
                if (CountLoad == 0) {
                    GetAllAlbums("0", "0", "1", "", FeedChannelID, "4", PageNo, "20", "", "", "", "1", "1");
                    CountLoad = PageNo;
                }
                if (CountLoad != PageNo) {
                    GetAllAlbums("0", "0", "1", "", FeedChannelID, "4", PageNo, "20", "", "", "", "1", "1");
                    CountLoad = PageNo;
                }
                $("#musicplaylist").removeClass("bottomloader");
            } else {
                $("#musicplaylist").removeClass("bottomloader");
            }
        }
        else if ($("#musicplaylist_friends").hasClass("active")) {
            var windowheight = $(this).height();
            var documentheight = $(this).find("#musicplaylist_friends").height();
            var scrolltop = $(this).scrollTop();
            var x = windowheight + scrolltop + 5;

            if (x == documentheight || x > documentheight) {
                $("#musicplaylist").addClass("bottomloader");
                var PageNo = $scope.PageNoMusicPriPlaylist;
                PageNo = parseInt(PageNo) + 1;
                var FeedChannelID = $("#user_FeedChannelID").val();
                if (CountLoad == 0) {
                    GetAllAlbums("0", "0", "1", "", FeedChannelID, "4", PageNo, "20", "", "", "", "1", "1");
                    CountLoad = PageNo;
                }
                if (CountLoad != PageNo) {
                    GetAllAlbums("0", "0", "1", "", FeedChannelID, "4", PageNo, "20", "", "", "", "1", "1");
                    CountLoad = PageNo;
                }
                $("#musicplaylist").removeClass("bottomloader");
            } else {
                $("#musicplaylist").removeClass("bottomloader");
            }
        }
        else if ($("#musicplaylist_public").hasClass("active")) {
            var windowheight = $(this).height();
            var documentheight = $(this).find("#musicplaylist_public").height();
            var scrolltop = $(this).scrollTop();
            var x = windowheight + scrolltop + 5;

            if (x == documentheight || x > documentheight) {
                $("#musicplaylist").addClass("bottomloader");
                var PageNo = $scope.PageNoMusicPriPlaylist;
                PageNo = parseInt(PageNo) + 1;
                var FeedChannelID = $("#user_FeedChannelID").val();
                if (CountLoad == 0) {
                    GetAllAlbums("0", "0", "1", "", FeedChannelID, "4", PageNo, "20", "", "", "", "1", "1");
                    CountLoad = PageNo;
                }
                if (CountLoad != PageNo) {
                    GetAllAlbums("0", "0", "1", "", FeedChannelID, "4", PageNo, "20", "", "", "", "1", "1");
                }
                $("#musicplaylist").removeClass("bottomloader");
            } else {
                $("#musicplaylist").removeClass("bottomloader");
            }
        }

    });

    $("#musicalbum").scroll(function (e) {
        if (ScrollAtrist == "Artist") {
            var windowheight = $(this).height();
            var documentheight = $(this).find(".TracksDivHeight").height();
            var scrolltop = $(this).scrollTop();

            var x = windowheight + scrolltop + 5;

            if (x == documentheight || x > documentheight) {
                $("#musicalbum").addClass("bottomloader");
                var PageNo = $(".TracksDivHeight").last().attr("PageNo");
                PageNo = parseInt(PageNo) + 1;
                var PageID = $("#SearchMusicText").attr("FeedChannelPageID");
                var ID = $scope.ArtistID;
                var LoginFeedChannelID = $("#user_FeedChannelID").val();
                if (CountLoad == 0) {
                    crm_get_feed_media_search(LoginFeedChannelID, PageID, "", "0", "1", "4", ID, PageNo, "10");
                    CountLoad = PageNo;
                }
                if (CountLoad != PageNo) {
                    crm_get_feed_media_search(LoginFeedChannelID, PageID, "", "0", "1", "4", ID, PageNo, "10");
                    CountLoad = PageNo;
                }
                $("#musicalbum").removeClass("bottomloader");
            } else {
                $("#musicalbum").removeClass("bottomloader");
            }
        }
        else if (ScrollAtrist == "LikedSongs") {
            var windowheight = $(this).height();
            var documentheight = $(this).find("#TracksDivHeight").height();
            var scrolltop = $(this).scrollTop();

            var x = windowheight + scrolltop + 5;

            if (x == documentheight || x > documentheight) {
                $("#musicalbum").addClass("bottomloader");
                var PageNo = $("#TracksDivHeight").find(".TracksDivHeight").last().attr("PageNo");
                PageNo = parseInt(PageNo) + 1;
                var PageID = $("#SearchMusicText").attr("FeedChannelPageID");
                if (PageID == undefined) {
                    PageID = "2073";
                    if (MusicFrom == "SinglePage") {
                        PageID = $scope.SinglePageData.feedchannelpageid;
                    }
                }

                var LoginFeedChannelID = $("#user_FeedChannelID").val();
                if (CountLoad == 0) {
                    crm_get_feed_media_search(LoginFeedChannelID, PageID, "", "0", "1", "-1", "", PageNo, "10");
                    CountLoad = PageNo;
                }
                if (CountLoad != PageNo) {
                    crm_get_feed_media_search(LoginFeedChannelID, PageID, "", "0", "1", "-1", "", PageNo, "10");
                    CountLoad = PageNo;
                }
                $("#musicalbum").removeClass("bottomloader");
            } else {
                $("#musicalbum").removeClass("bottomloader");
            }
        }
    });
    var ScrollAtrist = "";
    $(document).on("click", ".OpenMusicAlbum", function (e) {
        var PageID = "2073";
        if (MusicFrom == "SinglePage") {
            PageID = $scope.SinglePageData.feedchannelpageid;
        }
        var SearchString = $("#SearchMusicText").val();
        var OnlySearch = "0";
        var SearchID = $(this).attr("rowid");
        var ResultTypeID = $(this).attr("ResultTypeID");
        var ID = $(this).attr("id");

        if (ResultTypeID == "4") {
            ScrollAtrist = "Artist";
            $scope.ArtistID = ID;
        }
        else if (ResultTypeID == "-1") {
            ScrollAtrist = "LikedSongs";
        }
        else {
            ScrollAtrist = "";
        }
        $(".ContentDivAlbum").addClass("hide");
        $(".LoaderDivAlbum").removeClass("hide");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        crm_get_feed_media_search(LoginFeedChannelID, PageID, SearchString, OnlySearch, SearchID, ResultTypeID, ID);

    });
    $(document).on("click", ".ClearSearchMusic", function (e) {
        $scope.crm_get_feed_media_search = [];
        $("#SearchMusicText").val("");
    });
    function crm_get_feed_media_search(LoginFeedChannelID, PageID, SearchString, OnlySearch, SearchID, ResultTypeID, ID, PageNo, PageSize) {
        if (PageNo == undefined) {
            PageNo = "1";
        }
        if (PageSize == undefined) {
            PageSize = "10";
        }
        $http.get("/workplace/crm_get_feed_media_search?LoginFeedChannelID=" + LoginFeedChannelID + "&PageID=" + PageID + "&SearchString=" + SearchString + "&OnlySearch=" + OnlySearch + "&SearchID=" + SearchID + "&ResultTypeID=" + ResultTypeID + "&ID=" + ID + "&PageNo=" + PageNo + "&PageSize=" + PageSize).then(function mySuccess(response) {
            if (OnlySearch == "1") {
                $scope.crm_get_feed_media_search = response.data;
            }
            else if (OnlySearch == "0") {
                if (ResultTypeID == "2") {
                    $scope.SingleMusicPlayer = response.data;
                }
                else {
                    if (PageNo == "1") {
                        $scope.SingleMedia_search = response.data;
                        $(".ContentDivAlbum").removeClass("hide");
                        $(".LoaderDivAlbum").addClass("hide");
                        CountLoad = 0;
                        dom_pxvalue();
                    }
                    else {
                        $scope.SingleMedia_search._SingleMediaSearchList = $scope.SingleMedia_search._SingleMediaSearchList.concat(response.data._SingleMediaSearchList);
                    }
                }
            }
        });
    }
    $(document).on("click", ".OpenMusicPlayer", function (e) {
        var PageID = "2073";
        if (MusicFrom == "SinglePage") {
            PageID = $scope.SinglePageData.feedchannelpageid;
        }
        var SearchString = $("#SearchMusicText").val();
        var OnlySearch = "0";
        var SearchID = $(this).attr("rowid");
        var ResultTypeID = $(this).attr("ResultTypeID");
        var ID = $(this).attr("id");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/crm_get_feed_media_search?LoginFeedChannelID=" + LoginFeedChannelID + "&PageID=" + PageID + "&SearchString=" + SearchString + "&OnlySearch=" + OnlySearch + "&SearchID=" + SearchID + "&ResultTypeID=" + ResultTypeID + "&ID=" + ID).then(function mySuccess(response) {
            $scope.SinglePlayer = response.data;
            var TrackFeedID = $scope.SinglePlayer._SingleMediaSearchList[0].TrackFeedID;
            var FeedChannelID = $("#user_FeedChannelID").val();
            if (TrackFeedID != undefined && TrackFeedID != null) {
                var FeedAlbumID = "0";
                var PlayNow = "1";
                crm_update_feed_media_queue("Insert", FeedChannelID, TrackFeedID, FeedAlbumID, PlayNow, "0");
            }
        });

    });
    $(document).on("click", ".InsertQueueView", function (e) {
        var TrackFeedID = $(this).attr("TrackFeedID");
        var FeedChannelID = $("#user_FeedChannelID").val();
        var FeedAlbumID = "0";
        var PlayNow = "1";
        crm_update_feed_media_queue("Insert", FeedChannelID, TrackFeedID, FeedAlbumID, PlayNow, "0");
    });
    $(document).on("click", ".QueuePlayAll", function (e) {
        var TrackFeedID = "0";
        var FeedChannelID = $("#user_FeedChannelID").val();
        var FeedAlbumID = $(this).attr("FeedAlbumID");
        var PlayNow = "1";
        crm_update_feed_media_queue("Insert Album", FeedChannelID, TrackFeedID, FeedAlbumID, PlayNow, "0");
    });
    $(document).on("click", ".PlayHomeMusic", function (e) {
        var TrackFeedID = $(this).attr("TrackFeedID");
        var FeedChannelID = $("#user_FeedChannelID").val();
        var FeedAlbumID = "0";
        var PlayNow = "1";
        crm_update_feed_media_queue("Insert", FeedChannelID, TrackFeedID, FeedAlbumID, PlayNow, "0");
    });
    $(document).on("click", ".GetDetailsOnTrackFeedID", function () {
        var FeedChannelID = $("#user_FeedChannelID").val();
        var TrackFeedID = $(this).attr("TrackFeedID");
        crm_update_feed_media_queue("get", FeedChannelID, TrackFeedID, "0", "0", "4");
    });
    $(document).on("click", ".GetDetailsOnTrack", function () {
        var FeedChannelID = $("#user_FeedChannelID").val();
        var TrackFeedID = $(this).attr("TrackFeedID");
        crm_update_feed_media_queue("get", FeedChannelID, TrackFeedID, "0", "0", "4");
    });
    $(document).on("click", ".OpenQueue", function () {
        var FeedChannelID = $("#user_FeedChannelID").val();
        crm_update_feed_media_queue("get", FeedChannelID, "0", "0", "0", "4");
    });
    $(document).on("click", ".QueueThreedot", function () {
        var Track = $(this).attr("Track");
        var AlbumID = $(this).attr("AlbumID");
        var TrackFeedID = $(this).attr("TrackFeedID");
        var Music = $(this).attr("Music");
        var AlbumName = $(this).attr("AlbumName");
        var TrackPic = $(this).attr("TrackPic");
        var TrackTitle = $(this).attr("TrackTitle");
        $(".QueueDTrackPic").attr("src", TrackPic);
        $(".QueueDTitle").html(TrackTitle);
        $(".QueueDAlbumName").html(AlbumName);
        $(".QueueDMusic").html(Music);
        $(".ShareMusicFile").attr("FeedID", TrackFeedID);
        $(".QueueMusicPlaylistFeedID").attr("FeedID", TrackFeedID);
        $(".GetDetailsOnTrackFeedID").attr("TrackFeedID", TrackFeedID);
        $(".IdAlbum").attr("id", AlbumID);
    });
    $(document).on("click", "#ClearMusicQueue", function () {
        var FeedChannelID = $("#user_FeedChannelID").val();
        crm_update_feed_media_queue("Delete", FeedChannelID, "0", "0", "0", "4");
    });
    $(document).on("click", ".ClearSingleMusicQueue", function () {
        var TrackFeedID = $(this).attr("TrackFeedID");
        var FeedChannelID = $("#user_FeedChannelID").val();
        crm_update_feed_media_queue("Delete", FeedChannelID, TrackFeedID, "0", "0", "4");
    });
    function crm_update_feed_media_queue(ActionType, FeedChannelID, FeedID, FeedAlbumID, PlayNow, GetAlbumTypeID, ModePrevNext) {
        $http.get("/workplace/crm_update_feed_media_queue?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID + "&FeedID=" + FeedID + "&FeedAlbumID=" + FeedAlbumID + "&PlayNow=" + PlayNow + "&GetAlbumTypeID=" + GetAlbumTypeID).then(function mySuccess(response) {
            if (ActionType == "next" || ActionType == "previous") {
                $scope.SingleMusicPlayer = response.data;

                if ($(".musicPageType").attr("AlbumTypeID") == "4") {
                    if ($scope.SingleMusicPlayer._FeedMediaQueue.length < 1) {
                        $("#musicplayscreen").modal("close");
                    }
                    else {
                        setTimeout(function () {
                            update = "0";
                            $("#SingleMusicPlayerPlayBtn").removeClass("onended");
                            if ($("#SingleMusicPlayerPlayBtn").attr("audio_reciever_self") != undefined && $("#SingleMusicPlayerPlayBtn").attr("audio_reciever_self") != "" && $("#SingleMusicPlayerPlayBtn").attr("audio_reciever_self") != " ") {
                                playAudiosself($("#SingleMusicPlayerPlayBtn"), 0);
                                CountNext = 0;
                            }
                            dom_pxvalue();
                            var TrackFeedID = $("#SingleMusicPlayerPlayBtn").attr("TrackFeedID");
                            if ($(".audio_self_player").length > 0) {

                                $(".audio_self_player").get(0).onplaying = function () {
                                    $("#SingleMusicPlayerPlayBtn").addClass("play_mode");
                                    $(".musicpalypause_ref").html('<i class="fa fa-pause"></i>')
                                    $(".musicdisco_ref").fadeIn()
                                }
                                $(".audio_self_player").get(0).onwaiting = function () {
                                    $(".musicpalypause_ref").html('<i class="fa fa-spinner fa-spin"></i>')
                                }
                                $(".audio_self_player").get(0).onpause = function () {
                                    $(".musicpalypause_ref").html('<i class="fa fa-play"></i>')
                                    $("#SingleMusicPlayerPlayBtn").removeClass("play_mode");
                                    $(".musicdisco_ref").hide()
                                }
                                $(".audio_self_player").get(0).addEventListener('timeupdate', function () {
                                    if (($(".audio_self_player").get(0).currentTime + 1) >= $(".audio_self_player").get(0).duration) {
                                        if ($("#RepeatSong").prop("checked") == true) {
                                            $("#SingleMusicPlayerPlayBtn").removeClass("play_mode");
                                            playAudiosself($("#SingleMusicPlayerPlayBtn"), 0);

                                            crm_update_feed_media_queue("update", FeedChannelID, TrackFeedID, "0", "0", "4", "2");//Update and Repeat
                                        }
                                        else {
                                            if (CountNext == 0) {
                                                //crm_update_feed_media_queue("next", FeedChannelID, "0", "0", "0", "4")
                                                crm_update_feed_media_queue("update", FeedChannelID, TrackFeedID, "0", "0", "4", "1");
                                                CountNext = 1;
                                            }
                                        }
                                    }
                                    if ($(".mymusicref_range").hasClass("onactiveaudioref")) {
                                        $(".mymusicref_range").removeClass("onactiveaudioref");
                                    }

                                    $scope.PlayerPercent = $(".PlayerPercent").val();
                                    if (parseInt($scope.PlayerPercent) > 20) {
                                        if (update == "0") {
                                            //var FeedChannelID = $("#user_FeedChannelID").val();
                                            crm_update_feed_media_queue("update", FeedChannelID, TrackFeedID, "0", "0", "4", "2");
                                            update = "1";
                                        }
                                    }
                                    if ($("#musicplayerwidget").hasClass("open")) {
                                        var curTime = $("#musicplayscreen .audioself-currentime").text();
                                        var durTime = $("#musicplayscreen .audioself-duration").text();
                                        var rangetimeline_ref = $("#musicplayscreen .range_timeline").css("width");
                                        if (!$(".mymusicref_range").hasClass("onactiveaudioref")) {
                                            $(".mymusicref_range").val($(".PlayerPercent").val());
                                            $(".mymusicref_rangtimeline").css("width", rangetimeline_ref);
                                        }

                                        $(".mymusicref_duration").text(durTime);
                                        $(".mymusicref_currenttime").text(curTime);
                                    }
                                });
                            }
                            crm_get_Feed_ad("0");
                            AdsVisible("stop");
                            clearTimeout(timeoutfortens);
                            var timeoutfortens = setTimeout(function () {
                                grapevineads("AdsVisibleScreen", 30);
                                AdsVisible("start");
                            }, 10000);
                            $(".SingleMusicPlayerNextBtn").attr("TrackFeedID", TrackFeedID);
                            $(".SingleMusicPlayerPrevBtn").attr("TrackFeedID", TrackFeedID);
                            $(".MiniPlayerImage").attr("src", $scope.SingleMusicPlayer._FeedMediaQueue[0].TrackPic);

                        }, 1000);

                    }
                }
                else {
                    $("#musicVideoplayscreen").modal("open");
                    videoSelfplay($("#VideoMusicPlayPage"), 0, "on");
                }

            }
            else if (ActionType == "Insert" || ActionType == "Insert Album") {
                if ($(".musicPageType").attr("AlbumTypeID") == "4") {
                    crm_update_feed_media_queue("next", FeedChannelID, "0", "0", "1", "4");
                }
                else {
                    crm_update_feed_media_queue("next", FeedChannelID, FeedID, "0", "1", "7");
                }
                if ($(".musicPageType").attr("AlbumTypeID") == "4") {
                    $("#musicplayscreen").modal("open");
                }
                else {
                    $("#musicVideoplayscreen").modal("open");
                }
            }

            else if (ActionType == "update") {

                if (ModePrevNext == "1") {
                    crm_update_feed_media_queue("next", FeedChannelID, "0", "0", "0", "4");
                }
                else if (ModePrevNext == "0") {
                    crm_update_feed_media_queue("previous", FeedChannelID, "0", "0", "0", "4");
                }
                else if (ModePrevNext == "2") {

                }
            }
            else if (ActionType == "get" || ActionType == "Delete") {

                if (ActionType == "Delete") {

                    crm_update_feed_media_queue("get", FeedChannelID, "0", "0", "0", "4");
                }
                else {
                    if (FeedID == "0") {
                        $scope.QueueDetails = response.data;
                    }
                    else {
                        $scope.SingleMusicDetails = response.data;
                    }
                }

            }
        });

    }
    $(document).on("input", ".mymusicref_range", function () {
        $(this).addClass("onactiveaudioref");
        var curValuepot = $(this).val();
        var durValuepot = $("#musicplayscreen .audioSelf_Valuebox ").attr("audioselftrackduration");
        var timechangeforaudioref = calc_pv(curValuepot, durValuepot);
        $(".audio_self_player").get(0).currentTime = timechangeforaudioref;
        $(".mymusicref_currenttime").text(secondsToHms(timechangeforaudioref))

    });

    $(document).on("click", ".musicpalypause_ref", function () {
        if ($("body").hasClass("audioselfpaly_active")) {
            if ($(".audio_self_player").get(0).paused == false) {
                $(".audio_self_player").get(0).pause();
            } else {
                $(".audio_self_player").get(0).play();
            }
        }
        else {
            $("#musicplayscreen").modal("open");
            var FeedChannelID = $("#user_FeedChannelID").val();
            crm_update_feed_media_queue("next", FeedChannelID, "0", "0", "0", "4");
        }
    });
    function crm_get_feed_media_homepage(PageID, PageTypeID, PageCategoryID) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/crm_get_feed_media_homepage?LoginFeedChannelID=" + LoginFeedChannelID + "&PageID=" + PageID + "&PageTypeID=" + PageTypeID + "&PageCategoryID=" + PageCategoryID).then(function mySuccess(response) {
            $scope.media_homepage = response.data;
            setTimeout(function () { dom_pxvalue(); }, 1000);
        });
    }
    $(document).on("click", ".musicplayer_close", function () {
        $("body").removeClass("audioselfpaly_active");
        $(".audio_self_player").removeClass("playbackmusic");

    });
    $(document).on("click", ".SingleMusicPlayerNextBtn", function (e) {
        var value = $scope.PlayerPercent;
        var FeedChannelID = $("#user_FeedChannelID").val();
        if (parseInt(value) > 20) {
            var FeedID = $(this).attr("TrackFeedID");
            crm_update_feed_media_queue("update", FeedChannelID, FeedID, "0", "0", "4", "1");
        }
        else {
            crm_update_feed_media_queue("next", FeedChannelID, "0", "0", "0", "4");
        }
    });
    $(document).on("click", ".SingleMusicPlayerPrevBtn", function (e) {
        var value = $scope.PlayerPercent;
        var FeedChannelID = $("#user_FeedChannelID").val();
        if (parseInt(value) > 20) {
            var FeedID = $(this).attr("TrackFeedID");
            crm_update_feed_media_queue("update", FeedChannelID, FeedID, "0", "0", "4", "0");
        }
        else {
            crm_update_feed_media_queue("previous", FeedChannelID, "0", "0", "0", "4");
        }
    });
    $(document).on("click", "#SingleMusicPlayerPlayBtn", function (e) {
        var value = $scope.PlayerPercent;
        var FeedChannelID = $("#user_FeedChannelID").val();
        if (parseInt(value) > 20) {
            var FeedID = $(this).attr("TrackFeedID");
            crm_update_feed_media_queue("update", FeedChannelID, FeedID, "0", "0", "4");
        }
    });
    $(document).on("click", ".CreateMusicPlaylist", function (e) {
        var AlbumID = $(this).attr("AlbumID");
        var AlbumName = $("#MusicPlaylistName").val();
        var FeedChannelID = $("#user_FeedChannelID").val();
        var VisibilityID = "7";
        var FeedChannelPageTypeID = $scope.FeedChannelPageTypeID;
        var AlbumTypeID = "4";
        if (FeedChannelPageTypeID == "14") {
            AlbumTypeID = "6";
        }
        else {
            AlbumTypeID = "4";
        }
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_New_Album",
            data: { FeedChannelID: FeedChannelID, AlbumID: AlbumID, AlbumName: AlbumName, AlbumDescription: "", AlbumObjectTypeID: "0", AlbumVisibilityID: VisibilityID, CustomFriendListID: "0", VisibilityExceptFriendList: "", VisibilitySpecificFriendList: "", AlbumTypeID: AlbumTypeID },
            async: false,
            success: function (response) {
                GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "20", "", "", "", "0");
            }
        });
        e.stopImmediatePropagation();
    });
    function crm_get_Feed_ad(AspectRatioID) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $.ajax({
            type: "GET",
            url: "/workplace/crm_get_Feed_ad",
            data: { LoginFeedChannelID: LoginFeedChannelID, AspectRatioID: AspectRatioID },
            async: true,
            success: function (response) {

                if (response._Feed_ObjectFilePath.length > 0) {


                    var AdsImageMusic = response._Feed_ObjectFilePath[0].FeedObjectFilePath;
                    var AdsButtonMusic = response.AdsButtonName;
                    var FeedID = response.FeedID;
                    var FeedChannelTitle = response.AdFeedTitle;
                    var FeedByContact_Img = response.AdFeedLogoPic;
                    $(".AdsUserName").html(FeedChannelTitle);
                    $(".AdsUserImage").attr("src", FeedByContact_Img);
                    $("#news_ads_img").attr("src", AdsImageMusic);
                    $("#news_ads_text").html(AdsButtonMusic);
                    $("#news_ads_text").attr("FeedID", FeedID);

                    $("#AdsImageMusic").attr("src", AdsImageMusic);
                    $("#AdsButtonMusic").html(AdsButtonMusic);
                    $("#AdsButtonMusic").attr("FeedID", FeedID);

                }
            }
        });
    }
    $(document).on("click", "#AdsButtonMusic,#news_ads_text", function (e) {
        var FeedID = $(this).attr("FeedID");
        $.ajax({
            type: "GET",
            url: "/workplace/crm_Insert_Feed_Likes",
            data: { FeedID: FeedID, CommentID: "0", FeedLikeTypeID: "1", ObjectID: "0" },
            async: false,
            success: function (response) {
                M.toast({ html: "Thank you for showing interest" }, 1000);

            }
        });
    });
    var settimeoutforads;
    function AdsVisibleStop() {
        clearTimeout(settimeoutforads);
    }
    function AdsVisible(adscontinue) {

        if (adscontinue == "start") {
            settimeoutforads = setTimeout(function () {
                $("#AdsImageMusic").attr("src", "");
                crm_get_Feed_ad("0");
                grapevineads("AdsVisibleScreen", 30);
                AdsVisible("start")
            }, 40000);
        }
        else if (adscontinue == "stop") {
            AdsVisibleStop()
            grapevineadsStop();
        }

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
    function crm_feed_album_types(AlbumTypeID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_feed_album_types",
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
        var FeedChannelPageTypeID = $scope.FeedChannelPageTypeID;
        var AlbumTypeID = "4";
        if (FeedChannelPageTypeID == "14") {
            AlbumTypeID = "6";
        }
        else {
            AlbumTypeID = "4";
        }
        FeedID = $("#saveditem_recnet_more_option").attr("FeedID");
        var Mode = $("#selected_item_move").attr("SaveItem");
        if (Mode == "Move") {
            if (PageName == "EventSinglePage") {
                InsertFeedInCollection(EventFeedChannelID, AlbumID, $(this).attr("FeedID"), "Move", PageName, PrevAlbumID, AlbumTypeID);
            }
            else {
                PrevAlbumID = $(".SingleAlbumDetail").attr("AlbumID");
                $(".SelectItemtoRemove:checked").each(function () {

                    InsertFeedInCollection(FeedChannelID, AlbumID, $(this).attr("FeedID"), "Move", PageName, PrevAlbumID, AlbumTypeID);

                });
            }

        }
        else {
            InsertFeedInCollection(FeedChannelID, AlbumID, FeedID, "Add", PageName, PrevAlbumID, AlbumTypeID);
        }

        if (PageName == "EventSinglePage") {
            crm_get_feed_storage_files(EventFeedChannelID, ActivityID, "3", "0", "0", "0", "1", "10");
        }
        else {
            GetAllAlbums(PrevAlbumID, "0", "4", "", "0", "2", "1", "10", "", "0");
        }

        if (Mode == "Move") {
            M.toast({ html: "Posts are moved." }, 1000);
        }
        else {
            M.toast({ html: "Posts are added." }, 1000);
        }

        e.stopImmediatePropagation();
    });
    $(document).on("click", ".ShareFeed", function (e) {
        GetAllSuggested("", "1");
        e.stopImmediatePropagation();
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
    function InsertFeedInCollection(FeedChannelID, AlbumID, FeedID, ActionType, PageName, OldAlbumID, AlbumTypeiD) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_Album_Objects",
            data: { FeedChannelID: FeedChannelID, AlbumID: AlbumID, FeedID: FeedID, ObjectID: "0", ActionType: ActionType, AlbumTypeiD: AlbumTypeiD, OldAlbumID: OldAlbumID },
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
    $(document).on("click", ".CreateCollectionSaved", function (e) {
        var AlbumID = $(this).attr("AlbumID");
        var FeedChannelID = $("#user_FeedChannelID").val();
        var CreateMode = $(this).attr("CreateMode");
        if (CreateMode == "Home") {
            FeedChannelID = $("#user_FeedChannelID").val();
        }
        else if (CreateMode == "Page") {
            FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
        }
        var AlbumName = $("#CollectionSavedName").val();
        var FeedChannelPageTypeID = $scope.FeedChannelPageTypeID;
        var AlbumTypeID = "4";
        if (FeedChannelPageTypeID == "14") {
            AlbumTypeID = "6";
        }
        else {
            AlbumTypeID = "4";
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

    //share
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
        else if (From == "Dating") {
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
        GetAllSharePostToEntities(ParticipantTypeID, ParticipantName.trim(), From, FeedTypeID, "1", SearchString, "1", "20");
        e.stopImmediatePropagation();
    });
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
                $(".pageloader").removeClass("showloader");
                $(".sharepost_popup").attr("IsMessageFeed", FeedTypeID);
                if (ShareToPostHeader == "Share On Messages") {
                    FeedTypeID = "1";
                }
                $("#ShareToEntity").attr("FeedTypeID", FeedTypeID);
            }
            else {
                if (PageNo == "1") {
                    $scope.SharePostToEntities = response.data;
                }
                else {
                    $scope.SharePostToEntities._SuggestedFriends = $scope.SharePostToEntities._SuggestedFriends.concat(response.data._SuggestedFriends);
                }

                $("#TaggedShareToEntity").html("");
                $("#onfriendstimeline").modal("open");
                $(".pageloader").removeClass("showloader");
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

    //share end
});