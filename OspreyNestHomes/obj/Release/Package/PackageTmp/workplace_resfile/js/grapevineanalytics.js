app.config(['$routeProvider', function ($routeProvider) {
    $routeProvider.when("/content", {
        templateUrl: "/GrapevineAnalytics/content.html",
        
    }).when("/analytics", {
        templateUrl: "/GrapevineAnalytics/analytics.html",
        
    }).when("/tools", {
        templateUrl: "/GrapevineAnalytics/tools.html",
        
    }).when("/playlist", {
        templateUrl: "/GrapevineAnalytics/playlist.html",
        
    }).when("/notification", {
        templateUrl: "/GrapevineAnalytics/notification.html",

    }).when("/planner", {
        templateUrl: "/GrapevineAnalytics/planner.html",
      }).when("/postDetails", {
        templateUrl: "/GrapevineAnalytics/postDetails.html",


    }).when("/comments", {
        templateUrl: "/GrapevineAnalytics/comments.html",
      
    }).when("/contentdiscription", {
        templateUrl: "/GrapevineAnalytics/contentDiscription.html",
        controller: "grapevineAnalyticsContentDiscriptionCtrl"
    }).when("/editcontent", {
        templateUrl: "/GrapevineAnalytics/editcontent.html",
        controller: "grapevineAnalyticsContentEditCtrl"
    }).when("/setvisibility", {
        templateUrl: "/GrapevineAnalytics/setContentVisibility.html",
        controller: "grapevineAnalyticsContentVisibility"
    }).when("/addtopplaylist", {
        templateUrl: "/GrapevineAnalytics/Addtoplaylist.html",
        controller: "grapevineAnalyticsAddToPlaylist"
    }).when("/createplaylist", {
        templateUrl: "/GrapevineAnalytics/CreatePlaylist.html",
        controller: "grapevineAnalyticsCreatePlaylist"
    }).otherwise({
        templateUrl: "/GrapevineAnalytics/dashboard.html",
        controller: "grapevineAnalyticsCtrl"
    });
     
}]);
app.directive("videoContentDirective", function () {
    return {
        compile: function (ele, attr) {
            let x  = attr.repeatin

            ele.html('<div class="d-flex padding10px waves-effect hoverable">' +
                '<a href="#contentdiscription?fid={{x.feedid}}&&header=0&&tab=2&&type=6"   class="wh100 absolute-im waves-effect topleft0px"></a>' +
                ' <img src = "{{x.videoimagepath}}" onerror="$(this).attr(' + String("'src','../workplace_resfile/images/videoPlaceholder.jpg'") + ')" class= "actualsize mr10px black" dompx_prop = "width,min-width" dompx_value = "3,3" style = "width:125px;min-width:125px;height:90px" >' +
                ' <div class="fg1">' +
                ' <div class="d-flex alignv fg1">' +
                ' <div class="bold text_ellipse1lines fg1">{{x.feeddetailtitle == ' + String("'' ? 'Unkown Name':") +'x.feeddetailtitle }}</div>' +
                '<a href="#!" class="box30px mw30px circle material-icons circle waves-effect point-flex grey-text text-darken-3">more_vert</a>' +
                '</div>' +
                '<div class="grey-text text-darken-1 d-flex alignv f13px">' +
                '<span class="">{{x.viewcount}} view</span>' +
                '<span class="withdot_before">{{x.timeofpost}}</span>' +
                '</div>' +
                '<div class="grey-text text-darken-1 d-flex alignv">' +
                '<span class="f10px">Made for Kids</span>' +
                '</div>' +
                '<div class="d-flex alignv grey-text text-darken-3">' +
                '<div class="fc_inherit fz_inherit mr5px point-flex circle"><img src="{{x.feedvisibilityicon}}" height="15" width="15" class="circle vam">  </div>' +
                '<div class="fc_inherit fz_inherit mr5px point-flex circle"><i class=" material-icons vam fz_inherit mr5px"> thumb_up_off_alt </i> 2</div>' +
                '<div class="fc_inherit fz_inherit mr5px point-flex circle"><i class=" material-icons-outlined vam fz_inherit mr5px"> chat</i> {{x.commentcount}}</div>' +
                '</div>' +
                '</div>' +
                 '</div>')
        }

    }

})
app.service("MediaContent", ["reqaction", function (reqaction) {

    this.get = function (obj) {
        var url = "/workplace/GrapevineAnalyticsAction"

        var feedList = reqaction.httpsreq(Object.assign(obj,{ Actionid: 'crm_get_Feed', url: url})).data.table;
        for (var i = 0; i < feedList.length; i++) {
            var feedDetails = reqaction.httpsreq(Object.assign(obj,{ Actionid: 'crm_get_feed_objects', url: url, FeedID: feedList[i].feedid })).data.table[0]
            Object.assign(feedList[i], feedDetails)
        }
        return feedList
    }



}])
app.factory("CrmFeedDetails", ['reqaction', function (reqaction) {
    var url = "/workplace/Get_crm_feed_details"
    return {
        get: function (obj){ 
       
         let data = reqaction.httpsreq(Object.assign(obj, { ActionType: 'Get',url:url}));
            return data
        },
        insert : function (obj) {
            let data = reqaction.httpsreq(Object.assign(obj, { ActionType: 'Insert', url: url }));
            return data
        }
     }
    
}]);
app.factory("Playlist", ['reqaction', function (reqaction) {
     
    
    return {
        get: function (obj) {

            let data = reqaction.httpsreq(Object.assign(obj, { url:'/workplace/GetAlbumsDetail', AlbumMode: 1 }));
             data.data =  data.data._AlbumDetails
            return data
        },
        insert: function (obj) {
            let data = reqaction.httpsreq(Object.assign(obj, {url: '/workplace/crm_insert_New_Album'}));
             
            return data

        }
         
    }

}]);
app.controller('grapevineAnalyticsCtrl', ['$scope', '$http', '$compile', '$location', '$rootScope', 'reqaction','LoginDetails', function ($scope, $http, $compile, $location, $rootScope, reqaction, LoginDetails) {
    $rootScope.header = true;
    $rootScope.footer = true;

    $scope.goback = function () {

        window.history.back();
    }
    $scope.countLoop = function (countvalue, start) {
        if (start == undefined) {
            start = 0
        }
        var x = []
        for (var i = 0; i <= parseInt(countvalue) + parseInt(start); i++) {
            if (i >= start) {
                x.push(i)
            }

        }
        return x
    }
    $rootScope.logindetails = LoginDetails;
 
    $scope.locationObj = $location;
      
    $scope.countLoop = function (countvalue, start) {
        if (start == undefined) {
            start = 0
        }
        var x = []
        for (var i = 0; i <= parseInt(countvalue) + parseInt(start); i++) {
            if (i >= start) {
                x.push(i)
            }

        }
        return x
    }
}]);
var Mediacontent, OldValueHolder;
app.controller('grapevineAnalyticsContentCtrl', ['$scope', '$rootScope', '$timeout', '$location', 'reqaction', 'MediaContent', function ($scope, $rootScope, $timeout, $location, reqaction, MediaContent) {
   
    
    $scope.locationObj = $location;
   
    $rootScope.ConetntFilterVisibilitystring = [];
    $rootScope.GetContent = function (obj) {
        obj = (obj == undefined) ? {} : obj
        let PageNo = ($scope.locationObj.search().page == undefined) ? (obj.page == undefined) ? 1 : obj.page : $scope.locationObj.search().page
        if (PageNo > 1) {
            $scope.$apply(function () {
                $scope.MediaContentScrollPaginationSts = 1;
            })
        }
       
        $scope.httpsreqloadSts = 1
        $scope.TypeID = $scope.locationObj.search().type
        if (OldValueHolder != $scope.TypeID) {
            OldValueHolder = $scope.TypeID
            Mediacontent = []
            ScrollPagination($("#MediaContent"), { action: "reset" });

        }
       
            
        $timeout(function () {
            var feedid = ($scope.locationObj.search().fid == undefined) ? 0 : $scope.locationObj.search().fid
          
            var feedList = MediaContent.get(Object.assign({FeedID: feedid, ObjectTypeID: $scope.TypeID, PageNo: PageNo,PageSize:10 }, obj))
             if (typeof feedList == "object" && feedList.length > 0) {
                if (typeof Mediacontent == "object" && Mediacontent.length > 0) {
                    $scope.content = Mediacontent.concat(feedList);
                    Mediacontent = $scope.content;
                  //  ScrollPagination($("#MediaContent"), { action: "release" })
                   
                } else {
                    $scope.content = feedList;
                    Mediacontent = feedList;
                }
            }
            if (PageNo > 1) {
                if (typeof feedList == "object" && feedList.length == 0) {
                    $scope.MediaContentScrollPaginationSts = 2; //no  more Data
                } else {
                    ScrollPagination($("#MediaContent"), { action: "release" })
                     $scope.MediaContentScrollPaginationSts = 0;
                }
               
            }
           // console.log(Mediacontent)
                $scope.httpsreqloadSts = 0
            
            }, 500)
        }
    $scope.GetContent();
    ScrollPaginationfn()
        
}]);
 
app.controller('grapevineAnalyticsContentDiscriptionCtrl', ['$scope', '$rootScope', '$timeout', '$location', 'reqaction', 'MediaContent', function ($scope, $rootScope, $timeout, $location, reqaction, MediaContent) {
    $rootScope.header = false;
    $rootScope.footer = false;
    $scope.httpsreqloadSts = 0
    var feedid = ($scope.locationObj.search().fid == undefined) ? 0 : $scope.locationObj.search().fid
    $scope.TypeID = $scope.locationObj.search().type
    let x = MediaContent.get({ FeedID: feedid, ObjectTypeID: $scope.TypeID, PageNo:1 });
    $scope.ContentDiscription = x
 }]);
app.controller('grapevineAnalyticsContentEditCtrl', ['$scope', '$rootScope', '$timeout', '$location', 'CrmFeedDetails', function ($scope, $rootScope, $timeout, $location, CrmFeedDetails, obj) {
    $rootScope.header = false;
    $rootScope.footer = false;
    $scope.httpsreqloadSts = 0
    obj = (obj == undefined) ? {} : obj
    let feedid = $scope.locationObj.search().fid
    $scope.GetEditContent = CrmFeedDetails.get(Object.assign(obj, {FeedID: feedid, stringify:false })).data;

    $scope.EditContentObj = $scope.GetEditContent[0];
    $scope.EditContentThumbnail = $scope.GetEditContent[1];
    $scope.EditContentObj.Ttitle = $scope.EditContentObj.title;
    $scope.EditContentObj.feedvisibilityid = $scope.ByUserSelectContentVisibility == undefined ? $scope.EditContentObj.feedvisibilityid : $scope.ByUserSelectContentVisibility.FeedVisibilityID
    $scope.EditContentObj.feedvisibility = $scope.ByUserSelectContentVisibility == undefined ? $scope.EditContentObj.feedvisibility : $scope.ByUserSelectContentVisibility.FeedVisibility
    $scope.EditContentObj.feedvisibilityicon = $scope.ByUserSelectContentVisibility == undefined ? $scope.EditContentObj.feedvisibilityicon : $scope.ByUserSelectContentVisibility.FeedVisibilityIcon
    
    console.log($scope.EditContentObj)
    setTimeout(function () { M.textareaAutoResize($('#EditContentFields').find("textarea")) }, 500);
    $scope.EditContentSubmit = function () {
        statustoast("Your data is Saving ...")
        setTimeout(function () {
            CrmFeedDetails.insert(Object.assign($scope.EditContentObj, { FeedID: feedid, stringify: false }));
            setTimeout(function () { M.textareaAutoResize($('#EditContentFields').find("textarea")) }, 500);
            donetoast("Saved Successfully")
        }, 500)
     
    
    };

     
   
}]);
app.controller('grapevineAnalyticsContentVisibility', ['$scope', '$rootScope' , 'CrmFeedDetails', function ($scope, $rootScope, CrmFeedDetails, obj) {
   
    $scope.VisibilityList = VisibilityList()
    console.log($scope.VisibilityList)
    $scope.httpsreqloadSts = 0
    $scope.ContentVisibility = function (x) {
        $rootScope.ByUserSelectContentVisibility = x
      }
 

}]);
app.controller('grapevineAnalyticsAddToPlaylist', ['$scope', '$timeout', '$rootScope', 'Playlist', 'CrmFeedDetails', function ($scope, $timeout, $rootScope, Playlist, CrmFeedDetails, obj) {

    $rootScope.header = false;
    $rootScope.footer = false;
    let feedid = $scope.locationObj.search().fid
    $timeout(function () { 
    $scope.ConetntPlaylist = Playlist.get({ FeedID: feedid, stringify: false });
    if ($scope.ConetntPlaylist.sts == true) {
        $scope.ConetntPlaylist = $scope.ConetntPlaylist.data
        console.log($scope.ConetntPlaylist)

    } else { warningtoast("Unexpected Issue 483967")}

    $scope.httpsreqloadSts = 0
    
    }, 500)

}]);
app.controller('grapevineAnalyticsCreatePlaylist', ['$scope', '$timeout', '$rootScope', 'Playlist', function ($scope, $timeout, $rootScope, Playlist, obj) {

    $rootScope.header = false;
    $rootScope.footer = false;
    let feedid = $scope.locationObj.search().fid
    $scope.CreatePlayListObj = {
        AlbumName: null,
        AlbumVisibilityID: ($scope.ByUserSelectContentVisibility == undefined  ) ? 3 : $scope.ByUserSelectContentVisibility.FeedVisibilityID,
        AlbumVisibility:   ($scope.ByUserSelectContentVisibility == undefined ) ? 'Public' : $scope.ByUserSelectContentVisibility.FeedVisibility
    };
    $scope.CreatePlaylistfn = function () {
        statustoast("Your Albhum is creating...");
        $timeout(function () {
            let res = Playlist.insert(Object.assign($scope.CreatePlayListObj, { FeedID: feedid, stringify: false }));
            if (res.sts == true) {
                donetoast("Playlist Create Successfully");
            } else { warningtoast("Unexpected Issue 324213") }
        }, 500);
 }
    $scope.httpsreqloadSts = 0
}]);
app.controller("plannerCtrl", ['$scope', function ($scope) {
    
    angular.element(document).ready(function () {
      
        $scope.$apply(function () {
            $scope.plannerCal = Calender($("#plannerCalender"), { rettypeof: 'calv', open: true, setDate: '1-08-2022' })
            console.log($scope.plannerCal)
        })
       
    });
   
  
    
  



}])