
var Is_pageLoaded = false;
var chatMessageChannel = "";
var LocationSearch;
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
var Min_Price = "";
var Max_Price = "";
var app = angular.module("RealState", ['angular.filter']).config([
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
app.directive("buyListingnew", function ($compile) {
    return {
        compile: function (ele, attr) {
            return {
                pre: function (scope, ele, attr) {

                    let x = attr.repeatin
                    let type = attr.type;

                    let action = null;
                    if (type == 1) {
                        action = "GetSinglePropDetail()"

                    }


                    ele.html('<a href="#!" class="waves-effect absolute-im wh100 topleft0px " ng-class="{get_UserSingleStories:x.showprojectsinglepage==' + String("'0'") + '}" ShowProjectSinglePage="{{x.showprojectsinglepage}}" ListingID="{{x.listingid}}" FeedChannelID="0" ng-click="GetSinglePropDetailNew()"></a>' +
                        '<div class="">' +
                        '          <div class="d-flex alignv borderbottom1pxed padding10px">' +
                        '              <div class="mr10px f20px d-block alignv">' +
                        '              <div class="mr10px f18px d-flex alignv">' +
                        '                  <i class="fa fa-inr mr10px  yellow-text text-oxy"></i>' +
                        '                  <div class="fg1 bold">' +
                        '                      {{x.expectedtotalamountformated}}' +
                        '                  </div>' +
                        '              </div>' +
                        '                  <div class="f12px  grey-text text-darken-1">{{x.unitrate}}{{x.constructionareaunit}} </div>' +
                        '              </div>' +
                        '              <div class="fg1 right-align">' +
                        '                  <div class="paddinglr5px bold4 oxy blue-text text-oxy ">{{x.listingareadisplay}} </div>' +
                        '                  <div class="paddinglr5px d-inline bold f13px brds2px border1pxinherit yellow-text text-oxy brds5px"><span class="blue-text text-oxy">{{x.bhkconfiguration}} </span></div>' +
                        '              </div>' +
                        '          </div>' +
                        '          <div class="relative borderbottom1pxed">' +                       
                        '             <div class="BuyLIstingSLider relative mtb5px" dompx_prop="height" dompx_value="2">'+
                        '             <div class="carousel-slider carousel  wh100-im z13 " itempadding="110" >' +                       
                        '             <div class="carousel-item minhightunset paddinglr10px" >'+
                        '                 <img ng-src="{{x.property_pic}}" class="  coversize vam wh100 brds10px" >' +
                        '             </div>' +
                        '<div class="carousel-item minhightunset paddinglr10px" ng-repeat="y in x.Images" ng-if="$index!=0">'+
                        '                    <img ng-src="{{y.documentfile}}" class="coversize vam wh100 brds10px" >' +
                        '             </div>' +
                        ' <div class="absolute-im padding10px d-flex alignv  topright0px w100">' +
                        '                  <div class="fg1">' +
                        '                      <a href="#AdvertiserProfile" class="modal-trigger d-flex-inline alignv waves-effect brds5px fc_inherit" ng-click="GetAdvertiser()">' +
                        '                          <img src="/workplace_resfile/images/upcoming_event.png" ng-src="{{x.profile_pic}}" class="z-depth-1 box40px vam mw40px coversize circle">' +
                        '                          <div class="f15px ml5px black-text bold6">{{x.full_name}}</div>' +
                        '                      </a>' +
                        '                  </div>' +
                        '                  <div ng-if="x.photos>0" class="white-text brds30px relative mw35px point-flex padding2pxtb">' +
                        '                  <div class="ci-container count white-text brds30px  bg_tran_black  paddinglr10px z1">'+
                        '                      <div class="f13px point-flex z1"><div class="activeCount"></div> / <div class="TotalCount"></div></div>' +
                        '            </div>' +
                        '            </div>' +
                        '             </div>' +
                        '             </div>' +
                        '              <div class="absolute white-text  z14 w100 bottomleft0px">' +
                        '                  <div class="feedback-response_inherit bg_trns_b_t_exlight padding5px">' +
                        '                      <div class="reactions" FeedID="{{x.feedid}}" ObjectID="0">' +
                        '                          <a href="#commentwithpost" class="feedback-response modal-trigger GetCommentByFeedID" ng-if="x._Feed_Like_Reactions.vCommentsCount!=' + String("''") + '" CommentID="0" FeedID="{{x.feedid}}" style="display:flex">' +
                        '                              <div class="likeduser_name allfeedlikes" FeedID="{{x.feedid}}">' +
                        '                                  <span ng-repeat="z in x._Feed_Like_Reactions._FeedLikeTypes | limitTo:3" ng-if="z.FeedLikeIcon !=' + String("''") + '">' +
                        '                                      <span class="imgellupse sm">' +
                        '                                          <img ng-src="{{z.FeedLikeIcon}}" class="vam" src="https://www.grapevine.work/workplace_resfile/images/icons/emoji/like.png">' +
                        '                                      </span>' +
                        '                                      <span class="likecounts c_13px c_black ">{{x._Feed_Like_Reactions.vLikeCount}}</span>' +
                        '                                  </span>' +
                        '                              </div>' +
                        '                              <span class=" withdot_after comment_count" ng-if="x._Feed_Like_Reactions.vCommentsCount!=' + String("''") + '" FeedID="{{x.feedid}}">{{x._Feed_Like_Reactions.vCommentsCount}}</span>' +
                        '                              <span class=" withdot_after comment_count" ng-if="x._Feed_Like_Reactions.vShareCount!=' + String("''") + '" FeedID="{{x.feedid}}">{{x._Feed_Like_Reactions.vShareCount}}</span>' +
                        '                              <span class="comment_count" FeedID="{{x.feedid}}"> {{x._Feed_Like_Reactions.vSeenCount}}</span>' +
                        '                          </a>' +
                        '                          <a href="#peoplereacted" class="feedback-response modal-trigger postpopuphome" ng-if="x._Feed_Like_Reactions.vCommentsCount==' + String("''") + '" CommentID="0" FeedID="{{x.FeedID}}" style="display:flex">' +
                        '                              <div class="likeduser_name allfeedlikes" FeedID="{{x.FeedID}}">' +
                        '                                  <span ng-repeat="z in x._Feed_Like_Reactions._FeedLikeTypes | limitTo:3" ng-if="z.FeedLikeIcon !=' + String("''") + '">' +
                        '                                      <span class="imgellupse sm">' +
                        '                                          <img ng-src="{{z.FeedLikeIcon}}" class="vam" src="https://www.grapevine.work/workplace_resfile/images/icons/emoji/like.png">' +
                        '                                      </span>' +
                        '                                      <span class="likecounts c_13px c_black ">{{x._Feed_Like_Reactions.vLikeCount}}</span>' +
                        '                                  </span>' +
                        '                              </div>' +
                        '                              <span class=" withdot_after comment_count" ng-if="x._Feed_Like_Reactions.vCommentsCount!=' + String("''") + '" FeedID="{{x.feedid}}">{{x._Feed_Like_Reactions.vCommentsCount}}</span>' +
                        '                              <span class=" withdot_after comment_count" ng-if="x._Feed_Like_Reactions.vShareCount!=' + String("''") + '" FeedID="{{x.feedid}}">{{x._Feed_Like_Reactions.vShareCount}}</span>' +
                        '                              <span class="comment_count" FeedID="{{x.feedid}}"> {{x._Feed_Like_Reactions.vSeenCount}}</span>' +
                        '                          </a>' +
                        '                      </div>' +
                        '                  </div>' +
                        '              </div>' +
                        '          </div>' +
                        '          <div class="padding10px">' +
                        '              <div class="d-flex alignv f17px bold4 mb5px">' +
                        '                  <img src="/workplace_resfile/images/userphotoicon.jpg" ng-src="{{x.project_logo}}" ng-if="x.project_logo!=' + String("''") + '" class="box25px mw25px circle mr5px">' +
                        '                  <div class="fg1 f13px"> {{x.listingtitle}}</div>' +
                        '                  <a href="#!" class="ml10px paddinglr5px bold brds5px border1pxinherit yellow-text oxy-text  f13px"><span class="blue-text text-oxy">{{x.project_status}}</span></a>' +
                        '              </div>' +
                        '              <div class="d-flex alignv mb5px">' +
                        '                  <i class="material-icons f15px mr10px blue-text text-oxy">place</i>' +
                        '                  <div class="fg1 text_ellipse2lines">{{x.locality_name}}, {{x.region_name}}</div>' +
                        '                  <i class="material-icons ml5px f15px  blue-text text-oxy" ng-if="x.listingsince!=' + String("''") + '">access_time</i>' +
                        '                  <span class="ml10px  grey-text text-darken-4 bold4 whitespace_nowrap">{{x.listingsince}}</span>' +
                        '              </div>' +
                        '              <div class="d-flex center-align alignv">' +
                        '                  <div class="cr_toggle fg1 mr8px m0_lastele">' +
                        '                      <input type="radio" class="cr_input" name="dsf" checked="checked" ng-if="x.propertyverified==true">' +
                        '                      <input type="radio" class="cr_input" name="dsf" ng-if="x.propertyverified!=true">' +
                        '                      <div class="cr_default  grey  lighten-4 border1pxf1 grey-text text-darken-2 brds5px padding5px10px">Verified</div>' +
                        '                      <div class="cr_active   border1pxinherit blue-text text-oxy  padding5px10px brds5px">Verified</div>' +
                        '                  </div>' +
                        '                  <div class="cr_toggle  fg1 mr8px m0_lastele">' +
                        '                      <input type="radio" class="cr_input" name="dsf" ng-if="x.titleverified!=true">' +
                        '                      <input type="radio" class="cr_input" name="dsf" checked="checked" ng-if="x.titleverified==true">' +
                        '                      <div class="cr_default  grey  lighten-4 border1pxf1 grey-text text-darken-2 brds5px padding5px10px">Title</div>' +
                        '                      <div class="cr_active   border1pxinherit blue-text text-oxy  padding5px10px brds5px">Title</div>' +
                        '                  </div>' +
                        '                  <div class="cr_toggle fg1 mr8px m0_lastele">' +
                        '                      <input type="radio" class="cr_input" name="dsf" ng-checked="x.isrera !=0">' +
                        '                      <div class="cr_default  grey  lighten-4  border1pxf1  grey-text text-darken-2 brds5px padding5px10px">RERA</div>' +
                        '                      <div class="cr_active   border1pxinherit blue-text text-oxy  padding5px10px brds5px">RERA</div>' +
                        '                  </div>' +
                        '                  <div class="cr_toggle fg1 mr8px m0_lastele">' +
                        '                      <input type="radio" class="cr_input" name="dsf" ng-checked="x.parkingcount !=' + String("''") + ' && x.parkingcount !=0">' +
                        '                      <div class="cr_default grey  lighten-4 border1pxf1  grey-text text-darken-2 brds5px padding5px10px">Parking</div>' +
                        '                      <div class="cr_active   border1pxinherit blue-text text-oxy  padding5px10px brds5px">Parking</div>' +
                        '                  </div>' +
                        '              </div>' +
                        '              <div class="d-flex alignv mt10px">' +
                        '                  <div class="fg1 " ng-if="x.userstatus!=0"><span class="border1pxinherit yellow-text oxy-text paddinglr5px f13px bold4   brds5px"> <span class="blue-text text-oxy">{{x.listedby}} </span></span></div>' +
                        '                  <div class="fg1" ng-if="x.userstatus==0">{{x.listedby}}</div>' +
                        '                  <a href="#!" class="OpenAgenDevPage waves-effect d-flex alignv" DeveloperAgencyFeedChannelID="{{x.developeragencyfeedchannelid}}" ManagedBy="{{x.managedby}}">' +
                        '                      <img ng-src="{{x.develoepragencypic}}" class="box25px brds5px mw25px coversize vam mr5px">' +
                        '                      <span class="grey-text text-darken-4 bold4 text_ellipse2lines">{{x.developeragencyname}}</span>' +
                        '                  </a>' +
                        '              </div>' +
                        '          </div>' +
                        '          <div class="d-flex alignv padding5px10px bordertop1pxed  ">' +
                        '              <div class="fg1 d-flex alignv">' +
                        '                  <a href="#!" class="point-flex mr5px  like_post emojibox" ng-if="x._Feed_Like_Reactions.MyLikeTypeID!=' + String("'0'") + '" LikeTypeID="{{x._Feed_Like_Reactions.MyLikeTypeID}}" liketype="Post_Like" reaction="{{x._Feed_Like_Reactions.MyLiketypeDescription}}" FeedID="{{x.feedid}}" ObjectID="0">' +
                        '                      <div class="cr_toggle d-inline">' +
                        '                          <input type="checkbox" class="cr_input reactioninput" checked>' +
                        '                          <div class="cr_default"><canvas class="black vam mr5px grpv-icons grpv-like-o" height="20" width="20"></canvas> </div>' +
                        '                          <div class="cr_active d-flex alignv"><canvas class="reaction_picture" height="20" width="20"></canvas>  </div>' +
                        '                      </div>' +
                        '                  </a>' +
                        '                  <a href="#!" class="point-flex mr5px  like_post emojibox" ng-if="x._Feed_Like_Reactions.MyLikeTypeID===' + String("'0'") + '" LikeTypeID="1" liketype="Post_Like" reaction="no_reaction" FeedID="{{x.feedid}}" ObjectID="0">' +
                        '                      <div class="cr_toggle d-inline">' +
                        '                          <input type="checkbox" class="cr_input reactioninput ">' +
                        '                          <div class="cr_default"><canvas class="black vam mr5px grpv-icons grpv-like-o" height="20" width="20"></canvas> </div>' +
                        '                          <div class="cr_active d-flex alignv"><canvas class="reaction_picture" height="20" width="20"></canvas>  </div>' +
                        '                      </div>' +
                        '                  </a>' +
                        '                  <a href="#commentwithpost" class="modal-trigger padding10px f20px   brds30px  relative z12 waves-effect bgnone center-align black-text GetCommentByFeedID" FeedID="{{x.feedid}}"><i class="fa fa-comment-o" aria-hidden="true"></i></a>' +
                        '                  <a href="#ShareListing_Option" class="modal-trigger padding10px f20px   brds30px  relative z12 waves-effect bgnone center-align black-text ShareListing" ListingID="{{x.listingid}}" FeedID="{{x.feedid}}" ListingCategoryID="7"><canvas class="grpv-icons grpv-share coversize vam" height="25" width="25"></canvas></a>' +
                        '              <div class="cr_toggle padding10px point-flex circle waves-effect blue-text text-oxy ">' +
                        '                  <input type="checkbox" class="cr_input AddtoRealStateCollection" FeedID="{{x.feedid}}" />' +
                        '                  <div class="cr_default material-icons">bookmark_outline</div>' +
                        '                  <div class="cr_active  material-icons orange-text">bookmark</div>' +
                        '              </div>' +
                        '              </div>' +
                        '              <a href="#ListingContact_page" class="modal-trigger f14px point-flex brds5px waves-effect border1pxinherit blue-text text-oxy ml10px paddinglr10px box30px wauto" ng-click="MakeContact()">Contact</a>' +
                        '              <a href="#OpenCallPopup" class="modal-trigger box30px mw30px  point-flex brds5px border1pxinherit waves-effect blue-text text-oxy material-icons ml10px SetCallDetail" FeedChannelID="{{x.feedchannelid}}" Mobile="{{x.mobile}}" PropertyTitle="{{x.propertytitle}}" ResponseStatusID="24" ListingID="{{x.listingid}}">call</a>' +
                        '          </div>' +
                        '      </div>')
                    $compile(ele.contents())(scope);
                    
                }
            }
        }
    }
});
app.directive("projectListing", function ($compile) {
    return {
        compile: function (ele, attr) {
            return {
                pre: function (scope, ele, attr) {

                    let x = attr.repeatin
                    let type = attr.type;

                    let action = null;
                    if (type == 1) {
                        action = "GetSinglePropDetail()"

                    }
                    ele.html('<a href="#SingleProjectPage" class="modal-trigger absolute-im  topleft0px waves-effect wh100" ng-click="SingleProjectOpen()"></a>'+
                        '<div class="d-flex alignv padding10px">' +
                        '    <img ng-src="{{x.project_logo_logo}}" alt_firstleter="{{x.name.trim().substring(0,1)}}" class="box40px mw40px circle mr5px">' +
                        '    <div class="fg1 " ng-if="x.userstatus!=' + String("'0'") + '"><span class="yellow lighten-4 paddinglr5px f14px bold_ex brds5px"> {{x.name}} </span></div>' +
                        '    <div class="fg1" ng-if="x.userstatus==' + String("'0'") + '">{{x.name}}</div>' +
                                '</div>' +
                        '<div class="relative">' +
                        '             <div class="slideritem scroll_start_div z13 mtb5px" dompx_prop="height" dompx_value="2" id="PropertypicSlider1">' +
                        '                 <div class="mw80per fg1 brds5px mr8px mw80per relative ml5px paddinglr5px m0_lastele">' +
                        '    <img ng-src="{{x.project_search_image}}" alt_firstleter="{{x.name.trim().substring(0,1)}}" class="wh100 brds10px coversize">' +
                        '                   </div>' +
                        '                   <div class="mw80per fg1 brds5px mr8px mw80per relative ml5px paddinglr5px m0_lastele" ng-repeat="y in x.Images" ng-if="y.KnowledgeBaseArticleClassID!=' + String("'17'") + '">' +
                        '    <img ng-src="{{y.Full_File_Path}}" alt_firstleter="{{y.Title.trim().substring(0,1)}}" class="wh100 brds10px coversize">' +
                        '                   </div>'+
                        '             </div>' +

                        '    <div class="absolute d-flex alignv  w100 topright0px padding10px z14">' +
                        '        <div class="fg1">' +
                        '            <a href="#!" class="modal-trigger d-flex-inline alignv waves-effect brds5px fc_inherit">' +
                        '                <img ng-src="{{x.developer_logo}}" alt_firstleter="{{x.developer_name.trim().substring(0,1)}}" class="box40px vam mw40px coversize circle">' +
                        '                <div class="f15px ml5px black-text bold6">{{x.developer_name}}</div>' +
                        '            </a>' +
                        '        </div>' +
                        '    </div>' +
                        '    <div class="absolute white-text feedback-response_inherit z14 w100 bottomleft0px  bg_trns_b_t_exlight padding5px">' +
                        '        <div class="reactions" FeedID="{{x.feedid}}" ObjectID="0">' +
                        '            <a href="#commentwithpost" class="feedback-response modal-trigger GetCommentByFeedID" ng-if="x._Feed_Like_Reactions.vCommentsCount!=' + String("''") + '" CommentID="0" FeedID="{{x.feedid}}" style="display:flex">' +
                        '                <div class="likeduser_name allfeedlikes" FeedID="{{x.feedid}}">' +
                        '                    <span ng-repeat="z in x._Feed_Like_Reactions._FeedLikeTypes | limitTo:3" ng-if="z.FeedLikeIcon !=' + String("''") + '">' +
                    '                        <span class="imgellupse sm">' +
                    '                            <img ng-src="{{z.FeedLikeIcon}}" class="vam" src="https://www.grapevine.work/workplace_resfile/images/icons/emoji/like.png">' +
                    '                        </span>' +
                    '                        <span class="likecounts c_13px c_black">{{x._Feed_Like_Reactions.vLikeCount}}</span>' +
                    '                    </span>' +
                    '                </div>' +
                    '                <span class=" withdot_after comment_count" ng-if="x._Feed_Like_Reactions.vCommentsCount!=' + String("''") + '" FeedID="{{x.feedid}}">{{x._Feed_Like_Reactions.vCommentsCount}}</span>' +
                    '                <span class=" withdot_after comment_count" ng-if="x._Feed_Like_Reactions.vShareCount!=' + String("''") + '" FeedID="{{x.feedid}}">{{x._Feed_Like_Reactions.vShareCount}}</span>' +
                    '                <span class="comment_count" FeedID="{{x.feedid}}"> {{x._Feed_Like_Reactions.vSeenCount}}</span>' +
                    '            </a>' +
                    '            <a href="#peoplereacted" class="feedback-response modal-trigger postpopuphome" ng-if="x._Feed_Like_Reactions.vCommentsCount==' + String("''") + '" CommentID="0" FeedID="{{x.feedid}}" style="display:flex">' +
                    '                <div class="likeduser_name allfeedlikes" FeedID="{{x.feedid}}">' +
                    '                    <span ng-repeat="z in x._Feed_Like_Reactions._FeedLikeTypes | limitTo:3" ng-if="z.FeedLikeIcon !=' + String("''") + '">' +
                    '                        <span class="imgellupse sm">' +
                    '                            <img ng-src="{{z.FeedLikeIcon}}" class="vam" src="https://www.grapevine.work/workplace_resfile/images/icons/emoji/like.png">' +
                    '                        </span>' +
                    '                        <span class="likecounts c_13px c_black">{{x._Feed_Like_Reactions.vLikeCount}}</span>' +
                    '                    </span>' +
                    '                </div>' +
                        '                <span class=" withdot_after comment_count" ng-if="x._Feed_Like_Reactions.vCommentsCount!=' + String("''") + '" FeedID="{{x.feedid}}">{{x._Feed_Like_Reactions.vCommentsCount}}</span>' +
                        '                <span class=" withdot_after comment_count" ng-if="x._Feed_Like_Reactions.vShareCount!=' + String("''") + '" FeedID="{{x.feedid}}">{{x._Feed_Like_Reactions.vShareCount}}</span>' +
                    '                <span class="comment_count" FeedID="{{x.feedid}}"> {{x._Feed_Like_Reactions.vSeenCount}}</span>' +
                    '            </a>' +
                    '        </div>' +
                    '    </div>' +
                    '</div>' +
                    '<div class="d-flex aligvn padding10px blue-grey lighten-5">' +
                    '    <div class="fg1 bold4">{{x.bhk_caption}}' +
                    '    </div>' +
                    '    <span class="grey lighten-4 paddinglr5px brds5px ml10px f13px bold border1pxccc"><span ng-bind-html="x.currencyprefix | trust" compile-html></span> {{x.value_range}}</span>' +
                    '</div>' +
                    '<div class="paddinglr10px">' +
                    '    <div class="d-flex alignv f13px bold4">' +
                    '        <div class="fg1">' +
                    '            <div>By, {{x.developer_name}}</div>' +
                    '            <div>{{x.locality_name}},{{x.region_name}},{{x.district_name}}</div>' +
                    '        </div>' +
                    '        <a href="#!" class="hide fa fa-phone blue-text f20px text-oxy box35px  mw35px point-flex circle yellow oxy waves-effect GetAssociate" Project_id="{{x.project_id}}" From="Call"> </a>' +
                    '    </div>' +
                    '    <div class="d-flex alignv bold6 row mb0-im f13px green-text  text-lighten-2 padding5pxtb whitespace_nowrap" ng-repeat="y in x._ReraDetails" >' +
                        '        <a href="#!" class="paddingno mr5px col s3 left-align fc_inherit" ng-if="y.rera_state!=' + String("''") + '">{{y.rera_state}}   </a>' +
                        '        <a href="#!" class="paddingno mr5px col s4 center-align fc_inherit" ng-if="y.rera_registration_number!=' + String("'0'") + '">|  {{y.rera_registration_number}}   </a>' +
                    '        <a href="#!" class="paddingno col s5 right-align fc_inherit" ng-if="y.possession_date!=' + String("''") + ' && y.possession_date!=' + String("'null'") + '">| Possession: {{y.possession_date}}   </a>' +
                    '    </div>' +
                    '</div>' +
                        '<div class="d-flex alignv border1pxccc  bold4 f13px mb5px  ml5px mr5px grey lighten-4  brds30px" ng-repeat="z in x._ConfigurationDetail" ng-if="$index==' + String("'0'") + ' || $index==' + String("'1'") + '">' +
                    '    <div class="fg1 lrc-align paddinglr5px">{{z.bhk}} - {{z.config_name_extension}}</div>' +
                    '    <span class="grey-text">|</span><div class="fg1 lrc-align paddinglr5px">{{z.area}} Builtup</div>' +
                    '    <div class="fg1 lrc-align paddinglr5px"><span ng-bind-html="z.currencyprefix | trust" compile-html></span>{{z.price}}</div>' +
                    '    <div class="fg1 lrc-align">' +
                    '        <a href="#!" class="fa fa-phone blue-text f20px text-oxy box35px  mw35px point-flex mlauto circle  grey lighten-2 waves-effect GetAssociate" Project_id="{{x.project_id}}" From="Call"> </a>' +
                    '' +
                    '    </div>' +
                    '</div>' +
                    '<div class="overflow_hidden" tg_on_off>' +
                    '    <div class="upwardeffect off_switch">' +
                        '        <div class="d-flex alignv border1pxccc  bold4 f13px mb5px  ml5px mr5px grey lighten-4  brds30px" ng-repeat="a in x._ConfigurationDetail" ng-if="$index!=' + String("'0'") + ' && $index!=' + String("'1'") + '">' +
                    '            <div class="fg1 lrc-align paddinglr5px">{{a.bhk}} - {{a.config_name_extension}}</div>' +
                    '            <span class="grey-text">|</span><div class="fg1 lrc-align paddinglr5px">{{a.area}} Builtup</div>' +
                    '            <div class="fg1 lrc-align paddinglr5px"><span ng-bind-html="a.currencyprefix | trust" compile-html></span> {{a.price}}</div>' +
                    '            <div class="fg1 lrc-align">' +
                    '                <a href="#!" class="fa fa-phone blue-text f20px text-oxy box35px  mw35px point-flex mlauto circle  grey lighten-2 waves-effect GetAssociate" Project_id="{{x.project_id}}" From="Call" HousingUnitConfigID="{{a.housingunitconfigid}}"> </a>' +
                    '            </div>' +
                    '        </div>' +
                    '    </div>' +
                    '    <a href="#!" class="material-icons point-flex circle mauto  grey-text text-darken-1 box20px waves-effect tg_on_off on_drp_switch" ng-if="x._ConfigurationDetail.length>2">expand_more</a>' +
                    '</div>' +
                    '<div class="d-flex alignv padding5px10px bordertop1pxed  ">' +
                    '    <div class="fg1 d-flex alignv">' +
                    '        <a href="#!" class="point-flex mr5px  like_post emojibox" ng-if="x._Feed_Like_Reactions.MyLikeTypeID!=' + String("'0'") + '" LikeTypeID="{{x._Feed_Like_Reactions.MyLikeTypeID}}" liketype="Post_Like" reaction="{{x._Feed_Like_Reactions.MyLiketypeDescription}}" FeedID="{{x.feedid}}" ObjectID="0">' +
                    '            <div class="cr_toggle d-inline">' +
                    '                <input type="checkbox" class="cr_input reactioninput" checked>' +
                    '                <div class="cr_default"><canvas class="black vam mr5px grpv-icons grpv-like-o" height="20" width="20"></canvas> </div>' +
                    '                <div class="cr_active d-flex alignv"><canvas class="reaction_picture" height="20" width="20"></canvas>  </div>' +
                    '            </div>' +
                    '        </a>' +
                        '        <a href="#!" class="point-flex mr5px ProjectLead like_post emojibox" ResponseStatusID="40" Project_id="{{x.project_id}}" ng-if="x._Feed_Like_Reactions.MyLikeTypeID===' + String("'0'") + '" LikeTypeID="1" liketype="Post_Like" reaction="no_reaction" FeedID="{{x.feedid}}" FeedChannelID="{{x.feedchannelid}}" ObjectID="0">' +
                    '            <div class="cr_toggle d-inline">' +
                    '                <input type="checkbox" class="cr_input reactioninput ">' +
                    '                <div class="cr_default"><canvas class="black vam mr5px grpv-icons grpv-like-o" height="20" width="20"></canvas> </div>' +
                    '                <div class="cr_active d-flex alignv"><canvas class="reaction_picture" height="20" width="20"></canvas>  </div>' +
                    '            </div>' +
                    '        </a>' +
                    '        <a href="#commentwithpost" class="modal-trigger padding10px f20px   brds30px  relative z12 waves-effect bgnone center-align black-text GetCommentByFeedID" FeedID="{{x.feedid}}"><i class="fa fa-comment-o" aria-hidden="true"></i></a>' +
                    '        <a href="#ShareProjectListing_Option" class="modal-trigger padding10px f20px   brds30px  relative z12 waves-effect bgnone center-align black-text ShareProjectListing" ProjectID="{{x.project_id}}" FeedID="{{x.feedid}}"><canvas class="grpv-icons grpv-share coversize vam" height="25" width="25"></canvas></a>' +
                    '    <div class="cr_toggle box30px mw30px  point-flex circle waves-effect blue-text text-oxy   ml10px ">' +
                    '        <input type="checkbox" class="cr_input AddtoRealStateCollection" FeedID="{{x.feedid}}">' +
                    '        <div class="cr_default material-icons">bookmark_outline</div>' +
                    '        <div class="cr_active  material-icons orange-text">bookmark</div>' +
                    '    </div>' +                    
                    '    </div>' +
                    '    <a href="#ContactProj_page" class="modal-trigger f14px point-flex brds5px waves-effect border1pxinherit blue-text text-oxy ml10px paddinglr10px box30px wauto" ng-click="MakeContactProj(x.project_id)">Contact</a>' +
                    '    <a href="#!" class="modal-trigger box30px mw30px  point-flex border1pxinherit brds5px waves-effect blue-text text-oxy material-icons ml10px GetAssociate" Project_id="{{x.project_id}}" From="Call">call</a>' +
                    '</div>')
                    $compile(ele.contents())(scope)
                    dom_pxvalue($("#PropertypicSlider1"));
                }
            }
        }
    }
});
app.directive("rentListing", function ($compile) {
    return {
        compile: function (ele, attr) {
            return {
                pre: function (scope, ele, attr) {

                    let x = attr.repeatin
                    let type = attr.type;

                    ele.html('<a href="#!" class="waves-effect absolute-im wh100 topleft0px get_UserSingleStories" ListingID="{{x.listingid}}" FeedChannelID="0" ng-click="GetSingleRent()"></a>'+
                        '      <div class="">' +
                        '          <div class="d-flex alignv borderbottom1pxed padding10px">' +
                        '              <div class="mr10px f20px d-flex alignv">' +
                        '                  <i class="fa fa-inr mr10px  yellow-text text-oxy"></i>' +
                        '                  <div class="fg1 bold">{{x.minamount}}</div>' +
                        '              </div>' +
                        '              <div class="fg1 right-align">' +
                        '                  <div class="paddinglr5px bold4 oxy blue-text text-oxy">{{x.saleablearea}} {{x.landareaunit}}  </div>' +
                        '                  <div class="paddinglr5px d-inline bold f13px brds2px yellow oxy blue-text text-oxy">{{x.configuration}}</div>' +
                        '              </div>' +
                        '          </div>' +
                        '          <div class="relative borderbottom1pxed">' +
                        '              <div class="absolute d-flex alignv w100 topright0px padding5px10px z14">' +
                        '                  <div class="fg1">' +
                        '                      <a href="#AdvertiserProfile" class="modal-trigger d-flex-inline alignv waves-effect brds5px fc_inherit" ng-click="GetAdvertiser()">' +
                        '                          <img src="/workplace_resfile/images/upcoming_event.png" ng-src="{{x.profile_pic}}" class="z-depth-1 box40px vam mw40px coversize circle">' +
                        '                          <div class="f15px ml5px black-text bold6">{{x.full_name}}</div>' +
                        '                      </a>' +
                        '                  </div>' +
                        '                  <div ng-if="x.Photos>0" class="bg_tran_black white-text circle relative f15px box35px mw35px point-flex ">' +
                        '                      <i class=" material-icons">camera_alt</i>' +
                        '                      <span class="absolute topright0px  white-text light-green accent-4 box15px-im circle f12px  point-flex">{{x.photos}}</span>' +
                        '                 </div>' +
                        '             </div>' +
                        '             <div class="slideritem scroll_start_div z13 mtb5px" dompx_prop="height" dompx_value="2" id="PropertypicSlider2">' +
                        '                 <div class="mw80per fg1 brds5px mr8px mw80per relative ml5px paddinglr5px m0_lastele">' +
                        '             <img ng-src="{{x.property_pic}}" class="coversize vam wh100 brds10px">' +
                        '                   </div>' +
                        '                   <div class="mw80per fg1 brds5px mr8px mw80per relative ml5px paddinglr5px m0_lastele" ng-repeat="y in x.Images" ng-if="$index!=0">' +
                        '             <img ng-src="{{y.documentfile}}" class="coversize vam wh100 brds10px">' +
                        '                   </div>'+
                        '             </div>' +

                        '             <div class="absolute white-text  z14 w100 bottomleft0px">' +
                        '                 <div class="right-align">' +
                        '                     <span class="bg_tran_black padding5px10px brds30px bold4">{{x.listingbyid_name}}</span>' +
                        '                 </div>' +
                        '                 <div class="feedback-response_inherit bg_trns_b_t_exlight padding5px">' +
                        '                     <div class="reactions" FeedID="{{x.feedid}}" ObjectID="0">' +
                        '                         <a href="#commentwithpost" class="feedback-response modal-trigger GetCommentByFeedID" ng-if="x._Feed_Like_Reactions.vCommentsCount!=' + String("''") + '" CommentID="0" FeedID="{{x.feedid}}" style="display:flex">' +
                        '                             <div class="likeduser_name allfeedlikes" FeedID="{{x.feedid}}">' +
                        '                                 <span ng-repeat="z in x._Feed_Like_Reactions._FeedLikeTypes | limitTo:3" ng-if="z.FeedLikeIcon !=' + String("''") + '">' +
                        '                                     <span class="imgellupse sm">' +
                        '                                         <img ng-src="{{z.FeedLikeIcon}}" class="vam" src="https://www.grapevine.work/workplace_resfile/images/icons/emoji/like.png">' +
                        '                                     </span>' +
                        '                                     <span class="likecounts c_13px c_black">{{x._Feed_Like_Reactions.vLikeCount}}</span>' +
                        '                                 </span>' +
                        '                             </div>' +
                        '                             <span class=" withdot_after comment_count" ng-if="x._Feed_Like_Reactions.vCommentsCount!=' + String("''") + '" FeedID="{{x.feedid}}">{{x._Feed_Like_Reactions.vCommentsCount}}</span>' +
                        '                             <span class=" withdot_after comment_count" ng-if="x._Feed_Like_Reactions.vShareCount!=' + String("''") + '" FeedID="{{x.feedid}}">{{x._Feed_Like_Reactions.vShareCount}}</span>' +
                        '                             <span class="comment_count" FeedID="{{x.feedid}}"> {{x._Feed_Like_Reactions.vSeenCount}}</span>' +
                        '                         </a>' +
                        '                         <a href="#peoplereacted" class="feedback-response modal-trigger postpopuphome" ng-if="x._Feed_Like_Reactions.vCommentsCount==' + String("''") + '" CommentID="0" FeedID="{{x.feedid}}" style="display:flex">' +
                        '                             <div class="likeduser_name allfeedlikes" FeedID="{{x.feedid}}">' +
                        '                                 <span ng-repeat="z in x._Feed_Like_Reactions._FeedLikeTypes | limitTo:3" ng-if="z.FeedLikeIcon !=' + String("''") + '">' +
                        '                                     <span class="imgellupse sm">' +
                        '                                         <img ng-src="{{z.FeedLikeIcon}}" class="vam" src="https://www.grapevine.work/workplace_resfile/images/icons/emoji/like.png">' +
                        '                                     </span>' +
                        '                                     <span class="likecounts c_13px c_black">{{x._Feed_Like_Reactions.vLikeCount}}</span>' +
                        '                                 </span>' +
                        '                             </div>' +
                        '                             <span class=" withdot_after comment_count" ng-if="x._Feed_Like_Reactions.vCommentsCount!=' + String("''") + '" FeedID="{{x.feedid}}">{{x._Feed_Like_Reactions.vCommentsCount}}</span>' +
                        '                             <span class=" withdot_after comment_count" ng-if="x._Feed_Like_Reactions.vShareCount!=' + String("''") + '" FeedID="{{x.feedid}}">{{x._Feed_Like_Reactions.vShareCount}}</span>' +
                        '                             <span class="comment_count" FeedID="{{x.feedid}}"> {{x._Feed_Like_Reactions.vSeenCount}}</span>' +
                        '                         </a>' +
                        '                     </div>' +
                        '                 </div>' +
                        '             </div>' +
                        '         </div>' +
                        '         <div class="padding10px">' +
                        '             <div class="d-flex alignv mb5px">' +
                        '                 <div class="fg1 " ng-if="x.userstatus!=' + String("'0'") + '"><span class="yellow lighten-4 paddinglr5px f13px bold4   brds5px"> {{x.propertytitle}} </span></div>' +
                        '                 <div class="fg1" ng-if="x.userstatus==' + String("'0'") + '">{{x.propertytitle}}</div>' +
                        '                 <a href="#!" class="OpenAgenDevPage waves-effect d-flex alignv" DeveloperAgencyFeedChannelID="{{x.developeragencyfeedchannelid}}" ManagedBy="{{x.listingbyid_name}}">' +
                        '                     <img ng-src="{{x.develoepragencypic}}" class="box25px brds5px mw25px coversize vam mr5px">' +
                        '                     <span class="grey-text text-darken-4 bold4 text_ellipse2lines">{{x.developeragencyname}}</span>' +
                        '                 </a>' +
                        '             </div>' +
                        '             <div class="d-flex alignv mb5px">' +
                        '                 <i class="material-icons f15px mr10px blue-text text-oxy">place</i>' +
                        '                 <div class="fg1">{{x.locality}}, {{x.region}}, {{x.city}}</div>' +
                        '                 <i class="material-icons ml5px f15px  blue-text text-oxy" ng-if="x.listingsince!=' + String("''") + '">access_time</i>' +
                        '                 <span class="ml10px  grey-text text-darken-4 bold4">{{x.listingsince}}</span>' +
                        '             </div>' +
                        '             <div class="d-flex alignv mb5px">' +
                        '                 <div class="fg1">{{x.totalbed}}</div>' +
                        '                 <span class="ml10px  grey-text text-darken-4 bold4">{{x.currency}} {{x.amount}}</span>' +
                        '             </div>' +
                        '             <div class="d-flex alignv f17px bold4 mb10px">' +
                        '                 <img src="/workplace_resfile/images/userphotoicon.jpg" ng-src="{{x.project_logo}}" ng-if="x.project_logo!=' + String("''") + '" class="box25px mw25px circle mr5px">' +
                        '                 <div class="fg1 f13px" ng-if="x.projectname!=' + String("''") + '"> {{x.projectname}}</div>' +
                        '                 <a href="#!" class="ml10px paddinglr5px bold brds5px yellow oxy blue-text text-oxy f13px">{{x.project_subtypeid}}</a>' +
                        '             </div>' +
                        '         </div>' +
                        '         <div class="d-flex alignv padding5px10px bordertop1pxed  ">' +
                        '             <div class="fg1 d-flex alignv">' +
                        '                 <a href="#!" class="point-flex mr5px  like_post emojibox" ng-if="x._Feed_Like_Reactions.MyLikeTypeID!=' + String("'0'") + '" LikeTypeID="{{x._Feed_Like_Reactions.MyLikeTypeID}}" liketype="Post_Like" reaction="{{x._Feed_Like_Reactions.MyLiketypeDescription}}" FeedID="{{x.feedid}}" ObjectID="0">' +
                        '                     <div class="cr_toggle d-inline">' +
                        '                         <input type="checkbox" class="cr_input reactioninput" checked>' +
                        '                         <div class="cr_default"><canvas class="black vam mr5px grpv-icons grpv-like-o" height="20" width="20"></canvas> </div>' +
                        '                         <div class="cr_active d-flex alignv"><canvas class="reaction_picture" height="20" width="20"></canvas>  </div>' +
                        '                     </div>' +
                        '                 </a>' +
                        '                 <a href="#!" class="point-flex mr5px  like_post emojibox" ng-if="x._Feed_Like_Reactions.MyLikeTypeID===' + String("'0'") + '" LikeTypeID="1" liketype="Post_Like" reaction="no_reaction" FeedID="{{x.feedid}}" ObjectID="0">' +
                        '                     <div class="cr_toggle d-inline">' +
                        '                         <input type="checkbox" class="cr_input reactioninput ">' +
                        '                         <div class="cr_default"><canvas class="black vam mr5px grpv-icons grpv-like-o" height="20" width="20"></canvas> </div>' +
                        '                         <div class="cr_active d-flex alignv"><canvas class="reaction_picture" height="20" width="20"></canvas>  </div>' +
                        '                     </div>' +
                        '                 </a>' +
                        '                 <a href="#commentwithpost" class="modal-trigger padding10px f20px   brds30px  relative z12 waves-effect bgnone center-align black-text GetCommentByFeedID" FeedID="{{x.feedid}}"><i class="fa fa-comment-o" aria-hidden="true"></i></a>' +
                        '                 <a href="#ShareListing_Option" class="modal-trigger padding10px f20px   brds30px  relative z12 waves-effect bgnone center-align black-text ShareListing" ListingID="{{x.listingid}}" FeedID="{{x.feedid}}" ListingCategoryID="6"><canvas class="grpv-icons grpv-share coversize vam" height="25" width="25"></canvas></a>' +
                        '             <div class="cr_toggle box30px mw30px  point-flex circle waves-effect blue-text text-oxy   ml10px ">' +
                        '                 <input type="checkbox" class="cr_input AddtoRealStateCollection" FeedID="{{x.feedid}}" />' +
                        '                 <div class="cr_default material-icons">bookmark_outline</div>' +
                        '                 <div class="cr_active  material-icons orange-text">bookmark</div>' +
                        '             </div>' +
                        '             </div>' +
                        '           <a href="#ContactRent_page" class="modal-trigger f14px point-flex brds5px waves-effect border1pxinherit blue-text text-oxy ml10px paddinglr10px box30px wauto" ng-click="MakeContactRent()">Contact</a>' +
                        '             <a href="#OpenRentCallPopup" class="modal-trigger box30px mw30px  point-flex brds5px border1pxinherit waves-effect blue-text text-oxy material-icons ml10px SetRentCallDetail" FeedChannelID="{{x.feedchannelid}}" Mobile="{{x.mobile}}" PropertyTitle="{{x.propertytitle}}" ResponseStatusID="24" ListingID="{{x.listingid}}">call</a>' +

                        '         </div>' +
                        '     </div>')
                    $compile(ele.contents())(scope);
                    dom_pxvalue($("#PropertypicSlider2"));
                }
            }
        }
    }
});

//app.config(function ($routeProvider) {
//    $routeProvider.
//        when("/NewEvent", {
//            templateUrl: "https://www.oxyzenhomes.com/Portfolio/AppLandProperty?appid=2&id=1&Mode=Edit&view=mobileview",
//            controller: "AddEventController"
//        })
//});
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
app.controller("RealStatePage", function ($scope, $http, $timeout, $filter, $compile, $rootScope) {
    //var agent = navigator.userAgent.toLowerCase();
    var NewFrom = "";
    $scope.main_model = {};
    $scope.ProjVediosIndex = 0;
    $scope.FilterCityID = 0;
    $(".FirstLoadShowHide").addClass("hide");
    var GlobalLoginFeedChannelID = $("#user_FeedChannelID").val();
    var customer_applicant = $("#customer_applicant").val();
    const isWebView = agent.includes('wv');
    var IsBrowser = false;
    getMobileOperatingSystem();
    var PageScrollListing = 0;

    ReturnPartial("_RealStatePopups");
    //Useragent detection from http://stackoverflow.com/questions/21741841/detecting-ios-android-operating-system
    function getMobileOperatingSystem() {
        var userAgent = navigator.userAgent || navigator.vendor || window.opera;
        if (/windows/i.test(userAgent)) {
            IsBrowser = true;
            $("#AndroidAppLink").parent().removeClass("hide");
        }
        if (/linux/i.test(userAgent)) {
            IsBrowser = true;
            $("#AndroidAppLink").parent().removeClass("hide");
        }
        if (/android webview/i.test(agent)) {
            IsBrowser = false;
            $("#AndroidAppLink").parent().addClass("hide");
        }
        if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) {
            IsBrowser = true;
            $("#AndroidAppLink").parent().removeClass("hide");
        }
    }
    var LoggedIn = 0;
    function GetLoginInfo(RequestID) {
        setTimeout(function run() {
            if (LoggedIn == 0) {
                //InsertToken(RequestID, "Get");
                //alert("GetLoginInfo");
                //alert(RequestID);
                //M.toast({ html: RequestID }, 1000);
                //setTimeout(function () {
                //    $("#toast-container").remove();
                //}, 1000)
                $.ajax({
                    type: "GET",
                    url: "/workplace/InsertToken",
                    data: { RequestID: RequestID, Access_Token: "", EndPoint_Url: "", ActionType: "Get" },
                    async: false,
                    success: function (response) {
                        $.ajax({
                            type: "GET",
                            url: "/workplace/GetLoginInfo",
                            async: false,
                            success: function (response) {
                                var loginInfo = response.loginInfo;
                                //alert(loginInfo[0].name);
                                if (loginInfo[0].name != "") {
                                    LoggedIn = 1;
                                    //var ProjectID = urlParam("ProjectID");
                                    //alert(ProjectID);
                                    //M.toast({ html: "Test" }, 1000);
                                    //SaveProjectLoginResponseOnce(ProjectID, "42");
                                    window.location.reload();
                                }
                                else {
                                    setTimeout(run, 1000);
                                }
                            }
                        })
                    }
                })

            }
            else {
                LoggedIn = 0;
                setTimeout(run, 100);
            }
        }, 100)
    }
    function generate_code(n) {
        var add = 1, max = 12 - add;   // 12 is the min safe number Math.random() can generate without it starting to pad the end with zeros.   

        if (n > max) {
            return generate(max) + generate(n - max);
        }

        max = Math.pow(10, n + add);
        var min = max / 10; // Math.pow(10, n) basically
        var number = Math.floor(Math.random() * (max - min + 1)) + min;

        return ("" + number).substring(add);
    }
    function TrueCallerCheck() {
        if (!customer_applicant) {
            if (IsBrowser) {
                var resuestNonce = generate_code(9);
                //alert(resuestNonce);
                //try {
                //var exportUrl = "truecallersdk://truesdk/web_verify?requestNonce=" + resuestNonce + "&partnerKey=UV2Nh46ca3a524e854186b960d12b4fb311e8&partnerName=Grapevine1&lang=en&title=Test";
                //var xhr = new XMLHttpRequest();

                //xhr.onreadystatechange = function () {
                //    if (xhr.readyState == 4 && xhr.status == 200) {
                //        window.location.href = exportUrl;
                //        setTimeout(function () {
                //            if (document.hasFocus()) {
                //                // Truecaller app not present on the device and you redirect the user 
                //                // to your alternate verification page
                //                //GetLoginInfo(resuestNonce);
                //                $("#UserLoginPopup").modal("open");
                //            } else {
                //                LoggedIn = 0;
                //                //M.toast({ html: resuestNonce }, 1000);
                //                //setTimeout(function () {
                //                //    $("#toast-container").remove();
                //                //}, 1000)
                //                GetLoginInfo(resuestNonce);
                //                //alert("truecaller installed")
                //                // Truecaller app present on the device and the profile overlay opens
                //                // The user clicks on verify & you'll receive the user's access token to fetch the profile on your 
                //                // callback URL - post which, you can refresh the session at your frontend and complete the user  verification
                //            }
                //        }, 600);
                //    }
                //    else {
                //        $("#UserLoginPopup").modal("open");
                //    }
                //}

                //xhr.open('head', exportUrl);
                //xhr.send(null);
                var url = "truecallersdk://truesdk/web_verify?type=btmsheet&requestNonce=" + resuestNonce +
                    "&partnerKey=UV2Nh46ca3a524e854186b960d12b4fb311e8&partnerName=Grapevine1&lang=en&title=Test";
                //alert(url);
                window.location = url;
                //window.location = "truecallersdk://truesdk/web_verify?requestNonce=" + resuestNonce + "&partnerKey=UV2Nh46ca3a524e854186b960d12b4fb311e8&partnerName=Grapevine1&lang=en&title=Test";
                setTimeout(function () {
                    if (document.hasFocus()) {
                        // Truecaller app not present on the device and you redirect the user 
                        // to your alternate verification page
                        //GetLoginInfo(resuestNonce);
                        $("#UserLoginPopup").modal("open");
                    } else {
                        LoggedIn = 0;
                        //M.toast({ html: resuestNonce }, 1000);
                        //setTimeout(function () {
                        //    $("#toast-container").remove();
                        //}, 1000)
                        //M.toast({ html: "Test" }, 1000);
                        GetLoginInfo(resuestNonce);
                        //alert("truecaller installed")
                        // Truecaller app present on the device and the profile overlay opens
                        // The user clicks on verify & you'll receive the user's access token to fetch the profile on your 
                        // callback URL - post which, you can refresh the session at your frontend and complete the user  verification
                    }
                }, 600);
                //}
                //catch (ex) {
                //    $("#UserLoginPopup").modal("open");
                //}

            }
            else {
                setTimeout(function () {
                    $("#UserLoginPopup").modal("open");
                }, 100);
            }
            return false;
        }
        else {
            return true;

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
    $scope.ode_get_Adjacent_Locality = function (SearchString, RegionID, LocalityID, CityID) {
        $http.get("/workplace/ode_get_Adjacent_Locality?SearchString=" + SearchString + "&RegionID=" + RegionID + "&LocalityID=" + LocalityID + "&CityID=" + CityID).then(function mySuccess(response) {
            $scope.AdjLocalityList = $.parseJSON(response.data.ActionResult.result);
        });
    }
    var Latitude = "";
    var Longitude = "";
    var full_Address = "";
    var user_address = "";
    var user_name = "";
    function LoadAllPartials() {
        loadGoogleChartsAPI();
        SingleUserStoriesPartial();
        if (customer_applicant != "" && customer_applicant != undefined || customer_applicant != null) {
            GetUnit("Area");
            GetBHKDetail("2");
            Get_Propertyamenities();
            BindCurrency();
            LoadChat_Message_Partial();
            var user_image = $("#user_image").val();
            $(".loginUserImage").attr("src", user_image);
            Latitude = $("#Latitude").val();
            Longitude = $("#Longitude").val();
            full_Address = $("#user_address").val();
            user_name = $("#user_name").val();
            $scope.user_name = user_name;
            user_address = $("#user_address").val();
            $(".RealStateAddress").html(user_address);

            //$("#SelectResponsePageGroup").attr("FeedChannel_ID", GlobalLoginFeedChannelID);
            //$("#SelectResponsePageGroup").html(user_name);
            //$("#ChannelLogo").attr("src", user_image);
            DragLocation(Latitude, Longitude);
            var CityID = $("#User_CityID").val();
            if (CityID) {
                $scope.FilterCityID = CityID;
                var LocalityID = $scope.Main_LocalityID;
                $scope.ode_get_Adjacent_Locality("", "0", LocalityID, CityID);
            }
        }
        if (urlParam("From") != "ProjectPage") {
            LoadSecondPartial();
        }
    }
    function LoadSecondPartial() {
        GetProjectSub_typeOverHometab("2");
        ode_get_ListingStatus();
        GetListing_user_preferences();
        ProfileCompanyAdd();
        FeedPopUps();
        SavedItems();
        ReturnPartial("_Review");
        ReturnPartial("_AddressPage");
    }
    $scope.AgenDeveEdit = true;
    $scope.BindAddMedia = function () {
        crm_bindKnowledgeBaseArticleClass();
        crm_bindKnowledgeBaseArticleFileTypes();
        crm_bindcrm_KnowledgeBase();
        crm_bindKnowledgeBaseContent("1", "1");
    }
    $scope.OH_get_search_sale_List = function (pageno, sort, ListingStatusID, Mode, OldSearchID) {
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/OH_get_search_sale_List?pageno=" + pageno + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (pageno == "1") {
                $scope.Search_Listing = $.parseJSON(response.data.ActionResult.result[0]).table;
                $scope.Search_Listing.Search_ID = $.parseJSON(response.data.ActionResult.result[1]);
                $scope.Search_Listing.pageno = $.parseJSON(response.data.ActionResult.result[2]);
                
                $.each($scope.Search_Listing, function (i) {
                    $scope.Search_Listing[i]._Feed_Like_Reactions = $scope.GetAllReactions($scope.Search_Listing[i].feedid, "0");
                });
            }
            else {
                var obj = $.parseJSON(response.data.ActionResult.result[0]);
                if (obj.table.length > 0) {
                    $scope.Search_Listing = $scope.Search_Listing.concat(obj.table);
                    $scope.Search_Listing.Search_ID = $.parseJSON(response.data.ActionResult.result[1]);
                    $scope.Search_Listing.pageno = $.parseJSON(response.data.ActionResult.result[2]);
                }
                $.each(obj.table, function (i) {
                    var index = $scope.Search_Listing.findIndex(x => x.feedid == obj.table[i].feedid);
                    $scope.Search_Listing[index]._Feed_Like_Reactions = $scope.GetAllReactions(obj.table[i].feedid, "0");
                });
            }
            setTimeout(function () {
                dom_pxvalue();
                dom_pxvalue($(".BuyLIstingSLider"));
                matcarousel($(".BuyLIstingSLider .carousel"))

            }, 500);
            $("body").removeClass("bottomloader");
        });
    }
    $scope.Show_rent_Listing = function (pageno, sort, ListingStatusID, Mode, OldSearchID) {
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/Show_rent_Listing?pageno=" + pageno + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0; 
            if (pageno == "1") {
                $scope.RentFilterSearch = $.parseJSON(response.data.ActionResult.result[0]).table;
                $scope.RentFilterSearch.Search_ID = $.parseJSON(response.data.ActionResult.result[1]);
                $scope.RentFilterSearch.pageno = $.parseJSON(response.data.ActionResult.result[2]);                
                $.each($scope.RentFilterSearch, function (i) {
                    $scope.RentFilterSearch[i]._Feed_Like_Reactions = $scope.GetAllReactions($scope.RentFilterSearch[i].feedid, "0");
                });
            }
            else {
                var obj = $.parseJSON(response.data.ActionResult.result[0]);
                if (obj.table.length > 0) {
                    $scope.RentFilterSearch = $scope.RentFilterSearch.concat(obj.table);
                    $scope.RentFilterSearch.Search_ID = $.parseJSON(response.data.ActionResult.result[1]);
                    $scope.RentFilterSearch.pageno = $.parseJSON(response.data.ActionResult.result[2]);
                }
                $.each(obj.table, function (i) {
                    var index = $scope.RentFilterSearch.findIndex(x => x.feedid == obj.table[i].feedid);
                    $scope.RentFilterSearch[index]._Feed_Like_Reactions = $scope.GetAllReactions(obj.table[i].feedid, "0");
                });
            }
            setTimeout(function () {
                dom_pxvalue();
            }, 500);
        });
    }
    $scope.OH_get_search_project_List = function (pageno, sort, Mode, OldSearchID) {
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/OH_get_search_project_List?pageno=" + pageno + "&sort=" + sort + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (pageno == "1") {
                var obj = $.parseJSON(response.data.ActionResult.result[0]);
                $scope.Proj_Listing = obj.table;
                $scope.Proj_Listing.Search_ID = $.parseJSON(response.data.ActionResult.result[1]);
                $scope.Proj_Listing.pageno = $.parseJSON(response.data.ActionResult.result[2]);
            }
            else {
                var obj = $.parseJSON(response.data.ActionResult.result[0]);
                if (obj.table.length > 0) {
                    $scope.Proj_Listing = $scope.Proj_Listing.concat(obj.table);
                    $scope.Proj_Listing.Search_ID = $.parseJSON(response.data.ActionResult.result[1]);
                    $scope.Proj_Listing.pageno = $.parseJSON(response.data.ActionResult.result[2]);
                }
            }
            if (obj.table.length > 0) {
                $.each(obj.table, function (i) {
                    var index = $scope.Proj_Listing.findIndex(x => x.project_id == obj.table[i].project_id);
                    var obj2 = obj.table1.filter(x => x.project_id == obj.table[i].project_id);
                    if (index != "-1") {
                        $scope.Proj_Listing[index]._ConfigurationDetail = obj2;
                    }
                    var obj3 = obj.table2.filter(x => x.project_id == obj.table[i].project_id);
                    if (index != "-1") {
                        $scope.Proj_Listing[index]._ReraDetails = obj3;
                    }
                    $scope.Proj_Listing[index]._Feed_Like_Reactions = $scope.GetAllReactions(obj.table[i].feedid, "0");

                })
            }
            setTimeout(function () {
                dom_pxvalue();
            }, 500);
        });
    }
    $scope.Insert_ProjectPropertyDocument = function (P_ID, Type,ele) {
        if (Type != "Projects") {
            $http.get("/workplace/Insert_ProjectPropertyDocument?Property_id=" + P_ID).then(function mySuccess(response) {
                var obj = $.parseJSON(response.data.ActionResult.result[0]);
                if (Type == "Buy") {
                    var index = $scope.Search_Listing.findIndex(x => x.propertyid == obj[0].propertyid);
                    $scope.Search_Listing[index].Images = obj;
                    setTimeout(function () { matcarousel(ele.find(".BuyLIstingSLider .carousel"), { carouselSlider: false }) }, 100)


                }
                else if (Type == "Rent") {
                    var index = $scope.RentFilterSearch.findIndex(x => x.propertyid == obj[0].propertyid);
                    $scope.RentFilterSearch[index].Images = obj;
                }
                else {
                    var index = $scope.Similar_Listing.findIndex(x => x.propertyid == obj[0].propertyid);
                    $scope.Similar_Listing[index].Images = obj;
                    setTimeout(function () { matcarousel(ele.find(".BuyLIstingSLider .carousel"), { carouselSlider: false }) }, 100)
                }
            });
        }
        else if (Type == "Projects") {
            $http.get("/workplace/PopupPartialProjPage?id=" + P_ID).then(function mySuccess(response) {
                var obj = response.data;
                var index = $scope.FilterProjectSearch.findIndex(x => x.project_id == obj[0].ProjectID);
                $scope.FilterProjectSearch[index].Images = obj;
            });
            //$http.get("/workplace/OH_get_Project_articles?ProjectID=" + id + "&KnowledgeBaseFileTypeGroupID=1").then(function mySuccess(response) {
            //    var obj = $.parseJSON(response.data.ActionResult.result[0]);
            //    var index = $scope.FilterProjectSearch.findIndex(x => x.propertyid == obj[0].propertyid);
            //    $scope.FilterProjectSearch[index].Images = obj;
            //});
        }
    }
    $scope.GetAllReactions = function (FeedID, ObjectID) {
        var result = "";
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllReactions",
            data: { FeedID: FeedID, ObjectID: ObjectID },
            async: false,
            success: function (response) {
                result = response;
            }
        });
        return result;
    }
    var filterparameter = [];
    var parameter1 = [];
    var parameter2 = [];
    var From = urlParam("From");
    var ListingID = urlParam("ListingID");

    if (From == "Share" || From == "CallMessage") {
        if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
            setTimeout(function () {
                $("#Model_Welcome").modal("open");
            }, 100);

            $(".LoginClose").addClass("hide");
            //setTimeout(function () {
            //    $("#UserLoginPopup").modal("open");
            //}, 100);
        }
        else {
            var ListingCategoryID = "7";
            GetListingRealState(ListingID, ListingCategoryID);
            //setTimeout(function () {
            //    $("#singlepage_offers").modal("open");
            //}, 100);
            if (ListingCategoryID == "6") {
                $(".TypeSelection[value='Buy']").prop("checked", false);
                $(".TypeSelection[value='Rent']").prop("checked", true);
                $(".SharePropList").addClass("hide");
            }
            SearchBrowseListing("0");
        }

    }
    else if (urlParam("From") == "ProjectPage") {
        if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
            if (urlParam("NoOTP") == "1") {

                var ProjectID = urlParam("ProjectID");
                setTimeout(function () {
                    $("#SingleProjectPage").modal("open");
                }, 100);
                SingleProjectPage(ProjectID);
                $(".LoginClose").removeClass("hide");
            }
            else {
                var ProjectID = urlParam("ProjectID");
                setTimeout(function () {
                    $("#SingleProjectPage").modal("open");
                }, 100);
                SingleProjectPage(ProjectID);
                // TrueCallerCheck();
                //setTimeout(function () {
                //    $("#Model_Welcome").modal("open");
                //}, 100);
                //$(".LoginClose").addClass("hide");
            }
        }
        else {
            var ProjectID = urlParam("ProjectID");
            setTimeout(function () {
                $("#SingleProjectPage").modal("open");
            }, 100);
            SingleProjectPage(ProjectID);
            if (customer_applicant != "" && customer_applicant != undefined && customer_applicant != null) {
                if (urlParam("NewFrom") == "Like") {
                    SaveProjectLoginResponse(ProjectID, "40");
                }
                else if (urlParam("NewFrom") == "Call") {
                    SaveProjectLoginResponse(ProjectID, "24");
                }
                else if (urlParam("NewFrom") == "Message") {
                    SaveProjectLoginResponse(ProjectID, "25");
                }
                else if (urlParam("NewFrom") == "SiteVisit") {
                    SaveProjectLoginResponse(ProjectID, "26");
                }
                else {
                    SaveProjectLoginResponse(ProjectID, "42");
                    Follow_Friend(GlobalLoginFeedChannelID, "1");
                }
            }
            $(".LoginClose").removeClass("hide");
        }
    }
    else if (urlParam("From") == "BuyPropertyPage") {
        if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
            setTimeout(function () {
                $("#Model_Welcome").modal("open");
            }, 100);

            $(".LoginClose").addClass("hide");
        }
        else {
            var PropertyID = urlParam("PropertyID");
            var SaleListingID = urlParam("SaleListingID");
            var FeedID = urlParam("FeedID");
            var ListingID = urlParam("ListingID");
            var FeedChannelID = urlParam("FeedChannelID");
            setTimeout(function () {
                $("#singleproperty").modal("open");
            }, 100);
            SingleSaleProperty(PropertyID, FeedID, ListingID, FeedChannelID, "", "", SaleListingID);
            PageScrollListing = 0;
            var FeedChannelID = $("#user_FeedChannelID").val();
            Homes_Insert_Feed_Views(this.x.FeedID, FeedChannelID);

            $(".ForAdvertiserSinglePropShowHide").addClass("hide");
            $(".ForUserSinglePropShowHide").removeClass("hide");
            $(".LoginClose").removeClass("hide");
        }
    }
    else if (From == "SearchID") {
        if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
            setTimeout(function () {
                $("#Model_Welcome").modal("open");
            }, 100);

            $(".LoginClose").addClass("hide");
        }
        else {
            var ListingCategoryID = "7";
            Getfilterparameterdetails(urlParam("SearchID"), "1");
        }

    }
    else if (urlParam("AlertType") == "CallMessage") {
        if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
            setTimeout(function () {
                $("#Model_Welcome").modal("open");
            }, 100);

            $(".LoginClose").addClass("hide");
            //setTimeout(function () {
            //    $("#UserLoginPopup").modal("open");
            //}, 100);
        }
        else {
            setTimeout(function () {
                $("#realstateresponse").modal("open");
            }, 100);
            //alert(urlParam("MyListingID"));
            //alert(urlParam("ResponseByFeedChannelID"));
            var ListingID = urlParam("MyListingID");
            var ResponseByFeedChannelID = urlParam("ResponseByFeedChannelID");
            ListingIDResponsesRealState(ResponseByFeedChannelID, ListingID);
            SearchBrowseListing("0");
        }
    }
    else if (urlParam("AlertType") == "StatusUpdate") {
        if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
            setTimeout(function () {
                $("#Model_Welcome").modal("open");
            }, 100);

            $(".LoginClose").addClass("hide");
            //setTimeout(function () {
            //    $("#UserLoginPopup").modal("open");
            //}, 100);
        }
        else {
            var ActionMode = urlParam("ActionMode");
            var ListingID = urlParam("ListingID");
            var ResponseByFeedChannelID = urlParam("ResponseByFeedChannelID");
            var FeedChannelID = $("#user_FeedChannelID").val();
            //if (ActionMode == "Like") {
            //    crm_Insert_Feed_Likes(urlParam("FeedID"), "0", "1", "0");
            //}
            if (urlParam("ListingCategoryID") == "7") {
                MyResponsesRealState(FeedChannelID, ListingID, "");
            }
            else {

                MyPResponsesRent(FeedChannelID, ListingID, "Home");
                setTimeout(function () {
                    $(".ListingsIResponded[value='Buy']").prop("checked", false);
                    $(".ListingsIResponded[value='Buy']").removeAttr("checked");
                    $(".ListingsIResponded[value='Rent']").prop("checked", true);
                    $("#BuyResponded").addClass("d-none");
                    $("#RentResponded").removeClass("d-none");
                }, 1000);
            }
            setTimeout(function () {
                $("#MyResponsesRealStateList").modal("open");
            }, 100);


        }
    }
    else if (urlParam("From") == "SearchPage") {
        if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
            setTimeout(function () {
                $("#Model_Welcome").modal("open");
            }, 100);

            $(".LoginClose").addClass("hide");
            //setTimeout(function () {
            //    $("#UserLoginPopup").modal("open");
            //}, 100);
        }
        else {
            var Sort = urlParam("sort");
            SearchPageBuyListing("1", "10", Sort, "4", "SearchAgain", urlParam("GlobalSearchID"));
        }
    }
    else if (urlParam("From") == "FilterPage") {
        if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
            setTimeout(function () {
                $("#Model_Welcome").modal("open");
            }, 100);

            $(".LoginClose").addClass("hide");
            //setTimeout(function () {
            //    $("#UserLoginPopup").modal("open");
            //}, 100);
        }
        else {
            var Sort = urlParam("sort");
            //alert(window.location.href);
            SearchPageBuyListing("1", "10", Sort, "4", "SearchAgain", urlParam("GlobalSearchID"));
        }
    }
    else if (urlParam("From") == "RentFilterPage") {
        if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
            setTimeout(function () {
                $("#Model_Welcome").modal("open");
            }, 100);

            $(".LoginClose").addClass("hide");
            //setTimeout(function () {
            //    $("#UserLoginPopup").modal("open");
            //}, 100);
        }
        else {
            var Sort = urlParam("sort");
            //alert(window.location.href);
            SearchPageRentListing("1", "10", Sort, "4", "SearchAgain", urlParam("GlobalSearchID"));
        }
    }
    else if (urlParam("From") == "EditPage") {
        if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
            setTimeout(function () {
                $("#Model_Welcome").modal("open");
            }, 100);

            $(".LoginClose").addClass("hide");
            //setTimeout(function () {
            //    $("#UserLoginPopup").modal("open");
            //}, 100);
        }
        else {
            var GlobalSaleListingID = urlParam("GlobalSaleListingID");
            $(".PostListingEdit").attr("GlobalSaleListingID", GlobalSaleListingID)
            setTimeout(function () {
                $("#PostListingActive").modal("open");
            }, 200);
            SearchBrowseListing("0");
        }
    }
    else if (urlParam("From") == "CreateRent") {
        if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
            setTimeout(function () {
                $("#Model_Welcome").modal("open");
            }, 100);

            $(".LoginClose").addClass("hide");
            //setTimeout(function () {
            //    $("#UserLoginPopup").modal("open");
            //}, 100);
        }
        else {
            var GlobalRentListingID = urlParam("GlobalRentListingID");
            $(".PostListingEdit").attr("GlobalSaleListingID", GlobalRentListingID)
            setTimeout(function () {
                $("#PostListingActive").modal("open");
            }, 200);
            $(".TypeSelection[value='Rent']").prop("checked", true);
            SearchBrowseListing("0");
        }
    }

    else if (urlParam("From") == "AgencyPage") {
        if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
            setTimeout(function () {
                $("#Model_Welcome").modal("open");
            }, 100);

            $(".LoginClose").addClass("hide");
            //setTimeout(function () {
            //    $("#UserLoginPopup").modal("open");
            //}, 100);
        }
        else {
            var FeedChannelID = urlParam("FeedChannelID");
            crm_feed_Get_FeedChannel_Details(FeedChannelID);

            setTimeout(function () {
                $(".AgencyEditShowHide").addClass("hide");
                $(".AgencySingleShowHide").removeClass("hide");
                $(".DeveloperSingleShowHide").addClass("hide");

                $("#DevAgencySingle").modal("open");
                //$("#realstateSingleResponse").modal("open");
                //$(".ForUserShowHide").addClass("hide");
                //$(".UserShowHide").addClass("hide");
                //$(".DeveloperShowHide").addClass("hide");
                //$(".AgencyShowHide").removeClass("hide");
                SinglePageAgency("3", "99", "1", "10", FeedChannelID);
                SearchBrowseListing("0");
            }, 200);
        }
    }
    else if (urlParam("From") == "DevPage") {
        if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
            setTimeout(function () {
                $("#Model_Welcome").modal("open");
            }, 100);

            $(".LoginClose").addClass("hide");
            //setTimeout(function () {
            //    $("#UserLoginPopup").modal("open");
            //}, 100);
        }
        else {
            var FeedChannelID = urlParam("FeedChannelID");
            crm_feed_Get_FeedChannel_Details(FeedChannelID);

            setTimeout(function () {
                $(".AgencyEditShowHide").addClass("hide");
                $(".AgencySingleShowHide").addClass("hide");
                $(".DeveloperSingleShowHide").removeClass("hide");

                $("#DevAgencySingle").modal("open");
                //$("#realstateSingleResponse").modal("open");
                //$(".ForUserShowHide").addClass("hide");
                //$(".UserShowHide").addClass("hide");
                //$(".DeveloperShowHide").removeClass("hide");
                //$(".AgencyShowHide").addClass("hide");
                SinglePageDev("3", "1", "1", "10", FeedChannelID);
                SearchBrowseListing("0");
            }, 200);
        }
    }
    else if (urlParam("From") == "ContactToSeller") {
        var FeedChannelID = urlParam("ResponseByFeedChannelID");
        var applicant_id = GetApplicantID(FeedChannelID);
        setTimeout(function () {
            $("#realstateSingleResponse").modal("open");
            $(".ForProfileShowHide").addClass("hide");
            $(".ForUserShowHide").addClass("hide");
            $(".ContactSellerShowHide").addClass("hide");
            $(".UserShowHide").removeClass("hide");
        }, 100);
        crm_feed_Get_FeedChannel_Details(FeedChannelID);
        GetSkillRating(FeedChannelID, "0", "0", FeedChannelID);
        WorkDetailForJobApply(applicant_id);
        EducationDetailForJobApply(applicant_id);
        //$(".SettingShowHIde").removeClass("hide");
        AgencyDeveloperSearch(FeedChannelID, "3", "99", "1", "10", "0", "1", "", "1");

        AgencyDeveloperSearch(FeedChannelID, "3", "1", "1", "10", "0", "1", "", "1");
    }
    else if (urlParam("From") == "AddArticle") {
        if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
            setTimeout(function () {
                $("#Model_Welcome").modal("open");
            }, 100);

            $(".LoginClose").addClass("hide");
        }
        else {
            var ProjectID = urlParam("ProjectID");
            $scope.InventoryProjID = ProjectID;
            alert($scope.InventoryProjID);
            var Project_Name = urlParam("Project_Name");
            $(".AddarticleHeading").html("Add " + Project_Name + " Media");
            setTimeout(function () {
                $("#AddMedia_page").modal("open");
            }, 100);
            $scope.BindAddMedia();
        }
    }
    else {
        if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
            setTimeout(function () {
                $("#Model_Welcome").modal("open");
            }, 100);

            $(".LoginClose").addClass("hide");
        }
        else {
            if (From == "Create") {
                setTimeout(function () {
                    $("#saleoldproduct_createnewlisting").modal("open");
                }, 100);
            }
            else {
                SearchBrowseListing("0");
            }
        }
    }
    if (GlobalLoginFeedChannelID != "" && GlobalLoginFeedChannelID != undefined) {
        OH_Get_MHD_FilterDetail(GlobalLoginFeedChannelID);
    }
    function urlParam(name) {
        var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
        if (results == null) {
            return null;
        }
        else {
            return decodeURI(results[1]) || 0;
        }
    }

    $(document).on("click", ".iframeClose", function () {
        window.location.href = "https://www.grapevine.work/Grapevine/Index.html";
    });
    function ReturnPartial(PageName) {
        $.ajax({
            type: "GET",
            url: "/workplace/ReturnPartial",
            data: { PageName: PageName },
            async: true,
            success: function (response) {
                var result = $compile(response)($scope);
                $(".AppendPartial[PageName='" + PageName + "']").html(result);
                basicModal($(".AppendPartial[PageName='" + PageName + "']").find(".modal"));
                //$(".AppendPartial[PageName='" + PageName + "']").find(".modal").each(function () {
                //    $(this).modal();
                //});
                //myscroll();
                if (PageName == "_RealStatePopups") {
                    setTimeout(function () {
                        PagePartialLoaded();
                        $(".tabs").tabs();
                    }, 1000);

                }
            }
        });
    }
    function SingleUserStoriesPartial() {
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/SingleUserStoriesPartial",
            async: true,
            success: function (response) {
                var result = $compile(response)($scope);
                $("#Single_User_Story_Partial").html(result);
            }
        });
    }
    function SingleUserStoriesPartial() {
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/SingleUserStoriesPartial",
            async: true,
            success: function (response) {
                var result = $compile(response)($scope);
                $("#Review_Partial").html(result);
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
                $("#feedrefresh").append(response);

                ReturnPartial("_WatchVideos");
                basicModal($("#feedrefresh").find(".modal"));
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
    function ProfileCompanyAdd(CompanyID) {
        $.ajax({
            type: "GET",
            url: "/web/ProfileCompanyAdd",
            data: {
                CompanyID: CompanyID,

            },
            async: true,
            success: function (response) {
                var result = $compile(response)($scope);
                $("#ProfileCompany").html(result);
                setTimeout(function () {
                    //$("#txtCompanytypeId").formSelect();
                    //$("#txtTaxStatusID").formSelect();
                    $("#ExecutiveCompanyAddressID").formSelect();
                    basicModal($("#ProfileCompany").find(".modal"));
                }, 1000);
                //basicModal($("#SearchCity"));
                //basicModal($("#searchfield_profileCompany"));
            }
        })
    }
    function OH_Get_MHD_FilterDetail(FeedChannelID) {
        var ListingCategoryID = "7";
        var Type = $(".TypeSelection:checked").attr("value");
        if (Type == "Rent") {
            ListingCategoryID = "6";
        }
        $.ajax({
            type: "GET",
            url: "/workplace/OH_Get_MHD_FilterDetail",
            data: { DeveloperAgencyFeedChannelID: "0", FeedChannelID: FeedChannelID, ListingCategoryID: ListingCategoryID },
            async: true,
            success: function (response) {
                if (response.length > 0) {
                    var MHDID = response[0].MHDID;
                    $(".NewAndForYouListings[value='ForYou']").attr("MHDID", MHDID);
                }
            }
        });
    }
    function crm_Insert_Feed_Likes(FeedID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_Insert_Feed_Likes",
            data: { FeedID: FeedID, CommentID: "0", FeedLikeTypeID: "1", ObjectID: "0" },
            async: false,
            success: function (response) {
            }
        });
    }
    $(document).on("click", ".CreateListing", function () {
        var wizard = $(this).attr("wizard");
        var FeedChannelID = $("#SelectResponsePageGroup").attr("FeedChannel_ID");
        if (FeedChannelID == "" || FeedChannelID == undefined || FeedChannelID == "0" || FeedChannelID == null) {
            FeedChannelID = GlobalLoginFeedChannelID;
        }
        if (wizard == "Sale Land/Plot Wizard" || wizard == "Sale Flat/Apartment Wizard" || wizard == "Sale Commercial Wizard") {
            var Url = "/workplace/CreateProperty?Mode=Add&view=mobileview&wizard=" + wizard + "&GlobalLoginFeedChannelID=" + GlobalLoginFeedChannelID + "&Latitude=" + Latitude + "&Longitude=" + Longitude + "&FeedChannelID=" + FeedChannelID + "&customer_applicant=" + customer_applicant + "&full_Address=" + full_Address + "&user_name=" + user_name + "&From=Grapevine&backpage=" + window.location.href;
            CreateProperty(Url);
        }
        //if (wizard == "Sale Land/Plot Wizard") {
        //    window.location.href = "https://m.oxyzenhomes.com/web/CreateProperty?Mode=Add&view=mobileview&wizard=" + wizard + "&GlobalLoginFeedChannelID=" + GlobalLoginFeedChannelID + "&Latitude=" + Latitude + "&Longitude=" + Longitude + "&FeedChannelID=" + FeedChannelID + "&customer_applicant=" + customer_applicant + "&full_Address=" + full_Address + "&user_name=" + user_name + "&From=Grapevine&backpage=" + window.location.href;
        //}
        //else if (wizard == "Sale Flat/Apartment Wizard") {
        //    window.location.href = "https://m.oxyzenhomes.com/web/CreateProperty?Mode=Add&view=mobileview&wizard=" + wizard + "&GlobalLoginFeedChannelID=" + GlobalLoginFeedChannelID + "&Latitude=" + Latitude + "&Longitude=" + Longitude + "&FeedChannelID=" + FeedChannelID + "&customer_applicant=" + customer_applicant + "&full_Address=" + full_Address + "&user_name=" + user_name + "&From=Grapevine&backpage=" + window.location.href;
        //}
    });
    function CreateProperty(Url) {
        $("#gravine_browser").modal("open");
        $("iframe[name=gravine_browser]").attr("src", Url);
        $("body").css("overflow", "hidden");
        document.getElementById('gravine_browser_iframe').onload = function () {
            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".GotoBackUrl");
            $(backtohomefromiframe).click(function () {
                $("body").css("overflow", "scroll");
                $("#gravine_browser_iframe").html("");
                $(".pageloader").removeClass("showloader");
                $('#gravine_browser').modal("close");
                $("iframe[name=gravine_browser]").attr("src", "");
            });
        };
    }
    $(document).on('click', '.listformEdit', function () {
        var PreferredEditWizard = $(this).attr('PreferredEditWizard');
        var ProjectTypeID = $(this).attr("ProjectTypeID");

        var PropertyID = $(this).attr('PropertyID');
        var SaleListingID = $(this).attr('SaleListingID');

        var FeedChannelID = $("#SelectResponsePageGroup").attr("FeedChannel_ID");
        if (FeedChannelID == "" || FeedChannelID == undefined || FeedChannelID == "0" || FeedChannelID == null) {
            FeedChannelID = GlobalLoginFeedChannelID;
        }
        var customer_applicant = $("#customer_applicant").val();

        if (PreferredEditWizard.indexOf("Rent") != -1) {
            window.location.href = 'https://www.oxyzenhomes.com/RentalApp/Property/Homerent?appid=2&id=' + PropertyID + '&SaleListID=' + SaleListingID + '&view=mobileview&Contact_ID=' + customer_applicant + '&LoginFeedChannelID=' + GlobalLoginFeedChannelID + '&FeedChannelID=' + FeedChannelID + '&Project_type=' + ProjectTypeID + '&From=Grapevine&PrevPage=' + window.location.href;

            //window.location.href = 'https://www.oxyzenhomes.com/RentalApp/Property/Homerent?appid=2&id=' + PropertyID + '&SaleListingID=' + SaleListingID + '&view=mobileview&Contact_ID=' + customer_applicant + '&LoginFeedChannelID=' + GlobalLoginFeedChannelID + '&FeedChannelID=' + FeedChannelID +'&From=Grapevine&PrevPage=' + window.location.href;
        }
        if (PreferredEditWizard.indexOf("Sale") != -1) {
            if (PreferredEditWizard.indexOf("Land") != -1) {
                window.location.href = '../workplace/EditListing?Property_id=' + PropertyID + '&SaleListingID=' + SaleListingID + '&FeedChannelID=' + FeedChannelID + '&EditMode=Land&PrevPage=' + window.location.href;
                //window.location.href = 'https://www.oxyzenhomes.com/Portfolio/AppLandProperty?appid=2&id=' + PropertyID + '&SaleListingID=' + SaleListingID + '&Mode=Edit&view=mobileview&Contact_ID=' + customer_applicant + '&LoginFeedChannelID=' + GlobalLoginFeedChannelID + '&FeedChannelID=' + FeedChannelID + '&From=Grapevine&PrevPage=' + window.location.href;
            }
            else if (PreferredEditWizard.indexOf("Flat") != -1) {
                window.location.href = '../workplace/EditListing?Property_id=' + PropertyID + '&SaleListingID=' + SaleListingID + '&FeedChannelID=' + FeedChannelID + '&EditMode=Flat&PrevPage=' + window.location.href;
                //window.location.href = 'https://www.oxyzenhomes.com/Portfolio/AppFlatProperty?appid=2&id=' + PropertyID + '&SaleListingID=' + SaleListingID + '&Mode=Edit&view=mobileview&Contact_ID=' + customer_applicant + '&LoginFeedChannelID=' + GlobalLoginFeedChannelID + '&FeedChannelID=' + FeedChannelID + '&From=Grapevine&PrevPage=' + window.location.href;
            }
            else if (PreferredEditWizard.indexOf("Commercial") != -1) {
                window.location.href = '../workplace/EditListing?Property_id=' + PropertyID + '&SaleListingID=' + SaleListingID + '&FeedChannelID=' + FeedChannelID + '&EditMode=Commercial&PrevPage=' + window.location.href;
            }
        }
    });
    function OpenLandPropEdit(Url) {
        $('#gravine_browser').modal("open");
        $("iframe[name=gravine_browser]").attr("src", Url);
        $("body").css("overflow", "hidden");
        document.getElementById('gravine_browser_iframe').onload = function () {
            $(".pageloader").removeClass("showloader");
            $("iframe[name=gravine_browser]").contents().find(".leftclick").attr("from", "iframe");
            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".leftclick");
            $(backtohomefromiframe).click(function () {
                $("body").css("overflow", "scroll");
                $("#gravine_browser_iframe").html("");
                $(".pageloader").removeClass("showloader");
                $('#gravine_browser').modal("close");
                $("iframe[name=gravine_browser]").attr("src", "");
            });
            function closeIFrame() {
                $('#youriframeid').remove();
            }
        };
    }

    function LoadChat_Message_Partial() {
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/GetMessagePartial",
            async: true,
            success: function (response) {
                var result = $compile(response)($scope);
                $("#Chat_Message_Partial").html(result);
            }
        })
    }

    $(document).on('click', '.SetMessageDetailBuyers', function () {
        var FeedChannelID = $(this).attr("FeedChannelID");
        $(".BuyersMessage").attr("FeedChannelID", FeedChannelID);
        var Mobile = $(this).attr("Mobile");
        var Link = "whatsapp://send?text=&phone=91" + Mobile;
        $(".SetValueswhatsappBuyers").attr("href", Link);
        var Data = GetUserName(FeedChannelID);
        var FeedChannel_Name = Data.full_name;
        var Profile_Pic = Data.Profile_Pic;
        $("#MessagePopupBuyers").find(".AgentImage").attr("src", Profile_Pic);
        $("#MessagePopupBuyers").find(".AgentName").html(FeedChannel_Name);
        $("#MessagePopupBuyers").find(".AgentMobile").html(Mobile);
    });
    $(document).on('click', '.SetMessageDetailAgeDev', function () {
        var FeedChannelID = $(this).attr("FeedChannelID");
        //$(".gotofeedsgroup").attr("FeedChannelID", FeedChannelID);
        $(".DevAgenMessage").attr("FeedChannelID", FeedChannelID);
        var Mobile = $(this).attr("Mobile");
        var Link = "whatsapp://send?text=&phone=91" + Mobile;
        $(".SetValueswhatsapp").attr("href", Link);
        var Data = GetUserName(FeedChannelID);
        var FeedChannel_Name = Data.full_name;
        var Profile_Pic = Data.Profile_Pic;
        $("#OpenMessagePopupAgeDev").find(".AgentImage").attr("src", Profile_Pic);
        $("#OpenMessagePopupAgeDev").find(".AgentName").html(FeedChannel_Name);
        $("#OpenMessagePopupAgeDev").find(".AgentMobile").html(Mobile);
    });
    $(document).on('click', '.SetMessageDetail', function () {
        var FeedChannelID = $(this).attr("FeedChannelID");
        $(".gotofeedsgroup").attr("FeedChannelID", FeedChannelID);
        var Mobile = $(this).attr("Mobile");
        var Link = "whatsapp://send?text=&phone=91" + Mobile;
        $(".SetValueswhatsapp").attr("href", Link);
        var ListingID = $(this).attr("ListingID");
        var FeedChannelID = $(this).attr("FeedChannelID");
        var PropertyTitle = $(this).attr("PropertyTitle");
        $(".SaveUserResponseMessage").attr("ListingID", ListingID);
        $(".SaveUserResponseMessage").attr("FeedChannelID", FeedChannelID);
        $(".SaveUserResponseMessage").attr("PropertyTitle", PropertyTitle);
        var Data = GetUserName(FeedChannelID);
        var FeedChannel_Name = Data.full_name;
        var Profile_Pic = Data.Profile_Pic;
        $("#OpenMessagePopup").find(".AgentImage").attr("src", Profile_Pic);
        $("#OpenMessagePopup").find(".AgentName").html(FeedChannel_Name);
        $("#OpenMessagePopup").find(".AgentMobile").html(Mobile);

    });
    $(document).on('click', '.deletelisting', function () {
        var listingID = $(this).attr('listing');

        $.ajax({
            type: "Post",
            url: "https://m.oxyzenhomes.com/web/DisableDeletePropertyListing",
            data: {
                ListingID: listingID,
                flag: "0",
            },
            async: false,
            success: function (response) {
                alert("Listing Deleted!");
            },
            error: function (response) {
            }
        });
    });

    $(document).on('click', '.disableisting', function () {
        var listingID = $(this).attr('listing');

        $.ajax({
            type: "Post",
            url: "https://m.oxyzenhomes.com/web/DisableDeletePropertyListing",
            data: {
                ListingID: listingID,
                flag: "6",
            },
            async: false,
            success: function (response) {
                alert("Listing Disabled!");
            },
            error: function (response) {
            }
        });
    });
    function GetWeekAgoDateTime() {
        var oneWeekAgo = new Date();
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
        var dd = oneWeekAgo.getDate(); //yields day
        var MM = oneWeekAgo.getMonth() + 1; //yields month
        var yyyy = oneWeekAgo.getFullYear(); //yields year
        var Hours = oneWeekAgo.getHours(); //yields year
        var Min = oneWeekAgo.getMinutes(); //yields year
        var Sec = oneWeekAgo.getSeconds(); //yields year
        if (parseInt(dd) < 10) {
            dd = "0" + dd;
        }
        if (parseInt(MM) < 10) {
            MM = "0" + MM;
        }
        if (parseInt(Min) < 10) {
            Min = "0" + Min;
        }
        var oneWeekAgoDate = yyyy + "" + MM + "" + dd + "" + Hours + "" + Min;

        return oneWeekAgoDate;
    }
    function SaerchGetTodayDateTime() {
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
        if (parseInt(Min) < 10) {
            Min = "0" + Min;
        }
        var currentDate = yyyy + "" + MM + "" + dd + "" + Hours + "" + Min;

        return currentDate;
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
        if (parseInt(Sec) < 10) {
            Sec = "0" + Sec;
        }
        if (parseInt(Min) > 0) {
            Min = parseInt(Min) - 1;
        }
        if (parseInt(Min) < 10) {
            Min = "0" + Min;
        }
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
        var currentDate = yyyy + "-" + MM + "-" + dd;

        return currentDate;
    }
    function Get3MonBefore() {
        var tdate = new Date();
        tdate.setMonth(tdate.getMonth() - 3);
        var dd = tdate.getDate(); //yields day
        var MM = tdate.getMonth() + 1; //yields month
        var yyyy = tdate.getFullYear(); //yields year

        if (parseInt(dd) < 10) {
            dd = "0" + dd;
        }
        if (parseInt(MM) < 10) {
            MM = "0" + MM;
        }
        var currentDate = yyyy + "-" + MM + "-" + dd;

        return currentDate;
    }

    $(document).on("change", ".MarkComplete", function () {
        var ActionId = "7";
        var ListingID = $(this).attr("ListingID");
        if ($(this).prop("checked")) {
            var ExpiryDate = GetTodayDateTime();
            var Expires = "1";
            DisableDeletePropertyListing(ListingID, ActionId, "", ExpiryDate, Expires);
        }
        else {
            var ExpiryDate = "";
            var Expires = "0";
        }
    });
    function DisableDeletePropertyListing(ListingID, Flag, SchduleDate, ExpiryDate, Expires) {
        $.ajax({
            type: "GET",
            url: "/workplace/DisableDeletePropertyListing",
            data: { ListingID: ListingID, Flag: Flag, SchduleDate: SchduleDate, ExpiryDate: ExpiryDate, Expires: Expires },
            success: function (data) {
                var Sort = $(".MySort:checked").attr("value");
                var MyFeedChannelID = $("#user_FeedChannelID").val();
                var FeedChannelID = $("#SelectResponsePageGroup").attr("FeedChannel_ID");
                var ListingStatusID = $(".MyListingStatus:checked").attr("value");
                var value = $(".MyListingType:checked").attr("value");
                if (value == "Rent") {
                    MySelfListingRent("1", "10", Sort, ListingStatusID, "SearchAgain", $scope.MyListingsRent.Search_ID, FeedChannelID, MyFeedChannelID);
                }
                else {
                    MySelfListing("1", "10", Sort, ListingStatusID, "SearchAgain", $scope.MyListings.Search_ID, FeedChannelID, MyFeedChannelID);
                }

            }
        });
    }
    $(document).on("click", ".PostListingEdit", function (e) {
        var ListingID = $(this).attr("GlobalSaleListingID");
        var Flag = "4";//4[Active]
        $.ajax({
            type: "GET",
            url: "/workplace/DisableDeletePropertyListing",
            data: { ListingID: ListingID, Flag: Flag, SchduleDate: "", ExpiryDate: "", Expires: "" },
            success: function (data) {
                $("#manageoxyzen").modal("open");
                MyListingSearch("0");
                //MyListingSearchRent("0");
            }
        });
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".BindMyListing", function (e) {
        MyListingSearch("0");
    });
    $(document).on("click", ".PostOfferListing", function (e) {
        var ListingID = $(this).attr("ListingID");
        var ActionId = $(this).attr("ActionId");//4[Active]
        DisableDeletePropertyListing(ListingID, ActionId, "", "", "");
        e.stopImmediatePropagation();
    });

    $(document).on("click", ".StartStopOfferListing", function (e) {
        var ListingID = $(this).attr("ListingID");
        var ActionId = $(this).attr("ActionId");
        var Active = $(this).attr("Active");
        DisableDeletePropertyListing(ListingID, ActionId, "", "", "");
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
        var ActionId = "9";
        //crm_update_feed_listing(ListingID, ActionId, RenewScheduleDate, RenewExpiryDate, ExpiryStatus);
        DisableDeletePropertyListing(ListingID, ActionId, RenewScheduleDate, RenewExpiryDate, ExpiryStatus);
        $("#RenewListing").modal("close");
    });
    $(document).on("change", "#ListingExpiryStatusRenew", function (e) {
        if ($(this).prop("checked")) {
            $(".ExpireDateShowHide").removeClass("hide");
        }
        else {
            $(".ExpireDateShowHide").addClass("hide");
        }
    });
    function OpenLandProp(wizard) {
        $('#gravine_browser').modal("open");
        $("iframe[name=gravine_browser]").attr("src", "https://m.oxyzenhomes.com/web/CreateProperty?Mode=Add&view=mobileview&wizard=" + wizard + "&Latitude=" + Latitude + "&Longitude=" + Longitude + "&LoginFeedChannelID=" + GlobalLoginFeedChannelID + "&customer_applicant=" + customer_applicant + "&full_Address=" + full_Address + "&backpage=" + window.location.href);
        $("body").css("overflow", "hidden");
        document.getElementById('gravine_browser_iframe').onload = function () {
            $(".pageloader").removeClass("showloader");
            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".iframeClose");

            $(backtohomefromiframe).click(function () {
                $("body").css("overflow", "scroll");
                $("#gravine_browser_iframe").html("");
                $(".pageloader").removeClass("showloader");
                $('#gravine_browser').modal("close");
                $("iframe[name=gravine_browser]").attr("src", "");
            });
        };
    }
    function OpenFlatProp(wizard) {
        $('#gravine_browser').modal("open");
        $("iframe[name=gravine_browser]").attr("src", "https://m.oxyzenhomes.com/web/CreateProperty?Mode=Add&view=mobileview&wizard=" + wizard + "&Latitude=" + Latitude + "&Longitude=" + Longitude + "&LoginFeedChannelID=" + GlobalLoginFeedChannelID + "&customer_applicant=" + customer_applicant + "&full_Address=" + full_Address + "&backpage=" + window.location.href);
        $("body").css("overflow", "hidden");
        document.getElementById('gravine_browser_iframe').onload = function () {
            $(".pageloader").removeClass("showloader");
            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#deleteproperty");

            $(backtohomefromiframe).click(function () {
                $("body").css("overflow", "scroll");
                $("#gravine_browser_iframe").html("");
                $(".pageloader").removeClass("showloader");
                $('#gravine_browser').modal("close");
                $("iframe[name=gravine_browser]").attr("src", "");
            });
        };
    }
    $scope.OfferMess = function () {
        var Message = this.x.OfferMessage;
        if (Message == "" || Message == null) {
            Message = "No ongoing offers at present.";
        }
        $(".OfferMessageHtml").html(Message);
    }
    $scope.SingleOfferMess = function () {
        var Message = this.SingleProp.OfferMessage;
        if (Message == "" || Message == null) {
            Message = "No ongoing offers at present.";
        }
        $(".OfferMessageHtml").html(Message);
    }
    function GetProjectSub_typeOverHometab(Project_Typeid) {
        $http.get("/workplace/GetProjectSub_typeOverHometab?Project_Typeid=" + Project_Typeid).then(function mySuccess(response) {
            $scope.ProjectSub_type = $.parseJSON(response.data.ActionResult.result);
            //if (Mode == "All") {
            //    $scope.ProjectSub_typeList = response.data;
            //}
            //else {
            // $scope.ProjectSub_type = response.data;
            //}
            $(".FirstLoadShowHide").removeClass("hide");
        });
    }
    function ode_get_ListingStatus() {
        $http.get("/workplace/ode_get_ListingStatus").then(function mySuccess(response) {
            $scope.ListStatus = response.data;
        });
    }
    //var Pcount = 0;
    var refresh = 0;
    $(document).on("keyup", "#ListSearchText", function () {
        var Value = $(this).val();
        Pcount = Value.length;
        if (Value.length > 3) {
            //if (refresh == 0) {
            //    refresh = 1;
            //    GetProjectsList(Value);
            //}

            setTimeout(function List() {
                var Value2 = $("#ListSearchText").val();
                if (Pcount == Value2.length) {
                    if (refresh == 0) {
                        refresh = 1;
                        GetProjectsList(Value2);
                    }
                }
                else {
                    setTimeout(List, 500);
                }
            }, 500);

        }
    });
    $(document).on("keyup", "#Search_Text", function () {
        var Value = $(this).val();
        if (Value.length > 3) {
            GetProjectsList(Value);
        }
    });
    function GetProjectsList(Searchtext) {
        $http.get("/workplace/GetProjectsList?Searchtext=" + Searchtext).then(function mySuccess(response) {
            refresh = 0;
            $scope.SearchPADList = response.data;
        });
    }
    $(document).on("click", ".SetSearchList", function () {
        var AgencySearch_ID = $(this).attr("AgencySearch_ID");
        var Name = $(this).attr("Name");
        var typename = $(this).attr("typename");
        //var Contenthtml = $(".ListAppendbox").find(".ListAppendele:last-child").get(0).outerHTML;
        //var Contenthtml = $("#ListDiv").get(0).innerHTML;
        //if (!$(".ListAppendbox").hasClass("attempt")) {
        //    $(".ListAppendbox").html(" ");
        //    $(".ListAppendbox").addClass("attempt")
        //}
        if ($(".ListAppendbox").find(".ListAppendText[typename='" + typename + "'][AgencySearch_ID='" + AgencySearch_ID + "']").length == 0) {
            SetSearchBoxDetail(Name, AgencySearch_ID, typename);
            if (typename == "Locality") {
                SetLocalityBoxDetail(Name, AgencySearch_ID, "Locality");
                var CityID = $(".FilterLocationCityID").attr("CityID");
                $scope.ode_get_Adjacent_Locality("", "0", AgencySearch_ID, CityID);
            }
            $("#SearchAgency").modal("close");
            $scope.SearchButtonEnables();
        }
        else {
            M.toast({ html: "Already Exists." }, 1000);
        }
    });

    $scope.SelectSearchText = function () {
        var Data = this.x;
        var AgencySearch_ID = Data.Search_ID;
        var Name = Data.Name;
        var typename = Data.typename;
        var Contenthtml = $("#ListDiv").get(0).innerHTML;
        $(".ListAppend_Searchbox").append(Contenthtml);
        $(".ListAppend_Searchbox").find(".ListAppendele:last-child").find(".ListAppendText").text(Name);
        $(".ListAppend_Searchbox").find(".ListAppendele:last-child").find(".ListAppendText").attr("AgencySearch_ID", AgencySearch_ID);
        $(".ListAppend_Searchbox").find(".ListAppendele:last-child").find(".ListAppendText").attr("typename", typename);
        $("#Search_Agency").modal("close");
    }
    $scope.Select_FilterProject = function (AgencySearch_ID, Name, typename) {
        var Contenthtml = $("#ListDiv").get(0).innerHTML;
        $("#Filters_MulBox").append(Contenthtml);
        $("#Filters_MulBox").find(".ListAppendele:last-child").find(".ListAppendText").text(Name);
        $("#Filters_MulBox").find(".ListAppendele:last-child").find(".ListAppendText").attr("AgencySearch_ID", AgencySearch_ID);
        $("#Filters_MulBox").find(".ListAppendele:last-child").find(".ListAppendText").attr("typename", typename);
        $("#Filter_Project").modal("close");
    }
    function GetPreferenceListing(MHDID, DeveloperAgencyFeedChannelID, ListingCategoryID) {
        $http.get("/workplace/OH_update_Search_from_MHD?MHDID=" + MHDID + "&DeveloperAgencyFeedChannelID=" + DeveloperAgencyFeedChannelID).then(function mySuccess(response) {
            if (ListingCategoryID == "7") {
                $(".ForBuyShowHide").removeClass("hide");
                $(".ForRentShowHide").addClass("hide");
                GetForYouListing("1", "10", "", "4", "", "0");
            }
            else {
                $(".ForBuyShowHide").addClass("hide");
                $(".ForRentShowHide").removeClass("hide");
                GetForYouRent("1", "10", "", "4", "", "0");
            }
        });
    }
    $("#SeallForYou").scroll(function (e) {
        var windowheight = $("#SeallForYou").height();
        var documentheight = $(".ForYouListingHeight").height();
        var scrolltop = $("#SeallForYou").scrollTop();

        var x = windowheight + scrolltop + 5;
        if (x == documentheight || x > documentheight) {
            if ($scope.Search_Listing != null) {
                $("body").addClass("bottomloader");
                var PageNo = "1";
                var Type = $(".TypeSelection:checked").attr("value");
                if (Type == "Rent") {
                    PageNo = $scope.ForYouRent.pageno;
                }
                else {
                    PageNo = $scope.ForYouListing.pageno;
                }
                PageNo = parseInt(PageNo) + 1;

                if (refreshsuggested == 0) {
                    refreshsuggested = 1;
                    if (Type == "Rent") {
                        GetForYouRent(PageNo, "10", "", "4", "SearchAgain", $scope.ForYouRent.Search_ID);
                    }
                    else {
                        GetForYouListing(PageNo, "10", "", "4", "SearchAgain", $scope.ForYouListing.Search_ID);
                    }
                }
            }
        }
        else {
        }
    });

    function GetForYouListing(pageno, PageSize, sort, ListingStatusID, Mode, OldSearchID) {
        if (Mode == undefined) {
            Mode = "";
            OldSearchID = "0";
        }
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/SearchPageBuyListing?pageno=" + pageno + "&PageSize=" + PageSize + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            if (pageno == "1") {
                $scope.ForYouListing = response.data;
                $scope.ForYouListing.Search_ID = response.data.Search_ID;
                $scope.ForYouListing.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            else {
                $scope.ForYouListing._Propertysearch_page = $scope.ForYouListing._Propertysearch_page.concat(response.data._Propertysearch_page);
                $scope.ForYouListing.Search_ID = response.data.Search_ID;
                $scope.ForYouListing.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            $scope.OH_get_search_project_List_count(MyFeedChannelID, $scope.ForYouListing.Search_ID, sort, "ForYouListing");
            $("body").removeClass("bottomloader");
        });
    }
    function GetForYouRent(pageno, PageSize, sort, ListingStatusID, Mode, OldSearchID) {
        if (Mode == undefined) {
            Mode = "";
            OldSearchID = "0";
        }
        if (sort == "0") {
            sort = "";
        }
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/SearchPageRentListing?pageno=" + pageno + "&PageSize=" + PageSize + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (pageno == "1") {
                $scope.ForYouRent = response.data;
                $scope.ForYouRent.Search_ID = response.data.Search_ID;
                $scope.ForYouRent.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            else {
                $scope.ForYouRent._Propertysearch_page = $scope.ForYouRent._Propertysearch_page.concat(response.data._Propertysearch_page);
                $scope.ForYouRent.Search_ID = response.data.Search_ID;
                $scope.ForYouRent.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            $scope.Show_rent_Listing_count($scope.ForYouRent.Search_ID, ListingStatusID, sort, "0", MyFeedChannelID, "ForYouRent");
            $("body").removeClass("bottomloader");
        });
    }
    function MyListingSearch(Search_ID) {
        filterparameter = [];
        parameter1 = [];
        parameter2 = [];
        //Ready To move 3,5
        //Under Constr 1, 2, 6, 7, 8, 9
        var Projectstatus = "1,2,6,7,8,9,3,5";
        Pushfiltervalues(15, Projectstatus, "");
        Updatefiltervalues(filterparameter, parameter1, parameter2, Search_ID);
        var Sort = $(".MySort:checked").attr("value");
        var LowHighMainSort = $("#LowHighMySort").prop("checked");
        if (LowHighMainSort == true) {
            LowHighMainSort = " High to Low";
        }
        else {
            LowHighMainSort = " Low to High";
        }
        if (Sort == "Rate" || Sort == "Value") {
            Sort = Sort + LowHighMainSort;
        }
        else if (Sort == "Possession") {
            if (LowHighMainSort == " High to Low") {
                LowHighMainSort = " Recent First";
            }
            else {
                LowHighMainSort = " Recent Last";
            }
            Sort = Sort + LowHighMainSort;
        }
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        var FeedChannelID = $("#SelectResponsePageGroup").attr("FeedChannel_ID");
        var ListingStatusID = $(".MyListingStatus:checked").attr("value");
        MySelfListing("1", "20", Sort, ListingStatusID, "", "0", FeedChannelID, MyFeedChannelID);
    }
    function MyListingSearchRent(Search_ID) {
        filterparameter = [];
        parameter1 = [];
        parameter2 = [];

        var Projectstatus = "1,2,6,7,8,9,3,5";
        Pushfiltervalues(15, Projectstatus, "");
        Updatefiltervalues(filterparameter, parameter1, parameter2, Search_ID);
        var Sort = $(".MySort:checked").attr("value");
        var LowHighMainSort = $("#LowHighMySort").prop("checked");
        if (LowHighMainSort == true) {
            LowHighMainSort = " High to Low";
        }
        else {
            LowHighMainSort = " Low to High";
        }
        if (Sort == "Rate" || Sort == "Value") {
            Sort = Sort + LowHighMainSort;
        }
        else if (Sort == "Possession") {
            if (LowHighMainSort == " High to Low") {
                LowHighMainSort = " Recent First";
            }
            else {
                LowHighMainSort = " Recent Last";
            }
            Sort = Sort + LowHighMainSort;
        }
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        var FeedChannelID = $("#SelectResponsePageGroup").attr("FeedChannel_ID");
        var ListingStatusID = $(".MyListingStatus:checked").attr("value");
        MySelfListingRent("1", "20", Sort, ListingStatusID, "", "0", FeedChannelID, MyFeedChannelID);

    }
    $(document).on("change", ".MyListingType", function () {
        var value = $(this).val();
        if (value == "Rent") {
            $(".MyRentListing").removeClass("hide");
            $(".MyBuyListing").addClass("hide");
            MyListingSearchRent("0");
        }
        else {
            $(".MyRentListing").addClass("hide");
            $(".MyBuyListing").removeClass("hide");
            MyListingSearch("0");
        }
    });
    $(document).on("change", ".MyListingStatus", function () {
        MyListingSearch("0");
    });
    $(document).on("click", ".GetMyListings", function () {
        //GetListing_user_preferences();
        MyListingSearch("0");
    });
    $(document).on("change", ".MySort", function () {
        MyListingSearch($scope.MyListings.Search_ID);
    });
    $(document).on("change", "#LowHighMySort", function () {
        MyListingSearch($scope.MyListings.Search_ID);
    });
    $("#manageoxyzen").scroll(function (e) {
        var windowheight = $("#manageoxyzen").height();
        var documentheight = $(".MyListingHeight").height();
        var scrolltop = $("#manageoxyzen").scrollTop();

        var x = windowheight + scrolltop + 5;
        if (x == documentheight || x > documentheight) {
            $("body").addClass("bottomloader");
            var PageNo = $scope.MyListings.pageno;
            PageNo = parseInt(PageNo) + 1;
            var Sort = $(".MySort:checked").attr("value");
            var LowHighMainSort = $("#LowHighMySort").prop("checked");
            if (LowHighMainSort == true) {
                LowHighMainSort = " High to Low";
            }
            else {
                LowHighMainSort = " Low to High";
            }
            if (Sort == "Rate" || Sort == "Value") {
                Sort = Sort + LowHighMainSort;
            }
            else if (Sort == "Possession") {
                if (LowHighMainSort == " High to Low") {
                    LowHighMainSort = " Recent First";
                }
                else {
                    LowHighMainSort = " Recent Last";
                }
                Sort = Sort + LowHighMainSort;
            }
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                var MyFeedChannelID = $("#user_FeedChannelID").val();
                var FeedChannelID = $("#SelectResponsePageGroup").attr("FeedChannel_ID");
                var ListingStatusID = $(".MyListingStatus:checked").attr("value");
                var value = $(".MyListingType:checked").attr("value");
                if (value == "Rent") {
                    MySelfListingRent(PageNo, "10", Sort, ListingStatusID, "SearchAgain", $scope.MyListingsRent.Search_ID, FeedChannelID, MyFeedChannelID);
                }
                else {
                    MySelfListing(PageNo, "10", Sort, ListingStatusID, "SearchAgain", $scope.MyListings.Search_ID, FeedChannelID, MyFeedChannelID);
                }
            }
        }
        else {
        }
    });
    function MySelfListing(pageno, PageSize, sort, ListingStatusID, Mode, OldSearchID, FeedChannelID, MyFeedChannelID) {
        if (Mode == undefined) {
            Mode = "";
            OldSearchID = "0";
        }
        $http.get("/workplace/SearchPageBuyListing?pageno=" + pageno + "&PageSize=" + PageSize + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&FeedChannelID=" + FeedChannelID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (pageno == "1") {
                $scope.MyListings = response.data;
                $scope.MyListings.Search_ID = response.data.Search_ID;
                $scope.MyListings.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            else {
                $scope.MyListings._Propertysearch_page = $scope.MyListings._Propertysearch_page.concat(response.data._Propertysearch_page);
                $scope.MyListings.Search_ID = response.data.Search_ID;
                $scope.MyListings.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            $("body").removeClass("bottomloader");
        });
    }
    function MySelfListingRent(pageno, PageSize, sort, ListingStatusID, Mode, OldSearchID, FeedChannelID, MyFeedChannelID) {
        if (Mode == undefined) {
            Mode = "";
            OldSearchID = "0";
        }
        $http.get("/workplace/SearchPageRentListing?pageno=" + pageno + "&PageSize=" + PageSize + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&FeedChannelID=" + FeedChannelID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (pageno == "1") {
                $scope.MyListingsRent = response.data;
                $scope.MyListingsRent.Search_ID = response.data.Search_ID;
                $scope.MyListingsRent.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);

            }
            else {
                $scope.MyListingsRent._Propertysearch_page = $scope.MyListingsRent._Propertysearch_page.concat(response.data._Propertysearch_page);
                $scope.MyListingsRent.Search_ID = response.data.Search_ID;
                $scope.MyListingsRent.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            $("body").removeClass("bottomloader");
        });
    }
    $(document).on("change", ".NoOfBedroom", function () {
        var Noof_Bedrooms = "";
        $(".NoOfBedroom:checked").each(function () {
            if (Noof_Bedrooms == "") {
                Noof_Bedrooms = $(this).val();
            }
            else {
                Noof_Bedrooms = Noof_Bedrooms + "," + $(this).val();
            }
            $scope.SearchButtonEnables();
        });
        $(".BedroomCount").html(Noof_Bedrooms + " ");
    });
    $(document).on("change", ".NoOfBathroom", function () {
        var Noof_BathRoom = "";
        $(".NoOfBathroom:checked").each(function () {
            if (Noof_BathRoom == "") {
                Noof_BathRoom = $(this).val();
            }
            else {
                Noof_BathRoom = Noof_BathRoom + "," + $(this).val();
            }
            $scope.SearchButtonEnables();
        });
        $(".BathRoomCount").html(Noof_BathRoom + " ");
    });
    $(document).on("change", ".Project_subtypeid", function () {
        if ($(".Project_subtypeid:checked").length > 0) {
            $scope.SearchButtonEnables();
        }
    });
    $(document).on("change", ".StatusProject", function () {
        if ($(".StatusProject:checked").length == 1) {
            $scope.SearchButtonEnables();
        }
    });
    $(document).on("change", ".ResidentSelection ", function () {
        var Project_Typeid = $(this).attr("value");
        GetProjectSub_typeOverHometab(Project_Typeid);
        GetBHKDetail(Project_Typeid);
        $scope.SearchButtonEnables();
    });
    function Getfilterparameterdetails(SearchID, Copy, Mode, SearchForID) {
        if (SearchForID == undefined) {
            SearchForID = "2";
        }
        var FeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/Getfilterparameterdetails?SearchID=" + SearchID + "&FeedChannelID=" + FeedChannelID + "&Copy=" + Copy + "&SearchForID=" + SearchForID).then(function mySuccess(response) {
            if (Copy == "0") {
                $scope.SearchIDFilter = response.data.obj;
                $scope.SearchIDFilter.SearchID = response.data.result;
                var obj = $scope.SearchIDFilter;

                $.each(obj, function (i, value) {
                    if (value.parameterid == 40 && value.pameter1 != '' && value.parameter2 != '0') {
                        $scope.Filter_Latitude1 = value.pameter1;
                        $scope.Filter_Latitude2 = value.parameter2;
                    }
                    else if (value.parameterid == 39 && value.pameter1 != '' && value.parameter2 != '0') {
                        $scope.Filter_Longitude1 = value.pameter1;
                        $scope.Filter_Longitude2 = value.parameter2;
                    }
                    else if (value.parameterid == 3 && value.pameter1 != '' && value.pameter1 != '0') {
                        Filter_setlocality(value.pameter1, value.ParameterValueName);
                    }
                    else if (value.parameterid == 1 && value.pameter1 != '' && value.pameter1 != '0') {
                        var CityID = value.pameter1;
                        $scope.FilterCityID = CityID;
                        $scope.CityFilterMode = "1";
                        $(".FilterLocationCityID").attr("CityID", CityID);
                        $(".FilterLocationCityName").html(CityName);
                    }
                    else if (value.parameterid == 6 && value.pameter1 != '' && value.pameter1 != '0') {
                        Filter_setbhkconfig(value.pameter1);
                    }
                    else if (value.parameterid == 9 && value.pameter1 != '' && value.pameter1 != '0') {
                        setnoofbedrooms(value.pameter1, "Filter");
                    }
                    else if (value.parameterid == 8 && value.pameter1 != '' && value.pameter1 != '0') {
                        setnoofbathroom(value.pameter1, "Filter");
                    }
                    else if (value.parameterid == 13 && value.pameter1 != '' && value.pameter1 != '0') {
                        setProjecttype(value.pameter1, "Filter", value.ParameterValueName);
                    }
                    else if (value.parameterid == 14 && value.pameter1 != '' && value.pameter1 != '0') {
                        setProjectsubtype(value.pameter1, "Filter", value.ParameterValueName);
                    }
                    else if (value.parameterid == 15 && value.pameter1 != '' && value.pameter1 != '0') {
                        setprojectstatusvalues(value.pameter1, "Filter", value.ParameterValueName);
                    }
                    else if (value.parameterid == 20 && value.pameter1 != '' && value.parameter2 != '') {
                        var min = value.pameter1;
                        var max = value.parameter2;
                        setpricerange(min, max, "Filter");
                    }
                    else if (value.parameterid == 22 && value.pameter1 != '' && value.parameter2 != '') {
                        var marea = value.pameter1;
                        var maarea = value.parameter2;
                        setarearange(marea, maarea, "Filter");
                    }
                    else if (value.parameterid == 25 && value.pameter1 != '' && value.parameter2 != '') {
                        $("#Filter_PossessionDate").val(value.parameter2);
                        $scope.AddFilterSelection(value.parameter2, "Possession_Date");
                    }
                    else if (value.parameterid == 27) {
                        $("#Filter_HotProjects").prop("checked", true);
                    }
                    else if (value.parameterid == 28) {
                        $("#Filter_NewProjects").prop("checked", true);
                    }
                    else if (value.parameterid == 34) {
                        $("#Filter_FeaturedProjects").prop("checked", true);
                    }
                    else if (value.parameterid == 30 && value.pameter1 != '' && value.pameter1 != '0') {
                        Filter_SetProj_Dev(value.pameter1, value.ParameterValueName, "ProjectID");
                    }
                    else if (value.parameterid == 31 && value.pameter1 != '' && value.pameter1 != '0') {
                        Filter_SetProj_Dev(value.pameter1, value.ParameterValueName, "Developer ID");
                    }
                    else if (value.parameterid == 32 && value.pameter1 != '' && value.pameter1 != '0') {
                        Filter_SetProj_Dev(value.pameter1, value.ParameterValueName, "Agency ID");
                    }
                    else if (value.parameterid == 33 && value.pameter1 != '' && value.pameter1 != '0') {
                        setListedBy(value.pameter1, value.ParameterValueName);
                    }
                    else if (value.parameterid == 37 && value.pameter1 != '' && value.pameter1 != '0') {
                        setAmenities(value.pameter1, value.ParameterValueName);
                    }
                    else if (value.parameterid == 46 && value.pameter1 != '' && value.pameter1 != '0') {
                        setAmenitiesType(value.pameter1, value.ParameterValueName);
                    }
                    else if (value.parameterid == 41 && value.pameter1 != '' && value.pameter1 != '0') {
                        setAmenitiesSubType(value.pameter1, value.ParameterValueName);
                    }
                    else if (value.parameterid == "47") {
                        var Parameter1 = value.pameter1;
                        if (Parameter1 == "1") {
                            $("#Filter_Age").prop("checked", true);
                            $scope.AddFilterSelection("Age Restiction", "Age");
                        }
                        else {
                            $("#Filter_Age").prop("checked", false);
                        }

                    }
                    else if (value.parameterid == "48") {
                        setFurnishedType(value.pameter1, "Filter", value.ParameterValueName);
                    }
                    else if (value.parameterid == "49") {
                        var Parameter1 = value.pameter1;
                        if (Parameter1 == "1") {
                            $("#Filter_powerbackup").prop("checked", true);
                            $scope.AddFilterSelection("Power BackUp", "powerbackup");
                        }
                        else {
                            $("#Filter_powerbackup").prop("checked", false);
                        }
                    }
                    else if (value.parameterid == "50") {
                        setOccupantType(value.pameter1, "Filter", value.ParameterValueName);
                    }
                    else if (value.parameterid == "51") {
                        setBookingType(value.pameter1, "Filter", value.ParameterValueName);
                    }
                    else if (value.parameterid == "52") {
                        var Parameter1 = value.pameter1;
                        if (Parameter1 == "1") {
                            $("#Filter_attachbathroom").prop("checked", true);
                            $scope.AddFilterSelection("Attach Bath", "attachbathroom");
                        }
                        else {
                            $("#Filter_attachbathroom").prop("checked", false);
                        }
                    }
                    else if (value.parameterid == "53") {
                        var Parameter1 = value.pameter1;
                        if (Parameter1 == "1") {
                            $("#Filter_Pets").prop("checked", true);
                            $scope.AddFilterSelection("Pets", "Pets");
                        }
                        else {
                            $("#Filter_Pets").prop("checked", false);
                        }
                    }
                    else if (value.parameterid == "54") {
                        var Parameter1 = value.pameter1;
                        if (Parameter1 == "1") {
                            $("#Filter_Inverter").prop("checked", true);
                            $scope.AddFilterSelection("Inverter", "Inverter");
                        }
                        else {
                            $("#Filter_Inverter").prop("checked", false);
                        }
                    }
                });

            }
            else {
                $scope.SearchIDData = response.data;
                if (Mode != "AdvanceSearch") {
                    SearchPageBuyListing("1", "10", "", "4", "SearchAgain", $scope.SearchIDData.result);
                }
                var GLat = "";
                var Glong = "";
                $.each($scope.SearchIDData.obj, function (i, value) {
                    if (value.parameterid == 40 && value.pameter1 != '' && value.parameter2 != '0') {
                        var Latitude1 = value.pameter1;
                        var Latitude2 = value.parameter2;
                        var Value = (parseFloat(Latitude1) + parseFloat(Latitude2)) / 2;
                        GLat = Value;

                    }
                    else if (value.parameterid == 39 && value.pameter1 != '' && value.parameter2 != '0') {
                        var Latitude1 = value.pameter1;
                        var Latitude2 = value.parameter2;
                        var Value = (parseFloat(Latitude1) + parseFloat(Latitude2)) / 2;
                        Glong = Value;
                    }
                    else if (value.parameterid == 9 && value.pameter1 != '' && value.pameter1 != '0') {
                        setnoofbedrooms(value.pameter1);
                        $(".BedroomCount").html(value.pameter1 + " ");
                    }
                    else if (value.parameterid == 8 && value.pameter1 != '' && value.pameter1 != '0') {
                        setnoofbathroom(value.pameter1);
                        $(".BathRoomCount").html(value.pameter1 + " ");
                    }
                    else if (value.parameterid == 13 && value.pameter1 != '' && value.pameter1 != '0') {
                        setProjecttype(value.pameter1);
                    }
                    else if (value.parameterid == 14 && value.pameter1 != '' && value.pameter1 != '0') {
                        setProjectsubtype(value.pameter1);
                    }
                    else if (value.parameterid == 15 && value.pameter1 != '' && value.pameter1 != '0') {
                        setprojectstatusvalues(value.pameter1);
                    }
                    else if (value.parameterid == 20 && value.pameter1 != '' && value.parameter2 != '') {
                        var min = value.pameter1;
                        var max = value.parameter2;
                        setpricerange(min, max);
                    }
                    else if ((value.parameterid == 31 || value.parameterid == 32 || value.parameterid == 30 || value.parameterid == 1 || value.parameterid == 2 || value.parameterid == 3) && value.pameter1 != '' && value.pameter1 != '0') {
                        var AgencySearch_ID = value.pameter1;
                        var Name = value.ParameterValueName;
                        var typename = value.FIlterParameterDescription;
                        SetSearchBoxDetail(Name, AgencySearch_ID, typename);
                    }
                });
                if (GLat != "") {
                    $(".RealStateAddress").attr("Latitude", GLat);
                    $(".RealStateAddress").attr("Longitude", Glong);
                    DragLocation(GLat, Glong);
                    var Dis = $scope.SearchIDData.Distance;
                    var Distance = parseInt(Dis);
                    $(".LoadDistance").html(Distance);
                    $(".DistanceFilter").prop("checked", false);
                    $(".DistanceFilter[value='" + Distance + "']").prop("checked", true);
                }
            }
        });
    }
    $scope.AddFilterSelection = function (value, Mode) {
        $(".Filters_Box").append("<div class='chip  paddinglr5px whitespace_nowrap white bold mt5 d-flex alignv border1pxinherit blue-text text-oxy' >" +
            "<span class='paddinglr5px'>" + value + "</span>" +
            "<a class='material-icons close yellow-text text-oxy circle waves-effect  paddingno box30px mw30px point-flex FilterRemove_Icon' Mode='" + Mode + "' value='" + value + "' href='#!''>close</a>" +
            "</div>");
    }
    $(document).on("click", ".FilterRemove_Icon", function () {
        var value = $(this).attr("value");
        var Mode = $(this).attr("Mode");
        $scope.RemoveFilterSelction(value, Mode);
    })
    $scope.RemoveFilterSelction = function (value, Mode) {
        $(".Filters_Box").find("[Mode='" + Mode + "'][value='" + value + "']").remove();
        if (Mode == "BHK") {
            $('.Filter_BHK[basic_config_name="' + value + '"]').prop('checked', false);
        }
        else if (Mode == "AmenitiesCat") {
            $('.Filter_Amenties[value="' + value + '"]').prop('checked', false);
        }
        else if (Mode == "AmenitiesType") {
            $('.Filter_AmentiesType[Feature_typeid="' + value + '"]').prop('checked', false);
        }
        else if (Mode == "AmenitiesSubType") {
            $('.Filter_AmentiesSubType[Feature_subtypeid="' + value + '"]').prop('checked', false);
        }
        else if (Mode == "PropertyType") {
            $('.Filter_PType[value=' + value + ']').prop('checked', false);
        }
        else if (Mode == "PropertySubType") {
            $('.Filter_P_SubType[value=' + value + ']').prop('checked', false);
        }
        else if (Mode == "ProjectStatus") {
            $(".Filter_ProjectStatus[value='" + value + "']").prop("checked", false);
        }
        else if (Mode == "Possession_Date") {
            $("#Filter_PossessionDate").val("");
        }
        else if (Mode == "ListedBy") {
            $(".Filter_Listing_By[value='" + value + "']").prop("checked", false);
        }
        else if (Mode == "FurnishedType") {
            $(".Filter_FurnishedType[value='" + value + "']").prop("checked", false);
        }
        else if (Mode == "BookingType") {
            $(".Filter_BookingType[value='" + value + "']").prop("checked", false);
        }
        else if (Mode == "OccupantType") {
            $(".Filter_OccupantType[value='" + value + "']").prop("checked", false);
        }
        else if (Mode == "attachbathroom") {
            $("#Filter_attachbathroom").prop("checked", false);
        }
        else if (Mode == "Pets") {
            $("#Filter_Pets").prop("checked", false);
        }
        else if (Mode == "powerbackup") {
            $("#Filter_powerbackup").prop("checked", false);
        }
        else if (Mode == "Inverter") {
            $("#Filter_Inverter").prop("checked", false);
        }
        else if (Mode == "Age") {
            $("#Filter_Age").prop("checked", false);
        }
    }
    $scope.ClearAllFilter = function () {
        $(".Filters_Box").html("");
        $("#Filters_MulBox").html("");
        $(".Filter_BHK").prop("checked", false);
        $(".Filter_Bedroom").prop("checked", false);
        $(".Filter_Bathroom").prop("checked", false);
        $(".Filter_Amenties").prop("checked", false);
        $(".Filter_AmentiesType").prop("checked", false);
        $(".Filter_AmentiesSubType").prop("checked", false);
        $(".Filter_PType").prop("checked", false);
        $(".Filter_P_SubType").prop("checked", false);
        $(".Filter_ProjectStatus").prop("checked", false);
        $(".Filter_Listing_By").prop("checked", false);
        $("#Filter_PossessionDate").val("");
        $("#Filter_priceval").val(0);
        $("#Filter_Area").val(0);

        $(".Filter_FurnishedType").prop("checked", false);
        $(".Filter_BookingType").prop("checked", false);
        $(".Filter_OccupantType").prop("checked", false);
        $("#Filter_attachbathroom").prop("checked", false);
        $("#Filter_Pets").prop("checked", false);
        $("#Filter_powerbackup").prop("checked", false);
        $("#Filter_Inverter").prop("checked", false);
        $("#Filter_Age").prop("checked", false);
    }
    $scope.Filter_Changes = function (value, Mode, Class) {
        if ($("." + Class + "[value='" + value + "']").prop("checked")) {
            if ($(".Filters_Box").find("[Mode='" + Mode + "'][value='" + value + "']").length == 0) {
                $scope.AddFilterSelection(value, Mode);
            }
        }
        else {
            $(".Filters_Box").find("[Mode='" + Mode + "'][value='" + value + "']").remove();
        }
    }
    $scope.Filter_ChangesOnID = function (value, Mode, ID) {
        if ($("#" + ID + "").prop("checked")) {
            if ($(".Filters_Box").find("[Mode='" + Mode + "'][value='" + value + "']").length == 0) {
                $scope.AddFilterSelection(value, Mode);
            }
        }
        else {
            $(".Filters_Box").find("[Mode='" + Mode + "'][value='" + value + "']").remove();
        }
    }
    $scope.Filter_Change_Possession_Date = function () {
        var Filter_PossessionDate = $("#Filter_PossessionDate").val();
        if (Filter_PossessionDate != "") {
            $(".Filters_Box").find("[Mode='Possession_Date']").remove();
            $scope.AddFilterSelection(Filter_PossessionDate, "Possession_Date");
        }
    }
    $scope.Filter_Change_Price = function () {
        var pricevalue = $("#Filter_priceval").val();
        var pricetype = $("#Filter_pricetype").val();
        var priceflexibility = $("#Filter_priceflexibility").val();
        if (pricevalue != "" && pricevalue != "0") {
            priceminmaxcalc(pricevalue, pricetype, priceflexibility);
            $(".Filters_Box").find("[Mode='PriceRange']").remove();
            var value = Min_Price + "-" + Max_Price;
            $scope.AddFilterSelection(value, "PriceRange");
        }
    }
    $scope.Filter_Change_Area = function () {
        var areavalue = $("#Filter_Area").val();
        var areaflexibility = $("#Filter_Areaflexibility").val();
        if (areavalue != "" && areavalue != "0") {
            areaminmaxcalc(areavalue, '', areaflexibility);
            $(".Filters_Box").find("[Mode='AreaRange']").remove();
            var value = Min_Area + "-" + Max_Area + " sq ft";
            $scope.AddFilterSelection(value, "AreaRange");
        }
    }


    function setListedBy(IDs, Names) {
        if (IDs != '' && IDs != null) {
            var ID = IDs.split(",");
            var Name = Names.split(",");
            $('.Filter_Listing_By').prop('checked', false);
            $.each(ID, function (i, value) {
                $('.Filter_Listing_By[value="' + value + '"]').prop('checked', true);
                $scope.AddFilterSelection(Name[i], "ListedBy");
            });
        }
    }
    function setAmenities(CategoryID, Names) {
        if (CategoryID != '' && CategoryID != null) {
            var Category = "";
            Category = CategoryID.split(",");
            var Name = Names.split(",");
            $('.Filter_Amenties').prop('checked', false);
            $.each(Category, function (i, value) {
                $('.Filter_Amenties[value="' + value + '"]').prop('checked', true);
                $scope.AddFilterSelection(Name[i], "AmenitiesCat");
            });
        }
    }
    function setAmenitiesType(TypeID, Names) {
        if (TypeID != '' && TypeID != null) {
            var Type = "";
            Type = TypeID.split(",");
            var Name = Names.split(",");
            $('.Filter_AmentiesType').prop('checked', false);
            $.each(Type, function (i, value) {
                $('.Filter_AmentiesType[Feature_typeid="' + value + '"]').prop('checked', true);
                $scope.AddFilterSelection(Name[i], "AmenitiesType");
            });
        }
    }
    function setAmenitiesSubType(SubTypeID, Names) {
        if (SubTypeID != '' && SubTypeID != null) {
            var SubType = "";
            SubType = SubTypeID.split(",");
            var Name = Names.split(",");
            $('.Filter_AmentiesSubType').prop('checked', false);
            $.each(SubType, function (i, value) {
                $('.Filter_AmentiesSubType[Feature_subtypeid="' + value + '"]').prop('checked', true);
                $scope.AddFilterSelection(Name[i], "AmenitiesSubType");
            });
        }
    }
    function Filter_setlocality(LocalityIDs, LocalityNames) {
        if (LocalityIDs != '' && LocalityIDs != null) {
            var LocalityID = "";
            LocalityID = LocalityIDs.split(",");
            LocalityName = LocalityNames.split(",");
            $("#LocalityChip").html("");
            $.each(LocalityID, function (i, value) {
                $("#LocalityChip").append("<div class='chip white d-flex alignv blue-text text-oxy mr10px LocalityDiv' LocalityID='" + LocalityID[i] + "'>" + LocalityName[i] + " <i class='material-icons removeDiv'>close</i></div>");
            });
        }
    }
    function Filter_SetProj_Dev(IDs, Names, Mode) {
        if (IDs != '' && IDs != null) {
            var ID = "";
            ID = IDs.split(",");
            Name = Names.split(",");
            $.each(ID, function (i, value) {
                $scope.Select_FilterProject(ID[i], Name[i], Mode);
            });
        }
    }
    function Filter_setbhkconfig(bhk_name) {
        if (bhk_name != '' && bhk_name != null) {
            var bhkname = "";
            bhkname = bhk_name.split(",");
            $('.Filter_BHK').prop('checked', false);
            $.each(bhkname, function (i, value) {
                $('.Filter_BHK[basic_config_name="' + value + '"]').prop('checked', true);
                $scope.AddFilterSelection(value, "BHK");
            });
        }
    }
    $(document).on("click", ".RemoveEle", function () {
        var typename = $(this).parent().find(".ListAppendText").attr("typename");
        var AgencySearch_ID = $(this).parent().find(".ListAppendText").attr("AgencySearch_ID");
        $scope.RemoveLocality(typename, AgencySearch_ID);
    })
    $scope.RemoveLocality = function (typename, AgencySearch_ID) {
        $(".ListAppendbox").find(".ListAppendText[typename='" + typename + "'][AgencySearch_ID='" + AgencySearch_ID + "']").parent().remove();
        $(".LocalityAppendbox").find(".ListAppendText[typename='" + typename + "'][AgencySearch_ID='" + AgencySearch_ID + "']").parent().remove();
    }
    function SetSearchBoxDetail(Name, AgencySearch_ID, typename) {
        var Contenthtml = $("#ListDiv").get(0).innerHTML;
        $(".ListAppendbox").append(Contenthtml);
        $(".ListAppendbox").find(".ListAppendele:last-child").find(".ListAppendText").text(Name);
        $(".ListAppendbox").find(".ListAppendele:last-child").find(".ListAppendText").attr("AgencySearch_ID", AgencySearch_ID);
        $(".ListAppendbox").find(".ListAppendele:last-child").find(".ListAppendText").attr("typename", typename);
    }
    function SetLocalityBoxDetail(Name, AgencySearch_ID, typename) {
        var Contenthtml = $("#ListDiv").get(0).innerHTML;
        $(".LocalityAppendbox").append(Contenthtml);
        $(".LocalityAppendbox").find(".ListAppendele:last-child").find(".ListAppendText").text(Name);
        $(".LocalityAppendbox").find(".ListAppendele:last-child").find(".ListAppendText").attr("AgencySearch_ID", AgencySearch_ID);
        $(".LocalityAppendbox").find(".ListAppendele:last-child").find(".ListAppendText").attr("typename", typename);
    }
    function SetAmenitiesBoxDetail(Name, ElementID, Type) {
        var Contenthtml = $("#ListDiv").get(0).innerHTML;
        $(".AmenitiesAppendList").append(Contenthtml);
        $(".AmenitiesAppendList").find(".ListAppendele:last-child").find(".ListAppendText").text(Name);
        $(".AmenitiesAppendList").find(".ListAppendele:last-child").find(".ListAppendText").attr("ElementID", ElementID);
        $(".AmenitiesAppendList").find(".ListAppendele:last-child").find(".ListAppendText").attr("Type", Type);
    }
    function setpricerange(min, max, Mode) {
        var Min_price = "";
        var flexibi = "";
        var type = "";
        $.ajax({
            type: "Post",
            url: "/workplace/ReversePricerange",
            data: { min: min, max: max },
            async: false,
            success: function (response) {
                if (response.CountMaxprice.length > 0) {
                    Min_price = response.CountMaxprice;
                    flexibi = response.radius;
                    type = response.searchtype;
                }
            },
            error: function (response) {
            }
        });

        if (Min_price != "" && Min_price != null) {
            $('#priceval').val(Min_price);
            if (Mode == "Filter") {
                $('#Filter_priceval').val(Min_price);
                var value = min + "-" + max;
                $scope.AddFilterSelection(value, "PriceRange");
            }
        }
        if (flexibi != "" && flexibi != null) {
            $("#priceflexibility option").removeAttr("selected");
            $("#priceflexibility option[value='" + flexibi + "']").attr("selected", "selected");
            if (Mode == "Filter") {
                $(".Filter_priceflexibilityName").html(flexibi);
                $("#Filter_priceflexibility option").removeAttr("selected");
                $("#Filter_priceflexibility option[value='" + flexibi + "']").attr("selected", "selected");
            }
        }
        if (type != "" && type != null) {
            $("#pricetype option").removeAttr("selected");
            $("#Filter_pricetype option").removeAttr("selected");
            $(".Filter_pricetypeName").html(type);
            if (type == "Sq Ft") {
                $("#pricetype option[value='']").attr("selected", "selected");
                if (Mode == "Filter") {
                    $("#Filter_pricetype option[value='']").attr("selected", "selected");
                }
            }
            else {
                if (Mode == "Filter") {
                    $("#Filter_pricetype option[value='" + type + "']").attr("selected", "selected");
                }
            }
        }
    }
    function setarearange(min, max, Mode) {
        var Min_Area = "";
        var flexibi = "";
        var type = "";
        $.ajax({
            type: "Post",
            url: "/workplace/ReversePricerange",
            data: { min: min, max: max },
            async: false,
            success: function (response) {
                if (response.CountMaxprice.length > 0) {
                    Min_Area = response.CountMaxprice;
                    flexibi = response.radius;
                    type = response.searchtype;
                }
            },
            error: function (response) {
            }
        });

        if (Min_Area != "" && Min_Area != null) {
            if (Mode == "Filter") {
                $('#Filter_Area').val(Min_Area);
                var value = min + "-" + max + " sq ft";
                $scope.AddFilterSelection(value, "AreaRange");
            }
        }
        if (flexibi != "" && flexibi != null) {
            $("#Filter_Areaflexibility option").removeAttr("selected");
            $(".Filter_AreaflexibilityName").html(flexibi);
            if (Mode == "Filter") {
                $("#Filter_Areaflexibility option[value='" + flexibi + "']").attr("selected", "selected");
            }
        }
    }
    function setProjecttype(project_type, Mode, Names) {
        if (project_type != '' && project_type != null) {
            var projecttype;
            projecttype = project_type.split(",");
            if (Mode == "Filter") {
                var Name = Names.split(",");
                $('.Filter_PType').prop('checked', false);
                $.each(projecttype, function (i, value) {
                    $('.Filter_PType[value=' + value + ']').prop('checked', true);
                    $scope.AddFilterSelection(Name[i], "PropertyType");
                });
            }
            else {
                $('.ResidentSelection[value=2]').prop('checked', false);
                $.each(projecttype, function (i, value) {
                    $('.ResidentSelection[value=' + value + ']').prop('checked', true);
                });
            }
        };
    }
    function setProjectsubtype(projectsubtypeid, Mode, Names) {
        if (projectsubtypeid != '' && projectsubtypeid != null) {
            var projectsubtype;
            projectsubtype = projectsubtypeid.split(",");
            if (Mode == "Filter") {
                var Name = Names.split(",");
                $('.Filter_P_SubType').prop('checked', false);
                $.each(projectsubtype, function (i, value) {
                    $('.Filter_P_SubType[value=' + value + ']').prop('checked', true);
                    $scope.AddFilterSelection(Name[i], "PropertySubType");
                });
            }
            else {
                $.each(projectsubtype, function (i, value) {
                    $('.Project_subtypeid[value=' + value + ']').prop('checked', true);
                });
            }
        };
    }
    function setprojectstatusvalues(StatusIDs, Mode, Names) {
        if (StatusIDs != '' && StatusIDs != null) {
            var StatusID = StatusIDs.split(",");
            if (Mode == "Filter") {
                var Name = Names.split(",");
                $('.Filter_ProjectStatus').prop('checked', false);
                $.each(StatusID, function (i, value) {
                    $(".Filter_ProjectStatus[value='" + value + "']").prop("checked", true);
                    $scope.AddFilterSelection(Name[i], "ProjectStatus");
                });
            }
            else {
                $.each(StatusID, function (i, value) {
                    if (value == "1" || value == "2" || value == "6" || value == "7" || value == "8" || value == "9") {
                        $('.StatusProject[Mode="Under"]').prop('checked', true);
                    }
                    else if (value == "3" || value == "5") {
                        $('.StatusProject[Mode="Ready"]').prop('checked', true);
                    }
                });
            }
        };
    }
    function setnoofbedrooms(noofbedrooms, Mode) {
        var minbedroom = noofbedrooms;
        if (minbedroom != '' && minbedroom != null) {
            minbedroom = minbedroom.split(",");
            if (Mode == "Filter") {
                $.each(minbedroom, function (i) {
                    $('.Filter_Bedroom[value=' + minbedroom[i] + ']').prop('checked', true);
                })
            }
            else {
                $.each(minbedroom, function (i) {
                    $('.NoOfBedroom[value=' + minbedroom[i] + ']').prop('checked', true);
                })
            }
        }
    }
    function setnoofbathroom(noofbathrooms, Mode) {
        var minbathroom = noofbathrooms;
        if (minbathroom != '' && minbathroom != null) {
            minbathroom = minbathroom.split(",");
            if (Mode == "Filter") {
                $.each(minbathroom, function (i) {
                    $('.Filter_Bathroom[value=' + minbathroom[i] + ']').prop('checked', true);
                })
            }
            else {
                $.each(minbathroom, function (i) {
                    $('.NoOfBathroom[value=' + minbathroom[i] + ']').prop('checked', true);
                })
            }
        }
    }
    $scope.Apply_AdvanceSearch = function () {
        filterparameter = [];
        parameter1 = [];
        parameter2 = [];
        var Search_Type = "";
        var Agencyid = "";
        var Developerid = "";
        var Projectid = "";
        var CityID = "";
        var RegionID = "";
        var LocalityID = "";
        var Hometabid = $(".Search_For:checked").attr("value");
        if ($(".ListAppend_Searchbox").find('.ListAppendele').length > 0 && Hometabid != "3") {
            $(".ListAppend_Searchbox").find('.ListAppendele').each(function () {
                Search_Type = $(this).find(".ListAppendText").attr('typename');
                //Search_ID = $(this).attr('searchname');
                var AgencySearch_ID = $(this).find(".ListAppendText").attr("AgencySearch_ID");

                if (Search_Type == "ProjectID") {
                    Projectid += AgencySearch_ID + ",";
                }
                if (Search_Type == "Agency") {
                    Agencyid += AgencySearch_ID + ",";
                }
                if (Search_Type == "Developer") {
                    Developerid += AgencySearch_ID + ",";
                }
                if (Search_Type == "City") {
                    CityID += AgencySearch_ID + ",";
                }
                if (Search_Type == "Region") {
                    RegionID += AgencySearch_ID + ",";
                }
                if (Search_Type == "Locality") {
                    LocalityID += AgencySearch_ID + ",";
                }
            });
            Projectid = Projectid.substring(0, Projectid.length - 1);
            Agencyid = Agencyid.substring(0, Agencyid.length - 1);
            Developerid = Developerid.substring(0, Developerid.length - 1);
            CityID = CityID.substring(0, CityID.length - 1);
            LocalityID = LocalityID.substring(0, LocalityID.length - 1);
            RegionID = RegionID.substring(0, RegionID.length - 1);
            //Search_Type = Search_Type.substring(0, Search_Type.length - 1);
            if (Projectid != "") {
                Pushfiltervalues(30, Projectid, '');
            }
            if (Agencyid != "") {
                Pushfiltervalues(32, Agencyid, '');
            }
            if (Developerid != "") {
                Pushfiltervalues(31, Developerid, '');
            }
            if (CityID != "" && CityID != "0" && CityID != undefined) {
                Pushfiltervalues(1, CityID, '');
            }
            if (RegionID != "" && RegionID != "0" && RegionID != undefined) {
                Pushfiltervalues(2, RegionID, '');
            }
            if (LocalityID != "" && LocalityID != "0" && LocalityID != undefined) {
                Pushfiltervalues(3, LocalityID, '');
            }
        }
        else {
            var Lattitude1 = ""; var Lattitude2 = "";
            var Longitude1 = ""; var Longitude2 = "";
            var Lattitude = $(".Search_Address").attr("Latitude");
            var Longitude = $(".Search_Address").attr("Longitude");
            if (Lattitude == "" || Lattitude == undefined) {
                Lattitude = $("#Latitude").val();
            }
            if (Longitude == "" || Longitude == undefined) {
                Longitude = $("#Longitude").val();
            }
            var Distance = $("#Search_Distance").val();
            $.ajax({
                type: "Get",
                url: "/workplace/getLattitudeLongitude",
                data: { Lattitude: Lattitude, Longitude: Longitude, Distance: Distance },
                async: false,
                success: function (response) {

                    if (response.length > 0) {
                        $.each(response, function (i, value) {
                            if (response[i].parameterid == 1) {
                                Lattitude1 = response[i].pameter1;
                                Lattitude2 = response[i].parameter2;
                            }
                            if (response[i].parameterid == 2) {
                                Longitude1 = response[i].pameter1;
                                Longitude2 = response[i].parameter2;
                            }
                        });
                    }
                },
            });
            Pushfiltervalues(40, Lattitude1, Lattitude2);
            Pushfiltervalues(39, Longitude1, Longitude2);
        }
        var Project_Type = $(".Search_PType:checked").attr("value");
        if (Project_Type) {
            Pushfiltervalues(13, Project_Type, '');
        }
        $(".Search_Project_subtypeid:checked").each(function () {
            var Project_Subtype = $(this).val();
            Pushfiltervalues(14, Project_Subtype, '');
        });
        $(".Search_Bathroom:checked").each(function () {
            var Noof_BathRoom = $(this).val();
            Pushfiltervalues(8, Noof_BathRoom, "");
        });
        $(".Search_Bedroom:checked").each(function () {
            var Noof_Bedrooms = $(this).val();
            Pushfiltervalues(9, Noof_Bedrooms, "");
        });
        if (Hometabid != "3") {
            $(".Search_ProjectStatus:checked").each(function () {
                var Projectstatus = $(this).val();
                Pushfiltervalues(15, Projectstatus, "");
            });
        }
        $(".Search_BHK:checked").each(function () {
            var Configuration = $(this).attr("basic_config_name");
            Pushfiltervalues(6, Configuration, "");
        });
        var pricevalue = $("#Search_priceval").val();
        var pricetype = $("#Search_pricetype").val();
        var priceflexibility = $("#Search_priceflexibility").val();
        if (pricevalue != "" && pricevalue != "0") {
            priceminmaxcalc(pricevalue, pricetype, priceflexibility);
            Pushfiltervalues(20, Min_Price, Max_Price);
        }
        var areavalue = $("#Search_Area").val();
        var areaflexibility = $("#Search_Areaflexibility").val();
        if (areavalue != "" && areavalue != "0") {
            areaminmaxcalc(areavalue, '', areaflexibility);
            Pushfiltervalues(22, Min_Area, Max_Area);
        }
        if (Hometabid != "1") {
            $(".Search_Listing_By:checked").each(function () {
                var listingby = $(this).attr("value");
                Pushfiltervalues(33, listingby, "");
            });
        }
        $(".Search_Amenties:checked").each(function () {
            var Amenities = $(this).attr("value");
            Pushfiltervalues(37, Amenities, "");
        });
        $(".Search_AmentiesType:checked").each(function () {
            var AmenitiesType = $(this).attr("Feature_typeid");
            Pushfiltervalues(46, AmenitiesType, "");
        });
        $(".Search_AmentiesSubType:checked").each(function () {
            var AmentiesSubType = $(this).attr("Feature_subtypeid");
            Pushfiltervalues(41, AmentiesSubType, "");
        });
        var PossessionDate = $("#Search_PossessionDate").val();
        if (PossessionDate != "" && PossessionDate != undefined) {
            var d = new Date(PossessionDate);
            var dd = d.getDate();
            var MM = d.getMonth() + 1;
            var year = d.getFullYear();
            if (parseInt(dd) < 10) {
                dd = "0" + dd;
            }
            if (parseInt(MM) < 10) {
                MM = "0" + MM;
            }
            var ToDate = year + "-" + MM + "-" + dd;
            var FromPossessionDate = "1900-01-01";
            Pushfiltervalues(25, FromPossessionDate, ToDate);
        }
        var Sort = "";
        if (Hometabid == "1") {
            if ($("#Search_HotProjects").prop("checked")) {
                var hot = $("#HotProjects:checked").attr("value");
                Pushfiltervalues(27, hot, '');
            }
            if ($("#Search_NewProjects").prop("checked")) {
                var newlist = $("#NewProjects:checked").attr("value");
                Pushfiltervalues(28, newlist, '');
            }
            if ($("#Search_FeaturedProjects").prop("checked")) {
                var featured = $("#FeaturedProjects:checked").attr("value");
                Pushfiltervalues(34, featured, '');
            }
        }
        if (Hometabid == "3") {
            $(".Search_OccupantType:checked").each(function () {
                var occupenttype = $(this).attr("value");
                Pushfiltervalues(50, occupenttype, '');
            });
            $(".Search_BookingType:checked").each(function () {
                var BookingType = $(this).attr("value");
                Pushfiltervalues(51, BookingType, '');
            });
            $(".Search_FurnishedType:checked").each(function () {
                var FurnishedType = $(this).attr("value");
                Pushfiltervalues(48, FurnishedType, '');
            });
            var attached = $("#Search_attachbathroom").prop("checked") == true ? 1 : 0;
            Pushfiltervalues(52, attached, '');
            var pets = $("#Search_Pets").prop("checked") == true ? 1 : 0;
            Pushfiltervalues(53, pets, '');
            var powerbackup = $("#Search_powerbackup").prop("checked") == true ? 1 : 0;
            Pushfiltervalues(49, powerbackup, '');
            var inverter = $("#Search_Inverter").prop("checked") == true ? 1 : 0;
            Pushfiltervalues(54, inverter, '');
            var agerestriction = $("#Search_Age").prop("checked") == true ? 1 : 0;
            Pushfiltervalues(47, agerestriction, '');
        }
        $(".SortShowHide").removeClass("hide");
        if (Hometabid == "2") {
            $(".BuyListingShowHide").removeClass("hide");
            Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "2", "AdvanceSearch");
            SearchPageBuyListing("1", "10", Sort, "4");
        }
        else if (Hometabid == "1") {
            $(".ProjectsListingShowHide").removeClass("hide");
            Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "1", "AdvanceSearch");
            SearchPageProjectListing("1", "5", Sort);
        }
        else if (Hometabid == "3") {
            $(".RentListingShowHide").removeClass("hide");
            Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "3", "AdvanceSearch");
            SearchPageRentListing("1", "5", Sort, "4");
        }
    }
    $scope.Apply_AdvanceFilter = function () {
        if (!$("#All_Search_Listings").hasClass("open")) {
            $("#All_Search_Listings").modal("open");
        }
        filterparameter = [];
        parameter1 = [];
        parameter2 = [];
        var Developerid = "";
        var Projectid = "";
        var Hometabid = $(".Search_For:checked").attr("value");
        //var Type = $(".TypeSelection:checked").attr("value");
        var Type = $(".HomesType:checked").attr("value");
        if ($("#LocalityChip").find('.LocalityDiv').length > 0 || $scope.CityFilterMode == "1" || $("#Filters_MulBox").find('.ListAppendele').length > 0) {
            $("#LocalityChip").find('.LocalityDiv').each(function () {
                var LocalityID = $(this).attr("LocalityID");
                if (LocalityID != "" && LocalityID != "0" && LocalityID != undefined) {
                    Pushfiltervalues(3, LocalityID, "");
                }
            });
            if ($scope.CityFilterMode == "1") {
                var CityID = $scope.FilterCityID;
                if (CityID != "" && CityID != "0" && CityID != undefined) {
                    Pushfiltervalues(1, CityID, "");
                }
            }
            if ($("#Filters_MulBox").find('.ListAppendele').length > 0) {
                $("#Filters_MulBox").find('.ListAppendele').each(function () {
                    var ID = $(this).find(".ListAppendText").attr("AgencySearch_ID");
                    var Type = $(this).find(".ListAppendText").attr("typename");
                    if (Type == "ProjectID" && ID != "0" && ID != undefined) {
                        Pushfiltervalues(30, ID, "");
                    }
                    else if (Type == "Developer ID" && ID != "0" && ID != undefined) {
                        Pushfiltervalues(31, ID, "");
                    }
                    else if (Type == "Agency ID" && ID != "0" && ID != undefined) {
                        Pushfiltervalues(32, ID, "");
                    }
                });
            }
        }
        else {
            //Pushfiltervalues(40, $scope.Filter_Latitude1, $scope.Filter_Latitude2);
            //Pushfiltervalues(39, $scope.Filter_Longitude1, $scope.Filter_Longitude2);
        }

        $(".Filter_BHK:checked").each(function () {
            var Configuration = $(this).attr("basic_config_name");
            Pushfiltervalues(6, Configuration, "");
        });
        $(".Filter_Bedroom:checked").each(function () {
            var Noof_Bedrooms = $(this).val();
            Pushfiltervalues(9, Noof_Bedrooms, "");
        });
        $(".Filter_Bathroom:checked").each(function () {
            var Noof_BathRoom = $(this).val();
            Pushfiltervalues(8, Noof_BathRoom, "");
        });
        var Project_Type = $(".Filter_PType:checked").attr("value");
        if (Project_Type) {
            Pushfiltervalues(13, Project_Type, '');
        }
        $(".Filter_P_SubType:checked").each(function () {
            var Project_Subtype = $(this).val();
            Pushfiltervalues(14, Project_Subtype, '');
        });
        if (Type != "Rent") {
            $(".Filter_ProjectStatus:checked").each(function () {
                var Projectstatus = $(this).val();
                Pushfiltervalues(15, Projectstatus, "");
            });
        }
        var pricevalue = $("#Filter_priceval").val();
        var pricetype = $("#Filter_pricetype").val();
        var priceflexibility = $("#Filter_priceflexibility").val();
        if (pricevalue != "" && pricevalue != "0") {
            priceminmaxcalc(pricevalue, pricetype, priceflexibility);
            Pushfiltervalues(20, Min_Price, Max_Price);
        }
        var areavalue = $("#Filter_Area").val();
        var areaflexibility = $("#Filter_Areaflexibility").val();
        if (areavalue != "" && areavalue != "0") {
            areaminmaxcalc(areavalue, '', areaflexibility);
            Pushfiltervalues(22, Min_Area, Max_Area);
        }
        if (Type != "Projects") {
            $(".Filter_Listing_By:checked").each(function () {
                var listingby = $(this).attr("value");
                Pushfiltervalues(33, listingby, "");
            });
        }
        $(".Filter_Amenties:checked").each(function () {
            var Amenities = $(this).attr("value");
            Pushfiltervalues(37, Amenities, "");
        });
        $(".Filter_AmentiesType:checked").each(function () {
            var AmenitiesType = $(this).attr("Feature_typeid");
            Pushfiltervalues(46, AmenitiesType, "");
        });
        $(".Filter_AmentiesSubType:checked").each(function () {
            var AmentiesSubType = $(this).attr("Feature_subtypeid");
            Pushfiltervalues(41, AmentiesSubType, "");
        });
        var Sort = "";
        var PossessionDate = $("#Filter_PossessionDate").val();
        if (PossessionDate != "" && PossessionDate != undefined) {
            var d = new Date(PossessionDate);
            var dd = d.getDate();
            var MM = d.getMonth() + 1;
            var year = d.getFullYear();
            if (parseInt(dd) < 10) {
                dd = "0" + dd;
            }
            if (parseInt(MM) < 10) {
                MM = "0" + MM;
            }
            var ToDate = year + "-" + MM + "-" + dd;
            var FromPossessionDate = "1900-01-01";
            Pushfiltervalues(25, FromPossessionDate, ToDate);
        }

        if (Type == "Projects") {
            if ($("#Filter_HotProjects").prop("checked")) {
                var hot = $("#Filter_HotProjects:checked").attr("value");
                Pushfiltervalues(27, hot, '');
            }
            if ($("#Filter_NewProjects").prop("checked")) {
                var newlist = $("#Filter_NewProjects:checked").attr("value");
                Pushfiltervalues(28, newlist, '');
            }
            if ($("#Filter_FeaturedProjects").prop("checked")) {
                var featured = $("#Filter_FeaturedProjects:checked").attr("value");
                Pushfiltervalues(34, featured, '');
            }
        }
        if (Type == "Rent") {
            $(".Filter_OccupantType:checked").each(function () {
                var occupenttype = $(this).attr("value");
                Pushfiltervalues(50, occupenttype, '');
            });
            $(".Filter_BookingType:checked").each(function () {
                var BookingType = $(this).attr("value");
                Pushfiltervalues(51, BookingType, '');
            });
            $(".Filter_FurnishedType:checked").each(function () {
                var FurnishedType = $(this).attr("value");
                Pushfiltervalues(48, FurnishedType, '');
            });
            var attached = $("#Filter_attachbathroom").prop("checked") == true ? 1 : 0;
            Pushfiltervalues(52, attached, '');
            var pets = $("#Filter_Pets").prop("checked") == true ? 1 : 0;
            Pushfiltervalues(53, pets, '');
            var powerbackup = $("#Filter_powerbackup").prop("checked") == true ? 1 : 0;
            Pushfiltervalues(49, powerbackup, '');
            var inverter = $("#Filter_Inverter").prop("checked") == true ? 1 : 0;
            Pushfiltervalues(54, inverter, '');
            var agerestriction = $("#Filter_Age").prop("checked") == true ? 1 : 0;
            Pushfiltervalues(47, agerestriction, '');
        }
        if (Type == "Buy") {
            Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "2", "AdvanceSearch");
            $scope.OH_get_search_sale_List("1", "", "4", "", "0");
        }
        else if (Type == "Rent") {
            Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "3", "AdvanceSearch");
            $scope.Show_rent_Listing("1", "", "4", "", "0");
        }
        //$(".SortShowHide").removeClass("hide");
        //if (Type == "Buy") {
        //    $(".BuyListingShowHide").removeClass("hide");
        //    Updatefiltervalues(filterparameter, parameter1, parameter2, $scope.FilterSearch.Search_ID, "2", "AdvanceSearch");
        //    SearchPageBuyListing("1", "10", Sort, "4", "SearchAgain", $scope.FilterSearch.Search_ID);
        //}
        //else if (Type == "Projects") {
        //    $(".ProjectsListingShowHide").removeClass("hide");
        //    Updatefiltervalues(filterparameter, parameter1, parameter2, $scope.FilterProjectSearch.Search_ID, "1", "AdvanceSearch");
        //    SearchPageProjectListing("1", "5", Sort, "SearchAgain", $scope.FilterProjectSearch.Search_ID);
        //}
        //else if (Type == "Rent") {
        //    $(".RentListingShowHide").removeClass("hide");
        //    Updatefiltervalues(filterparameter, parameter1, parameter2, $scope.RentFilterSearch.Search_ID, "3", "AdvanceSearch");
        //    SearchPageRentListing("1", "5", Sort, "4", "SearchAgain", $scope.RentFilterSearch.Search_ID);
        //}

    }

    function SearchBrowseListing(Search_ID) {
        if (!$scope.FilterCityID) {
            var Latitude = $("#Latitude").val();
            var Longitude = $("#Longitude").val();
            DragLocation(Latitude, Longitude);
        }
        filterparameter = [];
        parameter1 = [];
        parameter2 = [];
        var Search_Type = "";
        var Agencyid = "";
        var Developerid = "";
        var Projectid = "";
        var CityID = "";
        var RegionID = "";
        var LocalityID = "";
        var Type = $(".TypeSelection:checked").attr("value");

        if ($(".ListAppendbox").find(".ListAppendText[typename='ProjectID']").length > 0 || $(".ListAppendbox").find(".ListAppendText[typename='Developer ID']").length > 0) {
            $(".ListAppendbox").find('.ListAppendele').each(function () {
                Search_Type = $(this).find(".ListAppendText").attr('typename');
                var AgencySearch_ID = $(this).find(".ListAppendText").attr("AgencySearch_ID");
                if (Search_Type == "ProjectID") {
                    Projectid += AgencySearch_ID + ",";
                }
                if (Search_Type == "Developer ID") {
                    Developerid += AgencySearch_ID + ",";
                }
                Projectid = Projectid.substring(0, Projectid.length - 1);
                Developerid = Developerid.substring(0, Developerid.length - 1);
                if (Projectid != "") {
                    Pushfiltervalues(30, Projectid, '');
                }
                if (Developerid != "") {
                    Pushfiltervalues(31, Developerid, '');
                }
            });
        }
        else {
            if ($(".ListAppendbox").find('.ListAppendele').length > 0) {
                $(".ListAppendbox").find('.ListAppendele').each(function () {
                    Search_Type = $(this).find(".ListAppendText").attr('typename');
                    var AgencySearch_ID = $(this).find(".ListAppendText").attr("AgencySearch_ID");

                    if (Search_Type == "Agency ID") {
                        Agencyid += AgencySearch_ID + ",";
                    }
                    if (Search_Type == "City") {
                        CityID += AgencySearch_ID + ",";
                    }
                    if (Search_Type == "Region") {
                        RegionID += AgencySearch_ID + ",";
                    }
                    if (Search_Type == "Locality") {
                        LocalityID += AgencySearch_ID + ",";
                    }
                });
                Agencyid = Agencyid.substring(0, Agencyid.length - 1);
                CityID = CityID.substring(0, CityID.length - 1);
                LocalityID = LocalityID.substring(0, LocalityID.length - 1);
                RegionID = RegionID.substring(0, RegionID.length - 1);
                if (Agencyid != "") {
                    Pushfiltervalues(32, Agencyid, '');
                }
                if (CityID != "" && CityID != "0" && CityID != undefined) {
                    Pushfiltervalues(1, CityID, '');
                }
                if (RegionID != "" && RegionID != "0" && RegionID != undefined) {
                    Pushfiltervalues(2, RegionID, '');
                }
                if (LocalityID != "" && LocalityID != "0" && LocalityID != undefined) {
                    Pushfiltervalues(3, LocalityID, '');
                }
            }
            else {
                var Lattitude1 = ""; var Lattitude2 = "";
                var Longitude1 = ""; var Longitude2 = "";
                var Lattitude = $(".RealStateAddress").attr("Latitude");
                var Longitude = $(".RealStateAddress").attr("Longitude");
                if (Lattitude == "" || Lattitude == undefined) {
                    Lattitude = $("#Latitude").val();
                }
                if (Longitude == "" || Longitude == undefined) {
                    Longitude = $("#Longitude").val();
                }
                var Distance = $(".DistanceFilter:checked").attr("value");
                $.ajax({
                    type: "Get",
                    url: "/workplace/getLattitudeLongitude",
                    data: { Lattitude: Lattitude, Longitude: Longitude, Distance: Distance },
                    async: false,
                    success: function (response) {

                        if (response.length > 0) {
                            $.each(response, function (i, value) {
                                if (response[i].parameterid == 1) {
                                    Lattitude1 = response[i].pameter1;
                                    Lattitude2 = response[i].parameter2;
                                }
                                if (response[i].parameterid == 2) {
                                    Longitude1 = response[i].pameter1;
                                    Longitude2 = response[i].parameter2;
                                }
                            });
                        }
                    },
                });
                var Type1 = $(".TypeSelection:checked").attr("value");
                if (Type1 != "Buyers") {
                    Pushfiltervalues(40, Lattitude1, Lattitude2);
                    Pushfiltervalues(39, Longitude1, Longitude2);
                }
            }
            var Project_Type = 2;
            var ResidentSelection = $(".ResidentSelection:checked").val();
            if (ResidentSelection != undefined) {
                Project_Type = ResidentSelection;
            }

            Pushfiltervalues(13, Project_Type, '');
            $(".Project_subtypeid:checked").each(function () {
                var Project_Subtype = $(this).val();
                Pushfiltervalues(14, Project_Subtype, '');
            });
            $(".NoOfBathroom:checked").each(function () {
                var Noof_BathRoom = $(this).val();
                Pushfiltervalues(8, Noof_BathRoom, "");
            });
            $(".NoOfBedroom:checked").each(function () {
                var Noof_Bedrooms = $(this).val();
                Pushfiltervalues(9, Noof_Bedrooms, "");
            });
            if ($(".StatusProject:checked").length == 1) {
                $(".StatusProject:checked").each(function () {
                    var Projectstatus = $(this).val();
                    Pushfiltervalues(15, Projectstatus, "");
                });
            }

            var pricevalue = $('#priceval').val();
            //var pricetype = $('#pricetype option:selected').val() != '' ? $('#pricetype option:selected').val() : "Lacs";
            var pricetype = $('#pricetype option:selected').val();
            var priceflexibility = $('#priceflexibility option:selected').val() != '' ? $('#priceflexibility option:selected').val() : 5;
            if (pricevalue != "") {
                priceminmaxcalc(pricevalue, pricetype, priceflexibility);
                Pushfiltervalues(20, Min_Price, Max_Price);
            }
            var areavalue = $("#Main_Area").val();
            var areaflexibility = $("#Main_AreaFlexibility").val();
            if (areavalue != "" && areavalue != "0") {
                areaminmaxcalc(areavalue, '', areaflexibility);
                Pushfiltervalues(22, Min_Area, Max_Area);
            }
            var areavalue = $("#Main_ListedBy").val();
            if (Type != "Projects") {
                var listingby = $("#Main_ListedBy").val();
                Pushfiltervalues(33, listingby, "");
            }
            $(".Main_Amenties:checked").each(function () {
                var Amenities = $(this).attr("value");
                Pushfiltervalues(37, Amenities, "");
            });
            $(".Main_AmentiesType:checked").each(function () {
                var AmenitiesType = $(this).attr("Feature_typeid");
                Pushfiltervalues(46, AmenitiesType, "");
            });
            $(".Main_AmentiesSubType:checked").each(function () {
                var AmentiesSubType = $(this).attr("Feature_subtypeid");
                Pushfiltervalues(41, AmentiesSubType, "");
            });
            var Configuration = $("#Main_BHK").val();
            if (Configuration) {
                Pushfiltervalues(6, Configuration, "");
            }
            //if (!$(".StatusProject[Mode='Ready']").prop("checked") && $(".StatusProject[Mode='Under']").prop("checked")) {
            var PossessionText = $("#Main_PossessionDate").val();
            if (PossessionText) {
                var FromPossessionDate = "1900-01-01";
                var ToPossessionDate = "";
                if (PossessionText == "Ready To move") {
                    ToPossessionDate = GetDatePossesion(PossessionText);
                }
                else if (PossessionText == "1 year") {
                    FromPossessionDate = GetDatePossesion("1 Day");
                    ToPossessionDate = GetDatePossesion(PossessionText);
                }
                else if (PossessionText == "3 years") {
                    FromPossessionDate = GetDatePossesion("1 Day");
                    ToPossessionDate = GetDatePossesion(PossessionText);
                }
                else if (PossessionText == "3+ years") {
                    FromPossessionDate = GetDatePossesion("3 years");
                    ToPossessionDate = GetDatePossesion(PossessionText);
                }
                Pushfiltervalues(25, FromPossessionDate, ToPossessionDate);
            }
            //}
            // if (!$(".StatusProject[Mode='Under']").prop("checked") && $(".StatusProject[Mode='Ready']").prop("checked")) {
            var AgeOfProperty = $("#Main_AgeOfProperty").val();
            if (AgeOfProperty) {
                var FromPropertyDate = "1900-01-01";
                var ToPropertyDate = GetTodayDate();
                if (AgeOfProperty == "1 year") {
                    FromPropertyDate = GetDateAgeOfProperty(AgeOfProperty);
                }
                else if (AgeOfProperty == "3 years") {
                    FromPropertyDate = GetDatePossesion(AgeOfProperty);
                }
                else if (AgeOfProperty == "5 years") {
                    FromPropertyDate = GetDatePossesion(AgeOfProperty);
                }
                else if (AgeOfProperty == "10 years") {
                    FromPropertyDate = GetDatePossesion(AgeOfProperty);
                }
                else if (AgeOfProperty == "10+ years") {
                    FromPropertyDate = GetDatePossesion(AgeOfProperty);
                }
                Pushfiltervalues(25, FromPropertyDate, ToPropertyDate);
            }
            //}
        }
        if (Type == "Rent") {
            var OccupantType = $scope.Main_OccupantType;
            if (OccupantType) {
                $.each(OccupantType, function (i, value) {
                    Pushfiltervalues(50, value, '');
                });
            }
            var BookingType = $scope.Main_BookingType;
            if (BookingType) {
                $.each(BookingType, function (i, value) {
                    Pushfiltervalues(51, value, '');
                });
            }
            var FurnishingType = $scope.Main_FurnishingType;
            if (FurnishingType) {
                $.each(FurnishingType, function (i, value) {
                    Pushfiltervalues(48, value, '');
                });
            }
            var attached = $("#Main_attachbathroom").prop("checked") == true ? 1 : 0;
            Pushfiltervalues(52, attached, '');
            var pets = $("#Main_Pets").prop("checked") == true ? 1 : 0;
            Pushfiltervalues(53, pets, '');
            var powerbackup = $("#Main_powerbackup").prop("checked") == true ? 1 : 0;
            Pushfiltervalues(49, powerbackup, '');
            var inverter = $("#Main_inverter").prop("checked") == true ? 1 : 0;
            Pushfiltervalues(54, inverter, '');
            var agerestriction = $("#Main_AgeRestriction").prop("checked") == true ? 1 : 0;
            Pushfiltervalues(47, agerestriction, '');
        }
        var Sort = $(".SortMain:checked").attr("value");
        var LowHighMainSort = $("#LowHighMainSort").prop("checked");
        if (LowHighMainSort == true) {
            LowHighMainSort = " High to Low";
        }
        else {
            LowHighMainSort = " Low to High";
        }
        if (Sort == "Rate" || Sort == "Value") {
            Sort = Sort + LowHighMainSort;
        }
        else if (Sort == "Possession") {
            if (LowHighMainSort == " High to Low") {
                LowHighMainSort = " Recent First";
            }
            else {
                LowHighMainSort = " Recent Last";
            }
            Sort = Sort + LowHighMainSort;
        }
        else if (Sort == undefined) {
            Sort = "";
        }
        $(".ProjectsListingShowHide").addClass("hide");
        $(".BuyListingShowHide").addClass("hide");
        $(".SortShowHide").addClass("hide");
        $(".AgencyDevShowHide").addClass("hide");
        $(".RentListingShowHide").addClass("hide");
        $(".ListingBuyersShowHide").addClass("hide");
        if (Type == "Buy") {
            $(".BuyListingShowHide").removeClass("hide");
            $(".SortShowHide").removeClass("hide");
            Updatefiltervalues(filterparameter, parameter1, parameter2, Search_ID, "2");
            SearchPageBuyListing("1", "10", Sort, "4");
        }
        else if (Type == "Projects") {
            $(".ProjectsListingShowHide").removeClass("hide");
            $(".SortShowHide").removeClass("hide");
            Updatefiltervalues(filterparameter, parameter1, parameter2, Search_ID, "1");
            SearchPageProjectListing("1", "5", Sort);
        }
        else if (Type == "Rent") {
            $(".RentListingShowHide").removeClass("hide");
            $(".SortShowHide").removeClass("hide");
            Updatefiltervalues(filterparameter, parameter1, parameter2, Search_ID, "3");
            SearchPageRentListing("1", "5", Sort, "4");
        }
        else if (Type == "Buyers") {
            $(".ListingBuyersShowHide").removeClass("hide");
            $(".SortShowHide").removeClass("hide");
            Updatefiltervalues(filterparameter, parameter1, parameter2, Search_ID, "3");
            SearchPageListingBuyers("1", "5", Sort, "4", "", "0");

        }

    }
    function GetDatePossesion(Mode) {
        var tdate = new Date();
        if (Mode == "Ready To move" || Mode == "1 Day") {
            tdate.setDate(tdate.getDate() + 1);
        }
        else if (Mode == "1 year") {
            tdate.setFullYear(tdate.getFullYear() + 1);
        }
        else if (Mode == "3 years") {
            tdate.setDate(tdate.getDate() + 1);
            tdate.setFullYear(tdate.getFullYear() + 3);
        }
        else if (Mode == "3+ years") {
            tdate.setFullYear(tdate.getFullYear() + 100);
        }
        else if (Mode == "1Day3year") {
            tdate.setDate(tdate.getDate() + 1);
            tdate.setFullYear(tdate.getFullYear() + 100);
        }
        var dd = tdate.getDate(); //yields day
        var MM = tdate.getMonth() + 1; //yields month
        var yyyy = tdate.getFullYear(); //yields year

        if (parseInt(dd) < 10) {
            dd = "0" + dd;
        }
        if (parseInt(MM) < 10) {
            MM = "0" + MM;
        }
        var currentDate = yyyy + "-" + MM + "-" + dd;

        return currentDate;
    }
    function GetDateAgeOfProperty(Mode) {
        var tdate = new Date();
        if (Mode == "1 year") {
            tdate.setFullYear(tdate.getFullYear() - 1);
        }
        else if (Mode == "3 years") {
            tdate.setDate(tdate.getDate() + 1);
            tdate.setFullYear(tdate.getFullYear() - 3);
        }
        else if (Mode == "5 years") {
            tdate.setFullYear(tdate.getFullYear() - 5);
        }
        else if (Mode == "10 years") {
            tdate.setFullYear(tdate.getFullYear() - 10);
        }
        else if (Mode == "10+ years") {
            tdate.setFullYear(tdate.getFullYear() - 100);
        }
        var dd = tdate.getDate(); //yields day
        var MM = tdate.getMonth() + 1; //yields month
        var yyyy = tdate.getFullYear(); //yields year

        if (parseInt(dd) < 10) {
            dd = "0" + dd;
        }
        if (parseInt(MM) < 10) {
            MM = "0" + MM;
        }
        var currentDate = yyyy + "-" + MM + "-" + dd;

        return currentDate;
    }

    //$(document).on("change", ".StatusProject", function () {
    //    if ($(".StatusProject[Mode='Ready']").prop("checked") || $(".StatusProject[Mode='Under']").prop("checked")) {
    //        if ($(".StatusProject[Mode='Under']").prop("checked")) {
    //            $(".PropertyDisabled").addClass("disabled-content");
    //        }
    //        else {
    //            $(".PropertyDisabled").removeClass("disabled-content");
    //        }
    //        if ($(".StatusProject[Mode='Ready']").prop("checked")) {
    //            $(".PossessionDisabled").addClass("disabled-content");
    //        }
    //        else {
    //            $(".PossessionDisabled").removeClass("disabled-content");
    //        }
    //    }
    //    else {
    //        $(".PossessionDisabled").addClass("disabled-content");
    //        $(".PropertyDisabled").addClass("disabled-content");
    //    }
    //});
    $(document).on("click", ".SearchMainListing", function () {
        $(this).removeClass("z-depth-3-yellow");
        var Type = $(".TypeSelection:checked").attr("value");
        if (Type == "Buy") {
            if ($scope.Search_Listing != undefined) {
                SearchBrowseListing($scope.Search_Listing.Search_ID);
            }
            else {
                SearchBrowseListing("0");
            }
        }
        else if (Type == "Projects") {
            if ($scope.FilterProjectSearch.Search_ID != undefined) {
                SearchBrowseListing($scope.FilterProjectSearch.Search_ID);
            }
            else {
                SearchBrowseListing("0");
            }
        }
        else if (Type == "Agencies") {
            crm_get_feed_search_pages("3", "99", "1", "10", "0");
        }
        else if (Type == "Developers") {
            crm_get_feed_search_pages("3", "1", "1", "10", "0");
        }
        else if (Type == "Rent") {
            SearchBrowseListing($scope.RentFilterSearch.Search_ID);
        }
    });
    $(document).on("change", ".SortMain", function () {
        var Type = $(".TypeSelection:checked").attr("value");
        if (Type == "Buy") {
            SearchBrowseListing($scope.Search_Listing.Search_ID);
        }
        else if (Type == "Projects") {
            SearchBrowseListing($scope.FilterProjectSearch.Search_ID);
        }
    });
    $(document).on("change", "#LowHighMainSort", function () {
        var Type = $(".TypeSelection:checked").attr("value");
        if (Type == "Buy") {
            SearchBrowseListing($scope.Search_Listing.Search_ID);
        }
        else if (Type == "Projects") {
            SearchBrowseListing($scope.FilterProjectSearch.Search_ID);
        }
    });
    $(document).on("click", ".NewAndForYouListings", function () {
        var ListingCategoryID = "7";
        var Type = $(".TypeSelection:checked").attr("value");
        if (Type == "Rent") {
            var ListingCategoryID = "6";
        }
        var value = $(".NewAndForYouListings:checked").attr("value");
        if (value == "New") {
            GetNewListings();
        }
        else if (value == "ForYou") {
            window.location.href = "intent://CheckInFlag=0&FeedID=0#Intent;scheme=http;";
            var MHDID = $(".NewAndForYouListings[value='ForYou']").attr("MHDID");
            GetPreferenceListing(MHDID, "0", ListingCategoryID);
        }
        else if (value == "All") {
            $(".FirstLoadShowHide").removeClass("hide");
        }
    });
    function GetNewListings() {
        filterparameter = [];
        parameter1 = [];
        parameter2 = [];
        var Lattitude1 = ""; var Lattitude2 = "";
        var Longitude1 = ""; var Longitude2 = "";
        var Lattitude = $(".RealStateAddress").attr("Latitude");
        var Longitude = $(".RealStateAddress").attr("Longitude");
        if (Lattitude == "" || Lattitude == undefined) {
            Lattitude = $("#Latitude").val();
        }
        if (Longitude == "" || Longitude == undefined) {
            Longitude = $("#Longitude").val();
        }
        var Distance = $(".DistanceFilter:checked").attr("value");
        $.ajax({
            type: "Get",
            url: "/workplace/getLattitudeLongitude",
            data: { Lattitude: Lattitude, Longitude: Longitude, Distance: Distance },
            async: false,
            success: function (response) {

                if (response.length > 0) {
                    $.each(response, function (i, value) {
                        if (response[i].parameterid == 1) {
                            Lattitude1 = response[i].pameter1;
                            Lattitude2 = response[i].parameter2;
                        }
                        if (response[i].parameterid == 2) {
                            Longitude1 = response[i].pameter1;
                            Longitude2 = response[i].parameter2;
                        }
                    });
                }
            },
        });
        Pushfiltervalues(40, Lattitude1, Lattitude2);
        Pushfiltervalues(39, Longitude1, Longitude2);
        var FromDateTime = GetWeekAgoDateTime();
        var ToDateTime = SaerchGetTodayDateTime();

        Pushfiltervalues(45, FromDateTime, ToDateTime);
        Updatefiltervalues(filterparameter, parameter1, parameter2, "0")
        var Type = $(".TypeSelection:checked").attr("value");
        if (Type == "Rent") {
            $(".ForBuyShowHide").addClass("hide");
            $(".ForRentShowHide").removeClass("hide");
            PageRentNewListing("1", "20", "", "4", "", "0");
        }
        else {
            $(".ForRentShowHide").addClass("hide");
            $(".ForBuyShowHide").removeClass("hide");
            SearchPageNewListing("1", "20", "", "4", "", "0");
        }
    }
    $("#SeallNew").scroll(function (e) {
        var windowheight = $("#SeallNew").height();
        var documentheight = $(".NewListingHeight").height();
        var scrolltop = $("#SeallNew").scrollTop();

        var x = windowheight + scrolltop + 5;
        if (x == documentheight || x > documentheight) {
            if ($scope.Search_Listing != null) {
                $("body").addClass("bottomloader");
                var PageNo = "1";
                var Type = $(".TypeSelection:checked").attr("value");
                if (Type == "Rent") {
                    PageNo = $scope.NewListingRent.pageno;
                }
                else {
                    PageNo = $scope.NewListingSearch.pageno;
                }
                PageNo = parseInt(PageNo) + 1;

                if (refreshsuggested == 0) {
                    refreshsuggested = 1;
                    if (Type == "Rent") {
                        PageRentNewListing(PageNo, "10", "", "4", "SearchAgain", $scope.NewListingRent.Search_ID);
                    }
                    else {
                        SearchPageNewListing(PageNo, "10", "", "4", "SearchAgain", $scope.NewListingSearch.Search_ID);
                    }
                }
            }
        }
        else {
        }
    });

    function SearchPageNewListing(pageno, PageSize, sort, ListingStatusID, Mode, OldSearchID) {
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/SearchPageBuyListing?pageno=" + pageno + "&PageSize=" + PageSize + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (pageno == "1") {
                $scope.NewListingSearch = response.data;
                $scope.NewListingSearch.Search_ID = response.data.Search_ID;
                $scope.NewListingSearch.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            else {
                $scope.NewListingSearch._Propertysearch_page = $scope.NewListingSearch._Propertysearch_page.concat(response.data._Propertysearch_page);
                $scope.NewListingSearch.Search_ID = response.data.Search_ID;
                $scope.NewListingSearch.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            $scope.OH_get_search_project_List_count(MyFeedChannelID, $scope.NewListingSearch.Search_ID, sort, "NewListingSearch");
            $("body").removeClass("bottomloader");
        });
    }
    function PageRentNewListing(pageno, PageSize, sort, ListingStatusID, Mode, OldSearchID) {
        if (Mode == undefined) {
            Mode = "";
            OldSearchID = "0";
        }
        if (sort == "0") {
            sort = "";
        }
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/SearchPageRentListing?pageno=" + pageno + "&PageSize=" + PageSize + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (pageno == "1") {
                $scope.NewListingRent = response.data;
                $scope.NewListingRent.Search_ID = response.data.Search_ID;
                $scope.NewListingRent.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            else {
                $scope.NewListingRent._Propertysearch_page = $scope.NewListingRent._Propertysearch_page.concat(response.data._Propertysearch_page);
                $scope.NewListingRent.Search_ID = response.data.Search_ID;
                $scope.NewListingRent.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            $scope.Show_rent_Listing_count($scope.NewListingRent.Search_ID, ListingStatusID, sort, "0", MyFeedChannelID, "NewListingRent");
            $("body").removeClass("bottomloader");
        });
    }
    $(document).on("click", ".SetPriceFlex", function () {
        var pricevalue = $('#priceval').val() != '' ? $('#priceval').val() : 10;
        var pricetype = $('#pricetype option:selected').val();
        var priceflexibility = $('#priceflexibility option:selected').val() != '' ? $('#priceflexibility option:selected').val() : 5;
        //priceminmaxcalc(pricevalue, pricetype, priceflexibility);
        if (pricetype == "Lacs") {
            $(".BudgetValue").html(pricevalue + " L +/- " + priceflexibility + " %");
            $(".BudgetValue").attr("Value", pricevalue + " L +/- " + priceflexibility + " %");
        }
        else if (pricetype == "Crores") {
            $(".BudgetValue").html(pricevalue + " Cr +/- " + priceflexibility + " %");
            $(".BudgetValue").attr("Value", pricevalue + " Cr +/- " + priceflexibility + " %");
        }
        else if (pricetype == "") {
            $(".BudgetValue").html(pricevalue + " K +/- " + priceflexibility + " %");
            $(".BudgetValue").attr("Value", pricevalue + " K +/- " + priceflexibility + " %");
        }
        $("#budget").modal("close");
        $scope.SearchButtonEnables();
    });
    $scope.SetAreaFlex = function () {
        var Area = $("#Main_Area").val();
        var AreaFlexibility = $("#Main_AreaFlexibility").val();
        areaminmaxcalc(Area, '', AreaFlexibility);
        var value = Min_Area + "-" + Max_Area + " sq ft";
        $("#Main_AreaDisplay").val(value);
        $scope.SearchButtonEnables();
    }
    $scope.Main_Fliter = function (Mode) {
        if (Mode == "BHK") {
            var value = $('#DD_Main_BHK').val();
            $('#Main_BHK').val(value);
        }
        else if (Mode == "Possession") {
            var value = $('#DD_Main_PossessionDate').val();
            $('#Main_PossessionDate').val(value);
        }
        else if (Mode == "AgeOfProperty") {
            var value = $('#DD_AgeOfProperty').val();
            $('#Main_AgeOfProperty').val(value);
        }
        else if (Mode == "ListedBy") {
            var value = $('#DD_Main_ListedBy').val();
            $('#Main_ListedBy').val(value);
        }
        $scope.SearchButtonEnables();
    }
    //$(document).on("click", ".gotosearchpage", function () {
    //    var HomeTabID = "2";
    //    var Type = $(".TypeSelection:checked").attr("value");
    //    if (Type == "Rent") {
    //        HomeTabID = "3";
    //    }
    //    var ContactID = $("#customer_applicant").val();
    //    window.location.href = "https://m.oxyzenhomes.com/web/SearchPage?ContactID=" + ContactID + "&HomeTabID=" + HomeTabID + "&From=Grapevine&PrevPage=" + window.location.href;
    //});
    //$(document).on("click", ".gotoFilterpage", function () {
    //    var Cityid = $("#User_CityID").attr("value");
    //    var SearchID = "0";
    //    if ($scope.FilterSearch != undefined) {
    //        SearchID = $scope.FilterSearch.Search_ID;
    //    }
    //    var ContactID = $("#customer_applicant").val();
    //    var FeedChannelID = $("#user_FeedChannelID").val();
    //    var Type = $(".TypeSelection:checked").attr("value");
    //    if (Type == "Rent") {
    //        SearchID = $scope.RentFilterSearch.Search_ID;
    //        window.location.href = "https://www.oxyzenhomes.com/rentalapp/Property/Filter?ContactID=" + ContactID + "&FeedChannelID=" + FeedChannelID + "&Cityid=" + Cityid + "&SearchID=" + SearchID + "&From=Grapevine&PrevPage=" + window.location.href;
    //    }
    //    else {
    //        window.location.href = "https://m.oxyzenhomes.com/web/FilterListing?ContactID=" + ContactID + "&FeedChannelID=" + FeedChannelID + "&HomeTabID=2&Cityid=" + Cityid + "&SearchID=" + SearchID + "&From=Grapevine&PrevPage=" + window.location.href;
    //    }
    //});
    $(document).on("change", ".Search_PType", function () {
        var value = $(this).attr("value");
        GetBHKDetail(value);
        //var Hometabid = $(".Search_For:checked").attr("value");
        GetProjectSub_typeOverHometab(value);
    });
    $(document).on("change", ".Search_For", function () {
        //var Hometabid = $(this).attr("value");
        $scope.CheckHomeTab(Hometabid);
        GetBHKDetail("2");
        GetProjectSub_typeOverHometab("2");
        $(".Search_PType").prop("checked", false).removeAttr("checked");
        $(".Search_PType[value=2]").prop("checked", true);
    });
    $scope.CheckHomeTab = function (Type) {
        $(".ForBuyRent_ShowHide").addClass("hide");
        $(".ForProjOnly_ShowHide").addClass("hide");
        $(".ForRentOnlyShowHide").addClass("hide");
        $(".ForBuyProj_ShowHide").addClass("hide");
        $(".Search_For").prop("checked", false).removeAttr("checked");
        if (Type == "Projects" || Type == "1") {
            $(".ForBuyProj_ShowHide").removeClass("hide");
            $(".Search_For[value=1]").prop("checked", true);
        }
        else if (Type == "Rent" || Type == "3") {
            $(".Search_For[value=3]").prop("checked", true);
            $(".ForRentOnlyShowHide").removeClass("hide");
            $(".ForBuyRent_ShowHide").removeClass("hide");
        }
        else {
            $(".Search_For[value=2]").prop("checked", true);
            $(".ForBuyRent_ShowHide").removeClass("hide");
            $(".ForBuyProj_ShowHide").removeClass("hide");
        }
    }
    $scope.SetFilter = function (Mode) {
        showProjectType();
        showProjectStatus();
        Get_Propertyamenities();
        //var Type = $(".TypeSelection:checked").attr("value");
        var Type = $(".HomesType:checked").attr("value");
        if (Mode == "Search") {

            $scope.CheckHomeTab(Type);
            $("[Type=Search_Page]").removeClass("hide");
            var Address = $(".GetAddress").html();
            $(".Search_Address").html(Address);
            GetBHKDetail("2");
        }
        else if (Mode == "Filter") {
            GetBHKDetail("");
            //GetProjectSub_typeOverHometab("2", "", "All");
            //var SearchID = $scope.FilterSearch.Search_ID;
            var SearchID = "0";
            var SearchForID = "2";
            $(".Filter_ForBuyRentShowHide").addClass("hide");
            $(".Filter_ForRentShowHide").addClass("hide");
            $(".Filter_ForProjectShowHide").addClass("hide");
            if (Type == "Rent") {
                SearchForID = "3";
                //SearchID = $scope.RentFilterSearch.Search_ID;
                $(".Filter_ForBuyRentShowHide").removeClass("hide");
                $(".Filter_ForRentShowHide").removeClass("hide");
            }
            else if (Type == "Project") {
                SearchForID = "1";
                //SearchID = $scope.FilterProjectSearch.Search_ID;
                $(".Filter_ForProjectShowHide").removeClass("hide");
            }
            else {
                $(".Filter_ForBuyRentShowHide").removeClass("hide");
            }
            //$scope.CityFilterMode = "0";
            $scope.CityFilterMode = "1";
            $("#Filters_MulBox").html("");
            $("#LocalityChip").html("");
            $(".Filters_Box").html("");
            //Getfilterparameterdetails(SearchID, "0", "", SearchForID);
            if ($(".ListAppendbox").find('.ListAppendele').length > 0) {

            }
            else {
                //var CityID = $(".RealStateAddress").attr("CityID");
                //var CityName = $(".RealStateAddress").attr("CityName");
                //if (CityID != undefined) {
                //    $scope.FilterCityID = CityID;
                //    $(".FilterLocationCityID").attr("CityID", CityID);
                //    $(".FilterLocationCityName").html(CityName);
                //}
                //else {
                //    var Latitude = $("#Latitude").val();
                //    var Longitude = $("#Longitude").val();
                //    DragLocation(Latitude, Longitude);
                //}
                //$scope.ode_get_location_search("");
                var CityID = $scope.FilterCityID;
                if (CityID != undefined && CityID != "0") {
                    $scope.ode_get_Adjacent_Locality("", "0", "0", CityID);
                }
            }
        }
    }
    var scropdir = 0;
    $(window).scroll(function (e) {
        var Type = $(".TypeSelection:checked").attr("value");
        if (Type == "Buy" || Type == "Rent") {
            if (!$(".NewAndForYouListings[value='All']").prop("checked")) {
                return false;
            }
        }
        var sctop = $(window).scrollTop();
        if (sctop > scropdir) {
            if (Type == "Buy") {
                $(".BuyListingShowHide").find(".ViewModify:not(.viewed)").each(function () {
                    var pos = $(this).get(0).getBoundingClientRect();
                    var Height = $(window).height();
                    if (pos.bottom < Height) {
                        $(this).addClass("viewed");
                        var FeedChannelID = $("#user_FeedChannelID").val();
                        var FeedID = $(this).attr("FeedID");
                        var P_ID = $(this).attr("P_ID");
                        if (FeedID) {
                            Homes_Insert_Feed_Views(FeedID, FeedChannelID);
                        }
                        if (P_ID) {
                            $scope.Insert_ProjectPropertyDocument(P_ID, Type,$(this));
                          
                        }
                    }
                });
            }
            if (Type == "Projects") {
                $(".ProjectsListingShowHide").find(".ViewModify:not(.viewed)").each(function () {
                    var pos = $(this).get(0).getBoundingClientRect();
                    var Height = $(window).height();
                    if (pos.bottom < Height) {
                        $(this).addClass("viewed");
                        var FeedChannelID = $("#user_FeedChannelID").val();
                        var FeedID = $(this).attr("FeedID");
                        var P_ID = $(this).attr("P_ID");
                        if (FeedID) {
                            Homes_Insert_Feed_Views(FeedID, FeedChannelID);
                        }
                        if (P_ID) {
                            $scope.Insert_ProjectPropertyDocument(P_ID, Type);
                        }
                    }
                });
            }
            scropdir = sctop;
        }
        var windowheight = $(window).height();
        var documentheight = $("#realstate").height();
        var scrolltop = $(window).scrollTop();

        var x = windowheight + scrolltop + 5;
        if (x == documentheight || x > documentheight) {
            if ($scope.Search_Listing != null) {
                $("body").addClass("bottomloader");
                var PageNo = $scope.Search_Listing.pageno;

                if (Type == "Agencies" || Type == "Developers") {
                    PageNo = $scope.Search_PagesDetails.PageID;
                    PageNo = parseInt(PageNo) + 1;
                }
                else {
                    PageNo = parseInt(PageNo) + 1;
                    var Sort = $(".SortMain:checked").attr("value");
                    var LowHighMainSort = $("#LowHighMainSort").prop("checked");
                    if (urlParam("From") == "SearchPage" || urlParam("From") == "FilterPage") {
                        Sort = urlParam("sort");
                    }
                    else {
                        if (LowHighMainSort == true) {
                            LowHighMainSort = " High to Low";
                        }
                        else {
                            LowHighMainSort = " Low to High";
                        }
                        if (Sort == "Rate" || Sort == "Value") {
                            Sort = Sort + LowHighMainSort;
                        }
                        else if (Sort == "Possession") {
                            if (LowHighMainSort == " High to Low") {
                                LowHighMainSort = " Recent First";
                            }
                            else {
                                LowHighMainSort = " Recent Last";
                            }
                            Sort = Sort + LowHighMainSort;
                        }
                    }
                }


                if (refreshsuggested == 0) {
                    refreshsuggested = 1;

                    if (Type == "Buy") {
                        SearchPageBuyListing(PageNo, "10", Sort, "4", "SearchAgain", $scope.Search_Listing.Search_ID);
                    }
                    else if (Type == "Projects") {
                        PageNo = $scope.FilterProjectSearch.pageno;
                        PageNo = parseInt(PageNo) + 1;
                        SearchPageProjectListing(PageNo, "5", Sort, "SearchAgain", $scope.FilterProjectSearch.Search_ID);
                    }
                    else if (Type == "Agencies") {
                        crm_get_feed_search_pages("3", "99", PageNo, "10", "0");

                    }
                    else if (Type == "Developers") {
                        crm_get_feed_search_pages("3", "1", PageNo, "10", "0");

                    }
                    else if (Type == "Rent") {
                        PageNo = $scope.RentFilterSearch.pageno;
                        PageNo = parseInt(PageNo) + 1;
                        SearchPageRentListing(PageNo, "10", Sort, "4", "SearchAgain", $scope.RentFilterSearch.Search_ID);

                    }
                }
            }
        }
        else {
            $("body").removeClass("bottomloader");
        }
    });
    $(document).on("change", ".TypeSelection", function () {
        $(".SharePropList").addClass("hide");
        var Type = $(".TypeSelection:checked").attr("value");
        $(".ProjectsListingShowHide").addClass("hide");
        $(".BuyListingShowHide").addClass("hide");
        $(".RentListingShowHide").addClass("hide");
        $(".SortShowHide").addClass("hide");
        $(".NewAndForYouListings").prop("checked", false).removeAttr("checked");
        $(".NewAndForYouListings[value='All']").prop("checked", true);
        $("#AllListings").removeClass("d-none").attr("style", "display:block!important");
        $("#foryousle,#newlistionsle").addClass("d-none").attr("style", "display:none!important");
        $(".SearchMainListing").removeClass("z-depth-3-yellow");
        if (Type == "Agencies") {
            $(".AgencyDevShowHide").removeClass("hide");
            $(".NewAndForYouListings[value='ForYou'],.NewAndForYouListings[value='New']").parent().addClass("disabled");
            crm_get_feed_search_pages("3", "99", "1", "10", "0")
        }
        else if (Type == "Developers") {
            $(".AgencyDevShowHide").removeClass("hide");
            $(".NewAndForYouListings[value='ForYou'],.NewAndForYouListings[value='New']").parent().addClass("disabled");
            crm_get_feed_search_pages("3", "1", "1", "10", "0");
        }
        else {
            if (Type == "Buy") {
                $(".SharePropList").removeClass("hide");
                $(".NewAndForYouListings[value='ForYou'],.NewAndForYouListings[value='New']").parent().removeClass("disabled");
            }
            else if (Type == "Projects") {
                $(".NewAndForYouListings[value='ForYou'],.NewAndForYouListings[value='New']").parent().addClass("disabled");
            }
            else if (Type == "Rent") {
                $(".NewAndForYouListings[value='ForYou'],.NewAndForYouListings[value='New']").parent().removeClass("disabled");
            }
            $(".SortShowHide").removeClass("hide");
            SearchBrowseListing("0");
        }
    });
    $scope.OH_get_search_project_List_count = function (MyFeedChannelID, Search_ID, sort, Type) {
        $http.get("/workplace/OH_get_search_project_List_count?MyFeedChannelID=" + MyFeedChannelID + "&Search_ID=" + Search_ID + "&sort=" + sort).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            if (Data.length > 0) {
                var obj = Data[0].reccount;
                if (Type == "ForYouListing") {
                    $scope.ForYouListing.property_count = obj;
                }
                else if (Type == "NewListingSearch") {
                    $scope.NewListingSearch.property_count = obj;
                }
                else if (Type == "ProjectBuySearch") {
                    $scope.ProjectBuySearch.property_count = obj;
                }
                else if (Type == "SalePropList") {
                    $scope.SalePropList.property_count = obj;
                }
                else if (Type == "MorePropList") {
                    $scope.MorePropList.property_count = obj;
                }
                else if (Type == "AgeDevBuySearch") {
                    $scope.AgeDevBuySearch.property_count = obj;
                }
                else if (Type == "MoreDevProj") {
                    $scope.MoreDevProj.property_count = obj;
                }
                else if (Type == "SimilarProj") {
                    $scope.SimilarProj.property_count = obj;
                }
                else if (Type == "HomeOwnerProp") {
                    $scope.OwnerProp.property_count = obj;
                }
            }
        });
    }

    $scope.Show_rent_Listing_count = function (Search_ID, ListingStatusID, sort, FeedChannelID, MyFeedChannelID, Type) {
        $http.get("/workplace/Show_rent_Listing_count?Search_ID=" + Search_ID + "&ListingStatusID=" + ListingStatusID + "&sort=" + sort + "&FeedChannelID=" + FeedChannelID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            if (Data.length > 0) {
                var obj = Data[0].reccount;
                if (Type == "ForYouRent") {
                    $scope.ForYouRent.property_count = obj;
                }
                else if (Type == "NewListingRent") {
                    $scope.NewListingRent.property_count = obj;
                }
                else if (Type == "PropRentSearch") {
                    $scope.PropRentSearch.property_count = obj;
                }
                else if (Type == "ProjectRentSearch") {
                    $scope.ProjectRentSearch.property_count = obj;
                }
                else if (Type == "AgeDevRentSearch") {
                    $scope.AgeDevRentSearch.property_count = obj;
                }
            }
        });
    }
    function SearchPageBuyListing(pageno, PageSize, sort, ListingStatusID, Mode, OldSearchID) {
        if (Mode == undefined) {
            Mode = "";
            OldSearchID = "0";
        }
        if (sort == "0") {
            sort = "";
        }
        $scope.OH_get_search_sale_List(pageno, sort, ListingStatusID, Mode, OldSearchID);

        //var MyFeedChannelID = $("#user_FeedChannelID").val();
        //$http.get("/workplace/SearchPageBuyListing?pageno=" + pageno + "&PageSize=" + PageSize + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
        //    $(".FirstLoadShowHide").removeClass("hide");
        //    refreshsuggested = 0;
        //    if (pageno == "1") {
        //        $scope.FilterSearch = response.data;
        //        $scope.FilterSearch.Search_ID = response.data.Search_ID;
        //        $scope.FilterSearch.pageno = response.data.pageno;
        //        setTimeout(function () {
        //            dom_pxvalue();
        //        }, 500);
        //    }
        //    else {
        //        $scope.FilterSearch._Propertysearch_page = $scope.FilterSearch._Propertysearch_page.concat(response.data._Propertysearch_page);
        //        $scope.FilterSearch.Search_ID = response.data.Search_ID;
        //        $scope.FilterSearch.pageno = response.data.pageno;
        //        setTimeout(function () {
        //            dom_pxvalue();
        //        }, 500);
        //    }
        //    $(".SharePropList").attr("Search_ID", $scope.FilterSearch.Search_ID);
        //    $("body").removeClass("bottomloader");
        //});
    }
    //function SearchPageProjectListing(pageno, PageSize, sort, Mode, OldSearchID) {
    //    if (Mode == undefined) {
    //        OldSearchID = "0";
    //        Mode = "";
    //    }
    //    var MyFeedChannelID = $("#user_FeedChannelID").val();
    //    $http.get("/workplace/SearchPageProjectListing?pageno=" + pageno + "&PageSize=" + PageSize + "&sort=" + sort + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
    //        refreshsuggested = 0;
    //        if (pageno == "1") {
    //            $scope.FilterProjectSearch = response.data;
    //            $scope.FilterProjectSearch.Search_ID = response.data.Search_ID;
    //            $scope.FilterProjectSearch.pageno = response.data.pageno;
    //            setTimeout(function () {
    //                dom_pxvalue();
    //            }, 500);
    //        }
    //        else {
    //            $scope.FilterProjectSearch._PropertyDetail = $scope.FilterProjectSearch._PropertyDetail.concat(response.data._PropertyDetail);
    //            $scope.FilterProjectSearch._ReraDetails = $scope.FilterProjectSearch._ReraDetails.concat(response.data._ReraDetails);
    //            $scope.FilterProjectSearch._InteractionDetails = $scope.FilterProjectSearch._InteractionDetails.concat(response.data._InteractionDetails);
    //            $scope.FilterProjectSearch.Search_ID = response.data.Search_ID;
    //            $scope.FilterProjectSearch.pageno = response.data.pageno;
    //            setTimeout(function () {
    //                dom_pxvalue();
    //            }, 500);
    //        }
    //        $("body").removeClass("bottomloader");
    //    });
    //}
    function SearchPageProjectListing(pageno, PageSize, sort, Mode, OldSearchID) {
        if (Mode == undefined) {
            OldSearchID = "0";
            Mode = "";
        }
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/OH_get_search_project_List?pageno=" + pageno + "&sort=" + sort + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (pageno == "1") {
                var obj = $.parseJSON(response.data.ActionResult.result[0]);
                $scope.FilterProjectSearch = obj.table;
                $scope.FilterProjectSearch.Search_ID = $.parseJSON(response.data.ActionResult.result[1]);
                $scope.FilterProjectSearch.pageno = $.parseJSON(response.data.ActionResult.result[2]);
                if (obj.table.length > 0) {
                    $.each(obj.table, function (i) {
                        var index = $scope.FilterProjectSearch.findIndex(x => x.project_id == obj.table[i].project_id);
                        var obj2 = obj.table1.filter(x => x.project_id == obj.table[i].project_id);
                        if (index != "-1") {
                            $scope.FilterProjectSearch[index]._ConfigurationDetail = obj2;
                        }
                        var obj3 = obj.table2.filter(x => x.project_id == obj.table[i].project_id);
                        if (index != "-1") {
                            $scope.FilterProjectSearch[index]._ReraDetails = obj3;
                        }
                        $scope.FilterProjectSearch[index]._Feed_Like_Reactions = $scope.GetAllReactions(obj.table[i].feedid, "0");

                    })
                }
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            else {
                var obj = $.parseJSON(response.data.ActionResult.result[0]);
                if (obj.table.length > 0) {
                    $scope.FilterProjectSearch = $scope.FilterProjectSearch.concat(obj.table);
                    //$scope.FilterProjectSearch._PropertyDetail = $scope.FilterProjectSearch._PropertyDetail.concat(response.data._PropertyDetail);
                    //$scope.FilterProjectSearch._ReraDetails = $scope.FilterProjectSearch._ReraDetails.concat(response.data._ReraDetails);
                    //$scope.FilterProjectSearch._InteractionDetails = $scope.FilterProjectSearch._InteractionDetails.concat(response.data._InteractionDetails);
                    //$scope.FilterProjectSearch.Search_ID = response.data.Search_ID;
                    //$scope.FilterProjectSearch.pageno = response.data.pageno;
                    $scope.FilterProjectSearch.Search_ID = $.parseJSON(response.data.ActionResult.result[1]);
                    $scope.FilterProjectSearch.pageno = $.parseJSON(response.data.ActionResult.result[2]);
                    if (obj.table.length > 0) {
                        $.each(obj.table, function (i) {
                            var index = $scope.FilterProjectSearch.findIndex(x => x.project_id == obj.table[i].project_id);
                            var obj2 = obj.table1.filter(x => x.project_id == obj.table[i].project_id);
                            if (index != "-1") {
                                $scope.FilterProjectSearch[index]._ConfigurationDetail = obj2;
                            }
                            var obj3 = obj.table2.filter(x => x.project_id == obj.table[i].project_id);
                            if (index != "-1") {
                                $scope.FilterProjectSearch[index]._ReraDetails = obj3;
                            }
                            $scope.FilterProjectSearch[index]._Feed_Like_Reactions = $scope.GetAllReactions(obj.table[i].feedid, "0");
                        })
                    }
                    setTimeout(function () {
                        dom_pxvalue();
                    }, 500);
                }
            }
            $("body").removeClass("bottomloader");
        });
    }
    function SearchPageRentListing(pageno, PageSize, sort, ListingStatusID, Mode, OldSearchID) {

        if (Mode == undefined) {
            Mode = "";
            OldSearchID = "0";
        }
        if (sort == "0") {
            sort = "";
        }
        $scope.Show_rent_Listing(pageno, sort, ListingStatusID, Mode, OldSearchID);
        //var MyFeedChannelID = $("#user_FeedChannelID").val();
        //$http.get("/workplace/SearchPageRentListing?pageno=" + pageno + "&PageSize=" + PageSize + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
        //    refreshsuggested = 0;
        //    if (pageno == "1") {
        //        $scope.RentFilterSearch = response.data;
        //        $scope.RentFilterSearch.Search_ID = response.data.Search_ID;
        //        $scope.RentFilterSearch.pageno = response.data.pageno;
        //        setTimeout(function () {
        //            dom_pxvalue();
        //        }, 500);
        //    }
        //    else {
        //        $scope.RentFilterSearch._Propertysearch_page = $scope.RentFilterSearch._Propertysearch_page.concat(response.data._Propertysearch_page);
        //        $scope.RentFilterSearch.Search_ID = response.data.Search_ID;
        //        $scope.RentFilterSearch.pageno = response.data.pageno;
        //        setTimeout(function () {
        //            dom_pxvalue();
        //        }, 500);
        //    }
        //    $("body").removeClass("bottomloader");
        //});
        $("body").removeClass("bottomloader");
    }
    $scope.SavedProjectListing = function (pageno, sort, Mode, OldSearchID) {
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/OH_get_search_project_List?pageno=" + pageno + "&sort=" + sort + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (pageno == "1") {
                var obj = $.parseJSON(response.data.ActionResult.result[0]);
                $scope.Saved_Listing = obj.table;
                $scope.Saved_Listing.Search_ID = $.parseJSON(response.data.ActionResult.result[1]);
                $scope.Saved_Listing.pageno = $.parseJSON(response.data.ActionResult.result[2]);
            }
            else {
                var obj = $.parseJSON(response.data.ActionResult.result[0]);
                if (obj.table.length > 0) {
                    $scope.Saved_Listing = $scope.Saved_Listing.concat(obj.table);
                    $scope.Saved_Listing.Search_ID = $.parseJSON(response.data.ActionResult.result[1]);
                    $scope.Saved_Listing.pageno = $.parseJSON(response.data.ActionResult.result[2]);
                }
            }
            if (obj.table.length > 0) {
                $.each(obj.table, function (i) {
                    var index = $scope.Saved_Listing.findIndex(x => x.project_id == obj.table[i].project_id);
                    var obj2 = obj.table1.filter(x => x.project_id == obj.table[i].project_id);
                    if (index != "-1") {
                        $scope.Saved_Listing[index]._ConfigurationDetail = obj2;
                    }
                    var obj3 = obj.table2.filter(x => x.project_id == obj.table[i].project_id);
                    if (index != "-1") {
                        $scope.Saved_Listing[index]._ReraDetails = obj3;
                    }
                    $scope.Saved_Listing[index]._Feed_Like_Reactions = $scope.GetAllReactions(obj.table[i].feedid, "0");

                })
            }
            setTimeout(function () {
                dom_pxvalue();
            }, 500);
        });
    }
    //function SavedProjectListing(pageno, PageSize, sort, Mode, OldSearchID) {
    //    if (Mode == undefined) {
    //        OldSearchID = "0";
    //        Mode = "";
    //    }
    //    var MyFeedChannelID = $("#user_FeedChannelID").val();
    //    $http.get("/workplace/SearchPageProjectListing?pageno=" + pageno + "&PageSize=" + PageSize + "&sort=" + sort + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
    //        refreshsuggested = 0;
    //        if (pageno == "1") {
    //            $scope.SavedProjectSearch = response.data;
    //            $scope.SavedProjectSearch.Search_ID = response.data.Search_ID;
    //            $scope.SavedProjectSearch.pageno = response.data.pageno;
    //            setTimeout(function () {
    //                dom_pxvalue();
    //            }, 500);
    //        }
    //        else {
    //            $scope.SavedProjectSearch._PropertyDetail = $scope.SavedProjectSearch._PropertyDetail.concat(response.data._PropertyDetail);
    //            $scope.SavedProjectSearch._ReraDetails = $scope.SavedProjectSearch._ReraDetails.concat(response.data._ReraDetails);
    //            $scope.SavedProjectSearch._InteractionDetails = $scope.SavedProjectSearch._InteractionDetails.concat(response.data._InteractionDetails);
    //            $scope.SavedProjectSearch.Search_ID = response.data.Search_ID;
    //            $scope.SavedProjectSearch.pageno = response.data.pageno;
    //            setTimeout(function () {
    //                dom_pxvalue();
    //            }, 500);
    //        }
    //        $("body").removeClass("bottomloader");
    //    });
    //}

    function SearchPageListingBuyers(pageno, PageSize, sort, ListingStatusID, Mode, OldSearchID) {
        if (Mode == undefined) {
            Mode = "";
            OldSearchID = "0";
        }
        if (sort == "0") {
            sort = "";
        }
        var ListingCategoryID = "7";
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/SearchPageListingBuyers?ListingCategoryID=" + ListingCategoryID + "&pageno=" + pageno + "&PageSize=" + PageSize + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.ListBuyers = Data.table;
            $scope.Projects = Data.table1;
            $scope.Amenities = Data.table2;

            $("body").removeClass("bottomloader");
        });
    }
    $scope.GetBuyersDetail = function () {
        $scope.SingleBuyer = this.x;
        var lat = $scope.SingleBuyer.lat;
        var lng = $scope.SingleBuyer.lng;
        var radius = $scope.SingleBuyer.radius;
        radius = parseInt(radius) * 1000;
        initializeMapRadius(lat, lng, radius, "BuyerMap");
    }

    $(document).on("click", ".SetProjVal", function () {
        var Mode = $(this).attr("Mode");
        if (Mode == "Buy") {
            $(".ForProjBuySeeAll").removeClass("hide");
            $(".ForProjRentSeeAll").addClass("hide");
        }
        else if (Mode == "Rent") {
            $(".ForProjBuySeeAll").addClass("hide");
            $(".ForProjRentSeeAll").removeClass("hide");
        }
    });

    $(document).on("change", ".ProjConfigVal", function () {
        var Project_id = $(".SeachProjectBuyList").attr("Project_id");
        var Config = "";
        $(".ProjConfigVal:checked").each(function () {
            if (Config == "") {
                Config = $(this).attr("housingunit_configid");
            }
            else {
                Config = Config + "," + $(this).attr("housingunit_configid");
            }
        })
        filterparameter = [];
        parameter1 = [];
        parameter2 = [];
        if (Project_id != "") {
            Pushfiltervalues(30, Project_id, '');
        }
        if (Config != "") {
            Pushfiltervalues(59, Config, '');
        }
        Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "2");

        ProjectBuyListing("1", "5", "", "4", "", "0");
    });
    $("#SeeAllProjBuyRentList").scroll(function () {
        if (!$(".ForProjBuySeeAll").hasClass("hide")) {
            var ele = $(".ForProjBuySeeAll").find(".ViewModify").last();
            if (ele.length > 0) {
                var pos = $(ele)[0].getBoundingClientRect();

                if (parseFloat(pos.top) <= $("#SeeAllProjBuyRentList").height()) {
                    $("body").addClass("bottomloader");
                    var PageNo = $scope.ProjectBuySearch.pageno;
                    var Search_ID = $scope.ProjectBuySearch.Search_ID;
                    PageNo = parseInt(PageNo) + 1;

                    if (refreshsuggested == 0) {
                        refreshsuggested = 1;
                        ProjectBuyListing(PageNo, "5", "", "4", "SearchAgain", Search_ID, "", "")
                    }
                    $("body").addClass("bottomloader");
                }
                $("body").addClass("bottomloader");
            }
        }
        if ($(".ForProjBuySeeAll").hasClass("hide")) {
            var ele = $(".ForProjRentSeeAll").find(".ViewModify").last();
            if (ele.length > 0) {
                var pos = $(ele)[0].getBoundingClientRect();

                if (parseFloat(pos.top) <= $("#SeeAllProjBuyRentList").height()) {
                    $("body").addClass("bottomloader");
                    var PageNo = $scope.ProjectRentSearch.pageno;
                    var Search_ID = $scope.ProjectRentSearch.Search_ID;
                    PageNo = parseInt(PageNo) + 1;

                    if (refreshsuggested == 0) {
                        refreshsuggested = 1;
                        ProjectRentListing(PageNo, "5", "", "4", "SearchAgain", Search_ID)
                    }
                    $("body").addClass("bottomloader");
                }
                $("body").addClass("bottomloader");
            }
        }
    })

    function ProjectBuyListing(pageno, PageSize, sort, ListingStatusID, Mode, OldSearchID, From, Developer_Id, Locality_Id, ProjectSubTypeID) {
        if (Mode == undefined) {
            Mode = "";
            OldSearchID = "0";
        }
        if (sort == "0") {
            sort = "";
        }
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/SearchPageBuyListing?pageno=" + pageno + "&PageSize=" + PageSize + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            $(".FirstLoadShowHide").removeClass("hide");
            refreshsuggested = 0;
            if (pageno == "1") {
                $scope.ProjectBuySearch = response.data;
                $scope.ProjectBuySearch.Search_ID = response.data.Search_ID;
                $scope.ProjectBuySearch.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            else {
                $scope.ProjectBuySearch._Propertysearch_page = $scope.ProjectBuySearch._Propertysearch_page.concat(response.data._Propertysearch_page);
                $scope.ProjectBuySearch.Search_ID = response.data.Search_ID;
                $scope.ProjectBuySearch.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            $scope.OH_get_search_project_List_count(MyFeedChannelID, $scope.ProjectBuySearch.Search_ID, sort, "ProjectBuySearch");
            $("body").removeClass("bottomloader");
            if (From == "Scroll") {
                filterparameter = [];
                parameter1 = [];
                parameter2 = [];
                if (Developer_Id != "" && Developer_Id != undefined) {
                    Pushfiltervalues(31, Developer_Id, '');
                }
                Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "2");
                MoreProjectListDev("1", "5", "", "", "0", "Similar", Locality_Id, ProjectSubTypeID);
            }
        });
    }
    $(document).on("change", ".ProjConfigValRent", function () {
        var Project_id = $(".SeachProjectRentList").attr("Project_id");
        var Config = "";
        $(".ProjConfigValRent:checked").each(function () {
            if (Config == "") {
                Config = $(this).attr("housingunit_configid");
            }
            else {
                Config = Config + "," + $(this).attr("housingunit_configid");
            }
        })
        filterparameter = [];
        parameter1 = [];
        parameter2 = [];
        if (Project_id != "") {
            Pushfiltervalues(30, Project_id, '');
        }
        if (Config != "") {
            Pushfiltervalues(59, Config, '');
        }
        Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "3");

        ProjectRentListing("1", "5", "", "4", "", "0");
    });
    $(document).on("click", ".SeachProjectRentList", function () {
        var Project_id = $(this).attr("Project_id");
        var Config = "";
        $(".ProjConfigValRent:checked").each(function () {
            if (Config == "") {
                Config = $(this).attr("housingunit_configid");
            }
            else {
                Config = Config + "," + $(this).attr("housingunit_configid");
            }
        })
        filterparameter = [];
        parameter1 = [];
        parameter2 = [];
        if (Project_id != "") {
            Pushfiltervalues(30, Project_id, '');
        }
        if (Config != "") {
            Pushfiltervalues(59, Config, '');
        }
        Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "3");

        ProjectRentListing("1", "5", "", "4", "", "0");
    });
    function ProjectRentListing(pageno, PageSize, sort, ListingStatusID, Mode, OldSearchID) {
        if (Mode == undefined) {
            Mode = "";
            OldSearchID = "0";
        }
        if (sort == "0") {
            sort = "";
        }
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/SearchPageRentListing?pageno=" + pageno + "&PageSize=" + PageSize + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (pageno == "1") {
                $scope.ProjectRentSearch = response.data;
                $scope.ProjectRentSearch.Search_ID = response.data.Search_ID;
                $scope.ProjectRentSearch.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            else {
                $scope.ProjectRentSearch._Propertysearch_page = $scope.ProjectRentSearch._Propertysearch_page.concat(response.data._Propertysearch_page);
                $scope.ProjectRentSearch.Search_ID = response.data.Search_ID;
                $scope.ProjectRentSearch.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            $scope.Show_rent_Listing_count($scope.ProjectRentSearch.Search_ID, ListingStatusID, sort, "0", MyFeedChannelID, "ProjectRentSearch");
            $("body").removeClass("bottomloader");
        });
    }
    $("#SeeAllProjByDev").scroll(function () {
        var ele = $(".SeeallByDevDiv").find(".ViewModify").last();
        if (ele.length > 0) {
            var pos = $(ele)[0].getBoundingClientRect();

            if (parseFloat(pos.top) <= $("#SeeAllProjByDev").height()) {
                $("body").addClass("bottomloader");
                var PageNo = $scope.MoreDevProj.pageno;
                var Search_ID = $scope.MoreDevProj.Search_ID;
                PageNo = parseInt(PageNo) + 1;

                if (refreshsuggested == 0) {
                    refreshsuggested = 1;
                    MoreProjectListDev(PageNo, "5", "", "SearchAgain", Search_ID);
                }
                $("body").addClass("bottomloader");
            }
            $("body").addClass("bottomloader");
        }

    })

    //function myscroll() {
    $("#SeeAllSimilarProj").scroll(function () {
        var ele = $(".SeeAllSimilar").find(".ViewModify").last();
        if (ele.length > 0) {
            var pos = $(ele)[0].getBoundingClientRect();

            if (parseFloat(pos.top) <= $("#SeeAllSimilarProj").height()) {
                $("body").addClass("bottomloader");
                var PageNo = $scope.SimilarProj.pageno;
                var Search_ID = $scope.SimilarProj.Search_ID;
                PageNo = parseInt(PageNo) + 1;

                if (refreshsuggested == 0) {
                    refreshsuggested = 1;
                    SimilarProjectList(PageNo, "5", "", "SearchAgain", Search_ID);
                }
                $("body").addClass("bottomloader");
            }
            $("body").addClass("bottomloader");
        }

    })
    //}

    function MoreProjectListDev(pageno, PageSize, sort, Mode, OldSearchID, From, LocalityID, ProjectSubTypeID) {
        if (Mode == undefined) {
            OldSearchID = "0";
            Mode = "";
        }
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/MoreProjectListDev?pageno=" + pageno + "&PageSize=" + PageSize + "&sort=" + sort + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (pageno == "1") {
                $scope.MoreDevProj = response.data;
                $scope.MoreDevProj.Search_ID = response.data.Search_ID;
                $scope.MoreDevProj.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            else {
                $scope.MoreDevProj._PropertyDetail = $scope.MoreDevProj._PropertyDetail.concat(response.data._PropertyDetail);
                $scope.MoreDevProj.Search_ID = response.data.Search_ID;
                $scope.MoreDevProj.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            $scope.OH_get_search_project_List_count(MyFeedChannelID, $scope.MoreDevProj.Search_ID, sort, "MoreDevProj");

            if (From == "Similar") {
                filterparameter = [];
                parameter1 = [];
                parameter2 = [];
                if (LocalityID != "" && LocalityID != undefined) {
                    Pushfiltervalues(3, LocalityID, '');
                }
                if (ProjectSubTypeID != "" && ProjectSubTypeID != undefined) {
                    Pushfiltervalues(14, ProjectSubTypeID, '');
                }
                Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "2");
                SimilarProjectList("1", "5", "", "", "0", "SaleProp", LocalityID, ProjectSubTypeID);
            }
            $("body").removeClass("bottomloader");
        });
    }
    function SimilarProjectList(pageno, PageSize, sort, Mode, OldSearchID, From, LocalityID, ProjectSubTypeID) {
        if (Mode == undefined) {
            OldSearchID = "0";
            Mode = "";
        }
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/MoreProjectListDev?pageno=" + pageno + "&PageSize=" + PageSize + "&sort=" + sort + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (pageno == "1") {
                $scope.SimilarProj = response.data;
                $scope.SimilarProj.Search_ID = response.data.Search_ID;
                $scope.SimilarProj.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            else {
                $scope.SimilarProj._PropertyDetail = $scope.SimilarProj._PropertyDetail.concat(response.data._PropertyDetail);
                $scope.SimilarProj.Search_ID = response.data.Search_ID;
                $scope.SimilarProj.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            $scope.OH_get_search_project_List_count(MyFeedChannelID, $scope.SimilarProj.Search_ID, sort, "SimilarProj");
            $("body").removeClass("bottomloader");
            if (From == "SaleProp") {
                filterparameter = [];
                parameter1 = [];
                parameter2 = [];
                if (LocalityID != "" && LocalityID != undefined) {
                    Pushfiltervalues(3, LocalityID, '');
                }
                if (ProjectSubTypeID != "" && ProjectSubTypeID != undefined) {
                    Pushfiltervalues(14, ProjectSubTypeID, '');
                }
                Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "2");
                SalePropertiesListing("1", "5", "", "4", "", "0");
            }
        });
    }

    function SalePropertiesListing(pageno, PageSize, sort, ListingStatusID, Mode, OldSearchID, From) {
        if (Mode == undefined) {
            Mode = "";
            OldSearchID = "0";
        }
        if (sort == "0") {
            sort = "";
        }
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/SearchPageBuyListing?pageno=" + pageno + "&PageSize=" + PageSize + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (pageno == "1") {
                $scope.SalePropList = response.data;
                $scope.SalePropList.Search_ID = response.data.Search_ID;
                $scope.SalePropList.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            else {
                $scope.SalePropList._Propertysearch_page = $scope.SalePropList._Propertysearch_page.concat(response.data._Propertysearch_page);
                $scope.SalePropList.Search_ID = response.data.Search_ID;
                $scope.SalePropList.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            $scope.OH_get_search_project_List_count(MyFeedChannelID, $scope.SalePropList.Search_ID, sort, "SalePropList");
            if (From == "SingleProp") {
                filterparameter = [];
                parameter1 = [];
                parameter2 = [];
                var FeedChannelID = $("#singleproperty").attr("ContactFeedChannelID");
                if (FeedChannelID != "" && FeedChannelID != undefined) {
                    Pushfiltervalues(44, FeedChannelID, '');
                }
                Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "2");
                MorePropertiesListing("1", "5", "", "4", "", "0");
            }
        });
    }
    function MorePropertiesListing(pageno, PageSize, sort, ListingStatusID, Mode, OldSearchID) {
        if (Mode == undefined) {
            Mode = "";
            OldSearchID = "0";
        }
        if (sort == "0") {
            sort = "";
        }
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/SearchPageBuyListing?pageno=" + pageno + "&PageSize=" + PageSize + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (pageno == "1") {
                $scope.MorePropList = response.data;
                $scope.MorePropList.Search_ID = response.data.Search_ID;
                $scope.MorePropList.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            else {
                $scope.MorePropList._Propertysearch_page = $scope.MorePropList._Propertysearch_page.concat(response.data._Propertysearch_page);
                $scope.MorePropList.Search_ID = response.data.Search_ID;
                $scope.MorePropList.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            $scope.OH_get_search_project_List_count(MyFeedChannelID, $scope.MorePropList.Search_ID, sort, "MorePropList");

        });
    }
    $(document).on("click", ".SearchPropRentList", function () {

        var FeedChannelID = $("#singleproperty").attr("FeedChannelID");
        var LocalityID = $("#singleproperty").attr("LocalityID");
        var PropertySubType = $("#singleproperty").attr("PropertySubType");
        filterparameter = [];
        parameter1 = [];
        parameter2 = [];
        if (LocalityID != "" && LocalityID != undefined) {
            Pushfiltervalues(3, LocalityID, '');
        }
        if (PropertySubType != "" && PropertySubType != undefined) {
            Pushfiltervalues(14, PropertySubType, '');
        }
        Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "3");

        PropertyRentListing("1", "5", "", "4", "", "0");
    });
    function PropertyRentListing(pageno, PageSize, sort, ListingStatusID, Mode, OldSearchID) {
        if (Mode == undefined) {
            Mode = "";
            OldSearchID = "0";
        }
        if (sort == "0") {
            sort = "";
        }
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/SearchPageRentListing?pageno=" + pageno + "&PageSize=" + PageSize + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (pageno == "1") {
                $scope.PropRentSearch = response.data;
                $scope.PropRentSearch.Search_ID = response.data.Search_ID;
                $scope.PropRentSearch.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            else {
                $scope.PropRentSearch._Propertysearch_page = $scope.PropRentSearch._Propertysearch_page.concat(response.data._Propertysearch_page);
                $scope.PropRentSearch.Search_ID = response.data.Search_ID;
                $scope.PropRentSearch.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            $scope.Show_rent_Listing_count($scope.PropRentSearch.Search_ID, ListingStatusID, sort, "0", MyFeedChannelID, "PropRentSearch");
            $("body").removeClass("bottomloader");
        });
    }
    $("#SeeAllSaleProp").scroll(function () {
        var ele = $(".SeeAllSalePropDiv").find(".ViewModify").last();
        if (ele.length > 0) {
            var pos = $(ele)[0].getBoundingClientRect();

            if (parseFloat(pos.top) <= $("#SeeAllSaleProp").height()) {
                $("body").addClass("bottomloader");
                var PageNo = $scope.SalePropList.pageno;
                var Search_ID = $scope.SalePropList.Search_ID;
                PageNo = parseInt(PageNo) + 1;

                if (refreshsuggested == 0) {
                    refreshsuggested = 1;
                    SalePropertiesListing(PageNo, "5", "", "4", "SearchAgain", Search_ID)
                }
                $("body").addClass("bottomloader");
            }
            $("body").addClass("bottomloader");
        }

    })
    $(document).on("click", ".OpenProjPageSingle", function () {
        var Project_ID = $(this).attr("Project_ID");
        if (Project_ID != "" && Project_ID != "0" && Project_ID != undefined) {
            $("#SingleProjectPage").modal("open");
            SingleProjectPage(Project_ID);
        }
    });
    var ProjectIds = [];
    $(document).on("click", ".SearchMoreProj", function (e) {
        //if (ProjectIds.length == 0) {
        //    var ProjectID = $("#SingleProjectPage").attr("Project_id");
        //    ProjectIds.push(ProjectID);
        //}
        var Project_id = $(this).attr("Project_id");
        //ProjectIds.push(Project_id);
        //var AllProjectIDs = ProjectIds.join(",");
        //$("#SingleProjectPage").attr("AllProjectIDs", AllProjectIDs);
        //var MainProjectID = $("#SingleProjectPage").attr("AllProjectIDs");
        //var ProjectIDToBeUsed = MainProjectID.split(",");
        //ProjectIDToBeUsed = ProjectIDToBeUsed[ProjectIDToBeUsed.length - 1];
        //SingleProjectPage(ProjectIDToBeUsed);
        $("#gravine_browser").modal("open");
        $("iframe[name=gravine_browser]").attr("src", "/workplace/RealState?ProjectID=" + Project_id + "&From=ProjectPage&ListingCategoryID=0");
        $("body").css("overflow", "hidden");
        document.getElementById('gravine_browser_iframe').onload = function () {
            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".SingleProjectPageBack");
            $(backtohomefromiframe).click(function () {
                $("body").css("overflow", "scroll");
                $("#gravine_browser_iframe").html("");
                $(".pageloader").removeClass("showloader");
                $('#gravine_browser').modal("close");
                $("iframe[name=gravine_browser]").attr("src", "");
            });
        };
    });
    $scope.NextProperty = function () {
        var Data = this.x;
        var PropertyID = Data.PropertyID;
        var SaleListingID = Data.SaleListingID;
        var FeedID = Data.FeedID;
        var ListingID = Data.ListingID;
        var FeedChannelID = Data.FeedChannelID;
        $("#gravine_browser").modal("open");
        $("iframe[name=gravine_browser]").attr("src", "/workplace/RealState?PropertyID=" + PropertyID + "&FeedChannelID=" + FeedChannelID + "&SaleListingID=" + SaleListingID + "&FeedID=" + FeedID + "&ListingID=" + ListingID + "&From=BuyPropertyPage");
        $("body").css("overflow", "hidden");
        document.getElementById('gravine_browser_iframe').onload = function () {
            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".SinglePropertyPageBack");
            $(backtohomefromiframe).click(function () {
                $("body").css("overflow", "scroll");
                $("#gravine_browser_iframe").html("");
                $(".pageloader").removeClass("showloader");
                $('#gravine_browser').modal("close");
                $("iframe[name=gravine_browser]").attr("src", "");
            });
        };
    }
    $(document).on("click", ".ContinueByTrueCaller", function () {
        var val = TrueCallerCheck();
    })
    var SecondPartCount = 0;
    $(document).on("click", ".SingleProjectPageBack", function () {
        var val = TrueCallerCheck();
        if (val) {
            $("#SingleProjectPage").modal("close");
            SecondPartCount = 1;
            LoadSecondPartial();

            //if (ProjectIds.length > 0) {
            //    var Project_id = $("#SingleProjectPage").attr("Project_id");
            //    ProjectIds.pop(Project_id);
            //    var ProjectIDToBeUsed = ProjectIds[ProjectIds.length - 1];
            //    if (ProjectIds.length == 1) {
            //        ProjectIds = [];
            //    }
            //    SingleProjectPage(ProjectIDToBeUsed);
            //}
            //else {
            //    $("#SingleProjectPage").modal("close");
            //}
        }

    });

    var Name = "";
    function SingleProjectPage(Project_id) {
        $(".OfferShowHide").addClass("hide");
        $http.get("/workplace/SingleProjectPage?Project_id=" + Project_id).then(function mySuccess(response) {
            $scope.Proj = response.data;

            if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
                if (urlParam("NoOTP") != "1") {
                    setTimeout(function () {
                        $("#Model_Welcome").modal("open");
                    }, 100);

                    //$(".LoginClose").addClass("hide");
                    //return false;
                }
                else {
                    setTimeout(function () {
                        $("#Model_Welcome").modal("open");
                    }, 20000);
                }
            }
            if ($scope.Proj._PropertyDetail1[0].Project_id == 0) {
                $("#SingleProjectPage").modal("close");
                return false;
            }
            var obj = $scope.Proj._ProjectImg.filter(x => x.KnowledgeBaseArticleClassID == "17");
            if (obj.length > 0) {
                $scope.ProjBannerImage = obj[0].Full_File_Path;
            }
            $scope.ProjectName = $scope.Proj._PropertyDetail1[0].Name;
            ProjectPagePhotos($scope.Proj._PropertyDetail1[0].Project_id);
            ProjectPageVedios($scope.Proj._PropertyDetail1[0].Project_id);
            OH_get_Buildings_Details($scope.Proj._PropertyDetail1[0].Project_id, "");
            //BuildingsView($scope.Proj._PropertyDetail1[0].Project_id, $scope.Proj._PropertyDetail1[0].ReraID);
            //Configuration($scope.Proj._PropertyDetail1[0].Project_id, $scope.Proj._PropertyDetail1[0].ReraID);
            $scope.ConfigFilter = "";
            OH_get_project_configuration($scope.Proj._PropertyDetail1[0].Project_id, $scope.Proj._PropertyDetail1[0].ReraID);
            crm_feed_Get_FeedChannel_Details($scope.Proj._PropertyDetail1[0].FeedChannelID);
            Name = $scope.Proj._PropertyDetail1[0].Name;
            var Lattitude = $scope.Proj._PropertyDetail1[0].Lattitude;
            var Longitude = $scope.Proj._PropertyDetail1[0].Longitude;
            if (Lattitude != "" && Lattitude != null) {
                //$(".ShareLocation").attr("href", "intent://ShareToAnother&https://maps.google.com/?q=" + Lattitude + "," + Longitude + "#Intent;scheme=https;");

                setTimeout(function () {
                    initializeMap(Lattitude, Longitude);
                    matcarousel($("#SiteLayout2DPhotoslide"));

                }, 1000);
            }
            setTimeout(function () {
                dom_pxvalue();
            }, 500);
            if (urlParam("NewFrom") == "Like") {
                var FeedID = $scope.Proj._PropertyDetail1[0].FeedID;
                crm_Insert_Feed_Likes(FeedID);
                $(".listLikeinteraction").find(".reactioninput").prop("checked", true).attr("checked", "checked");
            }
            $("#SingleProjectPage").scrollTop(0);
            PageScrollFeed = 0;
            OnLoadProjStories($scope.Proj._PropertyDetail1[0].FeedChannelID);
            //OnLoadProjStories("25");
            $scope.GetProjectOffers($scope.Proj._PropertyDetail1[0].Project_id, "2", "1");
            $scope.OH_Insert_Projects_QuesAns("Get", $scope.Proj._PropertyDetail1[0].Project_id, "0", "", "", "0");
            $scope.OH_Insert_Bank_Approvals("Get", $scope.Proj._PropertyDetail1[0].Project_id, "", "", "", "", "", "");
            //google.load("visualization", "1", { packages: ["corechart"] });
            GetPieChartData($scope.Proj._PropertyDetail1[0].Project_id);
            if (SecondPartCount == 0) {
                LoadSecondPartial();
                SecondPartCount = 1;
            }
        });
    }
    $scope.GetProjectOffers = function (CustomInt3, CustomInt2, PageID) {
        $http.get("/workplace/GetProjectOffers?CustomInt3=" + CustomInt3 + "&CustomInt2=" + CustomInt2 + "&PageID=" + PageID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.data.ActionResult.result).table;
            if (obj.length > 0) {
                $(".OfferShowHide").removeClass("hide");
            }
        });
    }

    var PRefreshVideo = 0;
    $(document).on("click", ".GetAllVideos", function () {
        var FeedChannelID = $(this).attr("FeedChannelID");
        $("#ProjectVideos").attr("FeedChannelID", FeedChannelID);
        PRefreshVideo = 0;
        GetAllVideos(FeedChannelID, "1");
    });
    function GetAllVideos(FeedChannelID, PageNo) {
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllFeeds",
            data: { FeedChannelID: FeedChannelID, ObjectTypeID: "6", SearchString: "", ContactID: "", FeedBy: "", PageNo: PageNo, SearchID: "0", FeedID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0" },
            async: true,
            success: function (response) {
                if (PageNo == "1") {
                    $("#ProjectVideos").html(response);
                }
                else {
                    if (response.trim() != "") {
                        PRefreshVideo = 0;
                        $("#ProjectVideos").append(response);
                    }
                }
            }
        });
    }
    $("#Project_Videos").scroll(function () {
        if (PRefreshVideo == 0) {
            var ele = $("#ProjectVideos").find(".mypost").last();

            if (ele.length > 0) {
                var pos = $(ele)[0].getBoundingClientRect();

                if (parseFloat(pos.top) <= $("#Project_Videos").height()) {
                    var inputlength = $("#ProjectVideos").find(".SearchID").length;
                    var SearchID = $("#ProjectVideos").find(".SearchID")[inputlength - 1];
                    SearchID = $(SearchID).val();
                    var pageno = $("#ProjectVideos").find(".PageNo")[inputlength - 1];
                    pageno = $(pageno).val();
                    pageno = parseInt(pageno) + 1;


                    PRefreshVideo = 1;
                    var FeedChannelID = $("#ProjectVideos").attr("FeedChannelID");
                    GetAllVideos(FeedChannelID, pageno);

                    $("body").removeClass("bottomloader");
                }
                $("body").removeClass("bottomloader");
            }
        }
    })



    function GetPieChartData(project_id) {
        $http.get("/workplace/GetPieChartData?project_id=" + project_id).then(function mySuccess(response) {
            $scope.ProjPriceChart = response.data;
            //StateCityChart($scope.ProjPriceChart);
            var xValues = [];
            var yValues = [];
            $.each($scope.ProjPriceChart, function (i) {
                xValues.push($scope.ProjPriceChart[i].Name);
                yValues.push(parseFloat($scope.ProjPriceChart[i].Value));
            })
            var max_of_array = Math.max.apply(Math, yValues) + 1000;
            //var min_of_array = Math.min.apply(Math, yValues) - 1000;
            var min_of_array = 0;

            //xValues.join(",");
            //yValues.join(",");

            //var xValues = [50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150];
            //var yValues = [7, 8, 8, 9, 9, 9, 10, 11, 14, 14, 15];

            new Chart("chart_div", {
                type: "line",
                data: {
                    labels: xValues,
                    datasets: [{
                        fill: true,
                        lineTension: 0,
                        backgroundColor: "rgba(0,255,10,0.20)",
                        borderColor: "rgba(0,0,255,0.1)",
                        data: yValues
                    }]
                },
                options: {
                    legend: { display: false },
                    scales: {
                        yAxes: [{ ticks: { min: min_of_array, max: max_of_array } }],
                    }
                }
            });
        });
    }
    function StateCityChart(response) {

        var tdata = new google.visualization.DataTable();
        tdata.addColumn('string', 'Months');
        tdata.addColumn('number', 'Price');
        tdata.addColumn({ type: 'string', role: 'tooltip', 'p': { 'html': true } });
        for (var i = 0; i < response.length; i++) {
            var value = parseFloat(response[i].Value);
            tdata.addRow([response[i].Name, value, '<div style="width: 150px;height: 60px;padding-left: 10px;padding-top: 5px;">' + response[i].Name + '<br/><span style="color:#08419A;font-weight: 600;padding-top: 8px;"> Price: </span> ' + '₹ ' + value + ' p ' + '@proj[0].unit_name' + '</div>']);
        }
        var options = {
            // title: '@proj[0].Name',
            tooltip: { isHtml: true },
            width: 600,
            height: 300,
            isStacked: true,
            titleTextStyle: {
                color: '#08419A',
                fontSize: 16,
            },
            hAxis: {
                //title: 'Date',
                titleTextStyle: {
                    color: 'red',
                    fontName: 'Arial',
                    fontSize: 15
                }
            },
            vAxis: {
                title: '₹ ' + 'p ',
                //format: 'Rs #',
                //format:{format: 'currency'},
                titleTextStyle: {
                    color: '#08419A',
                    fontName: 'Arial',
                    fontSize: 15,
                }
            }
        };
        var chart = new google.visualization.LineChart(document.getElementById('chart_div'));
        chart.draw(tdata, options);
        //$("#Pricegraphpopup").show();
        //return false;
    };

    function OnLoadProjStories(FeedChannelID) {
        var ListingID = "0";
        GetStories = 1;
        var SelfStories = "0";
        var IgnoreHoursToKeepLive = "1";
        crm_get_Feed_StoriesProj(SelfStories, "1", "0", IgnoreHoursToKeepLive, FeedChannelID, "10", ListingID, "0");
        setTimeout(function run() {
            if (GetStories == 1) {
                setTimeout(run, 1000);
            }
            else {
                if ($scope.User_single_Stories != undefined) {

                    if ($scope.User_single_Stories.length > 0) {
                        basicModal($("#myuploadstoryslider_single"), "open");
                    }
                    else {
                        M.toast({ html: "No story available." }, 1000);
                        setTimeout(function () {
                            $("#toast-container").remove();
                        }, 1000)
                    }
                }
            }
        }, 1000);

    }
    function crm_get_Feed_StoriesProj(SelfStories, PageNo, SearchID, IgnoreHoursToKeepLive, FeedChannelID, PageSize, ListingID, ActivityID) {
        $http.get("/workplace/crm_get_Feed_Stories?SelfStories=" + SelfStories + "&PageNo=" + PageNo + "&SearchID=" + SearchID +
            "&IgnoreHoursToKeepLive=" + IgnoreHoursToKeepLive + "&FeedChannelID=" + FeedChannelID + "&PageSize=" + PageSize +
            "&ListingID=" + ListingID + "&ActivityID=" + ActivityID).then(function mySuccess(response) {
                GetStories = 0;
                $scope.User_single_Stories = $.parseJSON(response.data.ActionResult.result).table1;
                if ($scope.User_single_Stories != undefined) {
                    $scope.Stories_Single_SearchID = $.parseJSON(response.data.ActionResult.result).table2[0].searchid;
                }
                if ($scope.User_single_Stories != undefined) {

                    if ($scope.User_single_Stories.length > 0) {
                        setTimeout(function () {

                            $(".tabs").tabs();
                            dom_pxvalue();
                            screenlavel();
                        }, 700);
                    }
                }

            });
    }
    $scope.HighLightDetail = function () {
        //var highlights = this.Proj._PropertyDetail1[0].highlights;
        //var Name = this.Proj._PropertyDetail1[0].Name;
        $("#PopupProjHighlights").modal("open");
    }
    $scope.DescDetail = function () {
        var Short_Desc = this.Proj._PropertyDetail1[0].Short_Desc;
        var description = this.Proj._PropertyDetail1[0].description;
        var Data = Short_Desc + description;
        showpopdiv(Data);
    }
    $scope.SingleProjectOpen = function () {
        var Data = this.x;
        SingleProjectPage(Data.project_id);
        var FeedChannelID = $("#user_FeedChannelID").val();
        Homes_Insert_Feed_Views(this.x.feedid, FeedChannelID);
    }
    $scope.OtherCharges = function () {
        var va = this.SingleProp;
        var area = "";
        if (va.PreferredEditWizard == "Sale Flat/Apartment Wizard") {
            area = va.FlatSaleableArea;
        }
        else {
            area = va.SaleableLandArea;
        }
        Propertyothercharges("4", va.TaxGroupID, va.CityID, va.LocalityID, va.ListingStartDateTime, va.PropertyStatusID, va.Project_Config_ID, area, va.ExpectedLandAmount, va.ExpectedConstructionAmount);
    }
    function Propertyothercharges(Area_Unit, TaxGroupID, CityID, LocalityID, CalcDate, Property_Status, ProjectConfig_ID, Area, LandAmount, ConstructionAmount) {
        if (Property_Status == null) {
            Property_Status = "0";
        }
        $http.get("/workplace/Propertyothercharges?Currency=`&Area_Unit=" + Area_Unit + "&TaxGroupID=" + TaxGroupID + "&CityID=" + CityID + "&LocalityID=" + LocalityID + "&CalcDate=" + CalcDate + "&Property_Status=" + Property_Status + "&ProjectConfig_ID=" + ProjectConfig_ID + "&Area=" + Area + "&LandAmount=" + LandAmount + "&ConstructionAmount=" + ConstructionAmount).then(function mySuccess(response) {
            $scope.OtherChargesSingle = response.data;
        });
    }

    function Insert_feed_objectsRealState(FeedID, FeedObjectFilePath, ListingID) {
        $http.get("/workplace/Insert_feed_objectsRealState?FeedID=" + FeedID + "&FeedObjectFilePath=" + FeedObjectFilePath + "&ListingID=" + ListingID).then(function mySuccess(response) {
        });
    }
    $(document).on("click", ".DrpDown", function () {
        $("#pricetype").formSelect();
        $("#priceflexibility").formSelect();
    });
    function priceminmaxcalc(ValueRange, pricetype, felexibility) {
        $.ajax({
            type: "Post",
            url: "/workplace/Pricerange",
            data: { ValueRange: ValueRange, pricetype: pricetype, felexibility: felexibility },
            async: false,
            success: function (response) {
                if (response != null) {
                    Min_Price = response.CountMinprice;
                    Max_Price = response.CountMaxprice;
                } else {
                    Min_Price = "0";
                    Max_Price = "10000000000";
                }

            },
            error: function (response) {
            }
        });
    }
    function areaminmaxcalc(ValueRange, pricetype, felexibility) {
        $.ajax({
            type: "Post",
            url: "/workplace/Pricerange",
            data: { ValueRange: ValueRange, pricetype: pricetype, felexibility: felexibility },
            async: false,
            success: function (response) {
                if (response.CountMaxprice != '0') {
                    Min_Area = response.CountMinprice;
                    Max_Area = response.CountMaxprice;
                } else {
                    Min_Area = "0";
                    Max_Area = "20000";
                }
            },
            error: function (response) {
            }
        });
    }
    function Pushfiltervalues(filterid, param1, param2) {
        filterparameter.push(filterid);
        parameter1.push(param1);
        parameter2.push(param2);
    }

    function Updatefiltervalues(filterparameter, parameter1, parameter2, SearchID, searchidid, From) {
        if (searchidid == "" || searchidid == "0" || searchidid == 0 || searchidid == undefined) { searchidid = 2; }
        var CityID = $scope.FilterCityID;
        var LocalityID = $scope.Main_LocalityID;
        var DistanceInKm = $(".DistanceFilter:checked").attr("value");
        if (!CityID) {
            CityID = "0";
        }
        if (!LocalityID) {
            LocalityID = "0";
        }
        if (!DistanceInKm) {
            DistanceInKm = "0";
        }
        var postData = JSON.stringify({
            filterparameter: filterparameter, parameter1: parameter1, parameter2: parameter2, searchidid: searchidid, SearchID: SearchID,
            CityID: CityID, LocalityID: LocalityID, DistanceInKm: DistanceInKm
        });

        $.ajax({
            type: "POST",
            url: "/workplace/UpdateFilterparameter",
            data: postData,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            async: false,
            success: function (data) {
                if (From == "SearchID") {
                    $scope.Search_Listing.Search_ID = data;
                }
                else if (From == "AdvanceSearch") {
                    Getfilterparameterdetails(data, "1", "AdvanceSearch");
                }
            },

        });
    }
    function Homes_Insert_Feed_Views(FeedID, FeedChannelID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_Insert_Feed_Views",
            data: { FeedID: FeedID, FeedChannelID: FeedChannelID },
            async: true,
            success: function (response) {

            }
        })
    }
    $scope.GetMySinglePropDetail = function () {
        var PropertyID = this.x.PropertyID;
        var SaleListingID = this.x.SaleListingID;
        SingleSaleProperty(PropertyID, this.x.FeedID, this.x.ListingID, this.x.FeedChannelID, this.x.Lattitude, this.x.Longitude, SaleListingID);
        PageScrollListing = 0;
        $("#singleproperty").modal("open");
        var FeedChannelID = $("#user_FeedChannelID").val();
        Homes_Insert_Feed_Views(this.x.FeedID, FeedChannelID);
        $(".ForAdvertiserSinglePropShowHide").removeClass("hide");
        $(".ForUserSinglePropShowHide").addClass("hide");
        $(".GetResponseOnListing").attr("ListingID", this.x.ListingID);
    }

    $scope.GetSinglePropDetail = function () {
        if ($("#singleproperty").hasClass("open")) {

        }
        else {
            var ShowProjectSinglePage = this.x.ShowProjectSinglePage;
            if (ShowProjectSinglePage == "1") {
                var Project_id = this.x.Project_id;
                if (Project_id) {
                    $("#SingleProjectPage").modal("open");
                    SingleProjectPage(Project_id);
                }
            }
            else {
                var PropertyID = this.x.PropertyID;
                var SaleListingID = this.x.SaleListingID;
                SingleSaleProperty(PropertyID, this.x.FeedID, this.x.ListingID, this.x.FeedChannelID, this.x.Lattitude, this.x.Longitude, SaleListingID);
                PageScrollListing = 0;
                $("#singleproperty").modal("open");
                var FeedChannelID = $("#user_FeedChannelID").val();
                Homes_Insert_Feed_Views(this.x.FeedID, FeedChannelID);
                $(".ForAdvertiserSinglePropShowHide").addClass("hide");
                $(".ForUserSinglePropShowHide").removeClass("hide");
            }
        }
    }
    $scope.GetSinglePropDetailNew = function () {
        if ($("#singleproperty").hasClass("open")) {

        }
        else {
            var ShowProjectSinglePage = this.x.showprojectsinglepage;
            if (ShowProjectSinglePage == "1") {
                var Project_id = this.x.project_id;
                if (Project_id) {
                    $("#SingleProjectPage").modal("open");
                    SingleProjectPage(Project_id);
                }
            }
            else {
                var PropertyID = this.x.propertyid;
                var SaleListingID = this.x.salelistingid;
                SingleSaleProperty(PropertyID, this.x.feedid, this.x.listingid, this.x.feedchannelid, this.x.lattitude, this.x.longitude, SaleListingID);
                PageScrollListing = 0;
                $("#singleproperty").modal("open");
                var FeedChannelID = $("#user_FeedChannelID").val();
                Homes_Insert_Feed_Views(this.x.feedid, FeedChannelID);
                $(".ForAdvertiserSinglePropShowHide").addClass("hide");
                $(".ForUserSinglePropShowHide").removeClass("hide");
            }
        }
    }
    $("#singleproperty").scroll(function () {
        var LocalityID = $(this).attr("LocalityID");
        var PropertySubType = $(this).attr("PropertySubType");
        if (PageScrollListing == 0) {
            PageScrollListing = 1;
            filterparameter = [];
            parameter1 = [];
            parameter2 = [];
            if (LocalityID != "" && LocalityID != undefined) {
                Pushfiltervalues(3, LocalityID, '');
            }
            if (PropertySubType != "" && PropertySubType != undefined) {
                Pushfiltervalues(14, PropertySubType, '');
            }
            Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "2");
            SalePropertiesListing("1", "5", "", "4", "", "0", "SingleProp");
        }
    });
    $scope.GetSingleRent = function () {
        var Data = this.x;
        SingleRentProperty(Data.PropertyID, Data.FeedID, Data.ListingID, Data.FeedChannelID, Data.Lattitude, Data.Longitude, Data.RentListingID);
        $("#RentSinglePage").modal("open");
        $(".ForMyRentShowHide").addClass("hide");
        $(".ForAllRentShowHide").removeClass("hide");
        var FeedChannelID = $("#user_FeedChannelID").val();
        Homes_Insert_Feed_Views(this.x.FeedID, FeedChannelID);
    }
    $scope.MyListSingleRent = function () {
        var Data = this.x;
        SingleRentProperty(Data.PropertyID, Data.FeedID, Data.ListingID, Data.FeedChannelID, Data.Lattitude, Data.Longitude, Data.RentListingID);
        $("#RentSinglePage").modal("open");
        $(".ForMyRentShowHide").removeClass("hide");
        $(".ForAllRentShowHide").addClass("hide");
        $(".GetResponseRent").attr("ListingID", Data.ListingID);
        var FeedChannelID = $("#user_FeedChannelID").val();
        Homes_Insert_Feed_Views(this.x.FeedID, FeedChannelID);
    }
    function SingleRentProperty(PropertyID, FeedID, ListingID, FeedChannelID, Lattitude, Longitude, SaleListingID) {
        $http.get("/workplace/SingleRentProperty?Property_id=" + PropertyID + "&FeedID=" + FeedID + "&SaleListID=" + SaleListingID).then(function mySuccess(response) {
            $scope.SingleRentProp = response.data;
            $scope.AllAmount = [];
            $scope.SingleRentProp.FeedID = FeedID;
            $scope.SingleRentProp.ListingID = ListingID;
            $scope.SingleRentProp.FeedChannelID = FeedChannelID;
            $scope.SingleRentProp.ProjectAmenities = $scope.SingleRentProp.Amenities.filter(x => x.FeatureCategoryID == "1");
            $scope.SingleRentProp.InternalAmenities = $scope.SingleRentProp.Amenities.filter(x => x.FeatureCategoryID == "2");
            $scope.SingleRentProp.BuildingAmenities = $scope.SingleRentProp.Amenities.filter(x => x.FeatureCategoryID == "3");
            setTimeout(function () {
                $(".tabs.RentTabsRules").tabs();
                dom_pxvalue();
                matcarousel($('#ImagesRentSingle'));
                //$("#ImagesRentSingle").carousel({
                //    fullWidth: true,
                //    noWrap: true,
                //    indicators: true,
                //}, 1000);
            })
            if (Lattitude == "" || Lattitude == null) {
                Lattitude = $scope.SingleRentProp.Lattitude;
                Longitude = $scope.SingleRentProp.Longitude;
            }
            $(".ShareLocation").attr("href", "intent://ShareToAnother&https://maps.google.com/?q=" + Lattitude + "," + Longitude + "#Intent;scheme=https;");
            initializeMap(Lattitude, Longitude);

            var LocalityID = $scope.SingleRentProp.LocalityID;
            var PropertySubType = $scope.SingleRentProp.ProjectSubtype1;
            filterparameter = [];
            parameter1 = [];
            parameter2 = [];
            if (LocalityID != "" && LocalityID != undefined) {
                Pushfiltervalues(3, LocalityID, '');
            }
            if (PropertySubType != "" && PropertySubType != undefined) {
                Pushfiltervalues(14, PropertySubType, '');
            }
            Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "3");

            PropertyRentListing("1", "5", "", "4", "", "0");
        });
    }
    $scope.TotalRent = function () {
        var Data = this.x;
        var RentLayoutID = "0";
        $(".EntireRent:checked").each(function () {
            if (RentLayoutID == "0") {
                RentLayoutID = $(this).attr("RentLayoutID");
            }
            else {
                RentLayoutID = RentLayoutID + "," + $(this).attr("RentLayoutID");
            }
        })
        GetTotalAmount(Data.TransactionID, Data.RentStructureID, RentLayoutID);
    }
    $scope.TotalRentRoom = function () {
        var Data = this.y;
        var RentLayoutID = "0";
        $(".RoomRent:checked").each(function () {
            if (RentLayoutID == "0") {
                RentLayoutID = $(this).attr("RentLayoutID");
            }
            else {
                RentLayoutID = RentLayoutID + "," + $(this).attr("RentLayoutID");
            }
        })
        GetTotalAmount(Data.TransactionID, Data.RentStructureID, RentLayoutID);
    }
    $scope.TotalRentBed = function () {
        var Data = this.z;
        var RentLayoutID = "0";
        $(".BedRent:checked").each(function () {
            if (RentLayoutID == "0") {
                RentLayoutID = $(this).attr("RentLayoutID");
            }
            else {
                RentLayoutID = RentLayoutID + "," + $(this).attr("RentLayoutID");
            }
        })
        GetTotalAmount(Data.TransactionID, Data.RentStructureID, RentLayoutID);
    }
    function GetTotalAmount(TransactionID, RentStructureID, RentLayoutID) {
        $http.get("/workplace/GetTotalAmount?TransactionID=" + TransactionID + "&RentStructureID=" + RentStructureID + "&RentLayoutID=" + RentLayoutID).then(function mySuccess(response) {
            $scope.AllAmount = response.data;
            setTimeout(function () {
                $(".tabs.UtilityTabsRules").tabs();
            }, 1000);
        });
    }
    $scope.showAmenities = function () {
        $scope.ProjCatID = this.Pa.Features_catid;
        $scope.ProjCatName = this.Pa.Category_Name;
        $scope.AllAmenities = this.Proj._PropertyDetail1[0]._Features_Type;
        $scope.AllAmenitiesSub = this.Proj._PropertyDetail1[0]._Features_Subtype;
    }
    $scope.AmenitiesPopup = function () {
        $scope.SingleAmenities = this.SingleProp.Amenities;
        $scope.SingleAmenities.FeatureCate = "1";

    }
    $scope.InternalAmenitiesPopup = function () {
        $scope.SingleAmenities = this.SingleProp.Amenities;
        $scope.SingleAmenities.FeatureCate = "2";

    }
    $scope.BuildingAmenitiesPopup = function () {
        $scope.SingleAmenities = this.SingleProp.Amenities;
        $scope.SingleAmenities.FeatureCate = "3";

    }

    $scope.AmenitiesPopupRent = function () {
        $scope.SingleAmenities = this.SingleRentProp.Amenities;
        $scope.SingleAmenities.FeatureCate = "1";

    }
    $scope.InternalAmenitiesPopupRent = function () {
        $scope.SingleAmenities = this.SingleRentProp.Amenities;
        $scope.SingleAmenities.FeatureCate = "2";

    }
    $scope.BuildingAmenitiesPopupRent = function () {
        $scope.SingleAmenities = this.SingleRentProp.Amenities;
        $scope.SingleAmenities.FeatureCate = "3";

    }

    function GetListingRealState(ListingID) {
        $http.get("/workplace/GetListingRealState?ListingID=" + ListingID).then(function mySuccess(response) {
            $scope.ShareListDeatils = response.data._Listings;
            var PropertyID = $scope.ShareListDeatils.CustomInt1;
            var FeedID = $scope.ShareListDeatils.FeedID;
            var SaleListingID = $scope.ShareListDeatils.CustomNvarchar1;
            var FeedChannelID = $scope.ShareListDeatils.FeedChannelID;
            if (SaleListingID != null) {
                SingleSaleProperty(PropertyID, FeedID, ListingID, FeedChannelID, "", "", SaleListingID);
                PageScrollListing = 0;
                $("#singleproperty").modal("open");
            }
        });
    }
    $scope.PropertyCommercial_Data = function (PropertyID) {
        $http.get("/workplace/PropertyCommercial_Data?PropertyID=" + PropertyID).then(function mySuccess(response) {
            var CapObj = $.parseJSON(response.data.ActionResult.result[0]);
            var LeasedObj = $.parseJSON(response.data.ActionResult.result[1]);
            var LocObj = $.parseJSON(response.data.ActionResult.result[2]);
            $scope.FloorWiseData = $.parseJSON(response.data.ActionResult.result[3]);
            if (CapObj.length > 0) {
                $scope.CapacityData = CapObj[0];
            }
            if (LeasedObj.length > 0) {
                $scope.LeasedData = LeasedObj[0];
            }
            if (LocObj) {
                if (LocObj.table.length > 0) {
                    $scope.LocationHubData = LocObj.table[0];
                }
                if (LocObj.table1.length > 0) {
                    $scope.SuitableForData = LocObj.table1[0].column1;
                }
                if (LocObj.table2.length > 0) {
                    $scope.LocationNearData = LocObj.table2[0].column1;
                }
            }
        });
    }
    function SingleSaleProperty(PropertyID, FeedID, ListingID, FeedChannelID, Lattitude, Longitude, SaleListingID) {
        $http.get("/workplace/SingleSalePropertyNew?Property_id=" + PropertyID + "&FeedID=" + FeedID + "&SaleListID=" + SaleListingID).then(function mySuccess(response) {
            $scope.SingleProp = response.data;
            $scope.PropertyID = PropertyID;
            if ($scope.SingleProp.PreferredEditWizard == "Sale Commercial Wizard") {
                $scope.PropertyCommercial_Data(PropertyID);
            }
            $scope.SingleProp.FeedID = FeedID;
            $scope.SingleProp.ListingID = ListingID;
            $scope.SingleProp.FeedChannelID = FeedChannelID;
            $scope.SingleProp.ProjectAmenities = $scope.SingleProp.Amenities.filter(x => x.FeatureCategoryID == "1");
            $scope.SingleProp.InternalAmenities = $scope.SingleProp.Amenities.filter(x => x.FeatureCategoryID == "2");
            $scope.SingleProp.BuildingAmenities = $scope.SingleProp.Amenities.filter(x => x.FeatureCategoryID == "3");
            setTimeout(function () {
                dom_pxvalue();
                matcarousel($("#SinglePageImageslider"));
            }, 1000)
            if (Lattitude == "" || Lattitude == null) {
                Lattitude = $scope.SingleProp.Lattitude;
                Longitude = $scope.SingleProp.Longitude;
            }
            $(".ShareLocation").attr("href", "intent://ShareToAnother&https://maps.google.com/?q=" + Lattitude + "," + Longitude + "#Intent;scheme=https;");
            initializeMap(Lattitude, Longitude);
        });
    }
    $scope.GetBuyersProfile = function () {
        $scope.BuyersDetails = this.x;
        var Data = $scope.BuyersDetails;
        var FeedChannelID = Data.feedchannelid;
        crm_feed_Get_FeedChannel_Details(FeedChannelID);
        filterparameter = [];
        parameter1 = [];
        parameter2 = [];
        var Projectstatus = "2,3"
        Pushfiltervalues(15, Projectstatus, "");
        Updatefiltervalues(filterparameter, parameter1, parameter2, "0");
        GetAdvertiseDetails("1", "10", "", "4", FeedChannelID);
    }
    $scope.GetAdvertiser = function () {
        $scope.ADDetails = this.x;
        var Data = $scope.ADDetails;
        var FeedChannelID = Data.feedchannelid;
        crm_feed_Get_FeedChannel_Details(FeedChannelID);
        filterparameter = [];
        parameter1 = [];
        parameter2 = [];
        var Projectstatus = "2,3"
        Pushfiltervalues(15, Projectstatus, "");
        Updatefiltervalues(filterparameter, parameter1, parameter2, "0");
        GetAdvertiseDetails("1", "10", "", "4", FeedChannelID);
    }
    $(document).on("click", ".GetResponseOnListing", function () {
        var ListingID = $(this).attr("ListingID");
        ListingIDResponsesRealState("0", ListingID);
    });
    function ListingIDResponsesRealState(ResponseByFeedChannelID, ListingID) {
        $http.get("/workplace/ListingIDResponsesRealState?ResponseByFeedChannelID=" + ResponseByFeedChannelID + "&ListingID=" + ListingID + "&ListingCategoryID=7").then(function mySuccess(response) {
            $scope.ResponseOnListing = response.data;
        });
    }
    $(document).on("click", ".GetResponseRent", function () {
        var ListingID = $(this).attr("ListingID");
        $(".UpdateResponseSingle").attr("From", "Rent");
        $("#StarredResponse").attr("From", "Rent");
        ListingIDResponsesRent("0", ListingID);
    });
    function ListingIDResponsesRent(ResponseByFeedChannelID, ListingID) {
        $http.get("/workplace/ListingIDResponsesRealState?ResponseByFeedChannelID=" + ResponseByFeedChannelID + "&ListingID=" + ListingID + "&ListingCategoryID=6").then(function mySuccess(response) {
            $scope.RentResponseOnListing = response.data;
        });
    }
    $(document).on("change", ".ListingsIResponded", function () {
        var value = $(this).attr("value");
        var FeedChannelID = $("#user_FeedChannelID").val();
        if (value == "Rent") {
            MyPResponsesRent(FeedChannelID, "0", "");
        }
        else {
            MyResponsesRealState(FeedChannelID, "0", "");
        }

    });
    function MyPResponsesRent(ResponseByFeedChannelID, ListingID, From) {
        $http.get("/workplace/ListingIDResponsesRealState?ResponseByFeedChannelID=" + ResponseByFeedChannelID + "&ListingID=" + ListingID + "&ListingCategoryID=6").then(function mySuccess(response) {
            $scope.MyRespRent = response.data;
            filterparameter = [];
            parameter1 = [];
            parameter2 = [];
            var ListingID = "";
            var x = $scope.MyRespRent;
            $.each(x, function (i) {
                if (ListingID == "") {
                    if (x[i].CustomNvarchar1 != null && x[i].CustomNvarchar1 != undefined && x[i].CustomNvarchar1 != "null") {
                        ListingID = x[i].CustomNvarchar1;
                    }
                }
                else {
                    if (x[i].CustomNvarchar1 != null && x[i].CustomNvarchar1 != undefined && x[i].CustomNvarchar1 != "null") {
                        ListingID = ListingID + "," + x[i].CustomNvarchar1;
                    }
                }
            });
            Pushfiltervalues(26, ListingID, '');
            Updatefiltervalues(filterparameter, parameter1, parameter2, "0")
            MyResponsesListingRent("1", "20", "", "4", "", "0");
            if (From == "Home") {
                SearchBrowseListing("0");
            }
        });
    }
    function MyResponsesListingRent(pageno, PageSize, sort, ListingStatusID, Mode, OldSearchID) {
        if (Mode == undefined) {
            Mode = "";
            OldSearchID = "0";
        }
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/SearchPageRentListing?pageno=" + pageno + "&PageSize=" + PageSize + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            $scope.MyResponsedRent = response.data;
            $scope.MyResponsedRent.Search_ID = response.data.Search_ID;
            setTimeout(function () {
                dom_pxvalue();
            }, 500);
        });
    }
    $(document).on("click", ".GetMyResponse", function () {
        var FeedChannelID = $("#user_FeedChannelID").val();
        MyResponsesRealState(FeedChannelID, "0", "");
    });
    function MyResponsesRealState(ResponseByFeedChannelID, ListingID, From) {
        $http.get("/workplace/ListingIDResponsesRealState?ResponseByFeedChannelID=" + ResponseByFeedChannelID + "&ListingID=" + ListingID + "&ListingCategoryID=7").then(function mySuccess(response) {
            $scope.MyRespRent = response.data;
            filterparameter = [];
            parameter1 = [];
            parameter2 = [];
            var ListingID = "";
            var x = $scope.MyRespRent;
            $.each(x, function (i) {
                if (ListingID == "") {
                    if (x[i].CustomNvarchar1 != null && x[i].CustomNvarchar1 != undefined && x[i].CustomNvarchar1 != "null") {
                        ListingID = x[i].CustomNvarchar1;
                    }
                }
                else {
                    if (x[i].CustomNvarchar1 != null && x[i].CustomNvarchar1 != undefined && x[i].CustomNvarchar1 != "null") {
                        ListingID = ListingID + "," + x[i].CustomNvarchar1;
                    }
                }
            });
            Pushfiltervalues(26, ListingID, '');
            Updatefiltervalues(filterparameter, parameter1, parameter2, "0")
            MyResponsesListing("1", "20", "", "4", "", "0", From);
        });
    }
    function MyResponsesListing(pageno, PageSize, sort, ListingStatusID, Mode, OldSearchID, From) {
        if (Mode == undefined) {
            Mode = "";
            OldSearchID = "0";
        }
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/SearchPageBuyListing?pageno=" + pageno + "&PageSize=" + PageSize + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            $scope.MyResponseOnListing = response.data;
            $scope.MyResponseOnListing.Search_ID = response.data.Search_ID;
            setTimeout(function () {
                dom_pxvalue();

                if (From == "MessageSent") {
                    var Data = $(".MessageHtmldiv").html();
                    var result = $compile(Data)($scope);
                    $("#TextMessage").val(result[0].outerHTML);
                }
            }, 500);
        });
    }
    $(document).on("click", ".GotoGroupPage", function () {

        var val = TrueCallerCheck();
        if (val) {
            var Project_id = $(this).attr("Project_id");
            crm_insert_application_Feed_groups(Project_id);
        }
    });
    function crm_insert_application_Feed_groups(ProjectID) {
        $http.get("/workplace/crm_insert_application_Feed_groups?ProjectID=" + ProjectID).then(function mySuccess(response) {
            $scope.GroupDetail = response.data;
            var FeedChannelID = $scope.GroupDetail;
            $("#gravine_browser").modal("open");
            $(".gravine_browser .load_address").text();
            $("iframe[name=gravine_browser]").attr("src", "/workplace/Feeds_UserGroup?FeedChannelID=" + FeedChannelID + "&ObjectTypeID=0&ParticipantTypeID=7&FeedTypeID=&SinglePage=");
            $("body").css("overflow", "hidden");
            $(".pageloader").removeClass("showloader");
            document.getElementById('gravine_browser_iframe').onload = function () {
                $("iframe[name=gravine_browser]").contents().find("#backtohomefromiframe").show();
                var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#backtohomefromiframe");


                $(backtohomefromiframe).click(function () {
                    $("#gravine_browser").modal("close");
                    $("#gravine_browser_iframe").html("");
                    $("body").css("overflow", "scroll");
                    $(".pageloader").removeClass("showloader");
                    $("iframe[name=gravine_browser]").attr("src", "");

                })
            };
        });
    }
    $(document).on("click", ".GoToOfferListing", function (e) {

        var val = TrueCallerCheck();
        if (val) {
            var ResponseStatusID = "43";//Checked Offer
            var ProjectID = $(this).attr("Project_id");
            var ResponseFeedChannelID = $("#user_FeedChannelID").val();
            //SaveProjectResponse("0", ProjectID, ResponseFeedChannelID, ResponseStatusID, "", "0", "", "");
            $.ajax({
                url: "/workplace/SaveProjectResponse",
                data: {
                    ResponseID: "0", ProjectID: ProjectID, ResponseFeedChannelID: ResponseFeedChannelID, ResponseStatusID: ResponseStatusID, ResponseText: "",
                    AssociateFeedChannelID: "0", ResponseChannelID: ""
                },
                success: function (Response) {
                }
            });
            $("#gravine_browser").modal("open");
            $(".gravine_browser .load_address").text();
            $("iframe[name=gravine_browser]").attr("src", "/workplace/OffersPage?ProjectID=" + ProjectID + "&From=RealState");
            $("body").css("overflow", "hidden");
            $(".pageloader").removeClass("showloader");
            document.getElementById('gravine_browser_iframe').onload = function () {
                var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".RealstateIframe");
                $(backtohomefromiframe).click(function () {
                    $("#gravine_browser").modal("close");
                    $("#gravine_browser_iframe").html("");
                    $("body").css("overflow", "scroll");
                    $(".pageloader").removeClass("showloader");
                    $("iframe[name=gravine_browser]").attr("src", "");
                })
            };
        }
    });
    $(document).on("click", ".OpenSpinPage", function (e) {
        var FeedChannelID = $(this).attr("FeedChannelID");
        SpinPage(FeedChannelID);
    });
    function SpinPage(FeedChannelID) {
        $('#gravine_browser').modal("open");
        $("iframe[name=gravine_browser]").attr("src", "/workplace/SpinVideos?FeedChannelID=" + FeedChannelID + "&From=RealState&backpage=" + window.location.href);
        $("body").css("overflow", "hidden");
        document.getElementById('gravine_browser_iframe').onload = function () {
            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".gobackPageIframe");
            $(backtohomefromiframe).click(function () {
                $("body").css("overflow", "scroll");
                $("#gravine_browser_iframe").html("");
                $(".pageloader").removeClass("showloader");
                $("#gravine_browser").modal("close");
                $("iframe[name=gravine_browser]").attr("src", "");
            });
        };
    }

    $(document).on("click", ".OpenSinglePageUser", function (e) {
        var FeedChannelID = $(this).attr("FeedChannelID");
        OpenSinglePageUser(FeedChannelID);
        e.stopImmediatePropagation();
    });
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
            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".gobackPageIframe");

            $(backtohomefromiframe).click(function () {
                $("body").css("overflow", "scroll");
                $("#gravine_browser_iframe").html("");
                $(".pageloader").removeClass("showloader");
                $("#gravine_browser").modal("close");

                $("iframe[name=gravine_browser]").attr("src", "");
            });
        };

    }
    $(document).on("click", ".OpenBuyerProfile", function (e) {
        var FeedChannelID = $(this).attr("FeedChannelID");
        OpenUserProfile(FeedChannelID);
    });
    function OpenUserProfile(FeedChannelID) {
        var Applicant_ID = GetApplicantID(FeedChannelID);
        $("#gravine_browser").modal("open");
        $("iframe[name=gravine_browser]").attr("src", "/workplace/User_Profile?Contact_ID=" + Applicant_ID + "&FeedChannelID=" + FeedChannelID + "&backpage=" + window.location.href.replace(/&/g, "!"));
        $("body").css("overflow", "hidden");
        document.getElementById('gravine_browser_iframe').onload = function () {
            $("iframe[name=gravine_browser]").contents().find("#backtohomefromiframe").show();
            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#backtohomefromiframe");

            $(backtohomefromiframe).click(function () {
                $("body").css("overflow", "scroll");
                $("#gravine_browser_iframe").html("");
                $(".pageloader").removeClass("showloader");
                $("#gravine_browser").modal("close");
                $("iframe[name=gravine_browser]").attr("src", "");
            });
        };

    }
    $(document).on("change", ".FollowMainButton", function (e) {
        var Follow = $(this).attr("Follow");
        var From = $(this).attr("From");
        if (Follow == "1") {
            Follow = "0";
        }
        else {
            Follow = "1";
        }
        if (From == "ProjectPage") {
            if (Follow == "1") {
                $(this).attr("Follow", "0");
            }
            else {
                $(this).attr("Follow", "1");
            }
        }
        var FeedChannelID = $(this).attr("FeedChannelID");
        Follow_Friend(FeedChannelID, Follow);
    });
    var SaleableArea = "";
    var LandArea = "";
    $scope.MakeOfferProp = function () {
        var Data = this.SingleProp;
        var LandAreaUnit = "";
        var ConstructionAreaUnit = "";
        var LandRate = "";
        var CoveredRate = "";
        var SaleListingID = "";
        var BidConsRate = "";
        var ExpectedLandAmount = "";
        var ExpectedConstructionAmount = "";
        if (Data.PreferredEditWizard == "Sale Flat/Apartment Wizard") {
            $(".LandShowhide").addClass("hide");
            SaleableArea = Data.FlatSaleableArea;
            //LandAreaUnit = Data.fLandAreaUnit
            ConstructionAreaUnit = Data.AreaUnit;
            //LandRate = Data.LandRate;
            CoveredRate = Data.FlatSaleAbleRate;
            BidConsRate = CoveredRate;
            //SaleListingID = Data.SaleListingID;
            //ExpectedLandAmount = Data.ExpectedLandAmount;
            ExpectedConstructionAmount = Data.ExpectedConstructionAmount;
        }
        else {
            $(".LandShowhide").removeClass("hide");
            LandArea = Data.SaleableLandArea;
            SaleableArea = Data.FlatSaleableArea;
            LandAreaUnit = Data.fLandAreaUnit
            ConstructionAreaUnit = Data.AreaUnit;
            LandRate = Data.LandRate;
            CoveredRate = Data.SaleAbleRate;
            //SaleListingID = Data.SaleListingID;
            ExpectedLandAmount = Data.ExpectedLandAmount;
            ExpectedConstructionAmount = Data.ExpectedConstructionAmount;
        }


        $(".GetLandarea").html(LandArea + " " + LandAreaUnit);
        $(".GetConstructionLandarea").html(SaleableArea + " " + ConstructionAreaUnit);
        $(".GetLandRate").html(LandRate);
        $(".GetConstructionRate").html(CoveredRate);
        $(".GetLandAmount").html(ExpectedLandAmount);
        $(".GetConstructionLandAmount").html(ExpectedConstructionAmount);
        $("#SendOffer").attr("ListingID", Data.ListingID);
        $("#SendOffer").attr("FeedChannelID", Data.FeedChannelID);
        $("#SendOffer").attr("PropertyTitle", Data.PropertyTitle);
        if (BidConsRate != "" && BidConsRate != undefined && BidConsRate != null) {
            BidConsRate = BidConsRate.replace(",", "");
            $("#GettotalBidConstructionrate").val(parseInt(BidConsRate));
        }
    }
    $scope.MakeOfferMain = function (obj) {
        var Data = this.x;
        if (obj) {
            Data = obj;
        }
        var LandAreaUnit = "";
        var ConstructionAreaUnit = "";
        var LandRate = "";
        var ConstructionRate = "";
        var SaleListingID = "";
        var ExpectedLandAmount = "";
        var ExpectedConstructionAmount = "";
        if (Data.preferrededitwizard == "Sale Flat/Apartment Wizard") {
            $(".LandShowhide").addClass("hide");
            SaleableArea = Data.saleablearea;
            //LandAreaUnit = Data.fLandAreaUnit
            ConstructionAreaUnit = Data.constructionareaunit;
            //LandRate = Data.LandRate;
            //CoveredRate = Data.CoveredArea_Rate;
            ConstructionRate = Data.constructionrate;
            //SaleListingID = Data.SaleListingID;
            //ExpectedLandAmount = Data.ExpectedLandAmount;
            ExpectedConstructionAmount = Data.fexpectedconstructionamount;
        }
        else {
            $(".LandShowhide").removeClass("hide");
            LandArea = Data.saleablelandarea;
            SaleableArea = Data.saleablearea;
            LandAreaUnit = Data.landarea
            ConstructionAreaUnit = Data.constructionareaunit;
            LandRate = Data.landrate;
            ConstructionRate = Data.constructionrate;
            //SaleListingID = Data.SaleListingID;
            ExpectedLandAmount = Data.fexpectedlandamount;
            ExpectedConstructionAmount = Data.fexpectedconstructionamount;
        }


        $(".GetLandarea").html(LandArea + " " + LandAreaUnit);
        $(".GetConstructionLandarea").html(SaleableArea + " " + ConstructionAreaUnit);
        $(".GetLandRate").html(LandRate);
        $(".GetConstructionRate").html(ConstructionRate);
        $(".GetLandAmount").html(ExpectedLandAmount);
        $("#GetSaleListingFinalAmount").html(Data.fexpectedtotalamount);
        $(".GetConstructionLandAmount").html(ExpectedConstructionAmount);
        $("#SendOffer").attr("ListingID", Data.listingid);
        $("#SendOffer").attr("FeedChannelID", Data.feedchannelid);
        $("#SendOffer").attr("PropertyTitle", Data.propertytitle);
    }
    $scope.MakeOfferRent = function () {
        var Data = this.x;
        $(".GetRentLandAmount").html(Data.minamount);
        $("#SendOfferRent").attr("ListingID", Data.listingid);
        $("#SendOfferRent").attr("FeedChannelID", Data.feedchannelid);
        $("#SendOfferRent").attr("PropertyTitle", Data.propertytitle);
    }

    $(document).on("click", ".BindStatus", function () {
        //crm_get_feed_listing_Response_Status();
    });
    function crm_get_feed_listing_Response_Status() {
        $http.get("/workplace/crm_get_feed_listing_Response_Status?ListCategoryID=7").then(function mySuccess(response) {
            $scope.Response_Status = response.data;
        });
    }
    $scope.SingleResponse = function () {
        var Data = this.x;
        crm_get_feed_listing_Response_Status();
        crm_feed_Get_FeedChannel_Details(Data.FeedChannelID);
        $(".ForProfileShowHide").addClass("hide");
        $(".ForUserShowHide").removeClass("hide");
        $(".UserShowHide").removeClass("hide");
        $(".UpdateResponseSingle").attr("ResponseID", Data.ResponseID);
        $(".UpdateResponseSingle").attr("ResponseStatus", Data.ResponseStatus);
        $(".UpdateResponseSingle").attr("ResponseStatusID", Data.ResponseStatusID);
        $(".UpdateResponseSingle").attr("ListingID", Data.ListingID);
        $(".UpdateResponseSingle").attr("Starred", Data.Starred);
        $(".UpdateResponseSingle").attr("ResponseByFeedChannelID", Data.ResponseByFeedChannelID);
        $(".UpdateResponseSingle").attr("SaleListingID", Data.CustomNvarchar1);
        $(".UpdateResponseSingle").attr("ListingTitle", Data.ListingTitle);
        $("#StarredResponse").attr("ListingTitle", Data.ListingTitle);
        $("#StarredResponse").attr("SaleListingID", Data.CustomNvarchar1);
        $("#StarredResponse").attr("ResponseByFeedChannelID", Data.ResponseByFeedChannelID);
        $("#StarredResponse").attr("ResponseID", Data.ResponseID);
        $("#StarredResponse").attr("ResponseStatus", Data.ResponseStatus);
        $("#StarredResponse").attr("ResponseStatusID", Data.ResponseStatusID);
        $("#StarredResponse").attr("ListingID", Data.ListingID);
        $("#StarredResponse").attr("Starred", Data.Starred);
        var StarredResponse = Data.Starred;
        if (StarredResponse == "1") {
            $("#StarredResponse").prop("checked", true);
        }
        else {
            $("#StarredResponse").prop("checked", false);
        }
        var ResponseStatusID = Data.ResponseStatusID;
        GetSkillRating(Data.FeedChannelID, "0", "0", Data.FeedChannelID);
        WorkDetailForJobApply(Data.applicant_id);
        EducationDetailForJobApply(Data.applicant_id);

    }
    $(document).on("click", ".OpenProfile", function () {
        var PageCategory = $(this).attr("PageCategory");
        if (PageCategory == "0") {
            $("#realstateSingleResponse").modal("open");
            var FeedChannelID = $("#user_FeedChannelID").val();
            var applicant_id = $("#customer_applicant").val();
            crm_feed_Get_FeedChannel_Details(FeedChannelID);
            GetSkillRating(FeedChannelID, "0", "0", FeedChannelID);
            WorkDetailForJobApply(applicant_id);
            EducationDetailForJobApply(applicant_id);
            $(".ForProfileShowHide").removeClass("hide");
            $(".ForUserShowHide").addClass("hide");
            $(".UserShowHide").removeClass("hide");
            $(".ContactSellerShowHide").removeClass("hide");
            $(".DeveloperShowHide").addClass("hide");
            $(".AgencyShowHide").addClass("hide");
            AgencyDeveloperSearch(FeedChannelID, "3", "99", "1", "10", "0", "1", "", "1");

            AgencyDeveloperSearch(FeedChannelID, "3", "1", "1", "10", "0", "1", "", "1");
            $scope.AgenDeveEdit = false;
        }
        else if (PageCategory == "99") {//Agency
            var FeedChannelID = $(this).attr("FeedChannelID");
            crm_feed_Get_FeedChannel_Details(FeedChannelID);
            $(".AgencyEditShowHide").removeClass("hide");
            $(".AgencySingleShowHide").removeClass("hide");
            $(".DeveloperSingleShowHide").addClass("hide");

            $("#DevAgencySingle").modal("open");

            SinglePageAgency("3", "99", "1", "10", FeedChannelID);
            $(".SelectionShowHide").addClass("hide");
            $(".FirstSelectionShowHide").removeClass("hide");
        }
        else if (PageCategory == "1") {//Developer
            var FeedChannelID = $(this).attr("FeedChannelID");
            crm_feed_Get_FeedChannel_Details(FeedChannelID);

            $(".AgencyEditShowHide").addClass("hide");
            $(".AgencySingleShowHide").addClass("hide");
            $(".DeveloperSingleShowHide").removeClass("hide");
            $("#DevAgencySingle").modal("open");
            SinglePageDev("3", "1", "1", "10", FeedChannelID);
        }
    });
    function PagePartialLoaded() {
        $("#UserDeveSection").scroll(function () {
            var ele = $("#UserDeveSection").find(".PageDiv").last();
            if (ele.length > 0) {
                var pos = $(ele)[0].getBoundingClientRect();

                if (parseFloat(pos.top) <= $("#UserDeveSection").height()) {
                    $("#UserDeveSection").addClass("bottomloader");
                    var PageNo = $scope.AgencyData.PageID;
                    PageNo = parseInt(PageNo) + 1;
                    if (refreshsuggested == 0) {
                        refreshsuggested = 1;
                        var SearchString = $("#DevSearch").val();
                        var LoginFeedChannelID = $("#user_FeedChannelID").val();
                        AgencyDeveloperSearch(LoginFeedChannelID, "3", "1", PageNo, "10", "0", "1", SearchString, "1");
                    }
                    $("#UserDeveSection").removeClass("bottomloader");
                }
                $("#UserDeveSection").removeClass("bottomloader");
            }
        });

    }
    $(document).on("keyup", "#DevSearch", function () {
        var SearchString = $(this).val();
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        if (SearchString.length > 3) {
            AgencyDeveloperSearch(LoginFeedChannelID, "3", "1", "1", "10", "0", "1", SearchString, "1");
        }
    })
    $(document).on("click", "#DevSearchBtn", function () {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var SearchString = $("#DevSearch").val();
        AgencyDeveloperSearch(LoginFeedChannelID, "3", "1", "1", "10", "0", "1", SearchString, "1");
    });
    $scope.openLeadIndex = function (EntityFeedChannelID) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $('#gravine_browser').modal("open");
        $("iframe[name=gravine_browser]").attr("src", "/OxyzenCRM/LeadIndex?AgencyFeedChannelID=" + EntityFeedChannelID + "&AgencyContactFeedChannelID=" + LoginFeedChannelID + "&From=RealState&backpage=" + window.location.href);
        $("body").css("overflow", "hidden");
        document.getElementById('gravine_browser_iframe').onload = function () {
            $(".pageloader").removeClass("showloader");
            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".gobackPageIframe");

            $(backtohomefromiframe).click(function () {
                $("body").css("overflow", "scroll");
                $("#gravine_browser_iframe").html("");
                $(".pageloader").removeClass("showloader");
                $("#gravine_browser").modal("close");

                $("iframe[name=gravine_browser]").attr("src", "");
            });
        };
    }
    $scope.openLeadTags = function (EntityFeedChannelID) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $('#gravine_browser').modal("open");
        $("iframe[name=gravine_browser]").attr("src", "/OxyzenCRM/LeadIndex?AgencyFeedChannelID=" + EntityFeedChannelID + "&AgencyContactFeedChannelID=" + LoginFeedChannelID + "&From=RealState&OpenPop=LeadTags&backpage=" + window.location.href);
        $("body").css("overflow", "hidden");
        document.getElementById('gravine_browser_iframe').onload = function () {
            $(".pageloader").removeClass("showloader");
            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".gobackPageIframe");
            $(backtohomefromiframe).click(function () {
                $("body").css("overflow", "scroll");
                $("#gravine_browser_iframe").html("");
                $(".pageloader").removeClass("showloader");
                $("#gravine_browser").modal("close");

                $("iframe[name=gravine_browser]").attr("src", "");
            });
        };
    }
    $scope.openBooking = function (EntityFeedChannelID, Mode) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $('#gravine_browser').modal("open");
        $("iframe[name=gravine_browser]").attr("src", "/OxyzenCRM/LeadIndex?AgencyFeedChannelID=" + EntityFeedChannelID + "&AgencyContactFeedChannelID=" + LoginFeedChannelID + "&From=RealState&OpenPop=Booking&Mode=" + Mode + "&backpage=" + window.location.href);
        $("body").css("overflow", "hidden");
        document.getElementById('gravine_browser_iframe').onload = function () {
            $(".pageloader").removeClass("showloader");
            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".backtohomefromiframe");
            $(backtohomefromiframe).click(function () {
                $("body").css("overflow", "scroll");
                $("#gravine_browser_iframe").html("");
                $(".pageloader").removeClass("showloader");
                $("#gravine_browser").modal("close");

                $("iframe[name=gravine_browser]").attr("src", "");
            });
        };
    }
    function AgencyDeveloperSearch(LoginFeedChannelID, PageTypeID, PageCategoryID, PageID, PageSize, FeedChannelID, EmployeeOnly, SearchString, MyPagesOnly) {
        if (!MyPagesOnly) {
            MyPagesOnly = "0";
        }
        //var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/crm_get_feed_search_pages?LoginFeedChannelID=" + LoginFeedChannelID + "&PageTypeID=" + PageTypeID + "&PageCategoryID=" + PageCategoryID + "&PageID=" + PageID + "&PageSize=" + PageSize + "&FeedChannelID=" + FeedChannelID + "&EmployeeOnly=" + EmployeeOnly + "&SearchString=" + SearchString + "&MyPagesOnly=" + MyPagesOnly).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (PageID == "1") {
                if (PageCategoryID == "99") {
                    $scope.AgencyData = response.data._ListingAgencyDev;
                    $scope.AgencyData.PageID = response.data.PageID;
                }
                else {
                    $scope.DeveData = response.data._ListingAgencyDev;
                    $scope.DeveData.PageID = response.data.PageID;
                }
            }
            else {
                if (PageCategoryID == "99") {
                    $scope.AgencyData = $scope.AgencyData.concat(response.data._ListingAgencyDev);
                    $scope.AgencyData.PageID = response.data.PageID;
                }
                else {
                    $scope.DeveData = $scope.DeveData.concat(response.data._ListingAgencyDev);
                    $scope.DeveData.PageID = response.data.PageID;
                }
            }
            setTimeout(function () {
                if (urlParam("From") == "ContactToSeller") {
                    var FeedChannelID = urlParam("ResponseByFeedChannelID");
                    var user_FeedChannelID = $("#user_FeedChannelID").val();
                    if (user_FeedChannelID == FeedChannelID) {
                        $(".ContactSellerShowHide").removeClass("hide");
                    }
                    else {
                        $(".ContactSellerShowHide").addClass("hide");
                    }
                }
            }, 1000)
            $("body").removeClass("bottomloader");
        });
    }
    $(document).on("click", ".UpdateResponseSingle", function () {
        var ResponseID = $(this).attr("ResponseID");
        var ListingTitle = $(this).attr("ListingTitle");
        var ResponseByFeedChannelID = $(this).attr("ResponseByFeedChannelID");
        var ResponseStatus = $(this).attr("ResponseStatus");
        var ResponseStatusID = $(this).attr("ResponseStatusID");
        var ListingID = $(this).attr("ListingID");
        var Starred = $(this).attr("Starred");
        var SaleListingID = $(this).attr("SaleListingID");
        var From = $("#StarredResponse").attr("From");
        if (From == "Rent") {
            RentResponseRev(ResponseID, ResponseByFeedChannelID, ResponseStatusID, ListingID, Starred, SaleListingID, ListingTitle);
        }
        else {
            RealStateResponse(ResponseID, ResponseByFeedChannelID, ResponseStatusID, ListingID, Starred, SaleListingID, ListingTitle);
        }
        M.toast({ html: "Status Updated" }, 1000);
    });
    $(document).on("change", "#StarredResponse", function () {
        if ($(this).prop("checked")) {
            Starred = "1";
        }
        else {
            Starred = "0";
        }
        var ListingTitle = $(this).attr("ListingTitle");
        var SaleListingID = $(this).attr("SaleListingID");
        var ResponseByFeedChannelID = $(this).attr("ResponseByFeedChannelID");
        var ResponseID = $(this).attr("ResponseID");
        var ResponseStatusID = "0";
        var ResponseStatus = $(this).attr("ResponseStatus");
        var ListingID = $(this).attr("ListingID");
        var Starred = $(this).attr("Starred");
        var From = $(this).attr("From");
        if (From == "Rent") {
            RentResponseRev(ResponseID, ResponseByFeedChannelID, ResponseStatusID, ListingID, Starred, SaleListingID, PropertyTitle);
        }
        else {
            RealStateResponse(ResponseID, ResponseByFeedChannelID, ResponseStatusID, ListingID, Starred, SaleListingID, ListingTitle);
        }
        M.toast({ html: "Status Updated" }, 1000);
    });
    $(document).on("click", ".UpdateStatusResponse", function () {
        var ResponseID = $(this).attr("ResponseID");
        var ListingTitle = $(this).attr("ListingTitle");
        var SaleListingID = $(this).attr("SaleListingID");
        var ResponseStatus = $(this).attr("ResponseStatus");
        var ResponseStatusID = $(this).attr("ResponseStatusID");
        var ListingID = $(this).attr("ListingID");
        var ResponseByFeedChannelID = $(this).attr("ResponseByFeedChannelID");
        var Starred = $(this).attr("Starred");
        RealStateResponse(ResponseID, ResponseByFeedChannelID, ResponseStatusID, ListingID, Starred, SaleListingID, ListingTitle);
        M.toast({ html: "Status Updated" }, 1000);
    });

    function RealStateResponse(ResponseID, ResponseByFeedChannelID, ResponseStatusID, ListingID, Starred, SaleListingID, ListingTitle) {

        if (ListingID == "" || ListingID == null || ListingID == undefined || ListingID == "0") {
            M.toast({ html: "Some Thing Wrong" }, 1000);
            return false;
        }
        $.ajax({
            url: "/workplace/SaveUserResponse",
            data: {
                ListingID: ListingID, ResponseByFeedChannelID: ResponseByFeedChannelID, ResponsebyListingID: "", ResponseButtonID: "1", ResponseStatusID: ResponseStatusID,
                ResponseByResponseStatusID: "0", Starred: Starred, LabelID: "1", ResponseText: "", ResponseName: "", ResponseEmail: "", ResponseMobile: "",
                ResponseOfferValue: "", ResponseID: ResponseID
            },
            success: function (Response) {
                var ResponseStatus = "";
                var Resp = $scope.Response_Status;
                if (Resp != undefined) {
                    $.each(Resp, function () {
                        if (ResponseStatusID == this.ResponseStatusID) {
                            ResponseStatus = this.ResponseStatus;
                        }
                    })
                }
                else {
                    $.ajax({
                        url: "/workplace/crm_get_feed_listing_Response_Status",
                        data: {
                            ListCategoryID: "7"
                        },
                        async: false,
                        success: function (Response2) {
                            $scope.Response_Status = Response2;
                            Resp = $scope.Response_Status;
                            if (Resp.length > 0) {
                                $.each(Resp, function () {
                                    if (ResponseStatusID == this.ResponseStatusID) {
                                        ResponseStatus = this.ResponseStatus;
                                    }
                                })
                            }
                        }
                    });
                }
                var Data = GetListingFeedChannel(ListingID, "7");
                var ListingByFeedChannelID = Data.ContactFeedChannelID;
                var ListingPic = Data.FeedObjectFilePath;
                var ListingByName = Data.name;
                var Title = $("#user_name").val();
                var Photo = $("#user_image").val();
                var FeedChannel_Detail = GetUserName(ResponseByFeedChannelID);
                var FeedChannel_Name = FeedChannel_Detail.full_name;
                var FeedChannel_email = FeedChannel_Detail.email;
                var Profile_Pic = FeedChannel_Detail.Profile_Pic;
                var salutation = FeedChannel_Detail.salutation;
                var AlertType = "StatusUpdate";
                // var Message = ListingByName + ", " + ResponseStatus + " for property!~" + ListingID + "~" + AlertType + "~" + ResponseByFeedChannelID + "~" + Response;
                var Message = salutation + " " + ListingByName + " has updated status of Sale Listing " + ListingTitle + " to " + ResponseStatus + "!~" + ListingID + "~" + AlertType + "~" + ResponseByFeedChannelID + "~" + Response;

                SendMessageNotification(ListingByFeedChannelID, ResponseByFeedChannelID, Message, "Oxy_Homes", "0", "0", ListingPic, FeedChannel_Name);
                var ContactID = FeedChannel_Detail.ContactID;
                var ParticipantTypeID = FeedChannel_Detail.ParticipantTypeID;
                $("#SendMessage").attr("sendToFeedChannelID", ResponseByFeedChannelID);
                $("#SendMessage").attr("sendToFeedChannelGroupID", ContactID);
                $("#SendMessage").attr("participanttypeid", ParticipantTypeID);
                //PostFeed("SendMessage");
                var MessageEmail = salutation + " " + ListingByName + " has updated status of Sale Listing " + ListingTitle + " to !" + ResponseStatus + ".! Please get in touch with listing advertiser for further details.";
                var EmailType = "Homes Status";

                SendHomesEmailStatus(FeedChannel_email, FeedChannel_Name, ListingID, ResponseByFeedChannelID, MessageEmail, "StatusUpdate", EmailType, SaleListingID);
                MyResponsesRealState(ResponseByFeedChannelID, ListingID, "MessageSent");
                //SinglePageApplyMessage("CallMessage", MessageEmail);
                //NotificationListing(ResponseByFeedChannelID, ListingID, "CallMessage", MessageEmail);
            }
        });
    }

    function SendHomesEmailStatus(email, Name, ListingID, ResponseByFeedChannelID, Message, From, EmailType, SaleListingID) {
        filterparameter = [];
        parameter1 = [];
        parameter2 = [];
        Pushfiltervalues(26, SaleListingID, '');
        Updatefiltervalues(filterparameter, parameter1, parameter2, "0");
        $.ajax({
            type: "GET",
            url: "/workplace/SendHomesEmailStatus",
            data: { Email: email, Name: Name, ListingID: ListingID, Message: Message, ResponseByFeedChannelID: ResponseByFeedChannelID, From: From, EmailType: EmailType },
            async: false,
            success: function (response) {
            }
        });
    }

    $(document).on("click", ".ContactFrom", function () {
        var Mode = $(this).attr("Mode");
        var Project_id = $(this).attr("Project_id");
        var Project_Name = $(this).attr("Project_Name");
        var Project_Logo = $(this).attr("Project_Logo");
        var FeedChannelID = $(this).attr("FeedChannelID");
        $(".GetContactDetails").attr("Mode", Mode);
        $(".CSProjName").html(Project_Name);
        $(".CSProjLogo").attr("src", Project_Logo);
        if (Mode == "Single") {
            $(".GetContactDetails").attr("Project_id", Project_id);
            $(".GetContactDetails").attr("Project_Name", Project_Name);
            $(".GetContactDetails").attr("FeedChannelID", FeedChannelID);
        }

    });
    $(document).on("click", ".GetContactDetails", function () {
        var val = TrueCallerCheck();
        if (val) {
            var Project_id = $(this).attr("Project_id");
            var Mode = $(this).attr("Mode");
            var Project_Name = $(this).attr("Project_Name");
            var user_FeedChannelID = $("#user_FeedChannelID").val();
            var FeedChannel_Detail = GetUserName(user_FeedChannelID);
            var FeedChannel_Name = FeedChannel_Detail.full_name;
            var salutation = FeedChannel_Detail.salutation;
            var mobile = FeedChannel_Detail.mobile;
            var FeedChannel_email = FeedChannel_Detail.email;
            var Config = "";
            var Message = "";
            $(".SellerConfig:checked").each(function () {
                if (Config == "") {
                    Config = $(this).attr("config_name") + "-" + $(this).attr("config_extension");
                }
                else {
                    Config = Config + "," + $(this).attr("config_name") + "-" + $(this).attr("config_extension");
                }
            });
            var AlertType = "ContactToSeller";
            var Response = "0";
            var ResponseByFeedChannelID = user_FeedChannelID;
            if (Config != "") {
                //Message = salutation + " " + FeedChannel_Name + "," + mobile + "," + FeedChannel_email + ", wish to get in touch, for " + Config + " in " + Project_Name + "!~" + Project_id + "~" + AlertType + "~" + ResponseByFeedChannelID + "~" + Response;
                Message = salutation + " " + FeedChannel_Name + "," + mobile + "," + FeedChannel_email + ", wish to get in touch, for " + Config + " in " + Project_Name + "!~https://www.grapevine.work/workplace/RealState?Project_id=" + Project_id + "&From=ContactToSeller&ResponseByFeedChannelID=" + ResponseByFeedChannelID;
            }
            else {
                Message = salutation + " " + FeedChannel_Name + "," + mobile + "," + FeedChannel_email + ", wish to get in touch, for " + Project_Name + "!~https://www.grapevine.work/workplace/RealState?Project_id=" + Project_id + "&From=ContactToSeller&ResponseByFeedChannelID=" + ResponseByFeedChannelID;
            }
            if (Mode == "Single") {
                var FeedChannelID = $(this).attr("FeedChannelID");
                //SendMessageNotification(user_FeedChannelID, FeedChannelID, Message, "Oxy_Homes", "0", "0", "", "");
                SendAlertsToChannel(user_FeedChannelID, FeedChannelID, Message, "", "Message", "");
                //var MessageEmail = "";
                //if (Config != "") {
                //    MessageEmail = salutation + " " + FeedChannel_Name + "," + mobile + "," + FeedChannel_email + ", wish to get in touch, for " + Config + " in " + Project_Name;
                //}
                //else {
                //    MessageEmail = salutation + " " + FeedChannel_Name + "," + mobile + "," + FeedChannel_email + ", wish to get in touch, for " + Project_Name;
                //}
                //var EmailType = AlertType;
                //var Email = "";
                //var Name = "";
                //var Email_Detail = GetUserName(FeedChannelID);
                //Name = Email_Detail.full_name;
                //Email = Email_Detail.email;
                //SendSellerEmail(Email, Name, Project_id, ResponseByFeedChannelID, MessageEmail, "ContactToSeller", EmailType);
            }
            else if (Mode == "All") {
                $.each($scope.SellerContList, function (i) {
                    var FeedChannelIDLoop = $scope.SellerContList[i].feedchannelid;
                    SendAlertsToChannel(user_FeedChannelID, FeedChannelIDLoop, Message, "", "Message", "");
                    //SendMessageNotification(user_FeedChannelID, FeedChannelIDLoop, Message, "Oxy_Homes", "0", "0", "", "");
                })
            }
            $("#ContactSellersin_page").modal("close");
            M.toast({ html: "Your Contact request has been sent." }, 1000);

        }
    });
    function SendAlertsToChannel(FromFeedChannelID, ToFeedChannelID, AlertMessage, AlertMessageID, type, FeedID) {
        $.ajax({
            type: "GET",
            url: "/workplace/SendAlertsToChannel",
            data: {
                FromFeedChannelID: FromFeedChannelID, ToFeedChannelID: ToFeedChannelID, AlertMessage: AlertMessage, AlertMessageID: AlertMessageID, type: type, FeedID: FeedID
            },
            async: false,
            success: function (response) {
            }
        });
    }
    function SendSellerEmail(email, Name, ListingID, ResponseByFeedChannelID, Message, From, EmailType) {
        $.ajax({
            type: "GET",
            url: "/workplace/SendMailToSeller",
            data: { Email: email, Name: Name, ListingID: ListingID, Message: Message, ResponseByFeedChannelID: ResponseByFeedChannelID, From: From, EmailType: EmailType },
            async: false,
            success: function (response) {
            }
        });
    }
    function SingleBuyListingDetail() {
        Pushfiltervalues(26, ListingID, '');
        Updatefiltervalues(filterparameter, parameter1, parameter2, "0");
        $http.get("/workplace/SingleBuyListingDetail?pageno=1&PageSize=5&sort=&ListingStatusID=0&Mode=&OldSearchID=&FeedChannelID=0&MyFeedChannelID=0").then(function mySuccess(response) {
            $scope.ListingIDDetail = response.data;
        });
    }

    $(document).on("click", ".ScrollTop", function () {
        $("#singleproperty").scrollTop(0);
    });
    $(document).on("click", ".ProjectTop", function () {
        $("#SingleProjectPage").scrollTop(0);
    });
    $(document).on("input", "#GettotalBidLandamount", function () {
        var GettotalBidLandamount = $("#GettotalBidLandamount").val();
        var GettotalBidConstructionamount = $("#GettotalBidConstructionamount").val();
        GettotalBidConstructionamount = GettotalBidConstructionamount.replace(/,/g, '');
        GettotalBidConstructionamount = GettotalBidConstructionamount.replace("₹", '');

        GettotalBidLandamount = GettotalBidLandamount.replace(/,/g, '');
        GettotalBidLandamount = GettotalBidLandamount.replace("₹", '');

        var totalland = parseInt(LandArea.replace(/Sq Ft/g, '').trim()) / parseInt(GettotalBidLandamount.trim());
        var totalconstuction = parseInt(SaleableArea.replace(/Sq Ft/g, '').trim()) / parseInt(GettotalBidConstructionamount.trim());
        $("#GettotalBidLandrate").val(totalland);
        var TotalAmount = parseInt(totalland) + parseInt(totalconstuction);
        // var TotalAmount = parseInt(GettotalBidLandamount) + parseInt(GettotalBidConstructionamount);
        TotalAmount = IndianFormat(TotalAmount);
        GettotalBidLandamount = IndianFormat(GettotalBidLandamount.trim());
        $("#GetSaleListingFinalAmount").text(TotalAmount);
        $("#GettotalBidLandamount").val(GettotalBidLandamount.trim());
    });


    $(document).on("input", "#GettotalBidConstructionamount", function () {
        var GettotalBidLandamount = $("#GettotalBidLandamount").val();
        var GettotalBidConstructionamount = $("#GettotalBidConstructionamount").val();
        GettotalBidLandamount = GettotalBidLandamount.replace(/,/g, '');
        GettotalBidLandamount = GettotalBidLandamount.replace("₹", '');

        GettotalBidConstructionamount = GettotalBidConstructionamount.replace(/,/g, '');
        GettotalBidConstructionamount = GettotalBidConstructionamount.replace("₹", '');

        var totalland = parseInt(LandArea.replace(/Sq Ft/g, '').trim()) / parseInt(GettotalBidLandamount.trim());
        var totalconstuction = parseInt(SaleableArea.replace(/Sq Ft/g, '').trim()) / parseInt(GettotalBidConstructionamount.trim());
        $("#GettotalBidConstructionrate").val(totalconstuction);
        var TotalAmount = parseInt(totalland) + parseInt(totalconstuction);

        // var TotalAmount = parseInt(GettotalBidLandamount) + parseInt(GettotalBidConstructionamount);
        TotalAmount = IndianFormat(TotalAmount);
        GettotalBidConstructionamount = IndianFormat(GettotalBidConstructionamount.trim());
        $("#GetSaleListingFinalAmount").text(TotalAmount);
        $("#GettotalBidConstructionamount").val(GettotalBidConstructionamount.trim());
    });



    $(document).on("input", "#GettotalBidLandrate", function () {
        var GettotalBidLandrate = $("#GettotalBidLandrate").val();
        var GettotalBidConstructionrate = $("#GettotalBidConstructionrate").val();
        GettotalBidLandrate = GettotalBidLandrate.replace(/,/g, '');
        GettotalBidLandrate = GettotalBidLandrate.replace("₹", '');

        GettotalBidConstructionrate = GettotalBidConstructionrate.replace(/,/g, '');
        GettotalBidConstructionrate = GettotalBidConstructionrate.replace("₹", '');

        var totalland = parseInt(LandArea.replace(/Sq Ft/g, '').trim()) * parseInt(GettotalBidLandrate.trim());
        var totalconstuction = parseInt(SaleableArea.replace(/Sq Ft/g, '').trim()) * parseInt(GettotalBidConstructionrate.trim());
        $('#GettotalBidLandamount').val(totalland)
        var TotalAmount = parseInt(totalland) + parseInt(totalconstuction);

        // var TotalAmount = parseInt(GettotalBidLandamount) + parseInt(GettotalBidConstructionamount);
        TotalAmount = IndianFormat(TotalAmount);
        //GettotalBidLandrate = IndianFormat(GettotalBidLandrate.trim());
        $("#GetSaleListingFinalAmount").text(TotalAmount);
        $("#GettotalBidLandrate").val(GettotalBidLandrate.trim());
    });

    $(document).on("input", "#GettotalBidConstructionrate", function () {
        var GettotalBidLandrate = "0";
        var GettotalBidConstructionrate = $("#GettotalBidConstructionrate").val();
        //GettotalBidLandrate = GettotalBidLandrate.replace(/,/g, '');
        //GettotalBidLandrate = GettotalBidLandrate.replace("₹", '');

        GettotalBidConstructionrate = GettotalBidConstructionrate.replace(/,/g, '');
        GettotalBidConstructionrate = GettotalBidConstructionrate.replace("₹", '');

        //var totalland = parseInt(LandArea.replace(/Sq Ft/g, '').trim()) * parseInt(GettotalBidLandrate.trim());
        var totalconstuction = parseInt(SaleableArea.replace(/Sq Ft/g, '').trim()) * parseInt(GettotalBidConstructionrate.trim());
        $('#GettotalBidConstructionamount').val(totalconstuction)
        //var TotalAmount = parseInt(totalland) + parseInt(totalconstuction);
        var TotalAmount = parseInt(totalconstuction);

        // var TotalAmount = parseInt(GettotalBidLandamount) + parseInt(GettotalBidConstructionamount);
        TotalAmount = IndianFormat(TotalAmount);
        //GettotalBidConstructionrate = IndianFormat(GettotalBidConstructionrate.trim());
        $("#GetSaleListingFinalAmount").text(TotalAmount);
        $("#GettotalBidConstructionrate").val(GettotalBidConstructionrate.trim());
    });


    function IndianFormat(value) {
        value = value.toString();
        var lastThree = value.substring(value.length - 3);
        var otherNumbers = value.substring(0, value.length - 3);
        if (otherNumbers != '')
            lastThree = ',' + lastThree;
        var res = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + lastThree;
        return res;
    }


    function crm_feed_Get_FeedChannel_Details(FeedChannelID) {
        $http.get("/workplace/crm_feed_Get_FeedChannel_Details?EntityFeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.FeedChannel_Details = response.data;
        });
    }
    function GetSkillRating(FeedChannelID, SkillID, Rating, RatedByFeedChannelID) {
        $http.get("/workplace/GetMySkill?FeedChannelID=" + FeedChannelID + "&SkillID=" + SkillID + "&Rating=" + Rating + "&RatedByFeedChannelID=" + RatedByFeedChannelID).then(function mySuccess(response) {
            $scope.ContactSkills = response.data;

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
    function GetAdvertiseDetails(pageno, PageSize, sort, ListingStatusID, FeedChannelID) {
        $http.get("/workplace/SearchPageBuyListing?pageno=" + pageno + "&PageSize=" + PageSize + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=&OldSearchID=&FeedChannelID=" + FeedChannelID + "&MyFeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            //$http.get("/workplace/SearchPageBuyListing?pageno=" + pageno + "&PageSize=" + PageSize + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID).then(function mySuccess(response) {
            $scope.AdvertiseDetails = response.data;
            setTimeout(function () {
                dom_pxvalue();
            }, 500);
        });
    }
    function crm_get_feed_search_pages(PageTypeID, PageCategoryID, PageID, PageSize, FeedChannelID) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/crm_get_feed_search_pages?LoginFeedChannelID=" + LoginFeedChannelID + "&PageTypeID=" + PageTypeID + "&PageCategoryID=" + PageCategoryID + "&PageID=" + PageID + "&PageSize=" + PageSize + "&FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (PageID == "1") {
                $scope.Search_PagesDetails = response.data._ListingAgencyDev;
                $scope.Search_PagesDetails.PageID = response.data.PageID;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            else {
                $scope.Search_PagesDetails = $scope.Search_PagesDetails.concat(response.data._ListingAgencyDev);
                $scope.Search_PagesDetails.PageID = response.data.PageID;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            $("body").removeClass("bottomloader");
        });
    }
    $(document).on("click", ".OpenAgenDevPage", function () {
        var ManagedBy = $(this).attr("ManagedBy");
        var FeedChannelID = $(this).attr("DeveloperAgencyFeedChannelID");
        var PageCategoryID = "1";
        crm_feed_Get_FeedChannel_Details(FeedChannelID);
        $(".AgencyEditShowHide").addClass("hide");

        if (ManagedBy == "Agency") {
            PageCategoryID = "99";
            $(".DeveloperSingleShowHide").addClass("hide");
            $(".AgencySingleShowHide").removeClass("hide");

            $("#DevAgencySingle").modal("open");
            SinglePageAgency("3", PageCategoryID, "1", "10", FeedChannelID);
        }
        else {
            PageCategoryID = "1";
            $(".DeveloperSingleShowHide").removeClass("hide");
            $(".AgencySingleShowHide").addClass("hide");
            $("#DevAgencySingle").modal("open");
            SinglePageDev("3", PageCategoryID, "1", "10", FeedChannelID);
        }
    });

    $scope.SinglePageAgeDev = function () {
        var Data = this.x;
        var PageCategoryID = "1";
        crm_feed_Get_FeedChannel_Details(Data.FeedChannelID);
        var Type = $(".TypeSelection:checked").attr("value");
        $(".ForUserShowHide").addClass("hide");
        $(".AgencyEditShowHide").addClass("hide");
        if (Type == "Agencies") {
            PageCategoryID = "99";
            $(".DeveloperSingleShowHide").addClass("hide");
            $(".AgencySingleShowHide").removeClass("hide");
            $("#DevAgencySingle").modal("open");
            SinglePageAgency("3", PageCategoryID, "1", "10", Data.FeedChannelID);
        }
        else {
            PageCategoryID = "1";
            $(".DeveloperSingleShowHide").removeClass("hide");
            $(".AgencySingleShowHide").addClass("hide");
            $("#DevAgencySingle").modal("open");
            SinglePageDev("3", PageCategoryID, "1", "10", Data.FeedChannelID);
        }
        var user_FeedChannelID = $("#user_FeedChannelID").val();
        Homes_Insert_Feed_Views(Data.FeedID, user_FeedChannelID);
    }
    $(document).on("click", ".BindDataProfileAgain", function () {
        var FeedChannelID = $(this).attr("FeedChannelID");
        if (FeedChannelID != "" && FeedChannelID != undefined) {
            crm_feed_Get_FeedChannel_Details(FeedChannelID);
        }
    });
    $scope.OpenPageAgeDev = function (Type) {
        //Only For Profile Agency and Dev
        var Data = this.x;
        var PageCategoryID = "1";

        var FeedChannelID = Data.FeedChannelID;
        $scope.Project_DeveloperFeedChannelID = FeedChannelID;
        $(".BindDataProfileAgain").attr("FeedChannelID", FeedChannelID);
        crm_feed_Get_FeedChannel_Details(FeedChannelID);
        if (Type == "Agencies") {
            PageCategoryID = "99";
            $(".DeveloperSingleShowHide").addClass("hide");
            $(".AgencySingleShowHide").removeClass("hide");
            $(".AgencyEditShowHide").removeClass("hide");
            $("#DevAgencySingle").modal("open");
            SinglePageAgency("3", PageCategoryID, "1", "10", FeedChannelID);
        }
        else {
            PageCategoryID = "1";
            $(".DeveloperSingleShowHide").removeClass("hide");
            $(".AgencySingleShowHide").addClass("hide");
            $(".AgencyEditShowHide").addClass("hide");
            $("#DevAgencySingle").modal("open");
            SinglePageDev("3", PageCategoryID, "1", "10", FeedChannelID);

        }
        var user_FeedChannelID = $("#user_FeedChannelID").val();
        Homes_Insert_Feed_Views(Data.FeedID, user_FeedChannelID);
    }
    $scope.GetDeveProjects = function () {
        var Data = this.x;
        var FeedChannelID = Data.FeedChannelID;
        var PageName = Data.PageName;
        $(".DevNameProj").html(PageName);
        SinglePageDev("3", "1", "1", "10", FeedChannelID);
    }
    function SinglePageDevproject(PageTypeID, PageCategoryID, PageID, PageSize, FeedChannelID) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/SinglePageDev?LoginFeedChannelID=" + LoginFeedChannelID + "&PageTypeID=" + PageTypeID + "&PageCategoryID=" + PageCategoryID + "&PageID=" + PageID + "&PageSize=" + PageSize + "&FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.DevSingle._DevProjList = response.data._DevProjList;
        });
    }
    function SinglePageDev(PageTypeID, PageCategoryID, PageID, PageSize, FeedChannelID) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/SinglePageDev?LoginFeedChannelID=" + LoginFeedChannelID + "&PageTypeID=" + PageTypeID + "&PageCategoryID=" + PageCategoryID + "&PageID=" + PageID + "&PageSize=" + PageSize + "&FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.DevSingle = response.data;
            setTimeout(function () {
                dom_pxvalue();
            }, 500);
            $("#DevAgencySingle").attr("FeedChannelID", $scope.DevSingle.FeedChannelID);
            DevCount = 0;
            //$scope.Review.logo = $scope.DevSingle.PageLogo;
            //$scope.Review.pagename = $scope.DevSingle.PageName;
            //$scope.Review.isadmin = $scope.DevSingle.CanEdit;
            //$scope.Review.FeedChannelID = $scope.DevSingle.FeedChannelID;
            $scope.AgenDevMode = "Developer";
            var Lat = $("#Latitude").val();
            var Long = $("#Longitude").val();
            var Lattitude = $scope.DevSingle.Latitude;
            var Longitude = $scope.DevSingle.Longitude;
            if (Lattitude != "" && Lattitude != null) {
                $(".OpenInGoogleDir").attr("href", "intent://ShareToAnother&https://maps.google.com/?q=" + Lattitude + "," + Longitude + "#Intent;scheme=https;");
                initializeMap(Lattitude, Longitude);
            }
            filterparameter = [];
            parameter1 = [];
            parameter2 = [];
            var FeedChannelID = $scope.DevSingle.FeedChannelID;
            if (FeedChannelID != "") {
                Pushfiltervalues(31, FeedChannelID, '');
                Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "2");
                AgeDevBuyListing("1", "5", "", "4", "", "0");
            }
        });
    }
    function SinglePageAgency(PageTypeID, PageCategoryID, PageID, PageSize, FeedChannelID) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/SinglePageAgency?LoginFeedChannelID=" + LoginFeedChannelID + "&PageTypeID=" + PageTypeID + "&PageCategoryID=" + PageCategoryID + "&PageID=" + PageID + "&PageSize=" + PageSize + "&FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.AgencySingle = response.data;
            setTimeout(function () {
                dom_pxvalue();
            }, 500);
            DevCount = 0;
            $scope.AgenDevMode = "Agency";
            //$scope.Review.logo = $scope.AgencySingle.PageLogo;
            //$scope.Review.pagename = $scope.AgencySingle.PageName;
            //$scope.Review.isadmin = $scope.AgencySingle.CanEdit;
            //$scope.Review.FeedChannelID = $scope.AgencySingle.FeedChannelID;
            $("#DevAgencySingle").attr("FeedChannelID", $scope.AgencySingle.FeedChannelID);
            var Lat = $("#Latitude").val();
            var Long = $("#Longitude").val();
            var Lattitude = $scope.AgencySingle.Lattitude;
            var Longitude = $scope.AgencySingle.Longitude;
            if (Lattitude != "" && Lattitude != null) {
                //$(".OpenInGoogleDir").attr("href", "intent://ShareToAnother&https://www.google.com/maps/dir/?api=1&origin=" + Lat + "," + Long + "&destination=" + Latitude + "," + Longitude + "#Intent;scheme=https;");
                $(".OpenInGoogleDir").attr("href", "intent://ShareToAnother&https://maps.google.com/?q=" + Lattitude + "," + Longitude + "#Intent;scheme=https;");
                initializeMap(Lattitude, Longitude);
            }
            var FeedChannelID = $scope.AgencySingle.FeedChannelID;
            filterparameter = [];
            parameter1 = [];
            parameter2 = [];
            if (FeedChannelID != "") {
                Pushfiltervalues(32, FeedChannelID, '');
                Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "2");
                AgeDevBuyListing("1", "5", "", "4", "", "0");
            }

        });
    }
    var PageScrollDev = 0;
    var DevCount = 0;
    document.getElementById("DevAgencySingle").addEventListener('scroll', function (event) {
        if (DevCount == 0) {
            var FeedChannelID = $(this).attr("FeedChannelID");
            if (FeedChannelID != undefined) {
                DevCount = 1;
                Get_feedchannel_ratings(FeedChannelID);
                ProjPageFeeds(FeedChannelID, "0");

            }
        }
    }, true /*Capture event*/);
    function Get_feedchannel_ratings(FeedChannelID) {
        var RatedByFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/crm_get_feedchannel_ratings?FeedChannelID=" + FeedChannelID + "&RatedByFeedChannelID=" + RatedByFeedChannelID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.data.ActionResult.result);
            $scope.RatingReview = obj.table[0];
        });
    }
    function AgeDevBuyListing(pageno, PageSize, sort, ListingStatusID, Mode, OldSearchID) {
        if (Mode == undefined) {
            Mode = "";
            OldSearchID = "0";
        }
        if (sort == "0") {
            sort = "";
        }
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/SearchPageBuyListing?pageno=" + pageno + "&PageSize=" + PageSize + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            $(".FirstLoadShowHide").removeClass("hide");
            refreshsuggested = 0;
            if (pageno == "1") {
                $scope.AgeDevBuySearch = response.data;
                $scope.AgeDevBuySearch.Search_ID = response.data.Search_ID;
                $scope.AgeDevBuySearch.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            else {
                $scope.AgeDevBuySearch._Propertysearch_page = $scope.AgeDevBuySearch._Propertysearch_page.concat(response.data._Propertysearch_page);
                $scope.AgeDevBuySearch.Search_ID = response.data.Search_ID;
                $scope.AgeDevBuySearch.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            $scope.OH_get_search_project_List_count(MyFeedChannelID, $scope.AgeDevBuySearch.Search_ID, sort, "AgeDevBuySearch");

            $("body").removeClass("bottomloader");
        });
    }
    $(document).on("click", ".SeachDevAgeRentList", function () {
        var FeedChannelID = $("#DevAgencySingle").attr("FeedChannelID");
        filterparameter = [];
        parameter1 = [];
        parameter2 = [];
        if (FeedChannelID != "") {
            if ($scope.AgenDevMode == "Developer") {
                Pushfiltervalues(31, FeedChannelID, '');
            }
            else {
                Pushfiltervalues(32, FeedChannelID, '');
            }
        }
        Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "3");

        DevAgeRentListing("1", "5", "", "4", "", "0");
    });
    function DevAgeRentListing(pageno, PageSize, sort, ListingStatusID, Mode, OldSearchID) {
        if (Mode == undefined) {
            Mode = "";
            OldSearchID = "0";
        }
        if (sort == "0") {
            sort = "";
        }
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/SearchPageRentListing?pageno=" + pageno + "&PageSize=" + PageSize + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (pageno == "1") {
                $scope.AgeDevRentSearch = response.data;
                $scope.AgeDevRentSearch.Search_ID = response.data.Search_ID;
                $scope.AgeDevRentSearch.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            else {
                $scope.AgeDevRentSearch._Propertysearch_page = $scope.AgeDevRentSearch._Propertysearch_page.concat(response.data._Propertysearch_page);
                $scope.AgeDevRentSearch.Search_ID = response.data.Search_ID;
                $scope.AgeDevRentSearch.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            $scope.Show_rent_Listing_count($scope.AgeDevRentSearch.Search_ID, ListingStatusID, sort, "0", MyFeedChannelID, "AgeDevRentSearch");
            $("body").removeClass("bottomloader");
        });
    }

    $(document).on("click", ".SetAgeDevVal", function () {
        var Mode = $(this).attr("Mode");
        if (Mode == "Buy") {
            $(".ForAgeDevBuySeeAll").removeClass("hide");
            $(".ForAgeDevRentSeeAll").addClass("hide");
        }
        else if (Mode == "Rent") {
            $(".ForAgeDevBuySeeAll").addClass("hide");
            $(".ForAgeDevRentSeeAll").removeClass("hide");
        }
    });
    $("#SeeAllAgeDevBuyRentList").scroll(function () {
        if (!$(".ForAgeDevBuySeeAll").hasClass("hide")) {
            var ele = $(".ForAgeDevBuySeeAll").find(".ViewModify").last();
            if (ele.length > 0) {
                var pos = $(ele)[0].getBoundingClientRect();

                if (parseFloat(pos.top) <= $("#SeeAllAgeDevBuyRentList").height()) {
                    $("body").addClass("bottomloader");
                    var PageNo = $scope.AgeDevBuySearch.pageno;
                    var Search_ID = $scope.AgeDevBuySearch.Search_ID;
                    PageNo = parseInt(PageNo) + 1;

                    if (refreshsuggested == 0) {
                        refreshsuggested = 1;
                        AgeDevBuyListing(PageNo, "5", "", "4", "SearchAgain", Search_ID)
                    }
                    $("body").addClass("bottomloader");
                }
                $("body").addClass("bottomloader");
            }
        }
        if ($(".ForAgeDevBuySeeAll").hasClass("hide")) {
            var ele = $(".ForAgeDevRentSeeAll").find(".ViewModify").last();
            if (ele.length > 0) {
                var pos = $(ele)[0].getBoundingClientRect();

                if (parseFloat(pos.top) <= $("#SeeAllAgeDevBuyRentList").height()) {
                    $("body").addClass("bottomloader");
                    var PageNo = $scope.AgeDevRentSearch.pageno;
                    var Search_ID = $scope.AgeDevRentSearch.Search_ID;
                    PageNo = parseInt(PageNo) + 1;

                    if (refreshsuggested == 0) {
                        refreshsuggested = 1;
                        DevAgeRentListing(PageNo, "5", "", "4", "SearchAgain", Search_ID)
                    }
                    $("body").addClass("bottomloader");
                }
                $("body").addClass("bottomloader");
            }
        }
    })

    $scope.ProjectCollection = function () {
        var Data = this.x;
        $(".AgencyName").html(Data.PageName);
        $(".AgencyName").attr("FeedChannelID", Data.FeedChannelID);
        var AlbumTypeID = "29";
        GetAllAlbums("0", "0", "1", "", Data.FeedChannelID, AlbumTypeID, "1", "10", "", "0");
        //GetAllAlbums("0", "0", "1", "", "25", AlbumTypeID, "1", "10", "", "0");
        $(".CreateCollectionSaved").attr("CreateMode", "AgencyProjColl");
    }
    $(document).on("click", ".ProjSingleColl", function (e) {
        var AlbumID = $(this).attr("AlbumID");
        var FeedChannelID = $(".AgencyName").attr("FeedChannelID");
        GetAllAlbums(AlbumID, "0", "4", "", FeedChannelID, "29", "1", "10", "", "0");

    });
    $(document).on("click", ".SaveUserResponseCall", function (e) {
        var ResponseStatusID = $(this).attr("ResponseStatusID");
        var ListingID = $(this).attr("ListingID");
        var FeedChannelID = $(this).attr("FeedChannelID");
        var PropertyTitle = $(this).attr("PropertyTitle");
        SaveUserResponse(ListingID, ResponseStatusID, PropertyTitle, "", "0", "", "call");
    });
    $(document).on("click", ".SaveUserResponseMessage", function (e) {
        var ResponseStatusID = $(this).attr("ResponseStatusID");
        var ListingID = $(this).attr("ListingID");
        var FeedChannelID = $(this).attr("FeedChannelID");
        var PropertyTitle = $(this).attr("PropertyTitle");

        SaveUserResponse(ListingID, ResponseStatusID, PropertyTitle, "", "0", "", "message");
    });
    $(document).on("click", ".ResponseSiteVisit", function () {
        var ResponseID = "0";
        var ResponseStatusID = "26";//Site Visit Requested
        var ListingID = $(this).attr("ListingID");
        var Starred = "0";
        var ResponseText = "";
        var FeedChannelID = $(this).attr("FeedChannelID");
        var PropertyTitle = $(this).attr("PropertyTitle");
        SaveUserResponse(ListingID, ResponseStatusID, PropertyTitle, ResponseText, Starred, "", "Site Visit");
        //$(".VisitRequestMessage").html("Your request for site visit has been sent.");
        M.toast({ html: "Your request for site visit has been sent." }, 1000);

    });

    $(document).on("click", ".setValuesQuestion", function () {
        var ListingID = $(this).attr("ListingID");
        var PropertyTitle = $(this).attr("PropertyTitle");
        var FeedChannelID = $(this).attr("FeedChannelID");
        $(".AskNowQuestion").attr("ListingID", ListingID);
        $(".AskNowQuestion").attr("PropertyTitle", PropertyTitle);
        $(".AskNowQuestion").attr("FeedChannelID", FeedChannelID);
    });
    $(document).on("click", ".AskNowQuestion", function () {
        var ResponseID = "0";
        var ResponseStatusID = "30";
        var ListingID = $(this).attr("ListingID");
        var Starred = "0";
        var ResponseText = $("#AskQuestionText").val();
        if (ResponseText == "") {
            M.toast({ html: "Question Cannot be blank" }, 1000);
            return false;
        }
        var FeedChannelID = $(this).attr("FeedChannelID");
        var PropertyTitle = $(this).attr("PropertyTitle");
        SaveUserResponse(ListingID, ResponseStatusID, PropertyTitle, ResponseText, Starred, "", "Question");
        M.toast({ html: "Your Question has been sent." }, 1000);
        //$(".VisitRequestMessage").html("Your request for site visits has been sent.");
    });
    $(document).on("click", ".AskNowQuesSingelProp", function () {
        var ResponseID = "0";
        var ResponseStatusID = "30";//Site Visit Requested
        var ListingID = $(this).attr("ListingID");
        var Starred = "0";
        var ResponseText = $("#AskQuestionTextSingleProp").val();
        if (ResponseText == "") {
            M.toast({ html: "Question Cannot be blank" }, 1000);
            return false;
        }
        var FeedChannelID = $(this).attr("FeedChannelID");
        var PropertyTitle = $(this).attr("PropertyTitle");
        SaveUserResponse(ListingID, ResponseStatusID, PropertyTitle, ResponseText, Starred, "", "Question");
        M.toast({ html: "Your Question has been sent." }, 1000);
        //$(".VisitRequestMessage").html("Your request for site visits has been sent.");
    });
    $(document).on("click", "#SendOffer", function () {
        var ResponseStatusID = "27";//Offered
        var ListingID = $(this).attr("ListingID");
        var FeedChannelID = $(this).attr("FeedChannelID");
        var PropertyTitle = $(this).attr("PropertyTitle");
        var GettotalBidLandamount = $("#GettotalBidLandamount").val();
        var GettotalBidConstructionamount = $("#GettotalBidConstructionamount").val();
        var ResponseOfferValue = GettotalBidLandamount + "," + GettotalBidConstructionamount;
        SaveUserResponse(ListingID, ResponseStatusID, PropertyTitle, "", "0", ResponseOfferValue, "Bid");
        M.toast({ html: "Bid Submitted, Wait for Reply" }, 1000);
    });
    function SaveUserResponse(ListingID, ResponseStatusID, PropertyTitle, ResponseText, Starred, ResponseOfferValue, ResponseStatus) {
        var ResponseButtonID = "1";
        var LabelID = "1";
        //var Starred = "0";
        //var ResponseText = "";
        var ResponseName = $("#user_name").val();
        var ResponseEmail = $("#user_email").val();
        var ResponseMobile = $("#user_mobile").val();
        var ResponseByFeedChannelID = $("#user_FeedChannelID").val();
        var ResponsebyListingID = "0";
        //var ResponseOfferValue = "";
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
                    ResponseOfferValue: ResponseOfferValue, ResponseMobile: ResponseMobile
                },
                success: function (Response) {
                    var ResponseStatus = "";
                    var Resp = $scope.Response_Status;
                    if (Resp != undefined) {
                        $.each(Resp, function () {
                            if (ResponseStatusID == this.ResponseStatusID) {
                                ResponseStatus = this.ResponseStatus;
                            }
                        })
                    }
                    else {
                        $.ajax({
                            url: "/workplace/crm_get_feed_listing_Response_Status",
                            data: {
                                ListCategoryID: "7"
                            },
                            async: false,
                            success: function (Response2) {
                                $scope.Response_Status = Response2;
                                Resp = $scope.Response_Status;
                                if (Resp.length > 0) {
                                    $.each(Resp, function () {
                                        if (ResponseStatusID == this.ResponseStatusID) {
                                            ResponseStatus = this.ResponseStatus;
                                        }
                                    })
                                }
                            }
                        });
                    }
                    var Data = GetListingFeedChannel(ListingID, "7");
                    var ListingByFeedChannelID = Data.ContactFeedChannelID;
                    var ListingPic = Data.FeedObjectFilePath;
                    var ListingByName = Data.name;
                    var Title = $("#user_name").val();
                    var Photo = $("#user_image").val();
                    var FeedChannel_Detail = GetUserName(ListingByFeedChannelID);
                    var FeedChannel_Name = FeedChannel_Detail.full_name;
                    var FeedChannel_email = FeedChannel_Detail.email;
                    var Profile_Pic = FeedChannel_Detail.Profile_Pic;
                    var AlertType = "CallMessage";
                    var Message = ResponseName + " has " + ResponseStatus + " for your Sale Listing" + " " + PropertyTitle + "!~" + ListingID + "~" + AlertType + "~" + ResponseByFeedChannelID + "~" + Response;
                    //if (ResponseStatusID == "25") {
                    //    Message = "You have received a message from " + ResponseName + " for the following listing!~" + ListingID + "~" + Response;
                    //}
                    var UserFeedChannelID = $("#user_FeedChannelID").val();
                    SendMessageNotification(UserFeedChannelID, ListingByFeedChannelID, Message, "Oxy_Homes", "0", "0", ListingPic, FeedChannel_Name);
                    //Message = Message.split("!");
                    //$("#TextMessage").val(Message[0]);
                    var ContactID = FeedChannel_Detail.ContactID;
                    var ParticipantTypeID = FeedChannel_Detail.ParticipantTypeID;
                    $("#SendMessage").attr("sendToFeedChannelID", ListingByFeedChannelID);
                    $("#SendMessage").attr("sendToFeedChannelGroupID", ContactID);
                    $("#SendMessage").attr("participanttypeid", ParticipantTypeID);
                    //PostFeed("SendMessage");
                    var MessageEmail = ResponseName + " has " + ResponseStatus + " for your Sale Listing" + " " + PropertyTitle;
                    //if (ResponseStatusID == "25") {
                    //    MessageEmail = ResponseName + ", messaged for your property" + " " + PropertyTitle;
                    //}
                    var EmailType = "Homes Advertiser";
                    if (ResponseStatusID == "27") {
                        EmailType = "Homes Advertiser Bid";
                    }
                    SendgrapevineEmail(FeedChannel_email, FeedChannel_Name, ListingID, ResponseByFeedChannelID, MessageEmail, "CallMessage", EmailType);
                    //SinglePageApplyMessage("CallMessage", MessageEmail);
                    NotificationListing(ResponseByFeedChannelID, ListingID, "CallMessage", MessageEmail);
                }
            })
        }
    }

    function GetApplicantID(FeedChannelID) {
        var result = "";
        $.ajax({
            type: "GET",
            url: "/workplace/crm_feed_Get_FeedChannel_Details",
            data: { EntityFeedChannelID: FeedChannelID },
            async: false,
            success: function (response) {
                if (response.length > 0) {
                    result = response[0].Applicant_ID;
                }
            }
        });
        return result;
    }
    function GetListingFeedChannel(ListingID, ListingCategoryID) {
        var result = "";
        $.ajax({
            type: "GET",
            url: "/workplace/GetListingDetails",
            data: { ListingID: ListingID, ListingCategoryID: ListingCategoryID },
            async: false,
            success: function (response) {
                result = response;
            }
        });
        return result;
    }
    function SendgrapevineEmail(email, Name, ListingID, ResponseByFeedChannelID, Message, From, EmailType) {
        $.ajax({
            type: "GET",
            url: "/workplace/SendEmailListingRealState",
            data: { Email: email, Name: Name, ListingID: ListingID, Message: Message, ResponseByFeedChannelID: ResponseByFeedChannelID, From: From, EmailType: EmailType },
            async: false,
            success: function (response) {
            }
        });
    }
    //NotificationListing("3211", "8687", "CallMessage", "hi");
    function NotificationListing(ResponseByFeedChannelID, ListingID, From, Message) {
        $http.get("/workplace/ListingIDResponsesRealState?ResponseByFeedChannelID=" + ResponseByFeedChannelID + "&ListingID=" + ListingID + "&ListingCategoryID=7").then(function mySuccess(response) {
            $scope.SinglePageDetailsNoti = response.data;
            SinglePageApplyMessage(From, Message);
        });
    }
    function SinglePageApplyMessage(From, Message) {
        var Data = $scope.SinglePageDetailsNoti[0];
        $("#TextMessage").val('<div>' + Message + '</div>' +
            '<div class="brds5px white mb10px black-text relative">' +
            '    <a href="https://www.grapevine.work/workplace/RealState?ListingID=' + Data.ListingID + '&From=' + From + '" class="wh100 absolute-im waves-effect topleft0px modal-trigger waves-effect" ></a>' +
            '    <section class="d-flex aligntop padding5px">' +
            '        <img ng-src="' + Data.ResponseByProfilePic + '" class="box80px blue lighten-6  mw80px coversize brds5px mr10px">' +
            '            <div class="fg1">' +
            '                <div class="d-flex alignv">' +
            '                    <div class="black-text f17px text_ellipse1lines bold fg1 text_ellipse1lines ng-binding">' + Data.RespponseName + '</div>' +
            '                </div>' +
            '                <div class="grey-text text-darken-4 f13px text_ellipse1lines    text_ellipse3lines">' +
            '                    <span class="">' + Data.gender + '<span > ,' + Data.age + '</span>' +
            '                    </span>' +
            '                    <span class="mlr5px" >|</span>' +
            '                    <span class="" >' + Data.Locality + '</span>' +
            '                    <span class="" >' + Data.City + '</span>' +
            '                </div>' +
            '                <a href="#!" class="grey-text waves-effect text-darken-2 f13px text_ellipse1lines text_ellipse3lines d-flex alignv">' +
            '                    <div class="relative mr10px "><i class="fa fa-user mr10px center-align f14px   mt5"></i><i class="fa fa-plus absolute bottomright0px f10px"></i></div>' +
            '                    <span class="ng-binding">' + Data.Followers + ' Follower</span>' +
            '                </a>' +
            '                <a href="#!" class="grey-text waves-effect text-darken-2 f13px text_ellipse1lines text_ellipse3lines d-flex alignv">' +
            '                    <div class="relative mr10px "><i class="fa fa-user mr10px center-align f14px   mt5"></i><i class="fa fa-check absolute bottomright0px f10px"></i></div>' +
            '                    <span class="ng-binding">' + Data.Following + ' following</span>' +
            '                </a>' +
            '            </div>' +
            '                </section>' +
            '        <section>' +
            '            <div class=" f14px     d-flex aligntop  paddinglr5px mb5px" >' +
            '                <i class="fa fa-money mr5px center-align f14px mw20px mt5 blue-text text-oxy"></i>' +
            '                <div class=" ">' + Data.AnnualIncomeCurrency + '' + Data.AnnualIncome + '/' + Data.IncomePeriod + '' +
            '                </div>' +
            '            </div>' +
            '            <div class="mb5px z101 relative" tg_on_off="">' +
            '                <a class=" f14px     d-flex aligntop fc_inherit waves-effect paddinglr5px tg_on_off" href="#!">' +
            '                    <i class="fa fa-inr mr5px center-align f14px mw20px mt5 blue-text text-oxy"></i>' +
            '                    <div class="fg1">Financial Bid</div><span class="ml5px orange-text"></span>' +
            '                    <span class="ml5px orange-text" ></span>' +
            '                    <i class="material-icons blue-text text-oxy on_drp_switch">expand_more</i>' +
            '                </a>' +
            '                <div class="upwardeffect grey lighten-5 off_switch paddinglr10px">' +
            '                    <div class="d-flex alignv padding5pxtb f15px">' +
            '                        <div class="fg1">Land Amount</div>' +
            '                        <span class="ml5px">' + Data.FormattedResponseText.split("~")[0] + '</span>' +
            '                    </div>' +
            '                    <div class="d-flex alignv padding5pxtb f15px">' +
            '                        <div class="fg1">Construction Amount</div>' +
            '                        <span class="ml5px">' + Data.FormattedResponseText.split("~")[1] + '</span>' +
            '                    </div><div class="d-flex alignv padding5pxtb bold bordertop1pxed f15px">' +
            '                        <div class="fg1">Total Amount</div>' +
            '                        <span class="ml5px">' + Data.FormattedResponseTextSum + '</span>' +
            '                    </div>' +
            '                </div>' +
            '            </div>' +
            '            <div class=" f14px     d-flex aligntop  paddinglr5px mb5px">' +
            '                <i class="fa fa-thumb-tack center-align mr5px f14px mw20px mt5 blue-text text-oxy"></i>' +
            '                <a href="#LogStatus" class="modal-trigger orange-text waves-effect fg1 bold4 whitespace_nowrap f13px GetResponseLog " ListingID="{{x.ListingID}}" ResponseID="{{x.ResponseID}}"><span class="underline">' + Data.ResponseStatus + '</span>  <span class="mlr5px">|</span>' + Data.StatusUpdateDateTime + '</a>' +
            '            </div>' +
            '        </section>' +
            '            </div>');
        PostFeedMessage("SendMessage");
    }

    function PostFeedMessage(SendType, userPlace, userLocalityID, userLatitude, userLongitude) {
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

                    //SendMessage(pubnubchannel, TextMessage, FeedID);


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

                    //SendMessage(pubnubchannel, TextMessage, FeedID);


                }
                crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "Text", "0", "0", CustomListID, FeedID, "1");
            }



            if (ParticipantTypeID == "7" || ParticipantTypeID == "9" || ParticipantTypeID == "15") {
                if (TextMessage != "") {
                    //SendMessageNotification(User_FeedChannelID, pubnubchannel, TextMessage, "", FeedID, "0");

                }

            }
            else {

                if (CustomListID != undefined && (isBlocked == "0" || isBlocked == undefined)) {
                    //SendMessageNotification(User_FeedChannelID, FeedChannelID, TextMessage, "", FeedID, CustomListID);
                }
                else if (FeedChannelID != "0" && (isBlocked == "0" || isBlocked == undefined)) {
                    //SendMessageNotification(User_FeedChannelID, FeedChannelID, TextMessage, "", FeedID, "0");
                }
            }

            // SendMessageNotification(User_FeedChannelID, FeedChannelID, TextMessage);
            $("#TextMessage").val("");
            $(".s_r_replybox").remove();
        }
        $("#SendMessage").removeClass("disabled");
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
    var RecentLat = "";
    var RecentLong = "";
    //$(document).on("click", ".OpenMapDefault", function (e) {
    $scope.OpenMap_Essential = function (From) {
        var Locality = "";
        var City = "";
        $(".Map_Call,.Map_ProjCall").addClass("hide");
        if (From == "Project List") {
            $(".Map_ProjCall").removeClass("hide");
            var Data = this.x;
            $scope.Map_Project_id = Data.Project_id;
            $scope.Map_Name = Data.Name;
            RecentLat = Data.Lattitude;
            RecentLong = Data.Longitude;
            Locality = Data.locality_name;
            City = Data.district_name;
        }
        else if (From == "Project") {
            $(".Map_ProjCall").removeClass("hide");
            var Data = this.Proj._PropertyDetail1[0];
            $scope.Map_Project_id = Data.Project_id;
            $scope.Map_Name = Data.Name;
            RecentLat = Data.Lattitude;
            RecentLong = Data.Longitude;
            Locality = Data.locality_name;
            City = Data.City_Name;
        }
        else if (From == "Property") {
            var Data = this.SingleProp;
            $scope.Map_Name = Data.PropertyTitle;
            RecentLat = Data.Lattitude;
            RecentLong = Data.Longitude;
            Locality = Data.locality_name;
            City = Data.Cityname;
            $(".Map_Call").removeClass("hide");
            $(".Map_Call").attr("FeedChannelID", Data.FeedChannelID);
            $(".Map_Call").attr("Mobile", Data.mobile);
            $(".Map_Call").attr("PropertyTitle", Data.PropertyTitle);
            $(".Map_Call").attr("ListingID", Data.ListingID);
        }
        if (RecentLat != "" && RecentLat != null && RecentLat != undefined) {
            $(".LocationEssentialShowHide").addClass("hide");
            $(".LocationEssential").html(Locality + "," + City);
            $(".ShareLocation").attr("href", "intent://ShareToAnother&https://maps.google.com/?q=" + RecentLat + "," + RecentLong + "#Intent;scheme=https;");
            //initializeMap(RecentLat, RecentLong);
            BindIDMap("DefaultMapShow");
        }
        else {
            $("#SinglePageMapLocation").modal("close");
        }
    }
    $(document).on("click", ".Getcurrentlocation", function (e) {
        var agent = navigator.userAgent.toLowerCase();
        var isAndroid = agent.indexOf("android webview") > -1;
        if (!isAndroid) {
            ode_get_current_location();
        }
        else {
            window.location.href = "intent://CheckInFlag=0&FeedID=0#Intent;scheme=http;";
            ode_get_current_location();
        }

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
                $(".RealStateAddress").attr("LocalityID", LocalityID);
                $(".RealStateAddress").attr("CityID", CityID);
                $(".RealStateAddress").attr("CityName", City);
                $(".RealStateAddress").html(Address);
                $(".DefaultAddress").html(Address);
                $(".DefaultAddress").attr("Latitude", latitude);
                $(".DefaultAddress").attr("Longitude", longitude);
                $(".DefaultAddressMap").attr("Latitude", latitude);
                $(".DefaultAddressMap").attr("Longitude", longitude);
                $("#Latitude").val(latitude);
                $("#Longitude").val(longitude);
                if ($("#MyBuyPreferencese_page").hasClass("open")) {
                    initializeMap(latitude, longitude);
                }
                var CityLocalityName = City;
                if (Locality) {
                    CityLocalityName = Locality + "," + City;
                }
                $(".City_Locality").html(CityLocalityName);
                $(".HomesCity").html(City);
            },
            error: function (response) {
            }
        })
    }
    $(document).on("keyup", ".SearchLocation_search", function () {
        var SearchString = $(this).val();
        if (SearchString.length >= 3) {
            $scope.ode_get_location_search(SearchString);
        }

    });
    LocationSearch =   function (Val) {
        $scope.ode_get_location_search(Val);
    }
    $scope.ode_get_location_search = function (SearchString) {
        $http.get("/workplace/ode_get_location_search?SearchString=" + SearchString).then(function mySuccess(response) {
            $scope.location_search = response.data;
            setTimeout(function () {
                SelectInWrap($(".CollWrapCity"));
            }, 100)
        });
    }
    $scope.SetSavedColl = function () {
        var City = $("#SavedCity").val();
        var CityID = 0;
        var LocalityID = 0;
        var obj2 = $scope.location_search.filter(x => x.PlaceName == City);
        if (obj2.length > 0) {
            CityID = obj2[0].CityID;
            LocalityID = obj2[0].LocalityID;
        }
        var AlbumTypeID = "28";
        var Type = $(".SavedType:checked").attr("value");
        if (Type == "Projects") {
            AlbumTypeID = "29";
        }
        else if (Type == "Rent") {
            AlbumTypeID = "30";
        }
        GetAllAlbums("0", "0", "1", "", "0", AlbumTypeID, "1", "5", "", "0", "0", "", "", "1", CityID, LocalityID);

    }

    $(document).on("click", ".SetLocationSearch", function () {
        var PlaceName = $(this).attr("PlaceName");
        var RegionID = $(this).attr("RegionID");
        var LocalityID = $(this).attr("LocalityID");
        $("#AgencyRegionLocality").val(PlaceName);
        $("#AgencyRegionLocality").attr("RegionID", RegionID);
        $("#AgencyRegionLocality").attr("LocalityID", LocalityID);
    });

    var markersArray = [];

    $(document).on("click", ".BindAmenitiesMap", function () {
        var valis = $(this).attr("valis");
        var Mode = $(this).attr("Mode");
        $scope.IconType = Mode;
        search_types(valis);
        $(".Esse_List").addClass("onoff_switch");
        //initMap();
    });
    function clearOverlays() {
        if (markersArray) {
            for (i in markersArray) {
                markersArray[i].setVisible(false)
            }
            //markersArray.length = 0;
        }
    }
    function clearMarkers() {
        $('#show_btn').show();
        $('#hide_btn').hide();
        clearOverlays()
    }
    function showMarkers() {
        $('#show_btn').hide();
        $('#hide_btn').show();
        if (markersArray) {
            for (i in markersArray) {
                markersArray[i].setVisible(true)
            }
        }
    }

    function search_types(type) {
        $scope.SearchType = type;
        var pyrmont1 = new google.maps.LatLng(RecentLat, RecentLong);
        var icon = "https://www.oxyzenhomes.com/images/" + type + ".png";
        $scope.Esse_Icon = icon;
        ss(5000);
        function ss(rad) {
            var request = {
                location: pyrmont1,
                radius: rad,
                types: [type] //e.g. school, restaurant,bank,bar,city_hall,gym,night_club,park,zoo
            };

            var service = new google.maps.places.PlacesService(map);
            service.search(request, function (results, status) {
                if (results.length == 0) {
                    ss(50000);
                }
                //   map.setZoom(16);
                if (status == google.maps.places.PlacesServiceStatus.OK) {
                    //$scope.$apply(function () {
                    //    $scope.Maptypes = results;
                    //});
                    $scope.Maptypes = results;
                    $(".LocationEssentialShowHide").removeClass("hide");
                    var Placeid = [];
                    var Icon = [];
                    var LocationNames = [];
                    $.each(results, function (i) {
                        Placeid.push(results[i].place_id);
                        Icon.push(results[i].icon);
                        LocationNames.push(results[i].name);
                        $scope.ode_Insert_Saved_Locations(results[i].place_id);
                    })
                    Placeid = Placeid.join(",");
                    Icon = Icon.join(",");
                    LocationNames = LocationNames.join(",");
                    $scope.ode_get_location_distances(Placeid, Icon, LocationNames, RecentLat, RecentLong);


                    //for (var i = 0; i < results.length; i++) {
                    //    //results[i].html_attributions = '';
                    //    //setMarkers(results[i], icon);
                    //    createMarker(results[i], icon);
                    //}
                }
            });
        }
        $(".gmnoprint").last().css("position", "relative");
    }
    $scope.ode_Insert_Saved_Locations = function (Place_ID) {
        $http.get("/workplace/ode_Insert_Saved_Locations?Place_ID=" + Place_ID).then(function mySuccess(response) {
        });
    }
    $scope.ode_get_location_distances = function (PlaceIDs, Icon, LocationNames, Lat, lng) {
        LocationNames = LocationNames.replace(/'/g, "");
        $.ajax({
            type: "GET",
            url: "/workplace/ode_get_location_distances",
            data: { PlaceIDs: PlaceIDs, Icon: Icon, LocationNames: LocationNames, Lat: Lat, lng: lng, },
            async: false,
            success: function (response) {
                $scope.MapRecord = $.parseJSON(response.ActionResult.result).table;
                BindIDMap("DefaultMapShow");
                $.each($scope.MapRecord, function (i) {
                    var index = $scope.MapRecord.findIndex(x => x.place_id == $scope.Maptypes[i].place_id);
                    if (index != "-1") {
                        createMarker($scope.Maptypes[i], $scope.Esse_Icon);
                    }
                })
            }
        });
        //$http.get("/workplace/ode_get_location_distances?PlaceIDs=" + PlaceIDs + "&Lat=" + Lat + "&lng=" + lng + "&Icon=" + Icon + "&LocationNames=" + LocationNames).then(function mySuccess(response) {
        //    $scope.MapRecord = $.parseJSON(response.data.ActionResult.result).table;
        //    //$.each($scope.MapRecord, function (i) {
        //    //    var index = $scope.MapRecord.findIndex(x => x.place_id == $scope.Maptypes[i].place_id);
        //    //    if (index != "-1") {
        //    //        $scope.MapRecord[index].name = $scope.Maptypes[i].name;
        //    //        $scope.MapRecord[index].icon = $scope.Maptypes[i].icon;
        //    //    }
        //    //})
        //});
    }
    function createMarker(place, icon) {
        var placeLoc = place.geometry.location;
        const marker = new google.maps.Marker({
            map: map,
            position: placeLoc,
            icon: icon,
            visible: true,
            title: place.name
        });
        google.maps.event.addListener(marker, 'click', function () {
            var infowindow = new google.maps.InfoWindow({
                content: "<b>Name:" + place.name + "<br><b>Address:" + place.vicinity + "<br><b>Rating:" + place.rating
                //infowindow.setContent("<b>Name:" + place.name + "<br><b>Address:" + place.vicinity + "<br><b>Rating:" + place.rating);
            });
            infowindow.open(map, marker);

        });
    }

    function BindIDMap(MapID) {
        var mapOptions = {
            zoom: 13,
            center: new google.maps.LatLng(RecentLat, RecentLong),
            mapTypeId: google.maps.MapTypeId.ROADMAP,
            radius: 1500,

        };
        if (document.getElementById(MapID) != null) {
            map = new google.maps.Map(document.getElementById(MapID),
                mapOptions);
            var marker = new google.maps.Marker({
                map: map,
                position: new google.maps.LatLng(RecentLat, RecentLong),
            });
            google.maps.event.addListener(marker, 'click', function () {
                var infowindow = new google.maps.InfoWindow({
                    content: "<b>Name:" + $scope.Map_Name
                    //infowindow.setContent("<b>Name:" + Name);
                });
                infowindow.open(map, marker);
            });
            //$('<div/>').addClass('centerMarker').appendTo(map.getDiv())
            //    .click(function () {
            //        var that = $(this);
            //        if (!that.data('win')) {
            //            that.data('win', new google.maps.InfoWindow({
            //                content: Name
            //            }));
            //            that.data('win').bindTo('position', map, 'center');
            //        }
            //        that.data('win').open(map);
            //    });
        }
    }
    $scope.Bind_MoreMap = function () {
        $("#More_MapLocation").modal("open");
        MoreMapShow("MoreMapShow", $scope.Map_Name);
    }
    function MoreMapShow(MapID, Name) {
        var mapOptions = {
            zoom: 13,
            center: new google.maps.LatLng(RecentLat, RecentLong),
            mapTypeId: google.maps.MapTypeId.ROADMAP,
            radius: 1500,

        };
        if (document.getElementById(MapID) != null) {
            map = new google.maps.Map(document.getElementById(MapID),
                mapOptions);
            var marker = new google.maps.Marker({
                map: map,
                position: new google.maps.LatLng(RecentLat, RecentLong),
            });
            google.maps.event.addListener(marker, 'click', function () {
                infowindow.setContent("<b>Name:" + Name);
                infowindow.open(map, this);
            });
        }
    }
    $scope.OpenDetails = function () {
        BindIDMap("DefaultMapShow");
        var Data = this.x;
        var obj = $scope.Maptypes.filter(x => x.place_id == Data.place_id);
        var icon = "https://www.oxyzenhomes.com/images/" + $scope.SearchType + ".png";
        if (obj.length > 0) {
            createMarker(obj[0], icon);
        }
    }
    function GetPlacesMap(value) {
        var type = ['establishment|geocode'];
        var digits = Math.floor(Math.random() * 9000000000) + 1000000000;
        var GoogleApiKey = $("#GoogleApiKey").val();
        var Latitude = RecentLat;
        var Longitude = RecentLong;
        var radius = "100";
        $.ajax({
            type: "GET",
            url: "https://www.grapevine.work/workplace/GetPlaceStringAsXML",
            data: { value: value, type: type[0], Latitude: Latitude, Longitude: Longitude, GoogleApiKey: GoogleApiKey, digits: digits, radius: radius },
            async: false,
            success: function (response) {
                var data = $.parseXML(response);
                $("#MorePlaces_MapShow").html("");
                var PlaceName = [];
                var Address = [];
                var distance = [];
                var place_id = [];
                $(data).find("description").each(function (i) {
                    var place = $(this).text();
                    if (i % 2 == 1) {
                        PlaceName.push(place);
                    }
                });
                $(data).find("distance_meters").each(function () {
                    var place = $(this).text();
                    place = parseFloat(place) / 1000;
                    distance.push(place + " km");
                });
                $(data).find("place_id").each(function (i) {
                    var place = $(this).text();
                    place_id.push(place);
                });
                $(data).find("description").each(function (i) {
                    var place = $(this).text();
                    if (i % 2 == 0) {
                        Address.push(place);
                    }
                });
                $.each(PlaceName, function (i) {
                    if (i <= 4) {
                        $("#MorePlaces_MapShow").append("<a href='#!' class='collection-item borderbottom1pxed padding5px brds0px black-text waves-effect d-flex-im aligntop setMapPlace backtopost' sessiontoken='" + digits + "' place_id='" + place_id[i] + "' PlaceName='" + PlaceName[i] + "' Address='" + Address[i] + "' distance='" + distance[i] + "' Longitude='' Latitude=''>" +
                            "<img src='/workplace_resfile/images/hotelicon.png' class='mw35px box35px circle mr10px'>" +
                            "   <div class='fg1'>" +
                            "      <div class='f15px black-text bold4'>" + PlaceName[i] + "</div>" +
                            "     <div class='f13px black-text d-flex aligntop'><i class='fa fa-map-marker mw20px grey-text text-darken-1 center-align vam mt5'></i> <span>" + Address[i] + "</span></div>" +
                            "    <div class='f13px black-text d-flex aligntop'><i class='fa fa-map-signs vam mw20px grey-text text-darken-1 center-align mt5'></i> <span>" + distance[i] + "</span></div>" +
                            "</div>" +
                            "</a>");
                    }
                });
            }
        })
    }
    $(document).on("keyup", "#More_MapText", function () {
        if ($(this).val().length > 3) {
            var value = $(this).val();
            $(".MapList_ShowHide").removeClass("hide");
            GetPlacesMap(value);
        }
    });
    $(document).on("click", ".setMapPlace", function () {
        $(".MapList_ShowHide").addClass("hide");
        var sessiontoken = $(this).attr("sessiontoken");
        var place_id = $(this).attr("place_id");
        var PlaceName = $(this).attr("PlaceName");
        var distance = $(this).attr("distance");
        GetMap_PlaceDetails(place_id, sessiontoken, PlaceName, distance)
    });
    function GetMap_PlaceDetails(place_id, sessiontoken, PlaceName, distance) {
        var GoogleApiKey = $("#GoogleApiKey").val();
        $.ajax({
            type: "GET",
            url: "https://www.grapevine.work/workplace/GetPlaceDetailString",
            data: { place_id: place_id, GoogleApiKey: GoogleApiKey, sessiontoken: sessiontoken },
            async: false,
            success: function (response) {
                var data = $.parseJSON(response);
                $("#LocationAutoComplete").attr("Latitude", data.result.geometry.location.lat);
                $("#LocationAutoComplete").attr("Longitude", data.result.geometry.location.lng);
                if (document.getElementById('map_canvas') != null) {
                    map = new google.maps.Map(document.getElementById('MoreMapShow'), {
                        center: { lat: data.result.geometry.location.lat, lng: data.result.geometry.location.lng },
                        zoom: 14
                    });
                    var iconBase = 'https://maps.google.com/mapfiles/kml/shapes/';
                    var marker = new google.maps.Marker({
                        map: map,
                        position: data.result.geometry.location,
                        icon: iconBase + 'library_maps.png'
                    });
                    var marker2 = new google.maps.Marker({
                        map: map,
                        position: new google.maps.LatLng(RecentLat, RecentLong)
                    });
                    const symbolOne = {
                        path: "M -2,0 0,-2 2,0 0,2 z",
                        strokeColor: "#F00",
                        fillColor: "#F00",
                        fillOpacity: 1,
                    };
                    const symbolThree = {
                        path: "M -2,-2 2,2 M 2,-2 -2,2",
                        strokeColor: "#292",
                        strokeWeight: 4,
                    };
                    const line = new google.maps.Polyline({
                        path: [
                            { lat: parseFloat(RecentLat), lng: parseFloat(RecentLong) },
                            { lat: data.result.geometry.location.lat, lng: data.result.geometry.location.lng },
                        ],
                        icons: [
                            {
                                icon: symbolOne,
                                offset: "0%",
                            },
                            {
                                icon: symbolThree,
                                offset: "100%",
                            },
                        ],
                        map: map,
                    });
                    var infowindow = new google.maps.InfoWindow({
                        content: "<b>" + $scope.Map_Name + "</b>"
                    });
                    infowindow.open(map, marker2);
                    var infowindow = new google.maps.InfoWindow({
                        content: "<b>" + PlaceName + "</b><br><b>" + distance
                    });
                    infowindow.open(map, marker);
                }
            }
        });
    }
    //function initMap() {
    //    map = new google.maps.Map(document.getElementById("DefaultMapShow"), {
    //        center: new google.maps.LatLng(-33.91722, 151.23064),
    //        zoom: 16,
    //    });

    //    const iconBase =
    //        "https://developers.google.com/maps/documentation/javascript/examples/full/images/";
    //    const icons = {
    //        parking: {
    //            icon: iconBase + "parking_lot_maps.png",
    //        },
    //        library: {
    //            icon: iconBase + "library_maps.png",
    //        },
    //        info: {
    //            icon: iconBase + "info-i_maps.png",
    //        },
    //    };
    //    const features = [
    //        {
    //            position: new google.maps.LatLng(-33.91721, 151.2263),
    //            type: "info",
    //        },

    //        {
    //            position: new google.maps.LatLng(-33.91727341958453, 151.23348314155578),
    //            type: "library",
    //        },
    //    ];

    //    // Create markers.
    //    for (let i = 0; i < features.length; i++) {
    //        const marker = new google.maps.Marker({
    //            position: features[i].position,
    //            icon: icons[features[i].type].icon,
    //            map: map,
    //        });
    //    }
    //}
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
    function MapByID(lat, long, Mapid) {
        var mapOptions = {
            zoom: 12,
            center: new google.maps.LatLng(lat, long),
            mapTypeId: google.maps.MapTypeId.ROADMAP,
            radius: 1500,

        };

        setTimeout(function () {
            if (document.getElementById(Mapid) != null) {
                map = new google.maps.Map(document.getElementById(Mapid), mapOptions);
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

        }, 1000)

    }
    function initializeMapRadius(lat, long, Radius, Mapid) {
        var mapOptions = {
            zoom: 12,
            center: new google.maps.LatLng(lat, long),
            mapTypeId: google.maps.MapTypeId.ROADMAP,
            radius: 1500,

        };
        var marker = new google.maps.Marker({
            map: map,
        });
        setTimeout(function () {
            if (document.getElementById(Mapid) != null) {
                map = new google.maps.Map(document.getElementById(Mapid), mapOptions);
                marker.Circle = new google.maps.Circle({
                    center: new google.maps.LatLng(lat, long),
                    radius: Radius,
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

        }, 1000)

    }

    function initializeMap(lat, long) {
        try {
            var mapOptions = {
                zoom: 14,
                center: new google.maps.LatLng(lat, long),
                mapTypeId: google.maps.MapTypeId.ROADMAP,
                radius: 1500,

            };
            infowindow = new google.maps.InfoWindow();

            setTimeout(function () {

                if (document.getElementById('mapPagePartialMap') != null) {
                    map2 = new google.maps.Map(document.getElementById('mapPagePartialMap'),
                        mapOptions);

                    $('<div/>').addClass('centerMarker').appendTo(map2.getDiv())
                        .click(function () {
                            var that = $(this);
                            if (!that.data('win')) {
                                that.data('win', new google.maps.InfoWindow({
                                    content: 'this is the center'
                                }));
                                that.data('win').bindTo('position', map2, 'center');
                            }
                            that.data('win').open(map);
                        });
                    google.maps.event.addListener(map2, 'dragend', function () {
                        var Latitude = map2.getCenter().lat();
                        var Longitude = map2.getCenter().lng();
                        if (Longitude != undefined) {
                            $(".RealStateAddress").attr("Latitude", Latitude);
                            $(".RealStateAddress").attr("Longitude", Longitude);
                            DragLocation(Latitude, Longitude);
                        }
                    });
                }
                if (document.getElementById('SinglePropertyMap') != null) {
                    map = new google.maps.Map(document.getElementById('SinglePropertyMap'), mapOptions);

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
                if (document.getElementById('DefaultMapShow') != null) {
                    map2 = new google.maps.Map(document.getElementById('DefaultMapShow'),
                        mapOptions);

                    $('<div/>').addClass('centerMarker').appendTo(map2.getDiv())
                        .click(function () {
                            var that = $(this);
                            if (!that.data('win')) {
                                that.data('win', new google.maps.InfoWindow({
                                    content: 'this is the center'
                                }));
                                that.data('win').bindTo('position', map2, 'center');
                            }
                            that.data('win').open(map);
                        });
                }
                if (document.getElementById('SingleProjectMap') != null) {
                    var Option = {
                        zoom: 15,
                        center: new google.maps.LatLng(lat, long),
                        mapTypeId: google.maps.MapTypeId.ROADMAP,
                        radius: 1500,

                    };
                    map2 = new google.maps.Map(document.getElementById('SingleProjectMap'),
                        Option);

                    $('<div/>').addClass('centerMarker').appendTo(map2.getDiv())
                        .click(function () {
                            var that = $(this);
                            if (!that.data('win')) {
                                that.data('win', new google.maps.InfoWindow({
                                    content: 'this is the center'
                                }));
                                that.data('win').bindTo('position', map2, 'center');
                            }
                            that.data('win').open(map);
                        });
                }
                if (document.getElementById('MapAgency') != null) {
                    map2 = new google.maps.Map(document.getElementById('MapAgency'),
                        mapOptions);

                    $('<div/>').addClass('centerMarker').appendTo(map2.getDiv())
                        .click(function () {
                            var that = $(this);
                            if (!that.data('win')) {
                                that.data('win', new google.maps.InfoWindow({
                                    content: 'this is the center'
                                }));
                                that.data('win').bindTo('position', map2, 'center');
                            }
                            that.data('win').open(map2);
                        });
                }
                if (document.getElementById('MapAgencySingle') != null) {
                    map2 = new google.maps.Map(document.getElementById('MapAgencySingle'),
                        mapOptions);

                    $('<div/>').addClass('centerMarker').appendTo(map2.getDiv())
                        .click(function () {
                            var that = $(this);
                            if (!that.data('win')) {
                                that.data('win', new google.maps.InfoWindow({
                                    content: 'this is the center'
                                }));
                                that.data('win').bindTo('position', map2, 'center');
                            }
                            that.data('win').open(map2);
                        });
                }
                if (document.getElementById('MapDeveloper') != null) {
                    map2 = new google.maps.Map(document.getElementById('MapDeveloper'),
                        mapOptions);

                    $('<div/>').addClass('centerMarker').appendTo(map2.getDiv())
                        .click(function () {
                            var that = $(this);
                            if (!that.data('win')) {
                                that.data('win', new google.maps.InfoWindow({
                                    content: 'this is the center'
                                }));
                                that.data('win').bindTo('position', map2, 'center');
                            }
                            that.data('win').open(map2);
                        });
                }
                if (document.getElementById('MapDeveloperSingle') != null) {
                    map2 = new google.maps.Map(document.getElementById('MapDeveloperSingle'),
                        mapOptions);

                    $('<div/>').addClass('centerMarker').appendTo(map2.getDiv())
                        .click(function () {
                            var that = $(this);
                            if (!that.data('win')) {
                                that.data('win', new google.maps.InfoWindow({
                                    content: 'this is the center'
                                }));
                                that.data('win').bindTo('position', map2, 'center');
                            }
                            that.data('win').open(map2);
                        });
                }
                if (document.getElementById('RentSingleMap') != null) {
                    map2 = new google.maps.Map(document.getElementById('RentSingleMap'),
                        mapOptions);

                    $('<div/>').addClass('centerMarker').appendTo(map2.getDiv())
                        .click(function () {
                            var that = $(this);
                            if (!that.data('win')) {
                                that.data('win', new google.maps.InfoWindow({
                                    content: 'this is the center'
                                }));
                                that.data('win').bindTo('position', map2, 'center');
                            }
                            that.data('win').open(map2);
                        });
                }
                if (document.getElementById('PrefMap') != null) {
                    map2 = new google.maps.Map(document.getElementById('PrefMap'),
                        mapOptions);

                    $('<div/>').addClass('centerMarker').appendTo(map2.getDiv())
                        .click(function () {
                            var that = $(this);
                            if (!that.data('win')) {
                                that.data('win', new google.maps.InfoWindow({
                                    content: 'this is the center'
                                }));
                                that.data('win').bindTo('position', map2, 'center');
                            }
                            that.data('win').open(map2);
                        });
                }
            }, 3000)
        }
        catch (ex) {

        }
    }
    function ode_Insert_Contact_CurrentLocation(Latitude, Longitude) {
        var ReturnResult = "";
        $.ajax({
            type: "GET",
            url: "/workplace/ode_Insert_Contact_CurrentLocation",
            data: {
                PlaceID: "", Formatted_address: "",
                Placename: "", CityID: "", LocalityID: "",
                ContactID: "", Latitude: Latitude, Longitude: Longitude,
                Distance: "", LocationMode: "FeedLocationMode",
                PlaceIDjson: "", FeedID: "", CheckINFlag: ""
            },
            async: false,
            success: function (response) {
                var result = $.parseJSON(response.ActionResult.result).table;
                ReturnResult = result;

            }
        });
        return ReturnResult;
    }

    function DragLocation(Latitude, Longitude) {
        $.ajax({
            type: "GET",
            url: "/workplace/ode_Insert_Contact_CurrentLocation",
            data: {
                PlaceID: "", Formatted_address: "",
                Placename: "", CityID: "", LocalityID: "",
                ContactID: "", Latitude: Latitude, Longitude: Longitude,
                Distance: "", LocationMode: "FeedLocationMode",
                PlaceIDjson: "", FeedID: "", CheckINFlag: ""
            },
            async: false,
            success: function (response) {
                var result = $.parseJSON(response.ActionResult.result).table;
                var PlaceID = result[0].placeid;
                var Formatted_address = result[0].formatted_address;
                var Placename = result[0].placename;
                var CityID = result[0].cityid;
                var CityName = result[0].cityname;
                var LocalityID = result[0].localityid;
                var LocalityName = result[0].localityname;
                var Pincode = result[0].pincode;
                var CityLocalityName = CityName;
                if (LocalityName != "" && LocalityName != undefined) {
                    CityLocalityName = LocalityName + " , " + CityName;
                }
                if ($("#MyBuyPreferencese_page").hasClass("open")) {
                    $(".DefaultAddress").html(Formatted_address);
                    $(".DefaultAddress").attr("Latitude", Latitude);
                    $(".DefaultAddress").attr("Longitude", Longitude);
                    $(".DefaultAddress").attr("PlaceID", PlaceID);
                    $(".DefaultAddressMap").attr("Latitude", Latitude);
                    $(".DefaultAddressMap").attr("Longitude", Longitude);
                }
                else if ($("#ProjectAdd_EditForm1").hasClass("open")) {
                    $("#AddForm_Site_Address").val(Formatted_address);
                    $("#AddForm_Site_Address").attr("Latitude", Latitude);
                    $("#AddForm_Site_Address").attr("Longitude", Longitude);
                    $("#AddForm_Site_Address").attr("PlaceID", PlaceID);
                    $("#AddForm_Pincode").val(Pincode);
                }
                else {
                    $scope.Main_LocalityID = LocalityID;
                    $scope.Main_LocalityName = LocalityName;
                    $(".RealStateAddress").attr("LocalityID", LocalityID);
                    $(".RealStateAddress").attr("CityID", CityID);
                    $(".RealStateAddress").attr("CityName", CityName);
                    $(".FilterLocationCityID").attr("CityID", CityID);
                    $(".FilterLocationCityName").html(CityName);
                    $scope.FilterCityID = CityID;
                    $(".RealStateAddress").html(Formatted_address);
                    $(".City_Locality").html(CityLocalityName);
                    $(".HomesCity").html(CityName);
                }



            }
        })
    }
    var infowindow;
    function loadGoogleChartsAPI() {
        var script = document.createElement("script");
        var Latitude = $("#Latitude").val();
        var Longitude = $("#Longitude").val();
        var GoogleApiKey = $("#GoogleApiKey").val();

        script.src = "https://maps.googleapis.com/maps/api/js?key=" + GoogleApiKey + "&libraries=places&location=" + Latitude + "," + Longitude + "&radius=1000";
        script.type = "text/javascript";
        document.getElementsByTagName("head")[0].appendChild(script);
        setTimeout(function () {
            //infowindow = new google.maps.InfoWindow();

        }, 3000)

    }
    function GetPlaceID(Latitude, Longitude) {
        var PlaceID = "";
        $.ajax({
            type: "GET",
            url: "/workplace/GetPlaceID",
            data: { Latitude: Latitude, Longitude: Longitude, Place: "", FeedID: "", LocalityID: "", CheckInFlag: "0", PlaceName: "" },
            async: false,
            success: function (response) {
                PlaceID = response;
            }
        });
        return PlaceID;
    }
    //Map End

    //PlayList or Bookmarks or save

    $(document).on("click", ".AddtoProjCollection", function (e) {
        var val = TrueCallerCheck();
        if (val) {
            var FeedChannelID = $(".AgencyName").attr("FeedChannelID");
            var AlbumTypeID = "29";//Projects
            crm_get_feed_album_types(AlbumTypeID);
            $("#selected_item_move").modal("open");
            $("#selected_item_move").attr("SaveItem", "Add");
            GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10", "", "0");
        }
    });
    $(document).on("click", ".AddtoProjRealStateCollection", function (e) {

        var val = TrueCallerCheck();
        if (val) {
            var FeedChannelID = $("#user_FeedChannelID").val();
            var FeedID = $(this).attr("FeedID");
            var AlbumTypeID = "29";//Projects
            crm_get_feed_album_types(AlbumTypeID);
            $("#selected_item_move").modal("open");
            $("#selected_item_move").attr("SaveItem", "Add");
            $("#saveditem_recnet_more_option").attr("FeedID", FeedID);
            GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10", "", "0");
        }
    });
    $(document).on("click", ".CreatePlaylist", function () {
        var FeedChannelID = $("#user_FeedChannelID").val();
        var FeedID = $(this).attr("FeedID");
        var AlbumTypeID = "28";
        var Type = $(".TypeSelection:checked").attr("value");
        if (Type == "Projects") {
            AlbumTypeID = "29";
        }
        else if (Type == "Rent") {
            AlbumTypeID = "30";
        }
        crm_get_feed_album_types(AlbumTypeID);
    })
    $(document).on("change", ".AddtoRealStateCollection", function (e) {

        var val = TrueCallerCheck();
        if (val) {
            $(".ShowHideCity").removeClass("hide");
            var FeedChannelID = $("#user_FeedChannelID").val();
            var FeedID = $(this).attr("FeedID");
            var AlbumTypeID = "28";
            var Type = $(".TypeSelection:checked").attr("value");
            if (Type == "Projects") {
                AlbumTypeID = "29";
            }
            else if (Type == "Rent") {
                AlbumTypeID = "30";
            }
            crm_get_feed_album_types(AlbumTypeID);
            $("#selected_item_move").modal("open");
            $("#selected_item_move").attr("SaveItem", "Add");
            $("#saveditem_recnet_more_option").attr("FeedID", FeedID);
            GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10", "", "0");
        }
    });
    $(document).on("click", ".CreateCollectionSaved", function (e) {
        var AlbumID = $(this).attr("AlbumID");
        var FeedChannelID = $("#user_FeedChannelID").val();

        var AlbumName = $("#CollectionSavedName").val();
        var AlbumTypeID = "28";
        var Type = $(".TypeSelection:checked").attr("value");
        if (Type == "Projects") {
            AlbumTypeID = "29";
        }
        else if (Type == "Rent") {
            AlbumTypeID = "30";
        }
        var CreateMode = $(this).attr("CreateMode");
        if (CreateMode == "Home") {
            FeedChannelID = $("#user_FeedChannelID").val();
        }
        else if (CreateMode == "AgencyProjColl") {
            FeedChannelID = $(".AgencyName").attr("FeedChannelID");
            AlbumTypeID = "29";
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
        var Longitude = $("#Longitude").val();
        var Latitude = $("#Latitude").val();
        var City = $("#CollectionCity").val();
        var CityID = 0;
        var LocalityID = 0;
        var obj2 = $scope.location_search.filter(x => x.PlaceName == City);
        if (obj2.length > 0) {
            CityID = obj2[0].CityID;
            LocalityID = obj2[0].LocalityID;
        }
        if (!CityID) {
            M.toast({ html: "Select City." }, 1000);
            return false;
        }
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_New_Album",
            data: {
                FeedChannelID: FeedChannelID, AlbumID: AlbumID, AlbumName: AlbumName, AlbumDescription: "", AlbumObjectTypeID: "0", AlbumVisibilityID: AlbumVisibilityID,
                CustomFriendListID: CustomFriendListID, VisibilityExceptFriendList: "", VisibilitySpecificFriendList: "", AlbumTypeID: AlbumTypeID,
                Longitude: Longitude, Latitude: Latitude, CityID: CityID, LocalityID: LocalityID
            },
            async: false,
            success: function (response) {
                if (ContributorFeedChannelID != "") {
                    AddContributors(FeedChannelID, ContributorFeedChannelID, AlbumVisibilityID, response);
                }

                if (AlbumID == "0") {
                    if (CreateMode == "Page") {
                        FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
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
    $scope.Set_CollCityLoca = function () {
        var Data = this.x;
        var PlaceName = Data.PlaceName;
        $scope.Coll_CityID = Data.CityID;
        $scope.Coll_LocalityID = Data.LocalityID;
        var RegionID = Data.RegionID;
        var LocalityName = Data.LocalityName;
        var CityName = Data.CityName;
        $("#Coll_CityLoca").val(CityName);
    }
    $(document).on("click", ".SavePostOnCollection", function (e) {
        var PageName = $(this).attr("PageName");
        var AlbumID = $(this).attr("AlbumID");
        var PrevAlbumID = $(this).attr("PrevAlbumID");
        var EventFeedChannelID = $(this).attr("FeedChannelID");
        var ActivityID = $(this).attr("ActivityID");
        var FeedChannelID = $("#user_FeedChannelID").val();
        var FeedID = $("#saveditem_recnet_more_option").attr("FeedID");
        var CreateMode = $(".CreateCollectionSaved").attr("CreateMode");
        if (CreateMode == "Page") {
            FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
        }
        else if (CreateMode == "AgencyProjColl") {
            FeedChannelID = $(".AgencyName").attr("FeedChannelID");
            AlbumTypeID = "29";
        }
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
            var AlbumTypeID = "28";
            var Type = $(".TypeSelection:checked").attr("value");
            if (Type == "Projects") {
                AlbumTypeID = "29";
            }
            else if (Type == "Rent") {
                AlbumTypeID = "30";
            }
            if (CreateMode == "AgencyProjColl") {
                AlbumTypeID = "29";
                $("#WrapProjects").find(".ProjectDet").each(function () {
                    var FeedIds = $(this).attr("FeedID");
                    InsertFeedInCollection(FeedChannelID, AlbumID, FeedIds, "Add", PageName, PrevAlbumID, AlbumTypeID);
                });
            }
            else {
                InsertFeedInCollection(FeedChannelID, AlbumID, FeedID, "Add", PageName, PrevAlbumID, AlbumTypeID);
            }
        }
        GetAllAlbums(PrevAlbumID, "0", "4", "", "0", AlbumTypeID, "1", "10", "", "0");
        if (Mode == "Move") {
            M.toast({ html: "Posts are moved." }, 1000);
        }
        else {
            M.toast({ html: "Listing added." }, 1000);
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
                    Line1 = "Add to new " + response[response.length - 1].AlbumTypes + " Collection";
                    $(".TypeofMovedItem").html(Line1);
                    Line2 = "Create  a new private " + response[response.length - 1].AlbumTypes + " Collection";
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

    function GetAllAlbums(AlbumID, Uploads, AlbumMode, AlbumName, FeedChannelID, AlbumTypeID, PageID, PageSize, SearchString, IncludePublicAlbum, ExcludeMediaAlbum,
        Longitude, Latitude, GlobalLocation, CityID, LocalityID) {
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

        if (!GlobalLocation) {
            GlobalLocation = "0";            
        }
        if (!Longitude) {
            Longitude = "";
            Latitude = "";            
        }
        if (!CityID) {
            CityID = "0";
            LocalityID = "0";
        }
        $http.get("/workplace/GetAllAlbums?FeedChannelID=" + FeedChannelID + "&AlbumID=" + AlbumID + "&Uploads=" + Uploads + "&AlbumMode=" + AlbumMode + "&AlbumName=" + AlbumName +
            "&AlbumTypeID=" + AlbumTypeID + "&PageID=" + PageID + "&PageSize=" + PageSize + "&SearchString=" + SearchString + "&IncludePublicAlbum=" + IncludePublicAlbum +
            "&ExcludeMediaAlbum=" + ExcludeMediaAlbum + "&Longitude=" + Longitude + "&Latitude=" + Latitude + "&GlobalLocation=" + GlobalLocation + "&CityID=" + CityID + "&LocalityID=" + LocalityID).then(function mySuccess(response) {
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
                //else if (AlbumTypeID == "2" || AlbumTypeID == "4" || AlbumTypeID == "6") {
                else {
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
    $(document).on("click", ".GetAllSaved", function (e) {
        var AlbumTypeID = "28";
        $(".SavedType").prop("checked", false);
        $(".SavedType[value='Buy']").prop("checked", true);
        //var Type = $(".TypeSelection:checked").attr("value");
        //if (Type == "Projects") {
        //    AlbumTypeID = "29";
        //}
        //else if (Type == "Rent") {
        //    AlbumTypeID = "30";
        //}
        var GlobalLocation = "0";
        var Latitude = $("#Latitude").val();
        var Longitude = $("#Longitude").val();
        GetAllAlbums("0", "0", "1", "", "0", AlbumTypeID, "1", "5", "", "0", "0", Longitude, Latitude, GlobalLocation, "0", "0");
    });
    $(document).on("change", ".SavedType", function () {
        var Type = $(this).attr("value");
        var AlbumTypeID = "28";
        if (Type == "Projects") {
            AlbumTypeID = "29";
        }
        else if (Type == "Rent") {
            AlbumTypeID = "30";
        }
        $(".AType").attr("AlbumTypeID", AlbumTypeID);
        var GlobalLocation = "0";
        var Latitude = $("#Latitude").val();
        var Longitude = $("#Longitude").val();
        GetAllAlbums("0", "0", "1", "", "0", AlbumTypeID, "1", "5", "", "0", "0", Longitude, Latitude, GlobalLocation, "0", "0");
    })
    $(document).on("click", ".GetAlbumListing", function (e) {
        var AlbumTypeID = "28";
        var Type = $(".SavedType:checked").attr("value");
        //var Type = $(".TypeSelection:checked").attr("value");
        if (Type == "Projects") {
            AlbumTypeID = "29";
        }
        else if (Type == "Rent") {
            AlbumTypeID = "30";
        }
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
        $(".OtherBrowseItems").addClass("hide");
        $http.get("/workplace/GetAlbumsListingRealState?FeedChannelID=" + FeedChannelID + "&AlbumID=" + AlbumID + "&Uploads=" + Uploads + "&AlbumMode=" + AlbumMode + "&AlbumName=" + AlbumName + "&AlbumTypeID=" + AlbumTypeID + "&PageID=" + PageID + "&PageSize=" + PageSize + "&SearchString=" + SearchString + "&IncludePublicAlbum=" + IncludePublicAlbum + "&ExcludeMediaAlbum=" + ExcludeMediaAlbum).then(function mySuccess(response) {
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
                if (AlbumTypeID == "29") {
                    $("#SavedProjectList").modal("open");
                    $scope.SavedListing = response.data._SingleAlbumPhotos;
                    $(".SavedItems").removeClass("hide");
                    filterparameter = [];
                    parameter1 = [];
                    parameter2 = [];
                    var ProjectID = "";
                    var x = $scope.SavedListing;
                    $.each(x, function (i) {
                        if (ProjectID == "") {
                            ProjectID = x[i]._BookMarkProject.Project_id;
                        }
                        else {
                            ProjectID = ProjectID + "," + x[i]._BookMarkProject.Project_id;
                        }
                    });
                    Pushfiltervalues(30, ProjectID, '');
                    Updatefiltervalues(filterparameter, parameter1, parameter2, "0")
                    $scope.SavedProjectListing("1", "", "", "0");
                }
                else if (AlbumTypeID == "30") {
                    $("#SavedRentList").modal("open");
                    $scope.SavedListing = response.data._SingleAlbumPhotos;
                    $(".SavedItems").removeClass("hide");
                    filterparameter = [];
                    parameter1 = [];
                    parameter2 = [];
                    var ListingID = "";
                    var x = $scope.SavedListing;
                    $.each(x, function (i) {
                        if (ListingID == "") {
                            ListingID = x[i]._Listings.CustomNvarchar1;
                        }
                        else {
                            ListingID = ListingID + "," + x[i]._Listings.CustomNvarchar1;
                        }
                    });
                    Pushfiltervalues(26, ListingID, '');
                    Updatefiltervalues(filterparameter, parameter1, parameter2, "0")
                    $scope.SavedSearchRentListing("1", "", "4", "", "0");
                }
                else {
                    $("#SavedRealStateList").modal("open");
                    $scope.SavedListing = response.data._SingleAlbumPhotos;
                    $(".SavedItems").removeClass("hide");
                    filterparameter = [];
                    parameter1 = [];
                    parameter2 = [];
                    var ListingID = "";
                    var x = $scope.SavedListing;
                    $.each(x, function (i) {
                        if (ListingID == "") {
                            ListingID = x[i]._Listings.CustomNvarchar1;
                        }
                        else {
                            ListingID = ListingID + "," + x[i]._Listings.CustomNvarchar1;
                        }
                    });
                    Pushfiltervalues(26, ListingID, '');
                    Updatefiltervalues(filterparameter, parameter1, parameter2, "0")
                    $scope.SavedSearchListing("1", "", "4", "", "0");

                }

            }
            $(".CreateNewPlayListShowHide").removeClass("hide");
            $(".ShowHideAddDiv").removeClass("hide");
        })
    }

    $scope.SavedSearchListing = function (pageno, sort, ListingStatusID, Mode, OldSearchID) {
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/OH_get_search_sale_List?pageno=" + pageno + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (pageno == "1") {
                $scope.SavedBuy_Listing = $.parseJSON(response.data.ActionResult.result[0]).table;
                $scope.SavedBuy_Listing.Search_ID = $.parseJSON(response.data.ActionResult.result[1]);
                $scope.SavedBuy_Listing.pageno = $.parseJSON(response.data.ActionResult.result[2]);

                $.each($scope.SavedBuy_Listing, function (i) {
                    $scope.SavedBuy_Listing[i]._Feed_Like_Reactions = $scope.GetAllReactions($scope.SavedBuy_Listing[i].feedid, "0");
                });
            }
            else {
                var obj = $.parseJSON(response.data.ActionResult.result[0]);
                if (obj.table.length > 0) {
                    $scope.SavedBuy_Listing = $scope.SavedBuy_Listing.concat(obj.table);
                    $scope.SavedBuy_Listing.Search_ID = $.parseJSON(response.data.ActionResult.result[1]);
                    $scope.SavedBuy_Listing.pageno = $.parseJSON(response.data.ActionResult.result[2]);
                }
                $.each(obj.table, function (i) {
                    var index = $scope.SavedBuy_Listing.findIndex(x => x.feedid == obj.table[i].feedid);
                    $scope.SavedBuy_Listing[index]._Feed_Like_Reactions = $scope.GetAllReactions(obj.table[i].feedid, "0");
                });
            }
            setTimeout(function () {
                dom_pxvalue();
            }, 500);
            $("body").removeClass("bottomloader");
        });
    }
    $scope.SavedSearchRentListing = function (pageno, sort, ListingStatusID, Mode, OldSearchID) {
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/Show_rent_Listing?pageno=" + pageno + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (pageno == "1") {
                $scope.SavedRent_Listing = $.parseJSON(response.data.ActionResult.result[0]).table;
                $scope.SavedRent_Listing.Search_ID = $.parseJSON(response.data.ActionResult.result[1]);
                $scope.SavedRent_Listing.pageno = $.parseJSON(response.data.ActionResult.result[2]);
                $.each($scope.SavedRent_Listing, function (i) {
                    $scope.SavedRent_Listing[i]._Feed_Like_Reactions = $scope.GetAllReactions($scope.SavedRent_Listing[i].feedid, "0");
                });
            }
            else {
                var obj = $.parseJSON(response.data.ActionResult.result[0]);
                if (obj.table.length > 0) {
                    $scope.SavedRent_Listing = $scope.SavedRent_Listing.concat(obj.table);
                    $scope.SavedRent_Listing.Search_ID = $.parseJSON(response.data.ActionResult.result[1]);
                    $scope.SavedRent_Listing.pageno = $.parseJSON(response.data.ActionResult.result[2]);
                }
                $.each(obj.table, function (i) {
                    var index = $scope.SavedRent_Listing.findIndex(x => x.feedid == obj.table[i].feedid);
                    $scope.SavedRent_Listing[index]._Feed_Like_Reactions = $scope.GetAllReactions(obj.table[i].feedid, "0");
                });
            }
            setTimeout(function () {
                dom_pxvalue();
            }, 500);
        });
    }
    function SavedSearchListing(pageno, PageSize, sort, ListingStatusID, Mode, OldSearchID) {
        if (Mode == undefined) {
            Mode = "";
            OldSearchID = "0";
        }
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/SearchPageBuyListing?pageno=" + pageno + "&PageSize=" + PageSize + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            $scope.SavedSearch = response.data;
            $scope.SavedSearch.Search_ID = response.data.Search_ID;
            setTimeout(function () {
                dom_pxvalue();
            }, 500);
        });
    }
    function SavedSearchRentListing(pageno, PageSize, sort, ListingStatusID, Mode, OldSearchID) {
        if (Mode == undefined) {
            Mode = "";
            OldSearchID = "0";
        }
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/SearchPageRentListing?pageno=" + pageno + "&PageSize=" + PageSize + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            $scope.SavedRentSearch = response.data;
            $scope.SavedRentSearch.Search_ID = response.data.Search_ID;
            setTimeout(function () {
                dom_pxvalue();
            }, 500);
        });
    }

    //End Bookmark
    $(document).on("click", ".SetDefaultCallPopup", function () {

        var FeedChannelID = $(this).attr("FeedChannelID");
        $("#SendMessage").attr("sendtofeedchannelid", FeedChannelID);
        $(".StartVideoCall").attr("FeedChannelID", FeedChannelID);
        $(".StartAudioCall").attr("FeedChannelID", FeedChannelID);

        var Mobile = $(this).attr("Mobile");
        Mobile = Mobile.replace('-', '').replace('+91', '');
        var Intent = "intent://CallToLeadUser&Mobile=" + Mobile + "#Intent;scheme=https;";
        $(".SetValuesCallDefault").attr("href", Intent);
        var Data = GetUserName(FeedChannelID);
        var FeedChannel_Name = Data.full_name;
        var Profile_Pic = Data.Profile_Pic;
        $("#OpenCallPopupAgeDev").find(".AgentImage").attr("src", Profile_Pic);
        $("#OpenCallPopupAgeDev").find(".AgentName").html(FeedChannel_Name);
        $("#OpenCallPopupAgeDev").find(".AgentMobile").html(Mobile);
        window.location.href = "intent://CheckPermission#Intent;scheme=http;";
    });
    $(document).on("click", ".SetCallDetailAgeDev", function () {

        var FeedChannelID = $(this).attr("FeedChannelID");
        $("#SendMessage").attr("sendtofeedchannelid", FeedChannelID);
        $(".StartVideoCall").attr("FeedChannelID", FeedChannelID);
        $(".StartAudioCall").attr("FeedChannelID", FeedChannelID);

        var Mobile = $(this).attr("Mobile");
        Mobile = Mobile.replace('-', '').replace('+91', '');
        var Intent = "intent://CallToLeadUser&Mobile=" + Mobile + "#Intent;scheme=https;";
        $(".SetValuesCallAgeDev").attr("href", Intent);
        var Data = GetUserName(FeedChannelID);
        var FeedChannel_Name = Data.full_name;
        var Profile_Pic = Data.Profile_Pic;
        $("#OpenCallPopupAgeDev").find(".AgentImage").attr("src", Profile_Pic);
        $("#OpenCallPopupAgeDev").find(".AgentName").html(FeedChannel_Name);
        $("#OpenCallPopupAgeDev").find(".AgentMobile").html(Mobile);
        window.location.href = "intent://CheckPermission#Intent;scheme=http;";
    });
    $(document).on("click", ".SetCallDetail", function () {
        var ListingID = $(this).attr("ListingID");
        $(".SaveUserResponseCall").attr("ListingID", ListingID);

        var FeedChannelID = $(this).attr("FeedChannelID");
        var PropertyTitle = $(this).attr("PropertyTitle");
        $(".SaveUserResponseCall").attr("FeedChannelID", FeedChannelID);
        $(".SaveUserResponseCall").attr("PropertyTitle", PropertyTitle);

        $("#SendMessage").attr("sendtofeedchannelid", FeedChannelID);
        $(".StartVideoCall").attr("FeedChannelID", FeedChannelID);
        $(".StartAudioCall").attr("FeedChannelID", FeedChannelID);

        var Mobile = $(this).attr("Mobile");
        Mobile = Mobile.replace('-', '').replace('+91', '');
        var Intent = "intent://CallToLeadUser&Mobile=" + Mobile + "#Intent;scheme=https;";
        $(".SetValuesCall").attr("href", Intent);
        var Data = GetUserName(FeedChannelID);
        var FeedChannel_Name = Data.full_name;
        var Profile_Pic = Data.Profile_Pic;
        $("#OpenCallPopup").find(".AgentImage").attr("src", Profile_Pic);
        $("#OpenCallPopup").find(".AgentName").html(FeedChannel_Name);
        $("#OpenCallPopup").find(".AgentMobile").html(Mobile);
        window.location.href = "intent://CheckPermission#Intent;scheme=http;";
    });
    $(document).on("click", ".GetResponseLog", function () {
        var ListingID = $(this).attr("ListingID");
        var ResponseID = $(this).attr("ResponseID");
        crm_get_feed_listingresponse_logs(ListingID, ResponseID);
    });
    function crm_get_feed_listingresponse_logs(ListingID, ResponseID) {
        $http.get("/workplace/crm_get_feed_listingresponse_logs?ListingID=" + ListingID + "&ResponseID=" + ResponseID).then(function mySuccess(response) {
            $scope.response_logs = response.data;
        });
    }
    //add Media
    $(document).on("click", ".SetValueMedia", function () {
        var FeedID = $(this).attr("FeedID");
        var ListingId = $(this).attr("ListingId");
        $("#UploadPics").attr("FeedID", FeedID);
        $("#UploadPics").attr("ListingId", ListingId);
        $("#SendImages").attr("ListingId", ListingId);
        $("#PostSpinVideo").attr("ListingId", ListingId);
        //var Mode = $(this).attr("Mode");
        //$("#SendImages").attr("Mode", Mode);
    });
    $(document).on("change", "#UploadPics", function () {
        var name = [];
        var path = [];
        $(".BigImageShow").html("");
        $(".sliderimgshow").html("");
        var id = $(this).attr("id");
        resizePhotos(this).then((response) => {
            $("#SendImages").attr("UploadTo", "Story");

            var files = $("#" + id).get(0).files;
            for (var i = 0; i < files.length; ++i) {
                name.push(files[i].name);
                path.push(URL.createObjectURL(files[i]));
                draimgbig(URL.createObjectURL(files[i]));
                if (i == 0) {
                    $(".BigImageShow").append("<img src='" + path[i] + "' class='galleryimgscreen'>");
                }
                $(".showon_galleryimgscreen").append("<img src='" + path[i] + "' org_src='" + path[i] + "' class='galleryimgscreen waves-effect'>");

                $(".showon_galleryimgscreen > img:first-child").addClass("active");
                //$(".useruploadpic").attr("src", path[i]);
            }
            $("#SendImages").attr("UploadTo", "Photo");
            var FeedID = $("#" + id).attr("FeedID");
            var ListingId = $("#" + id).attr("ListingId");
            $("#SendImages").attr("ListingId", ListingId);
            $("#SendImages").attr("FeedID", FeedID);
            //$("#gallerysendpick").modal();
            basicModal($("#gallerysendpick"), "open");
            //$("#gallerysendpick").modal("open");
        });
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
        if (UploadTo == "Audio" || UploadTo == "Photo") {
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

        $("#TextMessage").val("");
        e.stopImmediatePropagation();
    });
    function crm_Insert_Feed_Post(FeedChannelID, WorkTeamID, FormatText, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, MemberContactID, Type, VisibilityExceptFriendList, VisibilitySpecificFriendList, IsMessageFeed, Type, ActivityID, ListingID, CustomFriendListID, FeedID, IsPosted) {
        return new Promise((resolve) => {
            var Link = FormatText;
            if (FeedObjectTypeID == "15") {
                FormatText = "";
            }
            $.ajax({
                type: "POST",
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
                    fileUpload = $("#UploadPics").get(0);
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
                        if (uploadto == "Audio") {
                            var ListingId = $("#SendImages").attr("ListingId");
                            UploadAudioStory(FeedID, url, "0", ImageFileLength);
                            UpdateTheJobActivityDetails(FeedID, ListingId);
                        }
                        if (uploadto == "Photo") {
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
                $("#previewscreen").modal();
                $("#previewscreen").modal('open');
                $(".UploadTrimmedVideo").css({ "z-index": "9" });
            }

        }
    });
    $(document).on("click", ".SetListingfeed", function () {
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
                $("#grapevine_camera").modal();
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
        $("#SendImages").attr("UploadTo", "Audio");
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
        $("#grapevine_camera").modal();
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

    $(document).on("click", "#SubmitaskQuestion", function () {

        var val = TrueCallerCheck();
        if (val) {
            var GetQuestion = $("#Oninputaskadvisershow").val();
            var GlobalLoginFeedChannelID = $("#user_FeedChannelID").val();
            var customer_applicant = $("#customer_applicant").val();
            var Tagtypedata = "";
            if (GetQuestion != "") {
                $('#Oninputaskadvisershow').css('border', '1px solid green');
                Tagtypedata = Tagtypedata + '|Query~' + GetQuestion + '~' + GetQuestion;
                var datais = {
                    'Seperator': '-', 'Triplet_Separator': '|', 'WebsiteID': '3', 'ContactID': customer_applicant, 'Interaction_TypeID': '23', 'PageName': 'Single Project',
                    'Placement': 'Listing', 'Tagtypedata': Tagtypedata, 'CallerPhoneNumber': hidmobile, 'Name': hidname, 'Email': hidemail, 'Interaction_Message': '', 'project_id': ProjectID
                };
                apiresponse = createinteraction(datais);

            }
            else {
                alert('Please input your query..!');
                $('.Oninputaskadvisershow').css('border', '1px solid red');
                $('.Oninputaskadvisershow').focus();
            }
        }
    });
    $(document).on("click", ".SelectGroupPageForManage", function () {
        var FeedChannelParticiapntTypeID = $(this).attr("feedchannelparticiapnttypeid");
        var FeedChannelContactID = $(this).attr("feedchannelcontactid");
        var FeedChannel_ID = $(this).attr("feedchannel_id");
        var FeedChannelTitle = $(this).attr("feedchanneltitle");
        var Logo = $(this).attr("feedchannellogo");
        var alt_firstleter = $(this).attr("firstleter");
        $("#SelectResponsePageGroup").html(FeedChannelTitle);
        $("#SelectResponsePageGroup").attr("FeedChannel_ID", FeedChannel_ID);
        $("#SelectResponsePageGroup").attr("FeedChannelParticiapntTypeID", FeedChannelParticiapntTypeID);
        $("#SelectResponsePageGroup").attr("FeedChannelContactID", FeedChannelContactID);
        $("#SelectResponsePageGroup").attr("FeedChannelTitle", FeedChannelTitle);
        $("#ChannelLogo").attr("src", Logo);
        $("#ChannelLogo").attr("alt_firstleter", alt_firstleter);
        var ListingFeedChannelID = FeedChannel_ID;
        //crm_insert_feed_listing_response_preferences();
        //GetAllListing(ListingFeedChannelID, "10", "0", "0");
        $("#ShowAllGroupandPages").modal("close");
        MyListingSearch("0");
        InsertListing_user_preferences(FeedChannel_ID);
        $(".OpenProfile").attr("FeedChannelID", FeedChannel_ID);
        $(".loginUserImage").attr("src", Logo);
        var user_FeedChannelID = $("#user_FeedChannelID").val();
        if (user_FeedChannelID == FeedChannel_ID) {
            $(".OpenProfile").attr("PageCategory", "0");
        }
        else {
            crm_feed_get_page_type_category(FeedChannel_ID);
        }
    });
    function InsertListing_user_preferences(ManageFeedChannelID) {
        var FeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/InsertListing_user_preferences?ActionType=insert&FeedChannelID=" + FeedChannelID + "&ListingCategoryID=7&ManageFeedChannelID=" + ManageFeedChannelID + "&ListingID=0").then(function mySuccess(response) {

        });
    }
    function GetListing_user_preferences() {
        var FeedChannelID = $("#user_FeedChannelID").val();
        $.ajax({
            type: "GET",
            url: "/workplace/GetListing_user_preferences",
            data: { ActionType: "get", FeedChannelID: FeedChannelID, ListingCategoryID: "7", ManageFeedChannelID: "0", ListingID: "0" },
            async: false,
            success: function (response) {
                if (response.length > 0) {
                    $scope.UserPref = response;
                    var Data = $scope.UserPref;
                    //$("#SelectResponsePageGroup").html(Data[0].Title);
                    //$("#SelectResponsePageGroup").attr("FeedChannel_ID", Data[0].ManageFeedChannelID);
                    $(".OpenProfile").attr("FeedChannelID", Data[0].ManageFeedChannelID);
                    //$("#ChannelLogo").attr("src", Data[0].Logo);
                    if (FeedChannelID == Data[0].ManageFeedChannelID) {
                        $(".OpenProfile").attr("PageCategory", "0");
                    }
                    else {
                        $(".loginUserImage").attr("src", Data[0].Logo);
                        crm_feed_get_page_type_category(Data[0].ManageFeedChannelID);
                    }
                }
            }
        });

    }
    $scope.GetUserSavedPreferencesJson = function () {
        $http.get("/workplace/GetUserSavedPreferencesJson").then(function (response) {
            $scope.UserSavedPreferences = response.data;
            var EntityFeedChannelID = $scope.UserSavedPreferences.LastUsedEntityFeedChannelID;
            $.ajax({
                url: "/workplace/crm_feed_Get_FeedChannel_Details",
                type: 'GET',
                data: { EntityFeedChannelID: EntityFeedChannelID },
                async: true,
                success: function (response) {
                    if (response != undefined && response.length > 0) {
                        $("#SelectResponsePageGroup").html(response[0].Title);
                        $("#SelectResponsePageGroup").attr("FeedChannel_ID", EntityFeedChannelID);
                        $("#ChannelLogo").attr("src", response[0].Logo);
                    }
                }
            });

        })
    }
    $scope.GetUserSavedPreferencesJson();
    function crm_feed_get_page_type_category(FeedChannelID) {
        var PageCategory = "0";
        $.ajax({
            type: "GET",
            url: "/workplace/crm_feed_get_page_type_category",
            data: { FeedChannelID: FeedChannelID },
            async: false,
            success: function (response) {
                if (response != null && response != undefined) {
                    PageCategory = response.FeedChannelPageCategoryID;
                }
                else {
                    PageCategory = "0";
                }
                $(".OpenProfile").attr("PageCategory", PageCategory);
            }
        });
    }
    $(document).on("click", ".GotoMyPreferences", function () {
        var ListingCategoryID = $(this).attr("ListingCategoryID");
        if (ListingCategoryID == "7") {
            $(".ForBuyShowHide").removeClass("hide");
            $(".ForRentShowHide").addClass("hide");

        }
        else {
            $(".ForRentShowHide").removeClass("hide");
            $(".ForBuyShowHide").addClass("hide");
        }
        var From = $(this).attr("From");
        $("#getPropertyProjectname").attr("From", From);
        $(".MHDUpdate").attr("ListingCategoryID", ListingCategoryID);
        var ContactID = $("#customer_applicant").val();
        var FeedChannelID = $("#user_FeedChannelID").val();
        $("#MyBuyPreferencese_page").modal("open");
        BuyPrefDetail(FeedChannelID, ListingCategoryID);
        //window.location.href = "https://m.oxyzenhomes.com/web/Mypreferencesfilter?FeedChannelID=" + FeedChannelID + "&ContactID=" + ContactID + "&From=Grapevine&ListingCategoryID=" + ListingCategoryID + "&PrevPage=" + window.location.href;

    });
    //Share
    $(document).on("click", ".ShareProjectListing", function () {
        var FeedID = $(this).attr("FeedID");
        var ProjectID = $(this).attr("ProjectID");
        $(".ShareFeed").attr("FeedID", FeedID);
        //$(".SelectSharePostToEntities").attr("From", "RealState");
        $(".SelectSharePostToEntities").attr("ProjectID", ProjectID);
        var Url = "https://www.grapevine.work/workplace/RealState?ProjectID=" + ProjectID + "&From=ProjectPage";
        $(".ShareOfferMoreOption").attr("Url", Url);
        //$(".ShareOfferMoreOption").attr("href", "intent://ShareToAnother&https://www.grapevine.work/workplace/RealState?ProjectID=" + ProjectID+"&From=ProjectPage#Intent;scheme=https;");
    });
    $(document).on("click", ".ShareListing", function () {
        var FeedID = $(this).attr("FeedID");
        var ListingID = $(this).attr("ListingID");
        var ListingCategoryID = $(this).attr("ListingCategoryID");
        $(".ShareFeed").attr("FeedID", FeedID);
        $(".DatingMessageSend").attr("ListingCategoryID", ListingCategoryID);
        $(".SelectSharePostToEntities").attr("ListingID", ListingID);
        var Url = "https://www.grapevine.work/workplace/RealState?ListingID=" + ListingID + "&From=Share&ListingCategoryID=" + ListingCategoryID;
        $(".ShareOfferMoreOption").attr("Url", Url);
        //$(".ShareOfferMoreOption").attr("href", "intent://ShareToAnother&https://www.grapevine.work/workplace/RealState?ListingID=" + ListingID + "&From=Share#Intent;scheme=https;");
    });
    $(document).on("click", ".ShareOfferMoreOption", function (e) {
        var GrpvShareobj = "";
        var Url = $(this).attr("Url");
        GrpvShareobj = { title: 'Homes', text: "", url: Url }
        GrpvShare(GrpvShareobj);
    });

    $(document).on("click", ".ShareUrl", function (e) {
        var GrpvShareobj = "";
        var Url = $(this).attr("Url");
        GrpvShareobj = { title: 'Homes', text: "", url: Url }
        GrpvShare(GrpvShareobj);
    });
    $(document).on("click", ".ShareAgencyDev", function (e) {
        var FeedID = $(this).attr("FeedID");
        var FeedChannelID = $(this).attr("FeedChannelID");
        $(".ShareFeed").attr("FeedID", FeedID);
        $(".DatingMessageSend").attr("FeedChannelID", FeedChannelID);
        $(".SelectSharePostToEntities").attr("ListingID", ListingID);
        var Url = "";
        var Type = $(".TypeSelection:checked").attr("value");
        if (Type == "Agencies") {
            Url = "https://www.grapevine.work/workplace/RealState?FeedChannelID=" + FeedChannelID + "&From=AgencyPage";
        }
        else if (Type == "Developers") {
            Url = "https://www.grapevine.work/workplace/RealState?FeedChannelID=" + FeedChannelID + "&From=DevPage";
        }
        $(".ShareOfferMoreOption").attr("Url", Url);
    });
    $(document).on("click", ".SharePropList", function (e) {
        var GrpvShareobj = "";
        var SearchID = $scope.Search_Listing.Search_ID;
        var Url = "https://www.grapevine.work/workplace/RealState?SearchID=" + SearchID + "&From=SearchID";
        Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "2", "SearchID");
        GrpvShareobj = { title: 'Homes', text: "", url: Url }
        GrpvShare(GrpvShareobj);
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
            $(".DatingMessageSend").attr("ListingID", ListingID);
            var Type = $(".TypeSelection:checked").attr("value");
            if (Type == "Projects") {
                var ProjectID = $(this).attr("ProjectID");
                $(".DatingMessageSend").attr("ProjectID", ProjectID);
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
            $("#ShareToPostHeader").html("Share on Message");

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
                $("#ShareToPostHeader").html("Share on Message");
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
        var ListingCategoryID = $(this).attr("ListingCategoryID");
        var FeedChannelID = $(this).attr("FeedChannelID");
        var ProjectID = $(this).attr("ProjectID");
        var TextMessage = "https://www.grapevine.work/workplace/RealState?ListingID=" + ListingID + "&From=Share&ListingCategoryID=" + ListingCategoryID;
        var Type = $(".TypeSelection:checked").attr("value");
        if (Type == "Projects") {
            TextMessage = "https://www.grapevine.work/workplace/RealState?ProjectID=" + ProjectID + "&From=ProjectPage";
        }
        else if (Type == "Agencies") {
            Url = "https://www.grapevine.work/workplace/RealState?FeedChannelID=" + FeedChannelID + "&From=AgencyPage";
        }
        else if (Type == "Developers") {
            Url = "https://www.grapevine.work/workplace/RealState?FeedChannelID=" + FeedChannelID + "&From=DevPage";
        }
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
    var PageScrollFeed = 0;
    $("#SingleProjectPage").scroll(function () {
        var Developer_Id = $(this).attr("Developer_Id");
        var FeedChannelID = $(this).attr("FeedChannelID");
        var Locality_Id = $(this).attr("Locality_Id");
        var ProjectSubTypeID = $(this).attr("ProjectSubTypeID");
        if (PageScrollFeed == 0) {
            ProjPageFeeds(FeedChannelID, "0");
            var Project_id = $(this).attr("Project_id");
            OH_get_project_sellers(Project_id);
            var user_FeedChannelID = $("#user_FeedChannelID").val();
            GetDetailVedio(user_FeedChannelID, FeedChannelID, "6", "2", "1", "1");
            filterparameter = [];
            parameter1 = [];
            parameter2 = [];
            if (Project_id != "") {
                Pushfiltervalues(30, Project_id, '');
            }
            Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "2");
            ProjectBuyListing("1", "5", "", "4", "", "0", "Scroll", Developer_Id, Locality_Id, ProjectSubTypeID);

        }
        PageScrollFeed = 1;
    });

    $(document).on("click", ".ProjPageFeeds", function (e) {
        var Name = $(this).attr("Name");
        var Project_Logo = $(this).attr("Project_Logo");
        $(".AllPostLogo").attr("src", Project_Logo);
        $(".AllPostName").html(Name);
        var FeedChannelID = $(this).attr("FeedChannelID");
        $("#SeeAllPostProject").attr("FeedChannelID", FeedChannelID);
        ProjPageFeeds(FeedChannelID, "0")
    });
    $(document).on("click", ".FeedsObjectType", function (e) {
        var FeedChannelID = $("#SeeAllPostProject").attr("FeedChannelID");
        var ObjectTypeID = $(this).attr("ObjectTypeID");
        ProjPageFeeds(FeedChannelID, ObjectTypeID)
    });
    function ProjPageFeeds(FeedChannelID, ObjectTypeID) {
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllFeeds",
            data: {
                FeedChannelID: FeedChannelID, FeedBy: "", ContactID: "", FeedID: "0", PageNo: "1", SearchID: "0", SearchString: "", ParticipantTypeID: "15",
                ObjectTypeID: ObjectTypeID, FeedTypeID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0"
            },
            async: true,
            success: function (response) {
                $(".PostOfPage").html(response);
                if (response.trim() == "") {
                    if (ObjectTypeID == "0") {
                        $(".ProjPageFeeds").addClass("hide");
                    }
                }
                else {
                    var Length = 0;
                    $("#ProjectPagePost").find(".mypost").each(function () {
                        Length = Length + 1;
                        if (Length > 2) {
                            $(this).addClass("hide");
                        }
                    })
                }
            }
        });
    }
    function GetDetailVedio(LoginFeedChannelID, FeedChannelID, FeedObjectTypeID, SortOn, PageID, PageSize) {
        $http.get("/workplace/crm_feed_get_popular_objects?LoginFeedChannelID=" + LoginFeedChannelID + "&FeedChannelID=" + FeedChannelID + "&FeedObjectTypeID=" + FeedObjectTypeID + "&SortOn=" + SortOn + "&PageID=" + PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
            $scope.AllVedios = response.data;
            CountLoad = 0;
            setTimeout(function () { dom_pxvalue(); }, 500);
        });
    }

    function ProjectPagePhotos(id) {
        $http.get("/workplace/PopupPartialProjPage?id=" + id).then(function mySuccess(response) {
            $scope.ProjPhotos = response.data;
        });
    }
    function ProjectPageVedios(id) {
        $http.get("/workplace/OH_get_Project_articles?ProjectID=" + id + "&KnowledgeBaseFileTypeGroupID=3").then(function mySuccess(response) {
            $scope.ProjVedios = $.parseJSON(response.data.ActionResult.result);
        });
    }
    //SingleProjPage
    $(document).on("click", ".showpropertyimage_silder", function (e) {
        var Project_id = $(this).attr("Project_id")
        showpropertyimage_silder(Project_id, "SingleProperty");
    });
    function showpropertyimage_silder(id, Ptype) {
        $('.listcameraicon').children().css("color", "hotpink");
        //$http.get("/workplace/PopupPartialProjPage?id=" + id + "&type=" + Ptype).then(function mySuccess(response) {
        // $scope.ProjImages = $scope.ProjPhotos;
        if ($scope.ProjPhotos.length > 0) {
            $(".sliderShowHide").addClass("hide");
            $("#ShowPicProj").modal("open");
        }
        else {
            $(".sliderShowHide").removeClass("hide");
        }
        $("#ProjPageImageslider").find(".indicators").each(function () {
            $(this).remove();
        })
        setTimeout(function () {
            matcarousel($("#ProjPageImageslider"));

        })
        //});
    }
    function showpopdiv(response) {
        $("#ShowContentProjPopup").html(response);
        $("#ShowPopupProj").modal("open");
    }
    $(document).on('click', '.buildingoverRERA', function () {
        var Project_id = $(this).attr('Project_id');
        var reraid = $(this).attr('reraid');
        $('.buildingoverRERA').removeClass('highlightselected');
        $(this).addClass('highlightselected');
        OH_get_Buildings_Details(Project_id, reraid);
        //BuildingsView(Project_id, reraid)
    });
    //function BuildingsView(projectid, reraid) {
    //    $.ajax({
    //        url: "/workplace/BuildingsView",
    //        data: { project_id: projectid, ReraID: reraid },
    //        success: function (response) {
    //            $('#bindbuildingsoverrera').html('');
    //            $('#bindbuildingsoverrera').html(response);
    //        },
    //        error: function (response) {
    //        }
    //    });
    //}
    //function Configuration(projectid, reraid) {
    //    $.ajax({
    //        url: "/workplace/Configuration",
    //        data: { project_id: projectid, RERAID: reraid },
    //        success: function (response) {
    //            $('#configData').html('');
    //            $('#configData').html(response);
    //        },
    //        error: function (response) {
    //        }
    //    });
    //}
    //$(document).on('click', '.GraConfig', function () {
    //    $('.configname').removeClass('mybtn-active');
    //    $(this).addClass('mybtn-active');
    //    var configname = $(this).text();
    //    var project_id = $(this).attr('project_id');
    //    var HousingUnitConfigID = $(this).attr('HousingUnitConfigID');
    //    $.ajax({
    //        type: "POST",
    //        url: "/workplace/BindConfigurationRows",
    //        data: {
    //            project_id: project_id, HousingUnitConfigID: HousingUnitConfigID
    //        }, async: "",
    //        success: function (response) {
    //            $("#BindConfigurationRows").html('');
    //            $("#BindConfigurationRows").html(response);
    //        },
    //        error: function (response) {
    //        }
    //    });

    //});
    $(document).on('click', '.DownloadDoc', function () {
        var agent = navigator.userAgent.toLowerCase();
        var isAndroid = agent.indexOf("android webview") > -1;
        if (!isAndroid) {
            var UrlDoc = $(this).attr("UrlDoc");
            window.open(UrlDoc, "_blank");
        }
        else {
            var UrlDoc = $(this).attr("UrlDoc");
            window.location.href = "intent://downloadfile&" + UrlDoc + "#Intent;scheme=http;";
        }

    });
    $scope.Proj_DevDetail = function (Developer_Id, project_id) {
        $("#DeveloperDetail_page").modal("open");
        $http.get("/workplace/BindProjectDevelopDetails?Developer_Id=" + Developer_Id + "&project_id=" + project_id).then(function mySuccess(response) {
            $scope.DeveDetails = response.data;
        });
    }
    //$(document).on('click', '.showdetailtoggle', function () {
    //    var checkid = $(this).attr('checkid');
    //    var Project_id = $(this).attr('Project_id');
    //    if (checkid == "Detail") {
    //        $.ajax({
    //            url: "/workplace/BindProjectDetails",
    //            data: { Project_id: Project_id },
    //            success: function (response) {
    //                var htmldata = response.Short_Desc + '<br/>' + response.description;
    //                showpopdiv(htmldata);           
    //            },
    //            error: function (response) {
    //            }
    //        });
    //    }
    //    else if (checkid == "Develop") {
    //        var deveid = $(this).attr('deveid');
    //        $("#DeveloperDetail_page").modal("open");
    //        $http.get("/workplace/BindProjectDevelopDetails?Developer_Id=" + deveid + "&project_id=" + Project_id).then(function mySuccess(response) {
    //            $scope.DeveDetails = response.data;
    //        });
    //    }
    //    else {
    //    }
    //});
    //$(document).on('click', '.showbuildingdetails', function () {
    $scope.showbuildingdetails = function (ProjectID, Building_Id) {
        $http.get("/workplace/OH_get_Buildings_Details?ProjectID=" + ProjectID + "&Building_Id=" + Building_Id).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.BuildingDetails = Data.table;
            $scope.BuildingImages = Data.table1;
            $("#Building").modal("open");
            setTimeout(function () { matcarousel($("#Buildingcarousel")); }, 500)
        });

    }
    $(document).on('click', '.GetBFloorLayout', function () {
        var project_id = $(this).attr('Project_Id');
        var BuildingID = $(this).attr('Building_Id');
        $(".ForFloorsShowHide").addClass("hide");
        $(".ForBuildingShowHide").removeClass("hide");
        BindBuildingFloor(project_id, BuildingID, "0");
    });
    $(document).on('click', '.GetBAvail', function () {
        var project_id = $(this).attr('Project_Id');
        var BuildingID = $(this).attr('Building_Id');
        $scope.BProject_id = project_id;
        $scope.BBuildingID = BuildingID;
        $scope.ShowInventoryUpdate = "0";
        $(".Building_ProjectShowHide").addClass("hide");
        if ($("#Project_Prices_Details").hasClass("open")) {
            BuildingID = "0";
            $(".Building_ProjectShowHide").removeClass("hide");
            $scope.ShowInventoryUpdate = "1";
        }
        $http.get("/workplace/BindBuildingComponent?ProjectID=" + project_id + "&BuildingID=" + BuildingID).then(function mySuccess(response) {
            $scope.BAvailComponent = response.data;
            $scope.BuildingComp = response.data._BuildingComp;
        });
        Building_Availability(project_id, BuildingID, "0", "0", "", "0", "0", "3", "");
    });
    $scope.DeleteProject = function (ProjectID) {
        $scope.DataToDelete = {};
        $scope.DataToDelete.Mode = "Main_Project";
        $scope.DataToDelete.ProjectID = ProjectID;
    }
    $scope.DeleteDeveloper = function (DeveloperFeedChannelID) {
        $scope.DataToDelete = {};
        $scope.DataToDelete.Mode = "Developer";
        $scope.DataToDelete.DeveloperFeedChannelID = DeveloperFeedChannelID;
    }
    $scope.OH_Delete_developer = function (DeveloperFeedChannelID) {
        $http.get("/workplace/OH_Delete_developer?DeveloperFeedChannelID=" + DeveloperFeedChannelID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.data.ActionResult.result[0]);
            if (obj.length > 0) {
                if (obj[0].pcount > 0) {
                    M.toast({ html: obj[0].errormessage }, 1000);
                    return false;
                }
                else {
                    var FeedChannelID = $("#user_FeedChannelID").val();
                    var SearchString = $("#DevSearch").val();
                    AgencyDeveloperSearch(FeedChannelID, "3", "1", "1", "10", "0", "1", SearchString, "1");
                }
            }
        });
    }
    $scope.Delete_project = function (ProjectID) {
        $http.get("/workplace/Delete_project?ProjectID=" + ProjectID).then(function mySuccess(response) {
            M.toast({ html: "Deleted Successfully" }, 1000);
            SinglePageDevproject("3", "1", "1", "10", $scope.Project_DeveloperFeedChannelID);
        });
    }
    $(document).on("change", ".BuildingComp", function () {
        var Project_id = $scope.BProject_id;
        var BuildingID = $(".BuildingComp:checked").attr("Building_Id");
        $http.get("/workplace/BindBuildingComponent?ProjectID=" + Project_id + "&BuildingID=" + BuildingID).then(function mySuccess(response) {
            $scope.BAvailComponent = response.data;
            $scope.BAvailComponent._BuildingComp = $scope.BuildingComp;
        });
    });
    $(document).on("change", ".BuildingComp,.WingComp,.UnitComp, .StatusComp,.FloorComp,.AreaComp,.ViewComp", function () {
        var Project_id = $scope.BProject_id;
        var BuildingID = $scope.BBuildingID;
        if ($("#Project_Prices_Details").hasClass("open")) {
            BuildingID = $(".BuildingComp:checked").attr("Building_Id");
            if (!BuildingID) {
                M.toast({ html: "Select Building" }, 1000);
                return false;
            }
        }
        var Wing = $(".WingComp:checked").attr("Wing_ID");
        var FloorNo = $(".FloorComp:checked").attr("FloorNumber");
        var UnitCode = $(".UnitComp:checked").attr("Unit_Code");
        var Project_Config_Id = $(".AreaComp:checked").attr("Project_Config_ID");
        var UnitStatusID = $(".StatusComp:checked").attr("Unit_StatusId");
        var ViewText = $(".ViewComp:checked").attr("ViewText");
        Building_Availability(Project_id, BuildingID, Wing, FloorNo, UnitCode, Project_Config_Id, "0", UnitStatusID, ViewText);
        //var obj = "";
        //var obj2 = "";
        //if (BuildingID != "0" && BuildingID != undefined) {
        //    obj = $scope.Filter_BAvailFloor.filter(x => x.building_id == BuildingID);
        //    obj2 = $scope.Filter_BAvailFloorList.filter(x => x.building_id == BuildingID);
        //}
        //if (Wing != "0" && Wing != undefined) {
        //    obj = $scope.Filter_BAvailFloor.filter(x => x.wing_id == Wing);
        //    obj2 = $scope.Filter_BAvailFloorList.filter(x => x.wing_id == Wing);
        //}
        //if (FloorNo != "0" && FloorNo != undefined) {
        //    obj = $scope.Filter_BAvailFloor.filter(x => x.floornumber == FloorNo);
        //    obj2 = $scope.Filter_BAvailFloorList.filter(x => x.floornumber == FloorNo);
        //}
        //if (UnitCode != "" && UnitCode != undefined) {
        //    obj2 = $scope.BAvailFloorList.filter(x => x.unit_code == UnitCode);
        //}
        //if (Project_Config_Id != "0" && Project_Config_Id != undefined) {
        //    obj2 = $scope.Filter_BAvailFloorList.filter(x => x.project_config_id == Project_Config_Id);
        //}
        //if (UnitStatusID != "3" && UnitStatusID != undefined) {
        //    obj2 = $scope.Filter_BAvailFloorList.filter(x => x.unit_statusid == UnitStatusID);
        //}
        //if (ViewText != "" && ViewText != undefined) {
        //    obj2 = $scope.Filter_BAvailFloorList.filter(x => x.viewtext == ViewText);
        //}
        //if (obj != "") {
        //    $scope.$apply(function () {
        //        $scope.BAvailFloor = obj;
        //        $scope.BAvailFloorList = obj2;
        //    });
        //}
        //else {
        //    $scope.$apply(function () {
        //        $scope.BAvailFloor = $scope.Filter_BAvailFloor;
        //        $scope.BAvailFloorList = $scope.Filter_BAvailFloorList;
        //    });
        //}
    });
    $(document).on("click", ".clearFilter", function () {
        var Project_id = $scope.BProject_id;
        var BuildingID = $scope.BBuildingID;
        $(".CompText").html("None");
        $(".BuildingComp,.WingComp,.FloorComp,.UnitComp,.AreaComp,.StatusComp").prop("checked", false).removeAttr("checked");
        if ($("#Project_Prices_Details").hasClass("open")) {
            BuildingID = "0";
            $(".BuildingComp[Building_Id='0']").prop("checked", true);
        }
        $(".WingComp[Wing_ID='0']").prop("checked", true);
        $(".FloorComp[FloorNumber='0']").prop("checked", true);
        $(".UnitComp[UnitComp='']").prop("checked", true);
        $(".AreaComp[Project_Config_ID='0']").prop("checked", true);
        $(".StatusComp[Unit_StatusId='3']").prop("checked", true);
        //$scope.$apply(function () {
        //    $scope.BAvailFloor = $scope.Filter_BAvailFloor;
        //    $scope.BAvailFloorList = $scope.Filter_BAvailFloorList;
        //});
        Building_Availability(Project_id, BuildingID, "0", "0", "", "0", "0", "3", "");
    });
    function Building_Availability(project_id, BuildingID, WingID, FloorNo, UnitCode, Project_Config_Id, RERAID, UnitStatusID, ViewText) {
        $http.get("/workplace/Building_Availability?project_id=" + project_id + "&BuildingID=" + BuildingID + "&WingID=" + WingID + "&FloorNo=" + FloorNo + "&UnitCode=" + UnitCode + "&Project_Config_Id=" + Project_Config_Id + "&RERAID=" + RERAID + "&UnitStatusID=" + UnitStatusID + "&ViewText=" + ViewText).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.BAvailFloor = Data.table;
            $scope.BAvailFloorList = Data.table1;
            //$scope.Filter_BAvailFloor = Data.table;
            //$scope.Filter_BAvailFloorList = Data.table1;
            //$scope.BAvail = response.data;
        });
    }
    function BindBuildingFloor(project_id, BuildingID, FloorLayoutID) {
        $http.get("/workplace/BindBuildingFloor?ProjectID=" + project_id + "&BuildingID=" + BuildingID + "&FloorLayoutID=" + FloorLayoutID).then(function mySuccess(response) {
            $scope.BFloorLayout = response.data;
        });

    }
    $(document).on("click", ".CalculateEmi", function () {
        var CityID = $(".Tootlstohelp").attr("City_Id");
        var Amount = $("#Amount").val();
        var InterestRate = $("#InterestRate").val();
        var TenureYear = $("#TenureYear").val();
        var TenureMonth = $("#TenureMonth").val();

        EmiChart(CityID, Amount, InterestRate, TenureYear, TenureMonth);
    });
    function EmiChart(CityID, Amount, InterestRate, TenureYear, TenureMonth) {
        $http.get("/workplace/Emi?CityID=" + CityID + "&Amount=" + Amount + "&InterestRate=" + InterestRate + "&TenureYear=" + TenureYear + "&TenureMonth=" + TenureMonth).then(function mySuccess(response) {
            $scope.EmiCalDetail = response.data;
            var totalAmount = $("#Amount").val();
            totalAmount = "Total Amount : ₹" + totalAmount;


            var TotalInterest = $scope.EmiCalDetail[$scope.EmiCalDetail.length - 1].TotalInterest.replace("?", "");
            TotalInterest = "Total Interest : " + TotalInterest;

            var Amount = $("#Amount").val();
            //var Interest = $("#values").attr("TotalInterest");
            var Interest = $scope.EmiCalDetail[$scope.EmiCalDetail.length - 1].TotalInterest;
            Interest = Interest.replace("₹", "").replace(",", "").replace(",", "").replace(",", "");

            var percent = parseInt(Amount, 10) + parseInt(Interest, 10);
            var Amountpercent = parseFloat(Amount * 100 / percent);
            var Interestpercent = Interest * 100 / percent;
            Interestpercent = Interestpercent.toFixed(2);
            Amountpercent = Amountpercent.toFixed(2);
            var xValues = [TotalInterest, totalAmount];
            var yValues = [Interestpercent, Amountpercent];
            var barColors = [
                "#00aba9",
                "#2b5797"
            ];
            new Chart("EmiPaiChart", {
                type: "pie",
                data: {
                    labels: xValues,
                    datasets: [{
                        backgroundColor: barColors,
                        data: yValues
                    }]
                },
                options: {
                    title: {
                        display: true,
                        text: ""
                    }
                }
            });
        });

    }
    $scope.CalTool = function (CityID, Mode) {
        //$(document).on('click', '.Tootlstohelp', function () {
        //var Project_id = $(this).attr("Project_id");
        //var Mode = $(this).attr("Mode");
        //var CityID = $(this).attr("City_Id");
        ////Tootlstohelp(Project_id, Mode);
        if (!CityID) {
            CityID = $scope.FilterCityID;
        }
        if (Mode == "EMI") {
            //var Amount = "2000000";
            //var InterestRate = "7";
            //var TenureYear = "20";
            //var TenureMonth = "0";
            $scope.EmiAmount = "2000000";
            $scope.Emi_Interest = "7";
            $scope.Emi_Year = "20";
            $scope.Emi_month = "0";
            $("#EMICalculator_page").modal("open");
            EmiChart(CityID, $scope.EmiAmount, $scope.Emi_Interest, $scope.Emi_Year, $scope.Emi_month);
        }
        else if (Mode == "RateChange") {
            $("#CheckRateChange_page").modal("open");
            var Amount = "2000000";
            var BaseInterestRate = "7";
            var TenureYear = "20";
            var TenureMonth = "0";
            var NewInterestRate = "8";

            $("#RCAmount").val(Amount);
            $("#RCTenureYear").val(TenureYear);
            $("#RCTenureMonth").val(TenureMonth);
            //$("#RCTenureYear").find("[value='" + TenureYear + "']").attr("selected", "selected");
            //$("#RCTenureYear").formSelect();

            //$("#RCTenureMonth").find("[value='" + TenureMonth + "']").attr("selected", "selected");
            //$("#RCTenureMonth").formSelect();

            $("#BaseInterestRate").val(BaseInterestRate);
            $("#NewInterestRate").val(NewInterestRate);
            $("#LoanYearMonth").val();
            var RateChangeYearMonth = GetTodayDate();
            var LoanYearMonth = Get3MonBefore();

            $("#LoanYearMonth").val(LoanYearMonth);
            $("#RateYearMonth").val(RateChangeYearMonth);
            RateChangeChart(CityID, Amount, BaseInterestRate, TenureYear, TenureMonth, LoanYearMonth, NewInterestRate, RateChangeYearMonth, "SameEmi")

        }
        else if (Mode == "LoanTransfer") {
            $("#LoanTransfer_page").modal("open");
            $scope.LT_Amount = "200000";
            $scope.LT_BaseInterest = "7";
            $scope.LT_Years = "20";
            $scope.LT_Month = "0";
            $scope.LT_Date = "2019-01-01";

            $scope.LT_NewInterest = "9";
            $scope.LT_NewYears = "20";
            $scope.LT_NewMonth = "0";
            $scope.LT_NewDate = "2022-01-01";
            $scope.LoanTransfer($scope.FilterCityID, $scope.LT_Amount, $scope.LT_BaseInterest, $scope.LT_Years, $scope.LT_Month, $scope.LT_Date, $scope.LT_NewInterest, $scope.LT_NewYears, $scope.LT_NewMonth,
                $scope.LT_NewDate);
        }
        else if (Mode == "Affordability") {
            $("#Affordability_Cal").modal("open");
            $scope.AF_Amount = "2000000";
            $scope.AF_GrossInc = "50000";
            $scope.AF_Statutory = "2000";
            $scope.AF_Years = "5";
            $scope.AF_InterstRate = "7.5";
            $scope.AF_OtherEMIs = "0";
            var Months = "0";
            $scope.LoanAffordability($scope.AF_GrossInc, $scope.AF_Statutory, $scope.AF_OtherEMIs, $scope.AF_Years, Months, $scope.AF_Amount, $scope.AF_InterstRate);
        }
        else if (Mode == "Prepayment") {
            $("#Prepayment_Cal").modal("open");
            $scope.PP_Amount = "2000000";
            $scope.PP_InterestRate = "7";
            $scope.PP_Year = "5";
            $scope.PP_Month = "0";
            $scope.PP_EMIsPaid = "0";
            $scope.PP_Prepay_Amount = "0";
            $scope.PP_EmiDate = "";
            $scope.PrePayment(CityID, $scope.PP_Amount, $scope.PP_InterestRate, $scope.PP_Year, $scope.PP_Month, $scope.PP_EMIsPaid, $scope.PP_Prepay_Amount);
        }
    }
    $scope.CheckPrepayment = function () {
        $scope.PrePayment($scope.FilterCityID, $scope.PP_Amount, $scope.PP_InterestRate, $scope.PP_Year, $scope.PP_Month, $scope.PP_EMIsPaid, $scope.PP_Prepay_Amount);
    }
    $scope.CheckAffordability = function () {
        var Months = "0";
        $scope.LoanAffordability($scope.AF_GrossInc, $scope.AF_Statutory, $scope.AF_OtherEMIs, $scope.AF_Years, Months, $scope.AF_Amount, $scope.AF_InterstRate);
    }
    $scope.CompareLoanTransfer = function () {
        $scope.LoanTransfer($scope.FilterCityID, $scope.LT_Amount, $scope.LT_BaseInterest, $scope.LT_Years, $scope.LT_Month, $scope.LT_Date, $scope.LT_NewInterest, $scope.LT_NewYears, $scope.LT_NewMonth,
            $scope.LT_NewDate);
    }
    $(document).on("click", ".BtnRateChange", function () {
        var Amount = $("#RCAmount").val();
        var BaseInterestRate = $("#BaseInterestRate").val();
        var TenureYear = $("#RCTenureYear").val();
        var TenureMonth = $("#RCTenureMonth").val();
        var NewInterestRate = $("#NewInterestRate").val();
        var CityID = $('.Tootlstohelp').attr("City_Id");
        var LoanYearMonth = $("#LoanYearMonth").val();
        var RateChangeYearMonth = $("#RateYearMonth").val();
        //var LoanYear = LoanDate.split("-")[0];
        //var LoanMonth = LoanDate.split("-")[1];
        //var RateChangeYear = Date.split("-")[0];
        //var RateChangeMonth = Date.split("-")[1];
        RateChangeChart(CityID, Amount, BaseInterestRate, TenureYear, TenureMonth, LoanYearMonth, NewInterestRate, RateChangeYearMonth, "SameEmi");

    })
    function RateChangeChart(CityID, Amount, BaseInterestRate, TenureYear, TenureMonth, LoanYearMonth, NewInterestRate, RateChangeYearMonth, flag) {
        $http.get("/workplace/RateChange?CityID=" + CityID + "&Amount=" + Amount + "&BaseInterestRate=" + BaseInterestRate + "&TenureYear=" + TenureYear + "&TenureMonth=" + TenureMonth + "&LoanYearMonth=" + LoanYearMonth + "&NewInterestRate=" + NewInterestRate + "&RateChangeYearMonth=" + RateChangeYearMonth + "&flag=" + flag).then(function mySuccess(response) {
            $scope.RateChangeCal = response.data;
            var Data = $scope.RateChangeCal;
            var total_interest = Data[0].TotalInterest;
            var new_interest = Data[1].TotalInterest;
            if (parseInt(total_interest) > parseInt(new_interest)) {
                var baseinper = total_interest * 100 / total_interest;
                var newinper = new_interest * 100 / total_interest;
                $("#BaseHeight").css({ "width": +baseinper + "%" });
                $("#NewHeight").css({ "width": +newinper + "%" });

                var total_interest2 = Data[0].TotalInterest;
                var new_interest2 = Data[2].TotalInterest;

                var baseinper2 = total_interest2 * 100 / total_interest2;
                var newinper2 = new_interest2 * 100 / total_interest2;
                $("#BaseHeight2").css({ "width": +baseinper2 + "%" });
                $("#NewHeight2").css({ "width": +newinper2 + "%" });
            }
            else {
                var baseinper = new_interest * 100 / new_interest;
                var newinper = total_interest * 100 / new_interest;
                $("#BaseHeight").css({ "width": +newinper + "%" });
                $("#NewHeight").css({ "width": +baseinper + "%" });

                var total_interest2 = Data[0].TotalInterest;
                var new_interest2 = Data[2].TotalInterest;

                var baseinper2 = new_interest2 * 100 / new_interest2;
                var newinper2 = total_interest2 * 100 / new_interest2;
                $("#BaseHeight2").css({ "width": +newinper2 + "%" });
                $("#NewHeight2").css({ "width": +baseinper2 + "%" });
            }

        });
    }
    $scope.LoanTransfer = function (CityID, Amount, BaseInterestRate, CurrentTenureYear, CurrentTenureMonth, CurrentLoanYearMonth, NewInterestRate, NewTenureYear, NewTenureMonth,
        NewLoanYearMonth) {
        $http.get("/workplace/LoanTransfer?CityID=" + CityID + "&Amount=" + Amount + "&BaseInterestRate=" + BaseInterestRate + "&CurrentTenureYear=" + CurrentTenureYear +
            "&CurrentTenureMonth=" + CurrentTenureMonth + "&CurrentLoanYearMonth=" + CurrentLoanYearMonth + "&NewInterestRate=" + NewInterestRate +
            "&NewTenureYear=" + NewTenureYear + "&NewTenureMonth=" + NewTenureMonth + "&NewLoanYearMonth=" + NewLoanYearMonth).then(function mySuccess(response) {
                var Data = $.parseJSON(response.data.ActionResult.result);
                $scope.LoanTransferCal = Data;
        });
    }
    $scope.LoanAffordability = function (GrossMonthlySalary, StatutoryDeductions, OtherEMIs, Years, Months, DownPayment, InterestRatePA) {
        $http.get("/workplace/LoanAffordability?GrossMonthlySalary=" + GrossMonthlySalary + "&StatutoryDeductions=" + StatutoryDeductions + "&OtherEMIs=" + OtherEMIs +
            "&Years=" + Years + "&Months=" + Months + "&DownPayment=" + DownPayment +"&InterestRatePA=" + InterestRatePA).then(function mySuccess(response) {
                var Data = $.parseJSON(response.data.ActionResult.result);
                $scope.AffordabilityCal = Data[0];
            });
    }
    $scope.PrePayment = function (CityID, Amount, InterestRate, TenureYear, TenureMonth, EMIsPaid, PrepaymentAmount) {
        $http.get("/workplace/PrePayment?CityID=" + CityID + "&Amount=" + Amount + "&InterestRate=" + InterestRate + "&TenureYear=" + TenureYear +
            "&TenureMonth=" + TenureMonth + "&EMIsPaid=" + EMIsPaid + "&PrepaymentAmount=" + PrepaymentAmount).then(function mySuccess(response) {
                var Data = $.parseJSON(response.data.ActionResult.result);
                $scope.PrePaymentCal = Data;
            });
    }
    //function Tootlstohelp(id, type) {
    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/Tootlstohelp",
    //        data: { id: id, type: type },
    //        async: false,
    //        success: function (response) {
    //            showpopdiv(response);
    //        }
    //    });
    //}
    //$(document).on('click', '.OpenMapOxyzenhomes', function () {
    //    var Project_id = $(this).attr("Project_id");
    //    MapBindOxy(Project_id);
    //})
    //function MapBindOxy(project_id) {
    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/MapBindOxy",
    //        data: { project_id: project_id },
    //        async: false,
    //        success: function (response) {
    //            showpopdiv(response);
    //        }
    //    });
    //}
    $(document).on("change", ".imgView", function () {
        var value = $(this).attr("value");
        if (value == "2D") {
            $(".Image2dShowhide").removeClass("hide");
            $(".Image3dShowhide").addClass("hide");
        }
        else if (value == "3D") {
            $(".Image2dShowhide").addClass("hide");
            $(".Image3dShowhide").removeClass("hide");
        }
    });
    function config_Details(project_config_id) {
        $http.get("/workplace/_configDetails?project_config_id=" + project_config_id).then(function mySuccess(response) {
            $scope.Config_List = response.data;
        });
    }
    $scope.showconfig_details = function () {
        var Data = this.x;
        $scope.ProjConfig = Data;
        $scope.P_ConfigName = Data.config;
        $("#Projconfiguration").modal("open");
        $http.get("/workplace/bindconfigroomdetails?project_config_id=" + Data.project_config_id).then(function mySuccess(response) {
            $scope.ProjRooms = response.data;
            $scope.ProjRooms.proname = Data.project_name;
        });
    }
    $(document).on('click', '.ProjAvailability', function () {
        var project_id = $(this).attr('project_id');
        var Project_Config_Id = $(this).attr('project_config_id');
        var ReraID = $(".buildingoverRERA .highlightselected").attr("ReraID");
        if (ReraID == undefined) {
            ReraID = $(".ProjReraID").attr("ReraID");
        }
        $http.get("/workplace/Partial_Availability?Project_Config_Id=" + Project_Config_Id + "&project_id=" + project_id + "&ReraID=" + ReraID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.ProjAvailTab1 = Data.table;
            $scope.ProjAvail = Data.table1;

        });
    });
    $(document).on("click", ".ProjEmi", function () {
        var ProjectConfigID = $(this).attr("project_config_id");
        var DownPayment = "0.0";
        var BaseInterestRate = "6.5";
        OH_Get_Project_Config_EMIs(ProjectConfigID, DownPayment, BaseInterestRate);
    });
    $(document).on("change", ".ProjEmiInputs", function () {
        var ProjectConfigID = $(".ProjEmi").attr("project_config_id");
        var DownPayment = $("#DownPaymentEmi").val();
        //DownPayment = DownPayment.replace("₹", "").replace(",", "");
        var BaseInterestRate = $("#InterestEmi").val();
        OH_Get_Project_Config_EMIs(ProjectConfigID, DownPayment, BaseInterestRate);
    });
    function OH_Get_Project_Config_EMIs(ProjectConfigID, DownPayment, BaseInterestRate) {
        $http.get("/workplace/OH_Get_Project_Config_EMIs?ProjectConfigID=" + ProjectConfigID + "&DownPayment=" + DownPayment + "&BaseInterestRate=" + BaseInterestRate).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.ProjEMIList = Data.table;
            $scope.ProjEMIData = Data.table1;
        });
    }

    function OH_get_project_sellers(ProjectID) {
        $http.get("/workplace/OH_get_project_sellers?ProjectID=" + ProjectID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.SellerContList = Data.table;
        });
    }
    $(document).on('click', '.Projfloorlayout', function () {
        var FloorLayoutID = $(this).attr("Floor_LayoutID");
        var project_id = $(this).attr('Project_Id');
        var BuildingID = "0";
        $(".ForFloorsShowHide").removeClass("hide");
        $(".ForBuildingShowHide").addClass("hide");
        BindBuildingFloor(project_id, BuildingID, FloorLayoutID);

    });

    ///*********** Show Detailed Price *************/////
    $(document).on('click', '#showdetailPrice', function () {
        var ProjectID = $(this).attr('project_id');
        var proconfigid = $(this).attr('project_config_id');
        $http.get("/workplace/MobileDetailPricesheet?ProjectID=" + ProjectID + "&Project_Config_Id=" + proconfigid + "&SalesPrice=0").then(function mySuccess(response) {
            $scope.PriceDetails = response.data;
        });
    });
    $(document).on("click", ".PriceCal1", function () {
        var ProjectID = $("#showdetailPrice").attr('project_id');// $(".pricepaymentsheetdetail").attr('project_id');
        var proconfigid = $("#showdetailPrice").attr('project_config_id');
        var salesprice = $("#txtpricetab").val();
        var Landrate = $("#txtlandrate").val();

        $http.get("/workplace/MobileDetailPricesheet?ProjectID=" + ProjectID + "&Project_Config_Id=" + proconfigid + "&SalesPrice=" + salesprice + "&landrate=" + Landrate).then(function mySuccess(response) {
            $scope.PriceDetails = response.data;
        });
    });
    $(document).on("click", ".PriceCalTotal", function () {
        var ProjectID = $("#showdetailPrice").attr('project_id');// $(".pricepaymentsheetdetail").attr('project_id');
        var proconfigid = $("#showdetailPrice").attr('project_config_id');
        var Totalprice = $("#lblaiv").val();
        var Landrate = $("#txtlandrate").val();
        var unitcode = $(".priceunitcode").attr("unitcodevalue");
        var floorno = $(".pricefloorno").attr("floornumbervalue");
        var Areatypeid = $(".areadropdown").find("option:selected").attr("value");

        $http.get("/workplace/PricesheetTotal?ProjectID=" + ProjectID + "&Project_Config_Id=" + proconfigid + "&SalesPrice=" + Totalprice + "&FloorID=" + floorno + "&landrate=" + Landrate + "&UnitID=" + unitcode + "&BasicAreaTypeID=" + Areatypeid).then(function mySuccess(response) {
            $scope.PriceDetails = response.data;
        });
    });

    $(document).on('click', '#btnEmailPricelist', function () {

        var htmlis = $(".downloadpricesheet").html();
        var emailpc = hidemail;
        var msgpc = '';
        if (emailpc == "") {
            alert("Please Login to Email ..!");
            return false;
        } else {
            $.ajax({
                type: "POST",
                url: "https://www.oxyzenhomes.com/Web/SendPDFEmail",
                data: { 'htmlis': htmlis, 'emailpc': emailpc, 'msgpc': msgpc },
                success: function (response) {
                    alert("Pricesheet is sent to your email.");
                },
                error: function (response) {
                    alert("Something went wrong.");
                }
            });
        }
    });


    $(document).on('click', '.pricesheetdownload', function () {
        var divToPrint = $(".downloadpricesheet").html();
        newWin = window.open("");
        newWin.document.write(divToPrint);
        newWin.print();
        newWin.close();
    });
    $(document).on('click', '.pdf_download', function () {
        var ProjectID = $(this).attr('ProjectID');
        var proconfigid = $(this).attr('Project_Config_Id');
        var Mode = $(this).attr("Mode");
        var DownloadType = $(this).attr("DownloadType");
        //var ProjectID = "5";
        //var proconfigid = "2918";
        var SalesPrice = $("#txtpricetab").val();
        //var SalesPrice = "0";
        var landrate = $("#txtlandrate").val();
        var UnitID = $(".priceunitcode").attr("unitcodevalue");
        if (UnitID == undefined) {
            UnitID = "";
        }
        var FloorID = $(".pricefloorno").attr("floornumbervalue");
        if (FloorID == undefined) {
            FloorID = "";
        }
        var BasicAreaTypeID = $(".areadropdown").find("option:selected").attr("value");
        if (BasicAreaTypeID == undefined) {
            BasicAreaTypeID = "";
        }
        $http.get("/workplace/PricSheetReport?ProjectID=" + ProjectID + "&Project_Config_Id=" + proconfigid + "&id=" + Mode + "&SalesPrice=" + SalesPrice + "&landrate=" + landrate + "&FloorID=" + FloorID + "&UnitID=" + UnitID + "&BasicAreaTypeID=" + BasicAreaTypeID).then(function mySuccess(response) {
            var UrlDoc = response.data;
            if (DownloadType == "Share") {
                var GrpvShareobj = "";
                GrpvShareobj = { title: 'Homes', text: "", url: UrlDoc }
                GrpvShare(GrpvShareobj);
            }
            else if (DownloadType == "Mail") {
                var email = $("#user_email").attr("value");
                var name = $("#user_name").attr("value");
                var Project_name = $scope.PriceDetails.name;
                $http.get("/OxyzenCRM/SendMailPriceSheet?Url=" + UrlDoc + "&Project_name=" + Project_name + "&email=" + email + "&name=" + name).then(function mySuccess(response) {
                    if (response.data == "Accepted") {
                        M.toast({ html: "Mail sent on your email." }, 1000);
                    }
                });
            }
            else if (DownloadType == "Print") {
                //$('#frmPDF').attr('src', '@Url.Content("~/")' + result);
                //$('#gravine_browser').modal("open");
                //$("iframe[name=gravine_browser]").attr("src", "https://m.oxyzenhomes.com/web/RateChange?CityID=" + CityID + "&From=Grapevine&backpage=" + window.location.href);
                //$("body").css("overflow", "hidden");
                //setTimeout(function () {
                //    frame = document.getElementById("frmPDF");
                //    frameframedoc = frame.contentWindow;
                //    framedoc.focus();
                //    framedoc.print();
                //}, 1000);
            }
            else {
                var agent = navigator.userAgent.toLowerCase();
                var isAndroid = agent.indexOf("android webview") > -1;
                if (!isAndroid) {
                    //window.location.href = UrlDoc;
                    window.open(UrlDoc, "_blank");
                }
                else {
                    window.location.href = "intent://downloadfile&" + UrlDoc + "#Intent;scheme=http;";
                }
            }

        });
    });
    ///*********** End Show Detailed Price *************/////
    $(document).on('click', '.DownloadRera', function () {
        var agent = navigator.userAgent.toLowerCase();
        var isAndroid = agent.indexOf("android webview") > -1;
        if (!isAndroid) {
            var ReraFile = $(this).attr("ReraFile");
            window.open(ReraFile, "_blank");
            //window.location.href =  ReraFile;
        }
        else {
            var ReraFile = $(this).attr("ReraFile");
            window.location.href = "intent://downloadfile&" + ReraFile + "#Intent;scheme=http;";
        }

    });
    $(document).on('click', '.tbing4', function () {
        $('.tbing4').removeClass('mybtn-active');
        $(this).addClass('mybtn-active');
    })
    $(document).on('click', '.tbing2', function () {
        $('.tbing2').removeClass('mybtn-active');
        $(this).addClass('mybtn-active');
    })
    $(document).on('click', '.tbing3', function () {
        $('.tbing3').removeClass('mybtn-active');
        $(this).addClass('mybtn-active');
    })
    $(document).on('click', '.tbing', function () {
        $('.tbing').removeClass('mybtn-active');
        $(this).addClass('mybtn-active');
    })
    $(document).on('click', '.TabActiveProj', function () {
        var tabName = $(this).attr("tabName");
        var classname = $(this).attr("classname");
        tab(tabName, classname)
        if (tabName == "3d") {
            matcarousel($("#SiteLayout3DPhotoslide"));
        }
        if (tabName == "2d") {
            matcarousel($("#SiteLayout2DPhotoslide"));
        }
    })
    function tab(tabName, classname) {
        if (classname == 'divtab') {
            var i;
            var x = document.getElementsByClassName("divtab");
            for (i = 0; i < x.length; i++) {
                x[i].style.display = "none";
            }
            document.getElementById(tabName).style.display = "block";
        }
    }
    //Project Response
    $(document).on("click", ".ProjResponseOffer", function () {
        if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
            NewFrom = "SiteVisit";
            //$("#UserLoginPopup").modal("open");
            //return false;
        }
        var val = TrueCallerCheck();
        if (val) {
            var ResponseID = "0";
            var ResponseStatusID = "26";//Site Visit Requested
            var Project_id = $(this).attr("Project_id");
            var ResponseText = "";
            var ResponseFeedChannelID = $("#user_FeedChannelID").val();
            var AssociateFeedChannelID = "0";
            var ProjectTitle = "";
            SaveProjectResponse(ResponseID, Project_id, ResponseFeedChannelID, ResponseStatusID, ResponseText, AssociateFeedChannelID, "", ProjectTitle);
            M.toast({ html: "Your request for site visit has been sent." }, 1000);
        }
    });
    $(document).on("click", ".ProjResponseSiteVisit", function () {
        if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
            NewFrom = "SiteVisit";
            //$("#UserLoginPopup").modal("open");
            //return false;
        }
        var val = TrueCallerCheck();
        if (val) {
            var ResponseID = "0";
            var ResponseStatusID = "26";//Site Visit Requested
            var Project_id = $(this).attr("Project_id");
            var ResponseText = "";
            var ResponseFeedChannelID = $("#user_FeedChannelID").val();
            var AssociateFeedChannelID = $(this).attr("FeedChannelID");
            var ProjectTitle = "";
            SaveProjectResponse(ResponseID, Project_id, ResponseFeedChannelID, ResponseStatusID, ResponseText, AssociateFeedChannelID, "", ProjectTitle);
            M.toast({ html: "Your request for site visit has been sent." }, 1000);
        }
    });
    $(document).on("click", ".SetProjCallValue", function () {
        if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
            $("#OpenCallPopupProj").modal("close");
            NewFrom = "Call";
            //$("#UserLoginPopup").modal("open");
            //return false;
        }
        var val = TrueCallerCheck();
        if (val) {
            var FeedChannelID = $(this).attr("FeedChannelID");
            $(".ProjResponseCall").attr("FeedChannelID", FeedChannelID);
            $("#SendMessage").attr("sendtofeedchannelid", FeedChannelID);
            $(".StartVideoCall").attr("FeedChannelID", FeedChannelID);
            $(".StartAudioCall").attr("FeedChannelID", FeedChannelID);

            var Mobile = $(this).attr("Mobile");
            Mobile = Mobile.replace('-', '').replace('+91', '');
            var Intent = "intent://CallToLeadUser&Mobile=" + Mobile + "#Intent;scheme=https;";
            $(".SetValuesCallProj").attr("href", Intent);
            window.location.href = "intent://CheckPermission#Intent;scheme=http;";
        }
    });
    $(document).on("click", ".ProjResponseCall", function (e) {
        var ResponseStatusID = $(this).attr("ResponseStatusID");
        var Project_id = $(this).attr("Project_id");
        var ResponseFeedChannelID = $("#user_FeedChannelID").val();
        var ResponseText = $(".ProjResponseCall").attr("HousingUnitConfigID");
        var ResponseID = "0";
        var AssociateFeedChannelID = $(this).attr("FeedChannelID");
        $("#SendMessage").attr("sendtofeedchannelid", AssociateFeedChannelID);
        var ProjectTitle = "";
        SaveProjectResponse(ResponseID, Project_id, ResponseFeedChannelID, ResponseStatusID, ResponseText, AssociateFeedChannelID, "", ProjectTitle);
    });
    $(document).on('click', '.SetMessageDetailProj', function () {
        if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
            $("#OpenMessagePopupProj").modal("close");
            NewFrom = "Message";
            //$("#UserLoginPopup").modal("open");
            //return false;
        }
        var val = TrueCallerCheck();
        if (val) {
            var FeedChannelID = $(this).attr("FeedChannelID");
            $(".gotofeedsgroup").attr("FeedChannelID", FeedChannelID);
            var Mobile = $(this).attr("Mobile");
            var Associate_email = $(this).attr("Associate_email");
            var Link = "whatsapp://send?text=&phone=91" + Mobile;
            $(".SetValueswhatsappProj").attr("href", Link);
            var Mail = "mailto:" + Associate_email;
            $(".SetMailProj").attr("href", Mail);
            var FeedChannelID = $(this).attr("FeedChannelID");
            $(".ProjResponseMessage").attr("FeedChannelID", FeedChannelID);
        }
    });
    $(document).on("click", ".ProjResponseMessage", function (e) {
        var ResponseStatusID = $(this).attr("ResponseStatusID");
        var Project_id = $(this).attr("Project_id");
        var ResponseFeedChannelID = $("#user_FeedChannelID").val();
        var ResponseText = "";
        var ResponseID = "0";
        var AssociateFeedChannelID = $(this).attr("FeedChannelID");
        var ResponseChannelID = $(this).attr("ResponseChannelID");
        var ProjectTitle = "";
        SaveProjectResponse(ResponseID, Project_id, ResponseFeedChannelID, ResponseStatusID, ResponseText, AssociateFeedChannelID, ResponseChannelID, ProjectTitle);
    });
    $(document).on("click", ".setProjValuesQuestion", function () {
        var FeedChannelID = $(this).attr("FeedChannelID");
        $(".ProjAskNowQuestion").attr("FeedChannelID", FeedChannelID);
    });
    $(document).on("click", ".ProjAskNowQuestion", function (e) {
        var ResponseStatusID = "30;"
        var Project_id = $(this).attr("Project_id");
        var ResponseFeedChannelID = $("#user_FeedChannelID").val();
        var ResponseText = $("#ProjAskQuestionText").val();
        var ResponseID = "0";
        var AssociateFeedChannelID = $(this).attr("FeedChannelID");
        var ProjectTitle = "";
        SaveProjectResponse(ResponseID, Project_id, ResponseFeedChannelID, ResponseStatusID, ResponseText, AssociateFeedChannelID, "", ProjectTitle);
    });
    $scope.ProjBookNow = function (Project_id, generate_unit_name) {
        var ResponseStatusID = "45";
        var ResponseFeedChannelID = $("#user_FeedChannelID").val();
        var ResponseText = $scope.ProjectName + "-" + generate_unit_name;
        var ResponseID = "0";
        var AssociateFeedChannelID = "0";
        SaveProjectResponse(ResponseID, Project_id, ResponseFeedChannelID, ResponseStatusID, ResponseText, AssociateFeedChannelID, "", $scope.ProjectName);
        M.toast({ html: "Booking Request Sent." }, 1000);
    }
    function SaveProjectResponse(ResponseID, ProjectID, ResponseFeedChannelID, ResponseStatusID, ResponseText, AssociateFeedChannelID, ResponseChannelID, ProjectTitle) {
        $.ajax({
            url: "/workplace/SaveProjectResponse",
            data: {
                ResponseID: ResponseID, ProjectID: ProjectID, ResponseFeedChannelID: ResponseFeedChannelID, ResponseStatusID: ResponseStatusID, ResponseText: ResponseText,
                AssociateFeedChannelID: AssociateFeedChannelID, ResponseChannelID: ResponseChannelID
            },
            success: function (Response) {
                //var ResponseStatus = "";
                //var Resp = $scope.Response_Status;
                //if (Resp != undefined) {
                //    $.each(Resp, function () {
                //        if (ResponseStatusID == this.ResponseStatusID) {
                //            ResponseStatus = this.ResponseStatus;
                //        }
                //    })
                //}
                //else {
                //    $.ajax({
                //        url: "/workplace/crm_get_feed_listing_Response_Status",
                //        data: {
                //            ListCategoryID: "7"
                //        },
                //        async: false,
                //        success: function (Response2) {
                //            $scope.Response_Status = Response2;
                //            Resp = $scope.Response_Status;
                //            if (Resp.length > 0) {
                //                $.each(Resp, function () {
                //                    if (ResponseStatusID == this.ResponseStatusID) {
                //                        ResponseStatus = this.ResponseStatus;
                //                    }
                //                })
                //            }
                //        }
                //    });
                //}
                //var UserFeedChannelID = $("#user_FeedChannelID").val();
                //var user_name = $("#user_name").val();
                ////var ListingByFeedChannelID = AssociateFeedChannelID;
                //var ListingByFeedChannelID = AssociateFeedChannelID;
                ////var ListingPic = Data.FeedObjectFilePath;
                //var FeedChannel_Detail = GetUserName(ListingByFeedChannelID);
                //var FeedChannel_Name = FeedChannel_Detail.full_name;
                //var FeedChannel_email = FeedChannel_Detail.email;
                //var Profile_Pic = FeedChannel_Detail.Profile_Pic;
                //var AlertType = "UserToAdvertiser";
                //var Message = user_name + " has " + ResponseStatus + " for your Project" + " " + ProjectTitle + "!~" + ProjectID + "~" + AlertType + "~" + UserFeedChannelID;

                //SendMessageNotification(UserFeedChannelID, ListingByFeedChannelID, Message, "Oxy_Homes", "0", "0", Profile_Pic, FeedChannel_Name);
                //var ContactID = FeedChannel_Detail.ContactID;
                //var ParticipantTypeID = FeedChannel_Detail.ParticipantTypeID;
                //$("#SendMessage").attr("sendToFeedChannelID", ListingByFeedChannelID);
                //$("#SendMessage").attr("sendToFeedChannelGroupID", ContactID);
                //$("#SendMessage").attr("participanttypeid", ParticipantTypeID);
                //var MessageEmail = user_name + " has " + ResponseStatus + " for your Project" + " " + ProjectTitle;
                //var EmailType = "User To Advertiser";
                //SendProjectEmail(FeedChannel_email, FeedChannel_Name, UserFeedChannelID, MessageEmail, "UserToAdvertiser", EmailType, ProjectID);
                ////NotificationListing(UserFeedChannelID, ListingID, "UserToAdvertiser", MessageEmail);
                //SendProjectMessage(ProjectID);
            }
        });
    }
    $(document).on("click", ".GetAssociate", function (e) {

        var ProjectID = $(this).attr("Project_id");
        $(".ProjResponseCall").attr("Project_id", ProjectID)
        $(".ProjResponseMessage").attr("Project_id", ProjectID)
        $(".ProjResponseSiteVisit").attr("Project_id", ProjectID)
        $(".ProjAskNowQuestion").attr("Project_id", ProjectID)
        var From = $(this).attr("From");
        var HousingUnitConfigID = $(this).attr("HousingUnitConfigID");
        if (HousingUnitConfigID == undefined) {
            HousingUnitConfigID = "";
        }
        $(".ProjResponseCall").attr("HousingUnitConfigID", HousingUnitConfigID);
        OH_Get_Next_Lead_Associate(ProjectID, From);
        if (From == "Call") {
            if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
                $("#OpenCallPopupProj").modal("close");
                NewFrom = "Message";
            }
            var val = TrueCallerCheck();
            if (val) {
                $("#OpenCallPopupProj").modal("open");
            }
        }
        else if (From == "Message") {
            if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
                $("#OpenMessagePopupProj").modal("close");
                NewFrom = "Message";
            }
            var val = TrueCallerCheck();
            if (val) {
                $("#OpenMessagePopupProj").modal("open");
            }
        }
        else if (From == "SiteVisit") {
            $(".CallShowHide").addClass("hide");
            $(".MessageShowHide").addClass("hide");
            $(".SiteVisitShowHide").removeClass("hide");
            $(".QuestionShowHide").addClass("hide");
            $(".ProjResponseHeader").html("Request Site Visit");
        }
        else if (From == "Question") {
            $(".CallShowHide").addClass("hide");
            $(".MessageShowHide").addClass("hide");
            $(".SiteVisitShowHide").addClass("hide");
            $(".QuestionShowHide").removeClass("hide");
            $(".ProjResponseHeader").html("Ask Question");
        }

    });

    function OH_Get_Next_Lead_Associate(ProjectID, From) {
        $http.get("/workplace/OH_Get_Next_Lead_Associate?ProjectID=" + ProjectID).then(function mySuccess(response) {
            $scope.Lead_Associate = response.data;
            if (From != "" && From != undefined && From != "Message" && From != "Call") {
                $("#ProjResponse").modal("open");
            }
        });
    }
    function SendProjectEmail(email, Name, ResponseByFeedChannelID, Message, From, EmailType, ProjectID) {
        filterparameter = [];
        parameter1 = [];
        parameter2 = [];
        //var SaleListingID = $(".GetResponseOnListing").attr("SaleListingID");
        Pushfiltervalues(30, ProjectID, '');
        Updatefiltervalues(filterparameter, parameter1, parameter2, "0");
        $.ajax({
            type: "GET",
            url: "/workplace/SendProjectEmail",
            data: { Email: email, Name: Name, ProjectID: ProjectID, Message: Message, ResponseByFeedChannelID: ResponseByFeedChannelID, From: From, EmailType: EmailType },
            async: false,
            success: function (response) {
            }
        });
    }
    //SendProjectMessage("4");
    function SendProjectMessage(ProjectID) {
        filterparameter = [];
        parameter1 = [];
        parameter2 = [];
        //var SaleListingID = $(".GetResponseOnListing").attr("SaleListingID");
        Pushfiltervalues(30, ProjectID, '');
        Updatefiltervalues(filterparameter, parameter1, parameter2, "0");
        $http.get("/workplace/SendProjectMessage").then(function mySuccess(response) {
            $scope.MessageData = response.data;
            var Data = $scope.MessageData._PropertyDetail[0];
            var Rera = $scope.MessageData._ReraDetails[0];
            if (Data != undefined) {
                $(".MProjLogo").attr("src", Data.Project_Logo_logo);
                $(".MProjDevLogo").attr("src", Data.devloper_logo);
                $(".MprojBanner").attr("src", Data.Project_Logo);
                $(".MProjName").html(Data.Name);
                $(".MProjStatus").html(Data.UserStatus);
                $(".MProjDevName").html(Data.devloper_name);
                $(".MProjBhk_Caption").html(Data.Bhk_Caption);
                $(".MProjValue_Range").html(Data.Value_Range);
                $(".MProjLocCity").html(Data.locality_name + "," + Data.region_name);

                if (Rera != undefined) {
                    $(".MProjReraState").html(Rera.ReraState);
                    $(".MProjReraNum").html(Rera.Rera_Registration_Number);
                    $(".MProjReraDate").html(Rera.Possession_Date);
                    if (Rera.Possession_Date == "") {
                        $(".MProjReraDateShowHide").addClass("hide");
                    }
                }
                $(".MProjBHKCon").html(Data._ConfigurationDetail[0].BHK + " - " + Data._ConfigurationDetail[0].Config_Name_Extension);
                $(".MProjBHKConArea").html(Data._ConfigurationDetail[0].Area);
                $(".MProjBHKConPrice").html(Data._ConfigurationDetail[0].Price);
                if (Data._Feed_Like_Reactions.vLikeCount != "") {
                    $(".MProjLikeImage").html("src", Data._Feed_Like_Reactions._FeedLikeTypes[0].FeedLikeIcon);
                }
                $(".MProjLikeCount").html(Data._Feed_Like_Reactions.vLikeCount);
                $(".MProjCommentCount").html(Data._Feed_Like_Reactions.vCommentsCount);
                $(".MProjShareCount").html(Data._Feed_Like_Reactions.vShareCount);
                $(".MProjSeenCount").html(Data._Feed_Like_Reactions.vSeenCount);
                if (Data._Feed_Like_Reactions.MyLikeTypeID != "0") {
                    $(".LikeChecked").attr("checked", "checked");
                }
                //$("#MessageHtmlProject").modal("open");
                var Data = $("#MessageHtmlProject").html();
                $("#TextMessage").val(Data);
                PostFeedMessage("SendMessage");
            }
        });
    }
    //LoginSection
    $(document).on("click", ".SendOtp", function () {
        if (urlParam("NoOTP") == "1") {
            userlogin1();
        }
        else {
            userlogin();
        }
    });
    function userlogin() {
        var idd_prefix = "+91";
        var UserLoginNumber = $("#UserLoginNumber").val();
        if (UserLoginNumber != "") {
            if ($.isNumeric(UserLoginNumber)) {
                if (UserLoginNumber.length == 10) {
                    UserLoginNumber = idd_prefix + UserLoginNumber;
                    $(".LoginShowHide").addClass("hide");
                    $(".OTPShowHide").removeClass("hide");
                    SendgrapevineOTP(UserLoginNumber);
                }
                else {
                    alert('Please enter valid mobile no.');
                }
            }
            else {
                alert('Please enter valid user mobile.');
            }
        }
    }
    function SendgrapevineOTP(username) {
        $.ajax({
            type: "GET",
            url: "/workplace/SendOTP",
            data: { MobileNo: username },
            async: false,
            success: function (response) {
                $("#VerifyGrapeVineOTP").addClass("disabled");
                sessionStorage.setItem("OTP", response);
            }
        })
    }
    $(document).on("keyup", "#LoginOTP", function () {
        if ($(this).val().length == 6) {
            $("#VerifyGrapeVineOTP").removeClass("disabled");
        }
        else {
            $("#VerifyGrapeVineOTP").addClass("disabled");
        }
    });
    $(document).on("click", "#VerifyGrapeVineOTP", function () {
        var GrapevineOTP = $("#LoginOTP").val();
        var SentOTP = sessionStorage.getItem("OTP");
        if (GrapevineOTP == SentOTP) {
            //M.toast({ html: "Otp verification successful." }, 1000);
            userlogin1();
        }
        else {
            M.toast({ html: "Invalid Otp." }, 1000);
        }
    });
    function userlogin1() {
        var GrapevineOTP = $("#LoginOTP").val();
        var userid = $("#UserLoginNumber").val();
        var NoOtp = urlParam("NoOTP");
        if (NoOtp == undefined) {
            NoOtp = "";
        }
        if (userid.trim() != "") {

            $.ajax({
                type: "GET",
                url: "/workplace/LoginWithMobile",
                data: { usermobile: userid, OTP: GrapevineOTP },
                success: function (response) {
                    //applicant_id = GetCustomerAppID();
                    var msg = response.msg;
                    //if (msg == "New User" || msg == "No Name") {
                    M.toast({ html: "Otp verification successful." }, 1000);
                    $("#UserLoginPopup").modal("close");
                    //if (NoOtp == "1" && NewFrom == "") {
                    //    SaveProjectLoginResponse(urlParam("ProjectID"), "42");
                    //}
                    //SaveProjectLoginResponse(urlParam("ProjectID"), "42");
                    if (msg == "No Name") {
                        Saveusersignin();
                    }
                    else {
                        var islogin = response.islogin;
                        if (NewFrom == "") {
                            window.location.reload();
                        }
                        else {
                            var Url = window.location.href;
                            Url = Url + "&NewFrom=" + NewFrom;
                            window.location.href = Url;
                            window.location.reload();
                        }
                    }
                }
            })
        }
        else {
            alert("Please enter a valid mobile no");
        }

    };
    function Saveusersignin() {

        var mobile = $("#UserLoginNumber").val();
        var username = $("#LoginUserName").val();
        var useremail = "";
        var Gender = "";
        var Salutation = "";
        $.ajax({
            type: "GET",
            url: "/workplace/CheckSignin",
            data: { name: username, password: "", email: useremail, mobile: mobile, gender: Gender, salutation: Salutation },
            success: function (response) {
                if (response.msg == 'Email Already Exists' || response.msg == "Email already exists with other account." || response.msg == "Mobile already exists with other account.") {
                    M.toast({ html: response.msg });
                }
                else {
                    window.location.reload();
                }

            }
        });
    };

    //End LoginSection
    $scope.Set_salespriceareatype = function () {
        var value = $(".areadropdown").val();
        var Area_Description = $(".areadropdown").find("option[value='" + value + "']").attr("Area_Description");
        $(".SelectedValueArea").html(Area_Description);
    }
    //$(document).on("click", ".areadropdown", function () {
    //    var value = $(this).val();
    //    var Area_Description = $(this).find("option[value='" + value + "']").attr("Area_Description");
    //    $(".SelectedValueArea").html(Area_Description);
    //});
    $(document).on("click", ".ProjectLead", function () {
        var customer_applicant = $("#customer_applicant").val();
        if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
            NewFrom = $(this).attr("NewFrom");
            //$("#UserLoginPopup").modal("open");
            //return false;
        }
        var val = TrueCallerCheck();
        if (val) {
            var ProjectID = $(this).attr("Project_id");
            var FeedChannelID = $(this).attr("FeedChannelID");
            var ResponseStatusID = $(this).attr("ResponseStatusID");
            SaveProjectLoginResponse(ProjectID, ResponseStatusID);
            $http.get("/workplace/crm_insert_application_Feed_groups?ProjectID=" + ProjectID).then(function mySuccess(response) {
                var GroupFeedChannelId = response.data;
                InsertInvitations(GroupFeedChannelId);
            });
            InsertInvitations(FeedChannelID);
        }
    });
    function InsertInvitations(FeedChannelID) {
        var UserFeedChannelID = $("#user_FeedChannelID").val();
        $.ajax({
            type: "GET",
            url: "/workplace/InsertInvitations",
            data: { ToApplicantID: '', FeedChannelID: FeedChannelID, UserFeedChannelID: UserFeedChannelID },
            async: false,
            success: function (response) {
            }
        });
    }
    function SaveProjectLoginResponseOnce(ProjectID, ResponseStatusID) {
        var AssociateFeedChannelID = "0";
        var Associate = Project_Associate(ProjectID);
        if (Associate.length > 0) {
            AssociateFeedChannelID = Associate[0].AssociateFeedChannelID;
        }
        $.ajax({
            url: "/workplace/SaveProjectLoginResponse",
            data: {
                ProjectID: ProjectID, AssociateFeedChannelID: AssociateFeedChannelID, ResponseStatusID: ResponseStatusID
            },
            async: false,
            success: function (Response) {

            }
        });
    }
    function SaveProjectLoginResponse(ProjectID, ResponseStatusID) {
        var AssociateFeedChannelID = "0";
        var Associate = Project_Associate(ProjectID);
        if (Associate.length > 0) {
            AssociateFeedChannelID = Associate[0].AssociateFeedChannelID;
        }
        $.ajax({
            url: "/workplace/SaveProjectLoginResponse",
            data: {
                ProjectID: ProjectID, AssociateFeedChannelID: AssociateFeedChannelID, ResponseStatusID: ResponseStatusID
            },
            async: true,
            success: function (Response) {

            }
        });
    }
    function Project_Associate(ProjectID) {
        var Associate = [];
        $.ajax({
            type: "GET",
            url: "/workplace/OH_Get_Next_Lead_Associate",
            data: { ProjectID: ProjectID },
            async: false,
            success: function (response) {
                Associate = response;
            }
        });
        return Associate;
    }

    $(document).on("click", ".setSalesRangevalues", function () {
        var SalesPriceRangeFrom = $(this).attr("SalesPriceRangeFrom");
        var SalesPriceRangeTo = $(this).attr("SalesPriceRangeTo");
        var AgencyFeedChannelID = $(this).attr("AgencyFeedChannelID");
        $("#SalesValueFrom").val(SalesPriceRangeFrom);
        $("#SalesValueTo").val(SalesPriceRangeTo);
        $(".UpdateSalesValues").attr("AgencyFeedChannelID", AgencyFeedChannelID);
    })
    $(document).on("click", ".UpdateSalesValues", function () {
        var AgencyFeedChannelID = $(this).attr("AgencyFeedChannelID");
        var SalesPriceRangeFrom = $("#SalesValueFrom").val();
        var SalesPriceRangeTo = $("#SalesValueTo").val();
        UpdateAgencies("1", SalesPriceRangeFrom, SalesPriceRangeTo, AgencyFeedChannelID);
    })
    function UpdateAgencies(updateMode, SalesPriceRangeFrom, SalesPriceRangeTo, AgencyFeedChannelID) {
        $http.get("/workplace/UpdateAgenciesSalesPrice?updateMode=" + updateMode + "&SalesPriceRangeFrom=" + SalesPriceRangeFrom + "&SalesPriceRangeTo=" + SalesPriceRangeTo + "&AgencyFeedChannelID=" + AgencyFeedChannelID).then(function mySuccess(response) {
        });
    }

    function bindprojectsubtype(Mode) {
        $http.get("/workplace/bindprojectsubtype").then(function mySuccess(response) {
            $scope.PSubType = response.data;
            if (Mode == "Edit") {
                setTimeout(function () {
                    $.each($scope.AgencySingle._SingleAgencyDeals, function () {
                        $(".PSubTypes[Project_subtypeid='" + this.ProjectSubtypeID + "']").prop("checked", true);
                    });
                }, 500);
            }
        });
    }
    $(document).on("click", ".removeDiv", function () {
        $(this).parent().remove();
    });
    $(document).on("click", ".setAgencyDealsIn", function () {
        bindprojectsubtype("Edit");
    });
    $(document).on("change", ".PSubTypes", function () {
        var ProjectSubtypeID = $(this).attr("Project_subtypeid");
        var Sub_Type_Name = $(this).attr("Sub_Type_Name");
        var AgencyFeedChannelID = $(".setAgencyDealsIn").attr("AgencyFeedChannelID");

        if ($(this).prop("checked")) {
            UpdateAgencyDealsIn("Insert", AgencyFeedChannelID, ProjectSubtypeID)
        }
        else {
            UpdateAgencyDealsIn("Delete", AgencyFeedChannelID, ProjectSubtypeID)
        }
    });
    function UpdateAgencyDealsIn(updateMode, AgencyFeedChannelID, ProjectSubtypeID) {
        $http.get("/workplace/UpdateAgencyDealsIn?updateMode=" + updateMode + "&AgencyFeedChannelID=" + AgencyFeedChannelID + "&ProjectSubtypeID=" + ProjectSubtypeID).then(function mySuccess(response) {
            //$scope.BFloorLayout = response.data;
        });
    }

    $(document).on("click", ".setAgencyRera", function () {
        var AgencyFeedChannelID = $(this).attr("AgencyFeedChannelID");
        var State_Name = $(this).attr("State_Name");
        var ReraRegistrationStateID = $(this).attr("ReraRegistrationStateID");
        var RegistrationDate = $(this).attr("RegistrationDate");
        var Validupto = $(this).attr("Validupto");
        var ReraRegistrationNumber = $(this).attr("ReraRegistrationNumber");
        var RegistrationCertificate = $(this).attr("RegistrationCertificate");
        $("#AgencyReraState").val(State_Name);
        $("#AgencyReraState").attr("ReraRegistrationStateID", ReraRegistrationStateID);
        $("#ReraRegDate").val(RegistrationDate);
        $("#ReraValidUptoDate").val(Validupto);
        $("#ReraRegDate").attr("RegistrationDate", RegistrationDate);
        $("#ReraValidUptoDate").attr("Validupto", Validupto);
        $("#AgencyReraRegNumber").val(ReraRegistrationNumber);

        $(".UpdateAgencyRera").attr("AgencyFeedChannelID", AgencyFeedChannelID);
    });
    $(document).on("click", ".SelectAgencyRera", function () {
        var AgencyFeedChannelID = $(this).attr("AgencyFeedChannelID");
        var State_Name = $(this).attr("State_Name");
        var ReraRegistrationStateID = $(this).attr("ReraRegistrationStateID");
        var RegistrationDate = $(this).attr("RegistrationDate");
        var Validupto = $(this).attr("Validupto");
        var ReraRegistrationNumber = $(this).attr("ReraRegistrationNumber");
        var RegistrationCertificate = $(this).attr("RegistrationCertificate");
        $(".setAgencyRera").attr("AgencyFeedChannelID", AgencyFeedChannelID);
        $(".setAgencyRera").attr("State_Name", State_Name);
        $(".setAgencyRera").attr("ReraRegistrationStateID", ReraRegistrationStateID);
        $(".setAgencyRera").attr("RegistrationDate", RegistrationDate);
        $(".setAgencyRera").attr("Validupto", Validupto);
        $(".setAgencyRera").attr("ReraRegistrationNumber", ReraRegistrationNumber);
        $(".setAgencyRera").attr("RegistrationCertificate", RegistrationCertificate);
        $(".SelectionShowHide").removeClass("hide");
        $(".FirstSelectionShowHide").addClass("hide");
        $(".ReraStateName").html(State_Name);
        $(".ReraRegNum").html(ReraRegistrationNumber);
        $(".ReraRegDate").html(RegistrationDate);
    });
    $(document).on("click", ".UpdateAgencyRera", function () {
        var AgencyFeedChannelID = $(this).attr("AgencyFeedChannelID");
        var ReraRegistrationstateid = $("#AgencyReraState").attr("ReraRegistrationStateID");
        var RegistrationDate = $("#ReraRegDate").val();
        var Validupto = $("#ReraValidUptoDate").val();
        var ReraRegistrationNumber = $("#AgencyReraRegNumber").val();
        var RERACertificateFeedID = "0";
        OH_Insert_AgencyReraDetails("insert", AgencyFeedChannelID, ReraRegistrationstateid, ReraRegistrationNumber, RegistrationDate, Validupto, RERACertificateFeedID);
    });
    function OH_Insert_AgencyReraDetails(ActionType, AgencyFeedChannelID, ReraRegistrationstateid, ReraRegistrationNumber, RegistrationDate, validupto, RERACertificateFeedID, Mode) {
        $http.get("/workplace/OH_Insert_AgencyReraDetails?ActionType=" + ActionType + "&AgencyFeedChannelID=" + AgencyFeedChannelID + "&ReraRegistrationstateid=" + ReraRegistrationstateid + "&ReraRegistrationNumber=" + ReraRegistrationNumber + "&RegistrationDate=" + RegistrationDate + "&validupto=" + validupto + "&RERACertificateFeedID=" + RERACertificateFeedID).then(function mySuccess(response) {
            if (Mode != "FileUploaded" && ActionType == "insert") {
                var fileUpload = $("#Agency_ReraCertificate").get(0);
                var files = fileUpload.files;
                if (files.length > 0) {
                    UploadAgencyRera_Certificate(AgencyFeedChannelID, ReraRegistrationstateid, ReraRegistrationNumber, RegistrationDate, validupto);
                }
            }
        });
    }
    $scope.contactCompany = function (tabtype) {
        var Data = $("#ProfileCompany").html();
        if (Data.trim() == "") {
            ProfileCompanyAdd(0);
        }
        var From = "Pages";//Only when From Edit Page else do it blank
        contactcompanyModal("open", tabtype, From)

    }
    $(document).on("change", "#Agency_ReraCertificate", function () {
        resizePhotos(this).then((response) => {
            var fileUpload = $("#Agency_ReraCertificate").get(0);
            var files = fileUpload.files;
            var name = files[0].name;
            $("#Agency_ReraCertificateSrc").attr("src", URL.createObjectURL(files[0]));
            $(".Agency_ReraFileName").html(name);
        });
    });
    function UploadAgencyRera_Certificate(AgencyFeedChannelID, ReraRegistrationstateid, ReraRegistrationNumber, RegistrationDate, validupto) {
        var fileUpload = $("#Agency_ReraCertificate").get(0);
        var files = fileUpload.files;
        var name = files[0].name;
        var FolderPath = "Agency_ReraFile/" + AgencyFeedChannelID;
        var FileSize = "";
        if (window.FormData !== undefined && files.length > 0) {
            // Create FormData object
            var fileData = new FormData();
            // Looping over all files and add it to FormData object
            for (var i = 0; i < files.length; i++) {
                fileData.append(files[i].name, files[i]);
                FileSize = files[i].size;
            }
            if (FileSize > 100000) {
                $("#filedownload_progress").modal("open");
            }
            FileSize = formatBytes(FileSize, 2);
            $.ajax({
                cache: false,
                type: "POST",
                url: "/workplace/SendFileToFTP?FolderPath=" + FolderPath + "&website_id=9&FileName=" + name,
                data: fileData,
                processData: false,
                contentType: false,
                async: false,
                complete: function (response) {
                    response = JSON.parse(response.responseText);
                    $.each(response, function (i) {
                        var url = response[i].FileUrl;
                        var ImageFileLength = response[i].ImageFileLength;
                        var FeedObjectTypeID = response[i].FeedObjectTypeID;
                        var FeedObjectTypeID = "10";
                        var ApplicationFeedEventType_ID = "1";
                        var Target_ID = "1";
                        var BOTID = "0";
                        var FeedByContactid = "";
                        var Type = "";
                        var FeedID = get_sequence_FeedID(1);
                        crm_Insert_Feed_Post(AgencyFeedChannelID, "0", "", FeedObjectTypeID, "1", "3", ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "Text", "0", "0", "0", FeedID, "1");
                        crm_insert_feed_objects(FeedID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "", ImageFileLength, "2", "0.0");

                        OH_Insert_AgencyReraDetails("insert", AgencyFeedChannelID, ReraRegistrationstateid, ReraRegistrationNumber, RegistrationDate, validupto, FeedID);
                    });
                }
            });
        }
    }

    $(document).on("click", ".BindBadgeType", function () {
        crm_show_AgenciesBadgeType();
    });
    function crm_show_AgenciesBadgeType() {
        $http.get("/workplace/crm_show_AgenciesBadgeType").then(function mySuccess(response) {
            $scope.AgenciesBadgeType = response.data;
        });
    }
    $(document).on("change", ".AgencyBadgeRegionLoc", function () {
        var AgencyBadgeTypeID = $(this).attr("AgencyBadgeTypeID");
        var AgencyBadgeType = $(this).attr("AgencyBadgeType");
        $("#AgencyBadge").val(AgencyBadgeType);
        $("#AgencyBadge").attr("AgencyBadgeTypeID", AgencyBadgeTypeID);

    });
    $(document).on("click", ".setRegionLocalityDetail", function () {
        var AgencyFeedChannelID = $(this).attr("AgencyFeedChannelID");
        $(".SaveRegionLocality").attr("AgencyFeedChannelID", AgencyFeedChannelID);
    });
    $(document).on("click", ".SaveRegionLocality", function () {
        var AgencyFeedChannelID = $(this).attr("AgencyFeedChannelID");
        var AgencyBadgeTypeID = $("#AgencyBadge").attr("AgencyBadgeTypeID");
        var AgencyBadge = $("#AgencyBadge").val();
        var RegionID = $("#AgencyRegionLocality").attr("RegionID");
        var LocalityID = $("#AgencyRegionLocality").attr("LocalityID");
        var Region = $("#AgencyRegionLocality").val();
        var Name = Region + "-" + AgencyBadge;
        if ($("#Company_AddPage2").hasClass("open")) {
            $("#WrapLocation").append("<div class='chip white border2pxinherit d-flex alignv yellow-text text-oxy SelectedDiv' AgencyBadgeTypeID='" + AgencyBadgeTypeID + "' RegionID='" + RegionID + "' LocalityID='" + LocalityID + "'>" + Name + " <i class='material-icons removeDiv'>close</i></div>")
        }
        else {
            Insert_Agency_Recognitions("Insert", AgencyFeedChannelID, AgencyBadgeTypeID, RegionID, LocalityID);
            InsertOperationalRegion("Insert", AgencyFeedChannelID, RegionID, LocalityID);
        }
    });
    function Insert_Agency_Recognitions(ActionType, AgencyFeedChannelID, AgencyBadgeTypeID, RegionID, LocalityID) {
        $http.get("/workplace/Insert_Agency_Recognitions?ActionType=" + ActionType + "&AgencyFeedChannelID=" + AgencyFeedChannelID + "&AgencyBadgeTypeID=" + AgencyBadgeTypeID + "&RegionID=" + RegionID + "&LocalityID=" + LocalityID).then(function mySuccess(response) {
        });
    }
    function InsertOperationalRegion(ActionType, AgencyFeedChannelID, RegionID, LocalityID) {
        $http.get("/workplace/InsertOperationalRegion?ActionType=" + ActionType + "&AgencyFeedChannelID=" + AgencyFeedChannelID + "&RegionID=" + RegionID + "&LocalityID=" + LocalityID).then(function mySuccess(response) {
        });
    }
    $scope.DeleteRegion = function () {
        var Data = this.z;
        var AgencyFeedChannelID = $(".SaveRegionLocality").attr("AgencyFeedChannelID");
        var RegionID = Data.RegionID;
        var LocalityID = Data.LocalityID;
        var AgencyBadgeTypeID = Data.AgencyBadgeTypeID;
        Insert_Agency_Recognitions("Delete", AgencyFeedChannelID, AgencyBadgeTypeID, RegionID, LocalityID);
        InsertOperationalRegion("Delete", AgencyFeedChannelID, RegionID, LocalityID);
    }
    $(document).on("click", ".GetAllWorkSpaces", function () {
        var ActionType = "get space";
        //var FeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var FeedChannelID = "0";
        var ApplicationID = "0";
        var WorkSpaceID = "0";
        var workSpace = "";
        var SpaceID = "0";
        var Space = "";
        var Mode = "Edit";

        Get_feed_workspace(ActionType, FeedChannelID, ApplicationID, WorkSpaceID, workSpace, SpaceID, Space, Mode);
    });

    function Get_feed_workspace(ActionType, FeedChannelID, ApplicationID, WorkSpaceID, workSpace, SpaceID, Space, Mode) {
        $http.get("/Web/crm_insert_feed_workspace?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID + "&ApplicationID=" + ApplicationID + "&WorkSpaceID=" + WorkSpaceID + "&workSpace=" + workSpace + "&SpaceID=" + SpaceID + "&Space=" + Space).then(function mySuccess(response) {
            $scope.WorkSpaceResponse = response.data;
            if (Mode == "Edit") {
                setTimeout(function () {
                    $.each($scope.WorkSpaceResponse.space, function () {
                        $(".SelectWorkSpace[WorkSpaceID='" + this.WorkSpaceID + "'][SpaceID='" + this.SpaceID + "']").prop("checked", true);
                    });
                }, 500);
            }
        });
    }
    $(document).on("change", ".SelectWorkSpace", function () {
        var WorkSpaceID = $(this).attr("WorkSpaceID");
        var SpaceID = $(this).attr("SpaceID");
        var AgencyID = $(this).attr("Agency_ID");
        var AgencyFeedChannelID = $(this).attr("AgencyFeedChannelID");

        if ($(this).prop("checked")) {
            OH_Insert_AgencyWotkSpace("Insert", AgencyFeedChannelID, WorkSpaceID, SpaceID)
        }
        else {
            OH_Insert_AgencyWotkSpace("Delete", AgencyFeedChannelID, WorkSpaceID, SpaceID)
        }
    });
    function OH_Insert_AgencyWotkSpace(ActionType, AgencyFeedChannelID, WorkSpaceID, SpaceID) {
        $http.get("/workplace/OH_Insert_AgencyWotkSpace?ActionType=" + ActionType + "&AgencyFeedChannelID=" + AgencyFeedChannelID + "&WorkSpaceID=" + WorkSpaceID + "&SpaceID=" + SpaceID).then(function mySuccess(response) {
            //$scope.BFloorLayout = response.data;
        });
    }

    $(document).on("click", ".CreateRentProperty", function () {
        var Type = $(this).attr("Mode");
        OpenRentProp(Type);
    });

    //rent property
    function OpenRentProp(RentMode) {
        window.location.href = "intent://CheckInFlag=0&FeedID=0#Intent;scheme=http;";
        var customer_applicant = $("#customer_applicant").val();
        var LoginFeedChannelID = $("#user_FeedChannelID").val();

        var GetPropertyId = "";
        var LocationMode = "CurrentLocationMode";
        var CityID = "0";
        var LocalityID = "0";
        var Pincode = "";
        var streetaddress = "";
        var Latitude = "";
        var Longitude = "";
        var PlaceID = "";
        var FeedChannelID = $("#SelectResponsePageGroup").attr("FeedChannel_ID");
        if (FeedChannelID == "" || FeedChannelID == undefined || FeedChannelID == "0" || FeedChannelID == null) {
            FeedChannelID = GlobalLoginFeedChannelID;
        }
        var Project_type = "2";
        if (RentMode = "Land") {
            Project_type = "1";
        }
        else if (RentMode = "Commercial") {
            Project_type = "6";
        }
        $.ajax({
            type: "Post",
            url: "https://www.oxyzenhomes.com/Portfolio/CreatePropertyDetail",

            data: {
                WebsiteID: "9", Applicant_id: customer_applicant, CityID: CityID, LocalityID: LocalityID, Latitude: Latitude, Longitude: Longitude, address: streetaddress,
                Pincode: Pincode, PreferredEditWizard: "Rent Your Property Wizard", usertype: "3", UserTypeID: "", FeedChannelID: FeedChannelID, LocationMode: LocationMode,
                PlaceID: PlaceID, LoginFeedChannelID: LoginFeedChannelID, ProjectTypeID: Project_type
            },
            async: false,
            success: function (response) {
                if (response.j > 0) {
                    GetPropertyId = response.j;
                    var SaleListingID = response.ListingID;
                    var FeedChannelListingID = response.FeedChannelListingID;
                    if (GetPropertyId > 0) {

                        window.location.href = 'https://www.oxyzenhomes.com/RentalApp/Property/Homerent?appid=2&id=' + GetPropertyId + '&SaleListID=' + SaleListingID + '&view=mobileview&Contact_ID=' + customer_applicant + '&LoginFeedChannelID=' + LoginFeedChannelID + '&FeedChannelID=' + FeedChannelID + '&FeedChannelListingID=' + FeedChannelListingID + '&Project_type=' + Project_type + '&From=Grapevine&PrevPage=' + window.location.href;
                        // window.location.href = "https://www.oxyzenhomes.com/RentalApp/Property/Homerent?appid=2&id=" + GetPropertyId + "&view=mobileview&Contact_ID=" + customer_applicant + "&type=createindex";
                    }
                }
                else {
                    alert(response.msg);
                    $(".oxyhomeloader").hide();
                }
            },
            error: function (response) {
            }
        });
    }

    $(document).on("click", ".SetRentCallDetail", function () {
        var ListingID = $(this).attr("ListingID");
        $(".SaveUserRentCall").attr("ListingID", ListingID);
        var FeedChannelID = $(this).attr("FeedChannelID");
        var PropertyTitle = $(this).attr("PropertyTitle");
        $(".SaveUserRentCall").attr("PropertyTitle", PropertyTitle);
        $("#SendMessage").attr("sendtofeedchannelid", FeedChannelID);
        $(".StartVideoCall").attr("FeedChannelID", FeedChannelID);
        $(".StartAudioCall").attr("FeedChannelID", FeedChannelID);
        var Mobile = $(this).attr("Mobile");
        Mobile = Mobile.replace('-', '').replace('+91', '');
        var Intent = "intent://CallToLeadUser&Mobile=" + Mobile + "#Intent;scheme=https;";
        $(".RentValuesCall").attr("href", Intent);
        var Data = GetUserName(FeedChannelID);
        var FeedChannel_Name = Data.full_name;
        var Profile_Pic = Data.Profile_Pic;
        $("#OpenRentCallPopup").find(".AgentImage").attr("src", Profile_Pic);
        $("#OpenRentCallPopup").find(".AgentName").html(FeedChannel_Name);
        $("#OpenRentCallPopup").find(".AgentMobile").html(Mobile);
        window.location.href = "intent://CheckPermission#Intent;scheme=http;";
    });
    $(document).on('click', '.SetRentMessageDetail', function () {
        var FeedChannelID = $(this).attr("FeedChannelID");
        var Mobile = $(this).attr("Mobile");
        var Data = GetUserName(FeedChannelID);
        var FeedChannel_Name = Data.full_name;
        var Profile_Pic = Data.Profile_Pic;
        $("#OpenRentMessagePopup").find(".AgentImage").attr("src", Profile_Pic);
        $("#OpenRentMessagePopup").find(".AgentName").html(FeedChannel_Name);
        $("#OpenRentMessagePopup").find(".AgentMobile").html(Mobile);
        $(".gotofeedsgroup").attr("FeedChannelID", FeedChannelID);
        var Link = "whatsapp://send?text=&phone=91" + Mobile;
        $(".RentValueswhatsapp").attr("href", Link);
        var ListingID = $(this).attr("ListingID");
        var PropertyTitle = $(this).attr("PropertyTitle");
        $(".SaveUserRentMessage").attr("ListingID", ListingID);
        $(".SaveUserRentMessage").attr("PropertyTitle", PropertyTitle);

    });

    $(document).on("click", ".SaveUserRentCall", function (e) {
        var ResponseStatusID = $(this).attr("ResponseStatusID");
        var ListingID = $(this).attr("ListingID");
        var PropertyTitle = $(this).attr("PropertyTitle");
        SaveUserResponseRent(ListingID, ResponseStatusID, PropertyTitle, "", "0", "");
    });
    $(document).on("click", ".SaveUserRentMessage", function (e) {
        var ResponseStatusID = $(this).attr("ResponseStatusID");
        var ListingID = $(this).attr("ListingID");
        var PropertyTitle = $(this).attr("PropertyTitle");

        SaveUserResponseRent(ListingID, ResponseStatusID, PropertyTitle, "", "0", "");
    });
    $(document).on("click", ".RentSiteVisit", function () {
        var ResponseStatusID = "34";//Site Visit Requested
        var ListingID = $(this).attr("ListingID");
        var Starred = "0";
        var ResponseText = "";
        var PropertyTitle = $(this).attr("PropertyTitle");
        SaveUserResponseRent(ListingID, ResponseStatusID, PropertyTitle, ResponseText, Starred, "");
        M.toast({ html: "Your request for site visit has been sent." }, 1000);

    });
    $(document).on("click", ".setRentValuesQuestion", function () {
        var ListingID = $(this).attr("ListingID");
        var PropertyTitle = $(this).attr("PropertyTitle");
        $(".AskNowRentQuestion").attr("ListingID", ListingID);
        $(".AskNowRentQuestion").attr("PropertyTitle", PropertyTitle);
    });
    $(document).on("click", ".AskNowRentQuestion", function () {
        var ResponseStatusID = "38";
        var ListingID = $(this).attr("ListingID");
        var Starred = "0";
        var ResponseText = $("#AskRentQuestionText").val();
        if (ResponseText == "") {
            M.toast({ html: "Question Cannot be blank" }, 1000);
            return false;
        }
        var PropertyTitle = $(this).attr("PropertyTitle");
        SaveUserResponseRent(ListingID, ResponseStatusID, PropertyTitle, ResponseText, Starred, "");
        M.toast({ html: "Your Question has been sent." }, 1000);
    });
    $(document).on("click", "#SendOfferRent", function () {
        var ResponseStatusID = "35";//Offered
        var ListingID = $(this).attr("ListingID");
        var PropertyTitle = $(this).attr("PropertyTitle");
        var ResponseOfferValue = $("#GettotalBidAmount").val();
        SaveUserResponseRent(ListingID, ResponseStatusID, PropertyTitle, "", "0", ResponseOfferValue);
        M.toast({ html: "Bid Submitted, Wait for Reply" }, 1000);
    });
    function Rent_Response_Status(ResponseStatusID) {
        var ResponseStatus = "";
        $.ajax({
            url: "/workplace/crm_get_feed_listing_Response_Status",
            data: {
                ListCategoryID: "6"
            },
            async: false,
            success: function (Response2) {
                $scope.RentResponse_Status = Response2;
                Resp = $scope.RentResponse_Status;
                if (Resp.length > 0) {
                    $.each(Resp, function () {
                        if (ResponseStatusID == this.ResponseStatusID) {
                            ResponseStatus = this.ResponseStatus;
                        }
                    })
                }
            }
        });
        return ResponseStatus;
    }

    function SaveUserResponseRent(ListingID, ResponseStatusID, PropertyTitle, ResponseText, Starred, ResponseOfferValue) {
        var ResponseButtonID = "1";
        var LabelID = "1";
        var ResponseName = $("#user_name").val();
        var ResponseEmail = $("#user_email").val();
        var ResponseMobile = $("#user_mobile").val();
        var ResponseByFeedChannelID = $("#user_FeedChannelID").val();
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
                    ResponseOfferValue: ResponseOfferValue, ResponseMobile: ResponseMobile
                },
                success: function (Response) {
                    var ResponseStatus = "";
                    var Resp = $scope.RentResponse_Status;
                    if (Resp != undefined) {
                        $.each(Resp, function () {
                            if (ResponseStatusID == this.ResponseStatusID) {
                                ResponseStatus = this.ResponseStatus;
                            }
                        })
                    }
                    else {
                        ResponseStatus = Rent_Response_Status(ResponseStatusID);
                    }
                    var Data = GetListingFeedChannel(ListingID, "6");
                    var ListingByFeedChannelID = Data.ContactFeedChannelID;
                    var ListingPic = Data.FeedObjectFilePath;
                    var ListingByName = Data.name;
                    var Title = $("#user_name").val();
                    var Photo = $("#user_image").val();
                    var FeedChannel_Detail = GetUserName(ListingByFeedChannelID);
                    var FeedChannel_Name = FeedChannel_Detail.full_name;
                    var FeedChannel_email = FeedChannel_Detail.email;
                    var Profile_Pic = FeedChannel_Detail.Profile_Pic;
                    var AlertType = "RentUser";
                    var Message = ResponseName + " has " + ResponseStatus + " for your Rent Listing" + " " + PropertyTitle + "!~" + ListingID + "~" + AlertType + "~" + ResponseByFeedChannelID + "~" + Response;

                    var UserFeedChannelID = $("#user_FeedChannelID").val();
                    SendMessageNotification(UserFeedChannelID, ListingByFeedChannelID, Message, "Oxy_Homes", "0", "0", ListingPic, FeedChannel_Name);
                    var ContactID = FeedChannel_Detail.ContactID;
                    var ParticipantTypeID = FeedChannel_Detail.ParticipantTypeID;
                    $("#SendMessage").attr("sendToFeedChannelID", ListingByFeedChannelID);
                    $("#SendMessage").attr("sendToFeedChannelGroupID", ContactID);
                    $("#SendMessage").attr("participanttypeid", ParticipantTypeID);
                    var MessageEmail = ResponseName + " has " + ResponseStatus + " for your Rent Listing" + " " + PropertyTitle;
                    var EmailType = "Rent To Advertiser";
                    if (ResponseStatusID == "35") {
                        EmailType = "Rent To Advertiser Bid";
                    }
                    SendgrapevineEmailRent(FeedChannel_email, FeedChannel_Name, ListingID, ResponseByFeedChannelID, MessageEmail, "RentUserToAdv", EmailType);

                    MyResponsesRent(ResponseByFeedChannelID, ListingID, MessageEmail);
                }
            })
        }
    }
    function SendgrapevineEmailRent(email, Name, ListingID, ResponseByFeedChannelID, Message, From, EmailType) {
        $.ajax({
            type: "GET",
            url: "/workplace/SendEmailListingRent",
            data: { Email: email, Name: Name, ListingID: ListingID, Message: Message, ResponseByFeedChannelID: ResponseByFeedChannelID, From: From, EmailType: EmailType },
            async: false,
            success: function (response) {
            }
        });
    }


    $(document).on("click", ".UpdateResponseRent", function () {
        var ResponseID = $(this).attr("ResponseID");
        var ListingTitle = $(this).attr("ListingTitle");
        var SaleListingID = $(this).attr("SaleListingID");
        var ResponseStatus = $(this).attr("ResponseStatus");
        var ResponseStatusID = $(this).attr("ResponseStatusID");
        var ListingID = $(this).attr("ListingID");
        var ResponseByFeedChannelID = $(this).attr("ResponseByFeedChannelID");
        var Starred = $(this).attr("Starred");
        RentResponseRev(ResponseID, ResponseByFeedChannelID, ResponseStatusID, ListingID, Starred, SaleListingID, ListingTitle);
        if (ResponseStatusID != "39") {
            M.toast({ html: "Status Updated" }, 1000);
        }
    });
    $(document).on("click", ".SetRentRevCall", function () {
        var ResponseID = $(this).attr("ResponseID");
        var SaleListingID = $(this).attr("SaleListingID");
        var ListingID = $(this).attr("ListingID");
        var FeedChannelID = $(this).attr("FeedChannelID");
        var PropertyTitle = $(this).attr("PropertyTitle");
        var ResponseByFeedChannelID = $(this).attr("ResponseByFeedChannelID");
        var Starred = $(this).attr("Starred");

        $(".UpdateRentRespCall").attr("SaleListingID", SaleListingID);
        $(".UpdateRentRespCall").attr("ResponseID", ResponseID);
        $(".UpdateRentRespCall").attr("ListingID", ListingID);
        $(".UpdateRentRespCall").attr("PropertyTitle", PropertyTitle);
        $(".UpdateRentRespCall").attr("Starred", Starred);
        $(".UpdateRentRespCall").attr("ResponseByFeedChannelID", ResponseByFeedChannelID);
        $("#SendMessage").attr("sendtofeedchannelid", FeedChannelID);
        $(".StartVideoCall").attr("FeedChannelID", FeedChannelID);
        $(".StartAudioCall").attr("FeedChannelID", FeedChannelID);
        var Mobile = $(this).attr("Mobile");
        Mobile = Mobile.replace('-', '').replace('+91', '');
        var Intent = "intent://CallToLeadUser&Mobile=" + Mobile + "#Intent;scheme=https;";
        $(".RentRevValuesCall").attr("href", Intent);
        var Data = GetUserName(FeedChannelID);
        var FeedChannel_Name = Data.full_name;
        var Profile_Pic = Data.Profile_Pic;
        $("#OpenRentRevCallPopup").find(".AgentImage").attr("src", Profile_Pic);
        $("#OpenRentRevCallPopup").find(".AgentName").html(FeedChannel_Name);
        $("#OpenRentRevCallPopup").find(".AgentMobile").html(Mobile);
        window.location.href = "intent://CheckPermission#Intent;scheme=http;";
    });
    $(document).on("click", ".UpdateRentRespCall", function (e) {
        var ResponseStatusID = $(this).attr("ResponseStatusID");
        var ListingID = $(this).attr("ListingID");
        var PropertyTitle = $(this).attr("PropertyTitle");
        var ResponseID = $(this).attr("ResponseID");
        var SaleListingID = $(this).attr("SaleListingID");
        var ResponseByFeedChannelID = $(this).attr("ResponseByFeedChannelID");
        var Starred = $(this).attr("Starred");
        RentResponseRev(ResponseID, ResponseByFeedChannelID, ResponseStatusID, ListingID, Starred, SaleListingID, PropertyTitle);
    });
    $(document).on('click', '.SetRentRevMessage', function () {
        var ResponseID = $(this).attr("ResponseID");
        var SaleListingID = $(this).attr("SaleListingID");
        var ListingID = $(this).attr("ListingID");
        var FeedChannelID = $(this).attr("FeedChannelID");
        var PropertyTitle = $(this).attr("PropertyTitle");
        var ResponseByFeedChannelID = $(this).attr("ResponseByFeedChannelID");
        var Starred = $(this).attr("Starred");

        $(".UpdateRentRespMessage").attr("SaleListingID", SaleListingID);
        $(".UpdateRentRespMessage").attr("ResponseID", ResponseID);
        $(".UpdateRentRespMessage").attr("ListingID", ListingID);
        $(".UpdateRentRespMessage").attr("PropertyTitle", PropertyTitle);
        $(".UpdateRentRespMessage").attr("Starred", Starred);
        $(".UpdateRentRespMessage").attr("ResponseByFeedChannelID", ResponseByFeedChannelID);
        $(".gotofeedsgroup").attr("FeedChannelID", FeedChannelID);
        var Mobile = $(this).attr("Mobile");
        var Link = "whatsapp://send?text=&phone=91" + Mobile;
        $(".RentRevValueswhatsapp").attr("href", Link);
        var Data = GetUserName(FeedChannelID);
        var FeedChannel_Name = Data.full_name;
        var Profile_Pic = Data.Profile_Pic;
        $("#OpenRentRevMessagePopup").find(".AgentImage").attr("src", Profile_Pic);
        $("#OpenRentRevMessagePopup").find(".AgentName").html(FeedChannel_Name);
        $("#OpenRentRevMessagePopup").find(".AgentMobile").html(Mobile);
        //RentResponseRev(ResponseID, ResponseByFeedChannelID, ResponseStatusID, ListingID, Starred, SaleListingID, PropertyTitle);

    });
    $(document).on("click", ".UpdateRentRespMessage", function (e) {
        var ResponseStatusID = $(this).attr("ResponseStatusID");
        var ListingID = $(this).attr("ListingID");
        var PropertyTitle = $(this).attr("PropertyTitle");
        var ResponseID = $(this).attr("ResponseID");
        var SaleListingID = $(this).attr("SaleListingID");
        var ResponseByFeedChannelID = $(this).attr("ResponseByFeedChannelID");
        var Starred = $(this).attr("Starred");
        RentResponseRev(ResponseID, ResponseByFeedChannelID, ResponseStatusID, ListingID, Starred, SaleListingID, PropertyTitle);
    });
    function RentResponseRev(ResponseID, ResponseByFeedChannelID, ResponseStatusID, ListingID, Starred, SaleListingID, ListingTitle) {

        if (ListingID == "" || ListingID == null || ListingID == undefined || ListingID == "0") {
            M.toast({ html: "Some Thing Wrong" }, 1000);
            return false;
        }
        $.ajax({
            url: "/workplace/SaveUserResponse",
            data: {
                ListingID: ListingID, ResponseByFeedChannelID: ResponseByFeedChannelID, ResponsebyListingID: "", ResponseButtonID: "1", ResponseStatusID: ResponseStatusID,
                ResponseByResponseStatusID: "0", Starred: Starred, LabelID: "1", ResponseText: "", ResponseName: "", ResponseEmail: "", ResponseMobile: "",
                ResponseOfferValue: "", ResponseID: ResponseID
            },
            success: function (Response) {
                var ResponseStatus = "";
                var Resp = $scope.RentResponse_Status;
                if (Resp != undefined) {
                    $.each(Resp, function () {
                        if (ResponseStatusID == this.ResponseStatusID) {
                            ResponseStatus = this.ResponseStatus;
                        }
                    })
                }
                else {
                    ResponseStatus = Rent_Response_Status(ResponseStatusID);
                }
                var Data = GetListingFeedChannel(ListingID, "6");
                var ListingByFeedChannelID = Data.ContactFeedChannelID;
                var ListingPic = Data.FeedObjectFilePath;
                var ListingByName = Data.name;
                var Title = $("#user_name").val();
                var Photo = $("#user_image").val();
                var FeedChannel_Detail = GetUserName(ResponseByFeedChannelID);
                var FeedChannel_Name = FeedChannel_Detail.full_name;
                var FeedChannel_email = FeedChannel_Detail.email;
                var Profile_Pic = FeedChannel_Detail.Profile_Pic;
                var salutation = FeedChannel_Detail.salutation;
                var AlertType = "StatusUpdate";
                // var Message = ListingByName + ", " + ResponseStatus + " for property!~" + ListingID + "~" + AlertType + "~" + ResponseByFeedChannelID + "~" + Response;
                var Message = salutation + " " + ListingByName + " has updated status of Rent Listing " + ListingTitle + " to " + ResponseStatus + "!~" + ListingID + "~" + AlertType + "~" + ResponseByFeedChannelID + "~" + Response;

                SendMessageNotification(ListingByFeedChannelID, ResponseByFeedChannelID, Message, "Oxy_Homes", "0", "0", ListingPic, FeedChannel_Name);
                var ContactID = FeedChannel_Detail.ContactID;
                var ParticipantTypeID = FeedChannel_Detail.ParticipantTypeID;
                $("#SendMessage").attr("sendToFeedChannelID", ResponseByFeedChannelID);
                $("#SendMessage").attr("sendToFeedChannelGroupID", ContactID);
                $("#SendMessage").attr("participanttypeid", ParticipantTypeID);
                //PostFeed("SendMessage");
                var MessageMsg = salutation + " " + ListingByName + " has updated status of Rent Listing " + ListingTitle + " to " + ResponseStatus + ". Please get in touch with listing advertiser for further details.";
                var MessageEmail = salutation + " " + ListingByName + " has updated status of Rent Listing " + ListingTitle + " to !" + ResponseStatus + ".! Please get in touch with listing advertiser for further details.";
                var EmailType = "Rent Status Rev";
                SendRentEmailRev(FeedChannel_email, FeedChannel_Name, ListingID, ResponseByFeedChannelID, MessageEmail, "StatusUpdate", EmailType, SaleListingID);
                MyResponsesRent(ResponseByFeedChannelID, ListingID, MessageMsg);
            }
        });
    }
    function SendRentEmailRev(email, Name, ListingID, ResponseByFeedChannelID, Message, From, EmailType, SaleListingID) {
        filterparameter = [];
        parameter1 = [];
        parameter2 = [];
        Pushfiltervalues(26, SaleListingID, '');
        Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "3");
        $.ajax({
            type: "GET",
            url: "/workplace/SendRentEmailRev",
            data: { Email: email, Name: Name, ListingID: ListingID, Message: Message, ResponseByFeedChannelID: ResponseByFeedChannelID, From: From, EmailType: EmailType },
            async: false,
            success: function (response) {
            }
        });
    }
    function MyResponsesRent(ResponseByFeedChannelID, ListingID, MessageEmail) {
        //$http.get("/workplace/MyResponsesRealState?ResponseByFeedChannelID=" + ResponseByFeedChannelID + "&ListingID=" + ListingID + "&ListingCategoryID=6").then(function mySuccess(response) {
        $http.get("/workplace/ListingIDResponsesRealState?ResponseByFeedChannelID=" + ResponseByFeedChannelID + "&ListingID=" + ListingID + "&ListingCategoryID=6").then(function mySuccess(response) {
            $scope.MyRespOnRent = response.data;
            filterparameter = [];
            parameter1 = [];
            parameter2 = [];
            var ListingID = "";
            var x = $scope.MyRespOnRent;
            $.each(x, function (i) {
                if (ListingID == "") {
                    if (x[i].CustomNvarchar1 != null && x[i].CustomNvarchar1 != undefined && x[i].CustomNvarchar1 != "null") {
                        ListingID = x[i].CustomNvarchar1;
                    }
                }
                else {
                    if (x[i].CustomNvarchar1 != null && x[i].CustomNvarchar1 != undefined && x[i].CustomNvarchar1 != "null") {
                        ListingID = ListingID + "," + x[i].CustomNvarchar1;
                    }
                }
            });
            Pushfiltervalues(26, ListingID, '');
            Updatefiltervalues(filterparameter, parameter1, parameter2, "0")
            ResponsesDetailRent("1", "20", "", "4", "", "0", MessageEmail);
        });
    }

    function ResponsesDetailRent(pageno, PageSize, sort, ListingStatusID, Mode, OldSearchID, MessageEmail) {
        if (Mode == undefined) {
            Mode = "";
            OldSearchID = "0";
        }
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/SearchPageRentListing?pageno=" + pageno + "&PageSize=" + PageSize + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            $scope.RentDetail = response.data;
            var Data = $scope.RentDetail._Propertysearch_page[0];
            $(".MRentMessage").html(MessageEmail);
            $(".MRentMinAmount").html(Data.MinAmount);
            $(".MRentArea").html(Data.SaleableArea + " " + Data.LandAreaUnit);
            $(".MRentConfiguration").html(Data.Configuration);

            $(".MRentprofile_pic").attr("src", Data.profile_pic);
            $(".MRentfull_name").html(Data.full_name);

            $(".MRentPropertyPic").attr("src", Data.PropertyPic);
            $(".MRentManagedBy").html(Data.ManagedBy);
            $(".MRentPropertyTitle").html(Data.PropertyTitle);
            $(".MRentDeveloeprAgencyPic").attr("src", Data.DeveloeprAgencyPic);
            $(".MRentDeveloperAgencyName").html(Data.DeveloperAgencyName);

            $(".MRentLocation").html(Data.locality_name + "" + Data.Region_name + "" + Data.City_Name);
            $(".MRentListingSince").html(Data.ListingSince);
            $(".MRenttotalbed").html(Data.totalbed);
            $(".MRentAmount").html(Data.Currency + " " + Data.Amount);
            $(".MRentProject_Logo").attr("src", Data.Project_Logo);
            $(".MRentProjectName").html(Data.ProjectName);
            $(".MRentProject_subtypeid").html(Data.Project_subtypeid);
            $(".MRentglListingStatus").html(Data.glListingStatus);

            if (Data._Feed_Like_Reactions.vLikeCount != "") {
                $(".MRentLikeImage").html("src", Data._Feed_Like_Reactions._FeedLikeTypes[0].FeedLikeIcon);
            }
            $(".MRentLikeCount").html(Data._Feed_Like_Reactions.vLikeCount);
            $(".MRentCommentCount").html(Data._Feed_Like_Reactions.vCommentsCount);
            $(".MRentShareCount").html(Data._Feed_Like_Reactions.vShareCount);
            $(".MRentSeenCount").html(Data._Feed_Like_Reactions.vSeenCount);
            if (Data._Feed_Like_Reactions.MyLikeTypeID != "0") {
                $(".MRentLikeChecked").attr("checked", "checked");
            }
            //$("#MessageHtmlProject").modal("open");
            var Data = $("#MessageHtmlRent").html();
            $("#TextMessage").val(Data);
            PostFeedMessage("SendMessage");
        });
    }

    //Write Something
    $(document).on("click", ".GotoPostPageProject", function (e) {
        var Allow = "1";//Anyone can publish to the Page.
        //if ($scope.SinglePageData.isadmin == 1) {
        //    Allow = "5";//admin
        //}
        //else {
        //    if ($scope.SinglePageData._Feed_EditPage_Setting != undefined) {
        //        var EditPage_Setting = $scope.SinglePageData._Feed_EditPage_Setting;
        //        var allowvisitorpost = EditPage_Setting.allowvisitorpost;
        //        if (allowvisitorpost == true) {
        //            if (EditPage_Setting.allowvisitorvideophotos == true && EditPage_Setting.approvevisitorpost != true) {
        //                Allow = "2";//Photos and vedio(show) and (Review)(hide)
        //            }
        //            else if (EditPage_Setting.approvevisitorpost == true && EditPage_Setting.allowvisitorvideophotos != true) {
        //                Allow = "3";//Review(show) and (Photos and vedio)hide
        //            }
        //            else if (EditPage_Setting.approvevisitorpost == true && EditPage_Setting.allowvisitorvideophotos == true) {
        //                Allow = "4";//Photos and vedio and Review(apply both)(show)
        //            }
        //        }
        //        else {
        //            Allow = "0";
        //        }
        //    }
        //    else {
        //        Allow = "5";
        //    }
        //}
        var FeedChannelID = $(this).attr("FeedChannelID");
        var customer_applicant = $("#customer_applicant").val();
        var checkin = $(this).attr("checkin");
        var pagetype = "PagesSinglePage";
        if (checkin == "checkin") {
            window.location.href = "/workplace/Post_Feed?FeedChannelID=" + FeedChannelID + "&Page=" + pagetype + "&type=checkin&ContactID=" + customer_applicant + "&backpage=" + window.location.href.replace(/&/g, "!");
        }
        else {
            $('#gravine_browser').modal("open");
            $("iframe[name=gravine_browser]").attr("src", "/workplace/Post_Feed?FeedChannelID=" + FeedChannelID + "&ContactID=" + customer_applicant + "&ActivityID=0&FeedID=0&Page=Pages&Allow=" + Allow + "&backpage=" + window.location.href);
            $("body").css("overflow", "hidden");

            document.getElementById('gravine_browser_iframe').onload = function () {
                $("iframe[name=gravine_browser]").contents().find("#discardpostingpostfromback").show();
                $("iframe[name=gravine_browser]").contents().find("#backtohome").show();
                $("iframe[name=gravine_browser]").contents().find("#backtohome").attr("from", "iframe");
                var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#backtohome");
                var Post_Feed = $("iframe[name=gravine_browser]").contents().find("#Post_Feed");
                var SaveAsDraft = $("iframe[name=gravine_browser]").contents().find("#SaveAsDraft");
                var discardpostingpostfromback = $("iframe[name=gravine_browser]").contents().find("#discardpostingpostfromback");
                $(SaveAsDraft).click(function () {

                    $("body").css("overflow", "scroll");
                    $("#gravine_browser_iframe").html("");
                    $(".pageloader").removeClass("showloader");
                    $('#gravine_browser').modal("close");
                    $("iframe[name=gravine_browser]").attr("src", "");

                })
                $(discardpostingpostfromback).click(function () {
                    if (!$(Post_Feed).hasClass("enable-valid-enable")) {

                        $("body").css("overflow", "scroll");
                        $("#gravine_browser_iframe").html("");
                        $(".pageloader").removeClass("showloader");
                        $('#gravine_browser').modal("close");
                        $("iframe[name=gravine_browser]").attr("src", "");
                    }
                })
                $(backtohomefromiframe).click(function () {
                    var SavePost = $(backtohomefromiframe).attr("SavePost");
                    if (SavePost == undefined) {

                        $("body").css("overflow", "scroll");
                        $("#gravine_browser_iframe").html("");
                        $(".pageloader").removeClass("showloader");
                        $('#gravine_browser').modal("close");
                        $("iframe[name=gravine_browser]").attr("src", "");
                    }
                });
                $(Post_Feed).click(function () {

                    $("#gravine_browser_iframe").html("");
                    $("body").css("overflow", "scroll");

                    $("iframe[name=gravine_browser]").contents().find(".pageloader").removeClass("showloader");
                    setTimeout(function () {
                        // GetAllFeedsSearch("", "");
                        $(".pageloader").removeClass("showloader");
                    }, 5000);
                    $('#gravine_browser').modal("close");
                });
            };
        }

        e.stopImmediatePropagation();
    });

    //Photo/Video
    $(document).on("change", "#SendToPost", function () {

        var FeedChannelID = $(this).attr("FeedChannelID");
        resizePhotos(this).then((response) => {
            if (window.FormData !== undefined) {
                fileUpload = $("#SendToPost").get(0);
                var file_name = "";
                var files = fileUpload.files;
                var fileData = new FormData();
                var FileSize = "";
                for (var i = 0; i < files.length; i++) {

                    if (files[i].type.indexOf("video") != -1 || files[i].type.indexOf("audio") != -1) {

                        if (files[i].type.indexOf("video") != -1) {
                            var file = files[i];
                            var reader = new FileReader();
                            var fileType = file.type;
                            console.log("type", fileType);
                            reader.addEventListener("load", function () {
                                var dataUrl = reader.result;
                                var videoId = "videoMain";
                                var $videoEl = $('<video id="' + videoId + '" class="hide"></video>');
                                $("body").append($videoEl);
                                $videoEl.attr('src', dataUrl);

                                var videoTagRef = $videoEl[0];
                                videoTagRef.addEventListener('loadedmetadata', function (e) {
                                    $scope.videoWidth = videoTagRef.videoWidth;
                                    $scope.videoHeight = videoTagRef.videoHeight;
                                    console.log(videoTagRef.videoWidth, videoTagRef.videoHeight);
                                });

                            }, false);

                            if (file) {
                                reader.readAsDataURL(file);
                            }
                        }


                        var fileURL = URL.createObjectURL(files[i]);

                        vid.src = fileURL;
                        // wait for duration to change from NaN to the actual duration
                        vid.ondurationchange = function () {

                            files_duration.push(this.duration);
                        };

                    }
                    else {
                        files_duration.push("0.0");
                    }
                    if (file_name == "") {
                        file_name = files[i].name;
                        FileSize = files[i].size;
                    }
                    else {
                        file_name = file_name + "," + files[i].name;
                        FileSize = FileSize + files[i].size;
                    }
                    sessionStorage.setItem("Name", files[i].name);
                    sessionStorage.setItem("File", files[i]);
                    fileData.append(files[i].name, files[i]);
                }
                if (FileSize > 100000) {
                    $("#filedownload_progress").modal("open");
                }
                FileSize = formatBytes(FileSize, 2);
                DeleteTempFiles(FeedChannelID, "");
                $(".FileProgressFileName").html(file_name);
                $(".FileProgressSize").html(FileSize);
                $(".FileProgress[progresstype='Loading']").removeClass("d-none");
                $(".FileProgress[progresstype='Complete']").addClass("d-none");
                $(".FileProgress[progresstype='Error']").addClass("d-none");

                $.ajax({
                    type: 'POST',
                    url: '/workplace/SendFileToFTP?FolderPath=' + FeedChannelID,
                    data: fileData,
                    contentType: false,
                    cache: false,
                    processData: false,
                    beforeSend: function () {
                    },
                    error: function () {
                        M.toast({ html: "Check your network, try again." }, 1000);
                    },
                    success: function (response) {
                        $.each(response, function (i) {
                            var duration = files_duration[i];
                            var url = response[i].FileUrl;
                            var ImageFileLength = response[i].ImageFileLength;
                            var FeedObjectTypeID = response[i].FeedObjectTypeID;
                            var videoWidth = "0";
                            var videoHeight = "0";
                            if (FeedObjectTypeID == "6") {
                                videoWidth = $scope.videoWidth;
                                videoHeight = $scope.videoHeight;
                            }
                            UpdateTempFile(FeedChannelID, url, ImageFileLength, FeedObjectTypeID, duration, videoWidth, videoHeight);
                        })
                        var ContactID = $("#customer_applicant").val();
                        var inputlength = $(".SearchID").length;
                        var SearchID = $(".SearchID")[inputlength - 1];
                        SearchID = $(SearchID).val();
                        crm_feed_remove_searchResults(SearchID);
                        window.location.href = "/workplace/Post_Feed?FeedChannelID=" + FeedChannelID + "&Page=Pages&ContactID=" + ContactID + "&backpage=" + window.location.href.replace(/&/g, "!");
                    }
                });
            }
        });
    });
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

    //Make Bid
    $(document).on("keyup", "#getCHSRWA", function () {
        var SearchString = $(this).val();
        if (SearchString.length > 2) {
            GetCHSRWA(SearchString, "0", "0");
        }
    });
    $scope.SetCHSRWA = function () {
        var Data = this.x;
        var rwaname = Data.SocietyRWADescription;
        var CHSRWAID = Data.CHSRWAID;
        var ProjectID = Data.Project_ID;
        if (ProjectID != "" && ProjectID != "0") {
            var ProjectName = Data.ProjectName;
            $("#BidProjectname").html(ProjectName);
            $("#BidProjectname").attr("Project_id", ProjectID);
            OH_get_Buildings_Details(ProjectID);
            OH_get_project_configuration(ProjectID, "0", "BidBuyers");
            $(".ForProjectShowHide").removeClass("hide");
        }
        $("#BidCHSRWA").attr("CHSRWAID", CHSRWAID);
        $("#BidCHSRWA").html(rwaname);
    }
    function GetCHSRWA(SearchString, CityID, LocalityID) {
        $http.get("/workplace/GetCHSRWA?SearchString=" + SearchString + "&CityID=" + CityID + "&LocalityID=" + LocalityID).then(function mySuccess(response) {
            $scope.CHSRWAList = response.data;

        });
    }
    $(document).on("keyup", "#getPropertyProjectname", function () {
        var SearchString = $(this).val();
        if (SearchString.length > 2) {
            var CHSRWAID = $("#BidCHSRWA").attr("CHSRWAID");
            if (CHSRWAID == undefined) {
                CHSRWAID = "0";
            }
            var CityID = "0";
            var LocalityID = "0";
            var ProjectTypeID = "0";
            GetProjectpopup(SearchString, CHSRWAID, CityID, LocalityID, ProjectTypeID);
        }
    })
    $scope.SetProject = function () {
        var Data = this.x;
        var Name = Data.Name;
        var Project_id = Data.Project_id;
        var FeedID = Data.FeedID;

        var From = $("#getPropertyProjectname").attr("From");
        if (From == "BuyPref") {
            //$("#ProjectNamePref").val(Name);
            //$("#ProjectNamePref").attr("Project_id", Project_id);
            $("#bindprojectsdetails").append("<div class='ProjectDet chip white border2pxinherit d-flex alignv yellow-text text-oxy' ProjectID='" + Project_id + "' Projectname='" + Name + "'>" + Name + "<i class='material-icons removebindsearchpageproject'>close</i></div>")
        }
        else if (From == "Collection") {
            $("#WrapProjects").append("<div class='ProjectDet chip white border2pxinherit d-flex alignv yellow-text text-oxy' FeedID='" + FeedID + "' ProjectID='" + Project_id + "' Projectname='" + Name + "'>" + Name + "<i class='material-icons removebindsearchpageproject'>close</i></div>")
        }
        else {
            $(".ForProjectShowHide").removeClass("hide");
            $("#BidProjectname").html(Name);
            $("#BidProjectname").attr("Project_id", Project_id);
            OH_get_Buildings_Details(Project_id);
            OH_get_project_configuration(ProjectID, "0", "BidBuyers");
        }
    }
    function GetProjectpopup(ProjectName, CHSRWAID, CityID, LocalityID, ProjectTypeID) {
        $http.get("/workplace/GetProjectpopup?ProjectName=" + ProjectName + "&ProjectTypeID=" + ProjectTypeID + "&CHSRWAID=" + CHSRWAID + "&CityID=" + CityID + "&LocalityID=" + LocalityID).then(function mySuccess(response) {
            $scope.ProjectsList = response.data;
        });
    }
    $(document).on('click', '.removebindsearchpageproject', function () {
        $(this).parent().remove();
    });
    $(document).on("click", ".BindProject", function () {
        var From = $(this).attr("From");
        $("#getPropertyProjectname").attr("From", From);
    });
    $(document).on("click", ".BindDataBid", function () {
        BindHousingUNitConfigId();
        GetUnit("Area");
        bindPLCApplicableArea();
        showProjectStatus();
        BindCurrency();
        var MHDID = $(this).attr("MHDID");
        $("#BidSubmit").attr("MHDID", MHDID);
    });

    function BindHousingUNitConfigId() {
        $http.get("/workplace/BindHousingUNitConfigId").then(function mySuccess(response) {
            $scope.ConfigList = response.data;
        });
    }
    function GetUnit(Unit_type) {
        $http.get("/workplace/GetUnit?Unit_type=" + Unit_type).then(function mySuccess(response) {
            if (Unit_type == "Area") {
                $scope.AreaUnit = response.data;
            }
            else if (Unit_type == "Length") {
                $scope.LengthUnitList = response.data;
            }
        });
    }
    function bindPLCApplicableArea() {
        $http.get("/workplace/bindPLCApplicableArea").then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.AreaType = Data.table;
        });
    }
    function Config_AreaType() {
        $http.get("/workplace/Config_AreaType").then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.Config_AreaTypeList = Data.table;
        });
    }
    function showProjectStatus() {
        $http.get("/workplace/showProjectStatus").then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.ProjectStatusList = Data.table;
        });
    }
    var BindSchCount = 0;
    function bindScheduleId() {
        if (BindSchCount == 0) {
            $http.get("/workplace/bindScheduleId").then(function mySuccess(response) {
                var Data = $.parseJSON(response.data.ActionResult.result);
                $scope.AgreementSchList = Data.table;
            });
        }
    }
    function showProjectType() {
        $http.get("/workplace/showProjectType").then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.ProjectTypeList = Data.table;
            setTimeout(
                function () {
                    $(".Search_PType[value=2]").prop("checked", true);
                }, 500)
        });
    }
    function GetBHKDetail(tabid) {
        $http.get("/workplace/GetBHKDetail?tabid=" + tabid).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            if (tabid == "1" || tabid == "2" || tabid == "6") {
                $scope.BHKList = Data.table;
            }
            else {
                $scope.AllBHK_List = Data.table;
            }
        });
    }
    function BindCurrency() {
        $http.get("/workplace/BindCurrency").then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.CurrencyList = Data.table;
        });
    }
    function OH_get_Buildings_Details(ProjectID, RERAID) {
        $http.get("/workplace/OH_get_Buildings_Details?ProjectID=" + ProjectID + "&RERAID=" + RERAID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.BuildingList = Data.table;
        });
    }
    function Get_Propertyamenities() {
        $http.get("/workplace/Get_Propertyamenities").then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.AmenityCatList = Data.table;
            $scope.AmenityTypeList = Data.table1;
            $scope.AmenitySubTypeList = Data.table2;
        });
    }
    $(document).on("keyup", ".SearchUnit", function () {
        var project_id = $(this).attr("project_id");
        var Generated_Unit_Name = $(this).val();
        $("#BidFlatNo").val(Generated_Unit_Name);
        if (Generated_Unit_Name.length > 2) {
            OH_show_availability(project_id, Generated_Unit_Name);
        }
    });
    function OH_show_availability(project_id, Generated_Unit_Name) {
        $http.get("/workplace/OH_show_availability?project_id=" + project_id + "&Generated_Unit_Name=" + Generated_Unit_Name).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.UnitCodeList = Data.table1;
        });
    }
    function GetPriceRangeoverHometab(Value, type, Hometabid) {
        $http.get("/workplace/GetPriceRangeoverHometab?Value=" + Value + "&type=" + type + "&Hometabid=" + Hometabid).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            if (type == "Min") {
                $scope.MinRangeList = Data.table;
            }
            else {
                $scope.MaxRangeList = Data.table;
            }
        });
    }
    function GetAreaRange(Value, type) {
        $http.get("/workplace/GetAreaRange?Value=" + Value + "&type=" + type).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            if (type == "Min") {
                $scope.MinAreaRangeList = Data.table;
            }
            else {
                $scope.MaxAreaRangeList = Data.table;
            }
        });
    }
    //$(document).on("change", "#BidProjectConfig", function () {
    $("#BidProjectConfig").change(function () {
        var value = $(this).val();
        SetBidFields(value);
    });
    function SetBidFields(value) {
        var Detail = $scope.BidProjData;
        $.each(Detail, function (i) {
            if (Detail[i].project_config_id == value) {
                var Data = Detail[i];
                var Area = Data.area;
                var Area_Type = Data.area_type;
                var Area_Type_ID = Data.area_type_id;
                var UnitName = Data.unitname;
                var Area_UnitID = Data.area_unit;
                var Currency = Data.currency;
                var Total_Value = Data.total_value;
                var Basic_Value = Data.basic_value;
                var Salable_Rate = Data.salable_rate;
                var Project_Statusid = Data.project_statusid;
                var Status_Description = Data.status_description;
                var Housing_Config = Data.bhk;
                var HousingUnit_ConfigID = Data.housingunit_configid;
                $("#BidProjectStatus option").removeAttr("selected");
                $("#BidConfig option").removeAttr("selected");
                $("#BidAreaUnit option").removeAttr("selected");
                $("#BidAreaType option").removeAttr("selected");
                $("#BidCurrency option").removeAttr("selected");

                $("#BidProjectStatus").find("option[value='" + Project_Statusid + "']").attr("selected", "selected");
                $(".BidProjStatName").html(Status_Description);
                $("#BidConfig").find("option[value='" + HousingUnit_ConfigID + "']").attr("selected", "selected");
                $(".BidConfigName").html(Housing_Config);
                $("#BidArea").val(Area);
                //$("#BidArea").attr("disabled", "disabled");
                $("#BidAreaUnit").find("option[value='" + Area_UnitID + "']").attr("selected", "selected");
                $(".BidAreaUnitName").html(UnitName);
                $("#BidAreaType").find("option[value='" + Area_Type_ID + "']").attr("selected", "selected");
                $(".BidAreaTypeName").html(Area_Type);
                $("#BidCurrency").find("option[value='" + Currency + "']").attr("selected", "selected");
                $(".BidCurrencyName").html(Currency);
                $("#BidSalesRate").val(Salable_Rate);
                $("#BidBasicValue").val(Basic_Value);
                $("#BidTotalValue").val(Total_Value);
            }
        });
    }
    $(document).on("change", "#MinRangeValue", function () {
        var value = $(this).val();
        GetPriceRangeoverHometab(value, "Max", "2");
    });
    var FCount = 0;
    $(document).on("click", ".getBuyPref", function () {
        if (FCount == 0) {
            Get_Propertyamenities();
            showProjectType();
            showProjectStatus();
            GetBHKDetail("2");
            bindPLCApplicableArea();
            GetUnit("Area");
            GetUnit("Length");
            Config_AreaType();
            GetPriceRangeoverHometab("", "Min", "2");
            GetPriceRangeoverHometab("", "Max", "2");
            GetAreaRange("", "Min");
            GetAreaRange("", "Max");
            FCount = 1;
        }
    });
    $scope.SetBuilding = function () {
        var Data = this.x;
        var Name = Data.building_name;
        var BuildingID = Data.building_id;
        $("#BidBuildingID").val(Name);
        $("#BidBuildingID").attr("BuildingID", BuildingID);
    }
    $scope.SetUnitValues = function () {
        var Data = this.x;
        var generate_unit_name = Data.generate_unit_name;
        var building_name = Data.building_name;
        var Building_Id = Data.Building_Id;
        var Project_Config_ID = Data.project_config_id;
        $("#BidBuildingID").val(building_name);
        $("#BidBuildingID").attr("BuildingID", Building_Id);
        $("#BidFlatNo").val(generate_unit_name);
        $("#BidProjectConfig option").removeAttr("selected");
        $("#BidProjectConfig").find("option[value='" + Project_Config_ID + "']").attr("selected", "selected");
        var Name = $("#BidProjectConfig").find("option[value='" + Project_Config_ID + "']").html();
        $(".BidProjectConfigName").html(Name);
        SetBidFields(Project_Config_ID);

    }
    $(document).on("keyup", "#getBuildingName", function () {
        var BuildingName = $(this).val();
        $("#BidBuildingID").val(BuildingName);
    });
    $(document).on("click", "#BidSubmit", function () {
        var BidByFeedChannelID = $("#user_FeedChannelID").val();
        var MHDID = $(this).attr("MHDID");
        var CHS_RWAID = $("#BidCHSRWA").attr("CHSRWAID");
        var Project_CHSName = $("#BidCHSRWA").html();
        if (CHS_RWAID == undefined) {
            CHS_RWAID = "0";
            Project_CHSName = "";
        }
        var Project_id = $("#BidProjectname").attr("Project_id");
        if (Project_CHSName == "") {
            Project_CHSName = $("#BidProjectname").html();
        }
        if (Project_id == undefined) {
            Project_id = "0";
            Project_CHSName = "";
        }
        var Project_ConfigID = $("#BidProjectConfig").val();
        if (Project_ConfigID == undefined || Project_ConfigID == "") {
            Project_ConfigID = "0";
        }
        var ProjectStatusID = $("#BidProjectStatus").val();
        var BuildingID = $("#BidBuildingID").attr("BuildingID");
        var BuildingName = $("#BidBuildingID").val();
        if (BuildingID == undefined) {
            BuildingID = "0";
        }
        if (BuildingName == undefined) {
            BuildingName = "";
        }
        var HousingConfigurationID = $("#BidConfig").val();
        var Area = $("#BidArea").val();
        var UnitNumber = $("#BidFlatNo").val();
        var AreaUnitID = $("#BidAreaUnit").val();
        var Currency = $("#BidCurrency").val();
        var SalesRate = $("#BidSalesRate").val();
        var RateAreaType_ID = $("#BidAreaType").val();
        var Basic_Price = $("#BidBasicValue").val();
        var Total_Price = $("#BidTotalValue").val();
        var AdditionalOfferDescription = $("#BidOffers").val();
        var ServiceOffer = $("#BidServiceOffers").val();
        //var OfferValidDate = $("#BidValidUpto").val();
        OH_Insert_MHD_Bids(BidByFeedChannelID, MHDID, Project_id, CHS_RWAID, Project_CHSName, Project_ConfigID, ProjectStatusID, BuildingID, BuildingName, HousingConfigurationID,
            Area, UnitNumber, AreaUnitID, Currency, SalesRate, RateAreaType_ID, Basic_Price, Total_Price, AdditionalOfferDescription, ServiceOffer);
        M.toast({ html: "Bid Successfully Done" }, 1000);

    });
    function OH_Insert_MHD_Bids(BidByFeedChannelID, MHDID, Project_id, CHS_RWAID, Project_CHSName, Project_ConfigID, ProjectStatusID, BuildingID, BuildingName, HousingConfigurationID,
        Area, UnitNumber, AreaUnitID, Currency, SalesRate, RateAreaType_ID, Basic_Price, Total_Price, AdditionalOfferDescription, ServiceOffer) {
        $http.get("/workplace/OH_Insert_MHD_Bids?BidByFeedChannelID=" + BidByFeedChannelID + "&MHDID=" + MHDID + "&Project_id=" + Project_id + "&CHS_RWAID=" + CHS_RWAID +
            "&Project_CHSName=" + Project_CHSName + "&Project_ConfigID=" + Project_ConfigID + "&ProjectStatusID=" + ProjectStatusID + "&BuildingID=" + BuildingID +
            "&BuildingName=" + BuildingName + "&HousingConfigurationID=" + HousingConfigurationID + "&Area=" + Area + "&UnitNumber=" + UnitNumber +
            "&AreaUnitID=" + AreaUnitID + "&Currency=" + Currency + "&SalesRate=" + SalesRate + "&RateAreaType_ID=" + RateAreaType_ID + "&Basic_Price=" + Basic_Price +
            "&Total_Price=" + Total_Price + "&AdditionalOfferDescription=" + AdditionalOfferDescription + "&ServiceOffer=" + ServiceOffer).then(function mySuccess(response) {
            });
    }
    function BuyPrefDetail(FeedChannelID, ListingCategoryID) {
        $http.get("/workplace/OH_Get_MHD_FilterDetail?FeedChannelID=" + FeedChannelID + "&ListingCategoryID=" + ListingCategoryID).then(function mySuccess(response) {
            var Data = response.data;
            if (Data.length > 0) {
                var MHDID = Data[0].MHDID;
                $(".BindBidOffer").attr("MHDID", MHDID);
                var bhk_config = "";
                var Project_id = "";
                var project_name = "";
                var amenities = "";
                var amenitiesSubType = "";
                var Destination_Name = "";
                var Destination_id = "";
                $("#MHDAreaType option").removeAttr("selected");
                $("#purchasehorizon option").removeAttr("selected");
                $("#PrefAreaUnit option").removeAttr("selected");

                $("#MHDAreaType").find('option[value="' + Data[0].AreaType_ID + '"]').attr("selected", "selected");
                var Name = $("#MHDAreaType").find('option[value="' + Data[0].AreaType_ID + '"]').html();
                $(".MHDAreaTypeName").html(Name);
                $("#purchasehorizon").find('option[value="' + Data[0].PurchaseHorizonID + '"]').attr("selected", "selected");
                var PName = $("#purchasehorizon").find('option[value="' + Data[0].PurchaseHorizonID + '"]').html();
                $(".purchasehorizonName").html(PName);
                $("#PrefAreaUnit").find("option[value='" + Data[0].AreaUnit + "']").attr("selected", "selected");
                var AName = $("#PrefAreaUnit").find('option[value="' + Data[0].AreaUnit + '"]').html();
                $(".PrefAreaUnitName").html(AName);
                if (Data[0].ShareEmailWithSeller == "True") {
                    $("#ShareEmail").prop("checked", true).attr("checked", "checked");
                }
                else {
                    $("#ShareEmail").prop("checked", false).removeAttr("checked");
                }
                if (Data[0].ShareMobileNoWithSeller == "True") {
                    $("#ShareMobile").prop('checked', true);
                }
                var Count = 0;
                var Latitude = Data[0].Latitude;
                var Longitude = Data[0].Longitude;
                var Radius = Data[0].Radius;
                var PlaceID = Data[0].PlaceID;
                $("#DistancePref option").removeAttr("selected");

                $("#DistancePref").find("option[value='" + Radius + "']").attr("selected", "selected");
                $(".DistancePrefName").html("Within " + Radius + " km");
                if (Latitude != "" && Latitude != undefined) {
                    Count = 1;

                    $(".DefaultAddress").attr("Latitude", Latitude);
                    $(".DefaultAddress").attr("Longitude", Longitude);
                    $(".DefaultAddress").attr("PlaceID", PlaceID);
                    $(".DefaultAddressMap").attr("Latitude", Latitude);
                    $(".DefaultAddressMap").attr("Longitude", Longitude);
                    initializeMap(Latitude, Longitude);
                    var Result = ode_Insert_Contact_CurrentLocation(Latitude, Longitude);
                    if (Result.length > 0) {
                        $(".DefaultAddress").html(Result[0].formatted_address);
                    }
                }
                $.each(Data, function (i) {
                    if (Data[i].FilterParameterID == "6") {
                        bhk_config = Data[i].Parameter1;
                        $("#PrefConfig option").removeAttr("selected");

                        $("#PrefConfig").find('option[basic_config_name="' + Data[i].Parameter1 + '"]').attr("selected", "selected");
                        $(".PrefConfigName").html(bhk_config);

                    }
                    else if (Data[i].FilterParameterID == "13") {
                        $("#PrefPropType option").removeAttr("selected");
                        $("#PrefPropType").find('option[value="' + Data[i].Parameter1 + '"]').attr("selected", "selected");
                        $(".PrefPropTypeName").html(Data[i].fParameter1);
                    }
                    else if (Data[i].FilterParameterID == "15") {
                        Buy_setprojectstatus(Data[i].Parameter1);
                        //$("#projstatusid option").removeAttr("selected");
                        //$("#projstatusid").find('option[value="' + Data[i].Parameter1 + '"]').attr("selected", "selected");
                        //$(".ProjectStatusName").html(Data[i].fParameter1);
                        //if (Data[i].fParameter1 == "3") {
                        //    $(".POSSESSIONShowHide").addClass("hide");
                        //}
                    }
                    else if (Data[i].FilterParameterID == "20") {
                        if (ListingCategoryID == "6") {
                            $("#MinRentValue").val(Data[i].Parameter1);
                            $(".rangemin").html(Data[i].Parameter1);
                            $("#MaxRentValue").val(Data[i].Parameter2);
                            $(".rangemax").html(Data[i].Parameter2);
                        }
                        else {
                            $("#MinRangeValue option").removeAttr("selected");
                            $("#MaxRangeValue option").removeAttr("selected");
                            $("#MinRangeValue").find('option[value="' + parseFloat(Data[i].Parameter1) + '"]').attr("selected", "selected");
                            //Max_PriceRange(Data[i].Parameter1, 2, "GetMaxPriceRangeOverHometab");
                            $(".MinRangeValueName").html(Data[i].fParameter1);
                            $(".MaxRangeValueName").html(Data[i].fParameter2);
                            $("#MaxRangeValue").find('option[value="' + parseFloat(Data[i].Parameter2) + '"]').attr("selected", "selected");
                        }
                    }
                    else if (Data[i].FilterParameterID == "22") {
                        $("#SearchPage_MinArea option").removeAttr("selected");
                        $("#SearchPage_MaxArea option").removeAttr("selected");
                        $("#SearchPage_MinArea").find('option[value="' + Data[i].Parameter1 + '"]').attr("selected", "selected");
                        $(".MinAreaName").html(Data[i].fParameter1);
                        $("#SearchPage_MaxArea").find('option[value="' + Data[i].Parameter2 + '"]').attr("selected", "selected");
                        $(".MaxAreaName").html(Data[i].fParameter2);

                    }
                    else if (Data[i].FilterParameterID == "30") {
                        Project_id = Data[i].Parameter1;
                        Project_id = Project_id.split(",");
                        project_name = Data[i].fParameter1;
                        project_name = project_name.split(",");
                    }
                    else if (Data[i].FilterParameterID == "37") {
                        amenities = Data[i].Parameter1;
                        amenities = amenities.split(",");
                    }
                    else if (Data[i].FilterParameterID == "41") {
                        amenitiesSubType = Data[i].Parameter1;
                        amenitiesSubType = amenitiesSubType.split(",");
                    }
                    else if (Data[i].FilterParameterID == "25") {
                        var Date = Data[i].Parameter2;
                        var Month = "";
                        var Year = "";
                        Date = Date.split("-");
                        Year = parseInt(Date[0]);
                        Month = parseInt(Date[1]) - 1;
                        if (Month == 0) {
                            Month = "12";
                            Year = parseInt(Year) - 1;
                        }
                        if (Month < 10) {
                            Month = "0" + Month;
                        }
                        $("#PossesionMonth option").removeAttr("selected");
                        $("#PossesionYear option").removeAttr("selected");

                        $("#PossesionMonth").find('option[value="' + Month + '"]').attr("selected", "selected");
                        var MName = $("#PossesionMonth").find('option[value="' + Month + '"]').html();
                        $(".PossesionMonthName").val(MName);
                        $("#PossesionYear").find('option[value="' + Year + '"]').attr("selected", "selected");
                        var YName = $("#PossesionYear").find('option[value="' + Year + '"]').html();
                        $(".PossesionYearName").val(YName);

                    }
                    else if (Data[i].FilterParameterID == "47") {
                        var Parameter1 = Data[i].Parameter1;
                        if (Parameter1 == "1") {
                            $("#AgeRestriction").prop("checked", true);
                        }

                    }
                    else if (Data[i].FilterParameterID == "48") {
                        setFurnishedType(Data[i].Parameter1);
                    }
                    else if (Data[i].FilterParameterID == "49") {
                        var Parameter1 = Data[i].Parameter1;
                        if (Parameter1 == "1") {
                            $("#powerbackup").prop("checked", true);
                        }
                    }
                    else if (Data[i].FilterParameterID == "50") {
                        setOccupantType(Data[i].Parameter1);
                    }
                    else if (Data[i].FilterParameterID == "51") {
                        setBookingType(Data[i].Parameter1);
                    }
                    else if (Data[i].FilterParameterID == "52") {
                        var Parameter1 = Data[i].Parameter1;
                        if (Parameter1 == "1") {
                            $("#attachbathroom").prop("checked", true);
                        }
                    }
                    else if (Data[i].FilterParameterID == "53") {
                        var Parameter1 = Data[i].Parameter1;
                        if (Parameter1 == "1") {
                            $("#Pets").prop("checked", true);
                        }
                    }
                    else if (Data[i].FilterParameterID == "54") {
                        var Parameter1 = Data[i].Parameter1;
                        if (Parameter1 == "1") {
                            $("#inverter").prop("checked", true);
                        }
                    }
                });
                $("#bindprojectsdetails").html("");
                if (project_name.length > 0 && project_name != "") {
                    $.each(project_name, function (i) {
                        $("#bindprojectsdetails").append("<div class='ProjectDet chip white border2pxinherit d-flex alignv yellow-text text-oxy' ProjectID='" + Project_id[i] + "' Projectname='" + project_name[i] + "'>" + project_name[i] + "<i class='material-icons removebindsearchpageproject'>close</i></div>")
                    });
                }
                if (Count == 0) {
                    var Latitude = $("#Latitude").val();
                    var Longitude = $("#Longitude").val();
                    $(".DefaultAddress").html(user_address);
                    $(".DefaultAddress").attr("Latitude", Latitude);
                    $(".DefaultAddress").attr("Longitude", Longitude);
                    $(".DefaultAddress").attr("PlaceID", "");
                    $(".DefaultAddressMap").attr("Latitude", Latitude);
                    $(".DefaultAddressMap").attr("Longitude", Longitude);
                    initializeMap(Latitude, Longitude);
                }
                if (amenitiesSubType.length > 0) {
                    $.each(amenitiesSubType, function (i) {
                        $(".AmenitiesSubType[Feature_subtypeid='" + amenitiesSubType[i] + "']").prop("checked", true);
                    });
                }
                if (amenities.length > 0) {
                    $.each(amenities, function (i) {
                        $(".AmenitiesType[Feature_typeid='" + amenities[i] + "']").prop("checked", true);
                    });

                }
            }

        });
    }
    function Buy_setprojectstatus(StatusIDs) {
        if (StatusIDs != '' && StatusIDs != null) {
            var StatusID = StatusIDs.split(",");
            $.each(StatusID, function (i, value) {
                if (value == "1" || value == "2" || value == "6" || value == "7" || value == "8" || value == "9") {
                    $('.BuyPref_ProjectStatus[Mode="Under"]').prop('checked', true);
                }
                else if (value == "3" || value == "5") {
                    $('.BuyPref_ProjectStatus[Mode="Ready"]').prop('checked', true);
                }
            });
        }
    }

    //$(document).on('change', '.projstatusid', function () {
    //    var value = $(this).val();
    //    if (value == "3") {
    //        $(".POSSESSIONShowHide").addClass("hide");
    //    }
    //    else {
    //        $(".POSSESSIONShowHide").removeClass("hide");
    //    }
    //});
    function setOccupantType(val, Mode, Names) {
        if (val != '' && val != null) {
            var OccupantType;
            OccupantType = val.split(",");
            if (Mode == "Filter") {
                var Name = Names.split(",");
                $('.Filter_OccupantType').prop('checked', false);
                $.each(OccupantType, function (i, value) {
                    $('.Filter_OccupantType[value=' + value + ']').prop('checked', true);
                    $scope.AddFilterSelection(Name[i], "OccupantType");
                });
            }
            else {
                $('.OccupantType').prop('checked', false);
                $.each(OccupantType, function (i, value) {
                    $('.OccupantType[value=' + value + ']').prop('checked', true);
                });
            }
        }
        //var OccupantType = val;
        //if (OccupantType != '' && OccupantType != null) {
        //    OccupantType = OccupantType.split(",");
        //    $.each(OccupantType, function (i) {
        //        $('.OccupantType[value=' + OccupantType[i] + ']').prop('checked', true);
        //    })
        //}
    }
    function setFurnishedType(val, Mode, Names) {
        //var FurnishedType = val;
        //if (FurnishedType != '' && FurnishedType != null) {
        //    FurnishedType = FurnishedType.split(",");
        //    $.each(FurnishedType, function (i) {
        //        $('.FurnishedType[value=' + FurnishedType[i] + ']').prop('checked', true);
        //    })
        //}
        if (val != '' && val != null) {
            var FurnishedType;
            FurnishedType = val.split(",");
            if (Mode == "Filter") {
                var Name = Names.split(",");
                $('.Filter_FurnishedType').prop('checked', false);
                $.each(FurnishedType, function (i, value) {
                    $('.Filter_FurnishedType[value=' + value + ']').prop('checked', true);
                    $scope.AddFilterSelection(Name[i], "FurnishedType");
                });
            }
            else {
                $('.FurnishedType').prop('checked', false);
                $.each(FurnishedType, function (i, value) {
                    $('.FurnishedType[value=' + value + ']').prop('checked', true);
                });
            }
        }
    }
    function setBookingType(val, Mode, Names) {
        if (val != '' && val != null) {
            var BookingType;
            BookingType = val.split(",");
            if (Mode == "Filter") {
                var Name = Names.split(",");
                $('.Filter_BookingType').prop('checked', false);
                $.each(BookingType, function (i, value) {
                    $('.Filter_BookingType[value=' + value + ']').prop('checked', true);
                    $scope.AddFilterSelection(Name[i], "BookingType");
                });
            }
            else {
                $('.BookingType').prop('checked', false);
                $.each(BookingType, function (i, value) {
                    $('.BookingType[value=' + value + ']').prop('checked', true);
                });
            }
        }
        //var BookingType = val;
        //if (BookingType != '' && BookingType != null) {
        //    BookingType = BookingType.split(",");
        //    $.each(BookingType, function (i) {
        //        $('.BookingType[value=' + BookingType[i] + ']').prop('checked', true);
        //    })
        //}
    }
    $(document).on('click', '.MHDUpdate', function () {
        var ListingCategoryID = $(this).attr("ListingCategoryID");

        var AreaType_ID = $("#MHDAreaType").val();
        var AreaUnitID = $("#PrefAreaUnit").val();
        var ShareMobile = 0;
        var ShareEmail = 0;
        if ($("#ShareMobile").prop('checked')) {
            ShareMobile = 1;
        }
        var PurchaseHorizonID = $("#purchasehorizon").val();

        if ($("#ShareEmail").prop('checked')) {
            ShareEmail = 1;
        }

        var FeedChannelID = $("#user_FeedChannelID").val();
        var Latitude = $(".DefaultAddress").attr("Latitude");
        var Longitude = $(".DefaultAddress").attr("Longitude");
        var PlaceID = $(".DefaultAddress").attr("PlaceID");
        if (PlaceID == "" || PlaceID == undefined) {
            if (Longitude != "" && Longitude != undefined && Longitude != "0") {
                PlaceID = GetPlaceID(Latitude, Longitude);
            }
            else {
                PlaceID = "";
                Latitude = "";
                Longitude = "";
            }
        }
        var Radius = $("#DistancePref").val();
        if (ListingCategoryID == "6") {
            AreaType_ID = "0";
            AreaUnitID = "4";
        }
        $.ajax({
            url: "/workplace/OH_Insert_MHD",
            data: {
                DeveloperAgencyFeedChannelID: "0", FeedChannelID: FeedChannelID, ProjectID: "0", ListingID: "0",
                SearchID: "0", PurchaseHorizonID: PurchaseHorizonID, AreaType_ID: AreaType_ID, AreaUnitID: AreaUnitID, ShareMobileNoWithSeller: ShareMobile,
                ShareEmailWithSeller: ShareEmail, ListingCategoryID: ListingCategoryID, Latitude: Latitude, Longitude: Longitude, Radius: Radius, PlaceID: PlaceID

            },
            async: false,
            success: function (response) {
                var MHDID = response;
                MHDUpdate(MHDID, ListingCategoryID);
            }
        });
    });

    function MHDUpdate(MHDID, ListingCategoryID) {
        // var ListingCategoryID = "7";
        filterparameter = [];
        parameter1 = [];
        parameter2 = [];
        var Lattitude1 = ""; var Lattitude2 = "";
        var Longitude1 = ""; var Longitude2 = "";
        var Lattitude = $(".DefaultAddress").attr("Latitude");
        var Longitude = $(".DefaultAddress").attr("Longitude");
        if (Lattitude == "" || Lattitude == undefined) {
            Lattitude = $("#Latitude").val();
        }
        if (Longitude == "" || Longitude == undefined) {
            Longitude = $("#Longitude").val();
        }
        var Distance = $("#DistancePref").val();
        $.ajax({
            type: "Get",
            url: "/workplace/getLattitudeLongitude",
            data: { Lattitude: Lattitude, Longitude: Longitude, Distance: Distance },
            async: false,
            success: function (response) {

                if (response.length > 0) {
                    $.each(response, function (i, value) {
                        if (response[i].parameterid == 1) {
                            Lattitude1 = response[i].pameter1;
                            Lattitude2 = response[i].parameter2;
                        }
                        if (response[i].parameterid == 2) {
                            Longitude1 = response[i].pameter1;
                            Longitude2 = response[i].parameter2;
                        }
                    });
                }
            },
        });
        Pushfiltervalues(40, Lattitude1, Lattitude2);
        Pushfiltervalues(39, Longitude1, Longitude2);

        var PossCount = 0;

        $(".BuyPref_ProjectStatus:checked").each(function () {
            var project_status = $(this).attr("value");
            Pushfiltervalues(15, project_status, '');
            if (project_status == "3,5") {
                PossCount = 1;
            }
        });
        //var project_status = $("#projstatusid").val();
        //if (project_status != "" && project_status != undefined) {
        //    Pushfiltervalues(15, project_status, '');
        //}
        //if (project_status == "3") {
        //    PossCount = 1;
        //}

        var PropertyType = $("#PrefPropType").val();
        if (PropertyType != "" && PropertyType != undefined) {
            Pushfiltervalues(13, PropertyType, "");
        }

        var HousingUnit_ConfigID = $("#PrefConfig").val();
        var HousingUnit_ConfigName = $("#PrefConfig").find("[value='" + HousingUnit_ConfigID + "']").attr("basic_config_name");
        if (HousingUnit_ConfigName != "" && HousingUnit_ConfigName != undefined) {
            Pushfiltervalues(6, HousingUnit_ConfigName, "");
        }
        if (ListingCategoryID == "6") {
            var BudgetFrom = $("#MinRentValue").val();
            var BudgetTo = $("#MaxRentValue").val();
            Pushfiltervalues(20, BudgetFrom, BudgetTo);
        }
        else {
            var BudgetFrom = $("#MinRangeValue").val();
            var BudgetTo = $("#MaxRangeValue").val();
            Pushfiltervalues(20, BudgetFrom, BudgetTo);
        }

        if (ListingCategoryID == "7") {
            var AreaFrom = $("#SearchPage_MinArea").val();
            var Areato = $("#SearchPage_MaxArea").val();
            Pushfiltervalues(22, AreaFrom, Areato);

            var LatestPossessionMonth = $("#PossesionMonth").val();
            var LatestPossessionYear = $("#PossesionYear").val();
            if (LatestPossessionMonth != null && LatestPossessionMonth != undefined && PossCount == 0) {
                if (LatestPossessionMonth == "12") {
                    LatestPossessionMonth = "1"
                    LatestPossessionYear = parseInt(LatestPossessionYear) + 1;
                }
                else {
                    LatestPossessionMonth = parseInt(LatestPossessionMonth) + 1;
                }
                var FromPossessionDate = "1900-01-01";
                if (LatestPossessionMonth < 10) {
                    LatestPossessionMonth = "0" + LatestPossessionMonth;
                }
                var ToPossessionDate = LatestPossessionYear + "-" + LatestPossessionMonth + "-01";
                Pushfiltervalues(25, FromPossessionDate, ToPossessionDate);
            }
        }
        $("#bindprojectsdetails").find(".ProjectDet").each(function () {
            var Project_id = $(this).attr("ProjectID");
            Pushfiltervalues(30, Project_id, "");
        })
        var AmentiesType = [];
        $('.AmenitiesType:checked').each(function () {
            AmentiesType.push($(this).attr("Feature_typeid"));
        });
        if (AmentiesType != "") {
            AmentiesType = AmentiesType.join(",");
            Pushfiltervalues(37, AmentiesType, "");
        }
        var Feature_subtypeid = [];
        $('.AmenitiesSubType:checked').each(function () {
            Feature_subtypeid.push($(this).attr("Feature_subtypeid"));
        });
        if (Feature_subtypeid != "") {
            Feature_subtypeid = Feature_subtypeid.join(",");
            Pushfiltervalues(41, Feature_subtypeid, "");
        }
        //Rent
        if (ListingCategoryID == "6") {


            $(".OccupantType:checked").each(function () {
                var occupenttype = $(this).attr("value");
                Pushfiltervalues(50, occupenttype, '');
            });
            $(".BookingType:checked").each(function () {
                var BookingType = $(this).attr("value");
                Pushfiltervalues(51, BookingType, '');
            });
            $(".FurnishedType:checked").each(function () {
                var FurnishedType = $(this).attr("value");
                Pushfiltervalues(48, FurnishedType, '');
            });
            var attached = $("#attachbathroom").prop("checked") == true ? 1 : 0;
            Pushfiltervalues(52, attached, '');
            var pets = $("#Pets").prop("checked") == true ? 1 : 0;
            Pushfiltervalues(53, pets, '');
            var powerbackup = $("#powerbackup").prop("checked") == true ? 1 : 0;
            Pushfiltervalues(49, powerbackup, '');
            var inverter = $("#inverter").prop("checked") == true ? 1 : 0;
            Pushfiltervalues(54, inverter, '');
            var agerestriction = $("#AgeRestriction").prop("checked") == true ? 1 : 0;
            Pushfiltervalues(47, agerestriction, '');
        }
        OH_Insert_UpdateMHDFilters(filterparameter, parameter1, parameter2, MHDID)
    }
    function Pushfiltervalues(filterid, param1, param2) {
        filterparameter.push(filterid);
        parameter1.push(param1);
        parameter2.push(param2);
    }
    function OH_Insert_UpdateMHDFilters(filterparameter, parameter1, parameter2, MHDID) {

        var postData = JSON.stringify({ filterparameter: filterparameter, parameter1: parameter1, parameter2: parameter2, MHDID: MHDID, UpdateMode: "M" });

        $.ajax({
            type: "POST",
            url: "/workplace/OH_Insert_UpdateMHDFilters",
            data: postData,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            async: false,
            //traditional: true,
            success: function (data) {
                $("#MyBuyPreferencese_page").modal("close");
                M.toast({ html: "Preferences Saved." }, 100);

            },

        });
    }
    $(document).on("change", ".AmenitiesType", function () {
        if (!$(this).prop("checked")) {
            var Length = $(this).closest(".AMType").find(".AmenitiesSubType:checked").length;
            if (Length > 0) {
                $(this).prop("checked", true);
            }
        }
    });
    $(document).on("change", ".AmenitiesSubType", function () {

        var Length = $(this).closest(".SubTypeDiv").find(".AmenitiesSubType:checked").length;
        if (Length > 0) {
            $(this).closest(".AMType").find(".AmenitiesType").prop("checked", true);
        }
    });
    $(document).on('click', '.BindBidOffer', function () {
        var MHDID = $(this).attr("MHDID");
        Get_MHD_BidsOffer(MHDID);
    });

    $scope.UpdateRead = function () {
        var Data = this.x;
        var ReadByBuyer = Data.readbybuyer;
        if (ReadByBuyer == "false") {
            OH_Update_Read(Data.bidbyfeedchannelid, Data.mhdid);
        }
    }

    function OH_Update_Read(BidByFeedChannelID, MHDID) {
        $http.get("/workplace/OH_Update_Read?BidByFeedChannelID=" + BidByFeedChannelID + "&MHDID=" + MHDID).then(function mySuccess(response) {
        });
    }
    function Get_MHD_BidsOffer(MHDID) {
        $http.get("/workplace/Get_MHD_BidsOffer?MHDID=" + MHDID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.BidOfferList = Data.table;
        });
    }

    $(document).on("click", ".SetMessageBidOffer", function () {
        var Mobile = $(this).attr("Mobile");
        var Link = "whatsapp://send?text=&phone=91" + Mobile;
        $(".Setwhatsapp").attr("href", Link);

        var FeedChannelID = $(this).attr("FeedChannelID");
        $(".MessageDefault").attr("FeedChannelID", FeedChannelID);
        var Data = GetUserName(FeedChannelID);
        var FeedChannel_Name = Data.full_name;
        var Profile_Pic = Data.Profile_Pic;
        $("#DefaultMessagePopup").find(".AgentImage").attr("src", Profile_Pic);
        $("#DefaultMessagePopup").find(".AgentName").html(FeedChannel_Name);
        $("#DefaultMessagePopup").find(".AgentMobile").html(Mobile);
    });
    $scope.OpenProjAddEdit = function (Mode, Developer_ID) {
        $scope.ProjMode = Mode;
        $(".AddEditProjectMode").html("Add Project");
        $scope.AddProjDeveID = Developer_ID;
        if (!Developer_ID) {
            M.toast({ html: "Server Error." }, 1000);
            return false;
        }
        $("#ProjectAdd_EditForm1").modal("open");
        $("#AddForm_AreaUnit option").removeAttr("selected");
        $("#AddForm_AreaUnit").find("option[value='4']").attr("selected", "selected");
        var Latitude = $("#Latitude").val();
        var Longitude = $("#Longitude").val();
        MapByID(Latitude, Longitude, "AddForm_LocationMap");
        bindScheduleId();
        $scope.BindTaxGroup();
        $("#TitleVerifiedDoc").val("");
    }
    $scope.SetAdjLocality = function (locality_id, locality_name) {
        $(".AdjLocalityDiv[LocalityID='" + locality_id + "']").remove();
        if ($(".ListAppendbox").find(".ListAppendText[typename='Locality'][AgencySearch_ID='" + locality_id + "']").length == 0) {
            SetSearchBoxDetail(locality_name, locality_id, "Locality");
            SetLocalityBoxDetail(locality_name, locality_id, "Locality");
            var CityID = $(".FilterLocationCityID").attr("CityID");
            $scope.ode_get_Adjacent_Locality("", "0", locality_id, CityID);
            $scope.SearchButtonEnables();
        }
        else {
            M.toast({ html: "Already Exists." }, 1000);
            return false;
        }
        //if ($(".LocalityDiv[LocalityID='" + locality_id + "']").length == 0) {
        //    //$("#LocalityChip").append("<div class='chip border1pxinherit white d-flex alignv blue-text text-oxy mr10px LocalityDiv' typename='Locality' LocalityID='" + locality_id + "'>" + locality_name + " <i class='material-icons removeDiv'>close</i></div>");
        //}
    }

    $scope.SetCurrentLocality = function () {
        var LocalityID = $scope.Main_LocalityID;
        var LocalityName = $scope.Main_LocalityName;
        $(".ListAppendbox").find(".ListAppendText[typename='Locality']").parent().remove();
        $(".LocalityAppendbox").find(".ListAppendText[typename='Locality']").parent().remove();
        SetSearchBoxDetail(LocalityName, LocalityID, "Locality");
        SetLocalityBoxDetail(LocalityName, LocalityID, "Locality");
        var CityID = $(".FilterLocationCityID").attr("CityID");
        $scope.ode_get_Adjacent_Locality("", "0", LocalityID, CityID);
        $(".PopLocalityShowHide").addClass("hide");
        $(".AdjaLocalityShowHide").removeClass("hide");
        $scope.SearchButtonEnables();
    }
    $scope.SetPopLocality = function (locality_id, locality_name) {
        $(".AdjaLocalityShowHide,.PopLocalityShowHide").addClass("hide");
        if ($(".ListAppendbox").find(".ListAppendText[typename='Locality'][AgencySearch_ID='" + locality_id + "']").length == 0) {
            SetSearchBoxDetail(locality_name, locality_id, "Locality");
            SetLocalityBoxDetail(locality_name, locality_id, "Locality");
            $(".PopLocalityShowHide").addClass("hide");
            $(".AdjaLocalityShowHide").removeClass("hide");
            var CityID = $(".FilterLocationCityID").attr("CityID");
            $scope.ode_get_Adjacent_Locality("", "0", locality_id, CityID);
            $scope.SearchButtonEnables();
        }
        else {
            M.toast({ html: "Already Exists." }, 1000);
            return false;
        }
    }
    $scope.CityLocalityMode = "";
    $scope.SetCityLoca = function (Mode, Type) {
        var Data = this.x;
        var PlaceName = Data.PlaceName;
        var CityID = Data.CityID;
        var RegionID = Data.RegionID;
        var LocalityID = Data.LocalityID;
        var LocalityName = Data.LocalityName;
        var CityName = Data.CityName;
        if (Mode == "Filter" && $scope.CityLocalityMode != "Main") {
            if (Type == "City") {
                $scope.FilterCityID = CityID;
                $scope.CityFilterMode = "1";
                $(".FilterLocationCityID").attr("CityID", CityID);
                $(".FilterLocationCityName").html(CityName);

                //if ($(".LocalityDiv[CityID='" + CityID + "']").length == 0) {
                //    $("#LocalityChip").append("<div class='chip border1pxinherit white d-flex alignv blue-text text-oxy mr10px LocalityDiv' typename='City' CityID='" + CityID + "'>" + CityName + " <i class='material-icons removeDiv'>close</i></div>")
                //}
                if ($(".ListAppendbox").find(".ListAppendText[typename='City'][AgencySearch_ID='" + CityID + "']").length == 0) {
                    SetSearchBoxDetail(CityName, CityID, "City");
                }
                else {
                    M.toast({ html: "Already Exists." }, 1000);
                    return false;
                }
                $scope.ode_get_Adjacent_Locality("", "0", "0", CityID);
            }
            else if (Type == "Locality") {
                //if ($(".LocalityDiv[LocalityID='" + LocalityID + "']").length == 0) {
                //    $("#LocalityChip").append("<div class='chip border1pxinherit white d-flex alignv blue-text text-oxy mr10px LocalityDiv' typename='Locality' LocalityID='" + LocalityID + "'>" + LocalityName + " <i class='material-icons removeDiv'>close</i></div>")
                //}
                if ($(".ListAppendbox").find(".ListAppendText[typename='Locality'][AgencySearch_ID='" + LocalityID + "']").length == 0) {
                    SetSearchBoxDetail(LocalityName, LocalityID, "Locality");
                }
                else {
                    M.toast({ html: "Already Exists." }, 1000);
                    return false;
                }
                $scope.ode_get_Adjacent_Locality("", RegionID, LocalityID, "0");
            }
            $scope.SearchButtonEnables();
        }
        else {
            $scope.FilterCityID = CityID;
            $(".FilterLocationCityID").attr("CityID", CityID);
            $(".FilterLocationCityName").html(CityName);
            $(".City_Locality").html(CityName);
            $(".HomesCity").html(CityName);
            //$("#AddForm_City").val(PlaceName);
            //$("#AddForm_City").attr("CityID", CityID);
            //$("#AddForm_City").attr("RegionID", RegionID);
            //$("#AddForm_City").attr("LocalityID", LocalityID);
        }
    }
    $scope.SetStateLoca = function () {
        var Data = this.x;
        var PlaceName = Data.PlaceName;
        var StateID = Data.StateID;
        $(".Add_Rera_State").html(PlaceName);
        $(".Add_Rera_State").attr("StateID", StateID);
    }
    $scope.EditProject = function (Developer_ID) {
        var obj = this.x;
        if (obj.CanEdit == "1") {
            $scope.ProjMode = "Edit";
            $scope.AddProjDeveID = Developer_ID;
            $scope.EditProjID = obj.Project_id;
            ProjectDetails(obj.Project_id);
            bindScheduleId();
            $scope.BindTaxGroup();
        }
        else {
            $("#ProjectEditConfirm_popup").modal("open");
            $scope.PEditName = obj.title;
            $scope.PEditMobile = obj.mobile;
            $scope.PEditLogo = obj.logo;
            //M.toast({ html: "You are not allowed to edit" }, 1000);
        }
    }

    function ProjectDetails(Project_id) {
        $http.get("/workplace/ProjectSingleDetail?Project_id=" + Project_id).then(function mySuccess(response) {
            var Details = $.parseJSON(response.data.ActionResult.result);
            if (Details.length > 0) {
                $("#TitleVerifiedDoc").val("");
                $("#ProjectAdd_EditForm1").modal("open")
                var Data = Details[0];
                $(".AddEditProjectMode").html("Edit - " + Data.name);
                $("#AddForm_ProjectName").val(Data.name);
                $("#AddForm_Desription").val(Data.description);
                $("#AddForm_ShortDesription").val(Data.short_desc);
                $("#AddForm_Highlights").val(Data.highlights);
                //if (Data.locality != "") {
                //    $("#AddForm_City").val(Data.locality + "," + Data.region + "," + Data.city);
                //}
                //else if (Data.locality == "") {
                //    if (Data.region == "") {
                //        if (Data.city != "") {
                //            $("#AddForm_City").val(Data.city);
                //        }
                //    }
                //    else {
                //        $("#AddForm_City").val(Data.region + "," + Data.city);
                //    }
                //}
                //$("#AddForm_City").attr("CityID", Data.city_id);
                //$("#AddForm_City").attr("RegionID", Data.region_id);
                //$("#AddForm_City").attr("LocalityID", Data.locality_id);
                $("#AddForm_Pincode").val(Data.pincode);
                $("#AddForm_Site_Address").val(Data.site_address);
                $("#AddForm_Site_Address").attr("Longitude", Data.longitude);
                $("#AddForm_Site_Address").attr("Latitude", Data.lattitude);
                if (Data.lattitude != "" && Data.lattitude != undefined && Data.lattitude != "0") {
                    MapByID(Data.lattitude, Data.longitude, "AddForm_LocationMap");
                }
                else {
                    var Latitude = $("#Latitude").val();
                    var Longitude = $("#Longitude").val();
                    MapByID(Latitude, Longitude, "AddForm_LocationMap");
                }
                $(".AddForm_ProjStatusName").html(Data.status_description);
                $("#AddForm_ProjectStatus").val(Data.buildings);
                $("#DD_AddForm_ProjectStatus option").removeAttr("selected");
                $("#DD_AddForm_ProjectStatus").find("option[value='" + Data.project_statusid + "']").attr("selected", "selected");
                $(".Project_TaxGroupName").html(Data.taxgroup);
                $("#Add_Project_TaxGroup").val(Data.tax_groupid);
                $("#DD_Project_TaxGroup option").removeAttr("selected");
                $("#DD_Project_TaxGroup").find("option[value='" + Data.tax_groupid + "']").attr("selected", "selected");
                $("#AddForm_Buildings").val(Data.buildings);
                $("#AddForm_Units").val(Data.units);
                var Possession_Date = Data.fpossession_date;
                var Launch_Date = Data.flaunch_date;
                if (Possession_Date == undefined || Possession_Date == null) {
                    Possession_Date == ""
                }
                if (Launch_Date == undefined || Launch_Date == null) {
                    Launch_Date == ""
                }
                $("#AddForm_LaunchDate").val(Launch_Date);
                $("#AddForm_PossessionDate").val(Possession_Date);
                $("#AddForm_Website").val(Data.website);
                $("#ProjectLogoSrc").attr("src", Data.project_logo);
                if (Data.project_logo != "") {
                    $("#ProjectLogoName").html("");
                }
                if (Data.schedule_id != null) {
                    $("#AddForm_AgreementSchedule").val(Data.schedule_id);
                    $("#AddForm_AgreeSchName").html(Data.collection_schedulename);
                    $("#DD_AddForm_AgreementSchedule option").removeAttr("selected");
                    $("#DD_AddForm_AgreementSchedule").find("option[value='" + Data.schedule_id + "']").attr("selected", "selected");
                }
                $("#AddForm_AreaUnit option").removeAttr("selected");
                $("#AddForm_AreaUnit").find("option[value='" + Data.area_unit + "']").attr("selected", "selected");
                $(".AddForm_AreaUnitName").html(Data.unit_name);
                $("#AddForm_OpenParking").val(Data.openparking);
                $("#AddForm_AreaInAcres").val(Data.areainacres);
                $("#AddForm_ClosedParking").val(Data.closedparking);
                if (Data.display_active == true) {
                    $("#AddForm_Active").prop("checked", true);
                }
                else {
                    $("#AddForm_Active").prop("checked", false);
                }
                if (Data.title_verification == true) {
                    $("#AddForm_TitleVerified").prop("checked", true);
                }
                else {
                    $("#AddForm_TitleVerified").prop("checked", false);
                }
                $("#TitleVerifiedDoc").attr("EditPath", Data.title_pdf);
            }
        });
    }
    $scope.SaveProject = function () {
        var Mode = $scope.ProjMode;
        var Developer_Id = $scope.AddProjDeveID;
        var img_name = $("#ProjectLogo").attr("name");
        var Project_Logo = "/SoftwareImages/" + Developer_Id;
        var Title_PDF = "";
        var fileUpload = $("#TitleVerifiedDoc").get(0);
        var files = fileUpload.files;
        var Title_Verification = 0;
        if (Mode == "Add") {
            ProjectID = "0";
            ActionType = "Insert";
            if (files.length > 0) {
                Title_Verification = 1;
            }
        }
        else if (Mode == "Edit") {
            ProjectID = $scope.EditProjID;
            ActionType = "Insert";
            if (img_name == undefined) {
                img_name = "";
                Project_Logo = $("#ProjectLogoSrc").attr("src");
                if (Project_Logo) {
                    Project_Logo = Project_Logo.replace("https://cdn.oxyzenhomes.com/oxyzenhomes", "");
                }
                else {
                    Project_Logo = "";
                }
            }
            else {
                UploadProjImage(ProjectID, "ProjectLogo");
                Project_Logo = $("#ProjectLogo").attr("Path");
            }

            if (files.length > 0) {
                UploadProjImage($scope.NewProjectID, "TitleVerifiedDoc");
                Title_PDF = $("#TitleVerifiedDoc").attr("Path");
            }
            else {
                Title_PDF = $("#TitleVerifiedDoc").attr("EditPath");
                if (!Title_PDF) {
                    Title_PDF = "";
                }
            }
            if (Title_PDF) {
                Title_Verification = 1;
            }
        }

        var Name = $("#AddForm_ProjectName").val();
        var Description = $("#AddForm_Desription").val();
        var Short_Desc = $("#AddForm_ShortDesription").val();
        var City_Id = "0";
        var Region_ID = "0";
        var Locality_Id = "0";
        //var City_Id = $("#AddForm_City").attr("CityID");
        //var Region_ID = $("#AddForm_City").attr("RegionID");
        //var Locality_Id = $("#AddForm_City").attr("LocalityID");
        var pincode = $("#AddForm_Pincode").val();
        var Site_Address = $("#AddForm_Site_Address").val();
        var Longitude = $("#AddForm_Site_Address").attr("Longitude");
        var Lattitude = $("#AddForm_Site_Address").attr("Latitude");
        var project_statusis = $("#AddForm_ProjectStatus").val();
        var Buildings = $("#AddForm_Buildings").val();
        var Units = $("#AddForm_Units").val();
        var Launch_Date = $("#AddForm_LaunchDate").val();
        var Possession_Date = $("#AddForm_PossessionDate").val();
        var Website = $("#AddForm_Website").val();
        if (Possession_Date == undefined || Possession_Date == null) {
            Possession_Date == ""
        }
        if (Launch_Date == undefined || Launch_Date == null) {
            Launch_Date == ""
        }
        var AgreementPaymentCollection_ScheduleID = $("#AddForm_AgreementSchedule").val();
        var Area_unit = $("#AddForm_AreaUnit").val();
        var AreaInAcres = $("#AddForm_AreaInAcres").val();
        var openparking = $("#AddForm_OpenParking").val();
        var closedparking = $("#AddForm_ClosedParking").val();
        var Tax_GroupID = $("#Add_Project_TaxGroup").val();
        if (Tax_GroupID == undefined) {
            Tax_GroupID = "0";
        }
        var Display_Active = 0;
        if ($("#AddForm_Active").prop("checked")) {
            Display_Active = 1;
        }

        //if ($("#AddForm_TitleVerified").prop("checked")) {
        //    Title_Verification = 1;
        //}
        var Highlights = $("#AddForm_Highlights").val();
        OH_insert_project(ProjectID, ActionType, Name, Description, Short_Desc, Developer_Id, City_Id, Region_ID, Locality_Id, Site_Address, pincode, Longitude, Lattitude,
            project_statusis, Buildings, Units, Possession_Date, Launch_Date, Website, Project_Logo, AgreementPaymentCollection_ScheduleID, img_name, Area_unit, openparking, closedparking,
            Tax_GroupID, Highlights, AreaInAcres, Display_Active, Title_Verification, Title_PDF)
    }
    function OH_insert_project(ProjectID, ActionType, Name, Description, Short_Desc, Developer_Id, City_Id, Region_ID, Locality_Id, Site_Address, pincode, Longitude, Lattitude,
        project_statusis, Buildings, Units, Possession_Date, Launch_Date, Website, Project_Logo, AgreementPaymentCollection_ScheduleID, img_name, Area_unit, openparking, closedparking,
        Tax_GroupID, Highlights, AreaInAcres, Display_Active, Title_Verification, Title_PDF) {
        $.ajax({
            type: "POST",
            url: "/workplace/OH_insert_project",
            data: {
                ProjectID: ProjectID, ActionType: ActionType, Name: Name, Description: Description, Short_Desc: Short_Desc, Developer_Id: Developer_Id, City_Id: City_Id,
                Region_ID: Region_ID, Locality_Id: Locality_Id, Site_Address: Site_Address, pincode: pincode, Longitude: Longitude, Lattitude: Lattitude,
                project_statusis: project_statusis, Buildings: Buildings, Units: Units, Possession_Date: Possession_Date, Launch_Date: Launch_Date, Website: Website,
                Project_Logo: Project_Logo, AgreementPaymentCollection_ScheduleID: AgreementPaymentCollection_ScheduleID, img_name: img_name, Area_unit: Area_unit,
                openparking: openparking, closedparking: closedparking, Tax_GroupID: Tax_GroupID, Highlights: Highlights, AreaInAcres: AreaInAcres,
                Display_Active: Display_Active, Title_Verification: Title_Verification, Title_PDF: Title_PDF
            },
            //async: false,
            success: function (response) {
                $scope.NewProjectID = response;
                $("#ProjectAdd_EditForm1").modal("close");
                $("#NextForm_page").modal("close");
                $("#NextForm2_page").modal("close");
                if (img_name != "" && img_name != undefined && $scope.ProjMode == "Add") {
                    UploadProjImage($scope.NewProjectID, "ProjectLogo");
                    var fileUpload = $("#TitleVerifiedDoc").get(0);
                    var files = fileUpload.files;
                    if (files.length > 0) {
                        resizePhotos($("#TitleVerifiedDoc")).then((response) => {
                            UploadProjImage($scope.NewProjectID, "TitleVerifiedDoc");
                        });
                    }
                }
                SinglePageDevproject("3", "1", "1", "10", $scope.Project_DeveloperFeedChannelID);
            }
        });
    }

    $scope.OpenEditor = function (Mode) {
        $scope.EditorMode = Mode;
        CKEDITOR.replace('Editor_Text', { height: '350px' });
        CKEDITOR.instances['Editor_Text'].setData($("#" + Mode).val());
        $("#Project_Editor").modal("open")
    }
    $scope.SaveEditor = function () {
        if ($scope.EditorMode == "AddForm_Desription") {
            $("#AddForm_Desription").val(CKEDITOR.instances['Editor_Text'].getData());
        }
        else if ($scope.EditorMode == "AddForm_ShortDesription") {
            $("#AddForm_ShortDesription").val(CKEDITOR.instances['Editor_Text'].getData());
        }
        else if ($scope.EditorMode == "AddForm_Highlights") {
            $("#AddForm_Highlights").val(CKEDITOR.instances['Editor_Text'].getData());
        }
    }
    $scope.ContentDesc = function (ID, Header) {
        $scope.ContentHeader = Header;
        var value = $("#" + ID + "").val();
        if (value != undefined) {
            if (value.trim() != "") {
                $scope.Content_DescriptionText = value;
            }
        }
        else {
            $scope.Content_DescriptionText = "";
        }
    }
    $(document).on("change", "#TitleVerifiedDoc", function () {
        resizePhotos(this).then((response) => {
        var fileUpload = $("#TitleVerifiedDoc").get(0);
        var files = fileUpload.files;
        var name = files[0].name;
        $("#TitleVerifiedDocSrc").attr("src", URL.createObjectURL(files[0]));
        $("#TitleVerifiedDoc").attr("name", name);
        $("#TitleVerifiedDocName").html(name);
        });
    });
    $(document).on("change", "#ProjectLogo", function () {
        resizePhotos(this).then((response) => {
            var fileUpload = $("#ProjectLogo").get(0);
            var files = fileUpload.files;
            var name = files[0].name;
            $("#ProjectLogoSrc").attr("src", URL.createObjectURL(files[0]));
            $("#ProjectLogo").attr("name", name);
            $("#ProjectLogoName").html(name);
        });
    });
    function UploadProjImage(ProjectID, ID) {
        var fileUpload = $("#" + ID).get(0);
        var files = fileUpload.files;
        var name = files[0].name;
        var Developer_Id = $scope.AddProjDeveID;
        var FolderPath = "SoftwareImages/" + Developer_Id + "/" + ProjectID;
        if (window.FormData != undefined && files.length > 0) {
            // Create FormData object
            var fileData = new FormData();
            // Looping over all files and add it to FormData object
            for (var i = 0; i < files.length; i++) {
                fileData.append(files[i].name, files[i]);
            }
            $.ajax({
                cache: false,
                type: "POST",
                url: "/workplace/SendFileToFTP?FolderPath=" + FolderPath + "&website_id=3&FileName=" + name,
                data: fileData,
                processData: false,
                contentType: false,
                async: false,
                complete: function (response) {
                    response = JSON.parse(response.responseText);
                    $.each(response, function (i) {
                        var url = response[i].FileUrl;
                        var ImageFileLength = response[i].ImageFileLength;
                        var FeedObjectTypeID = response[i].FeedObjectTypeID;
                        url = url.replace("https://cdn.oxyzenhomes.com/oxyzenhomes", "");
                        $("#" + ID).attr("Path", url);
                    });
                }
            });
        }
    }
    $scope.crm_get_feed_Page_Addresses_FI = function (FeedChannelID) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/crm_get_feed_Page_Addresses?LoginFeedChannelID=" + LoginFeedChannelID + "&FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.Page_Addresses = response.data;
        });
    }
    $scope.ProjectPrices = function (Project_Id, Name, Developer_ID) {
        GetProject_Price_Sheet(Project_Id, "0");
        $scope.InventoryProjName = Name;
        $scope.InventoryProjID = Project_Id;
        $scope.ProjDeveloper_ID = Developer_ID;
        $(".ProjectPriceName").html(Name);
        $(".ProjectIDPrice").attr("Project_Id", Project_Id);
        $("#Project_Prices_Details").modal("open");
        OH_get_project_configuration($scope.InventoryProjID, "0");
        BindCurrency();
        $scope.ConfigFilter = "";
        BindHousingUNitConfigId();
        $scope.BindTaxGroup();
        crm_showKnowledgeBaseArticles($scope.InventoryProjID);
        $scope.OH_insert_Buildings("Get", $scope.InventoryProjID, "0", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "");
        $scope.bindReradetails($scope.InventoryProjID);
        $scope.bindAgreepaymentCollSchedule($scope.InventoryProjID);
        $scope.BindFloorLayoutType();
        $scope.OH_insert_FloorLayouts("Get", "", "", "", "", "");
        $scope.OH_Insert_Rera_Details("Get", $scope.InventoryProjID, "", "", "", "", "", "");
        $scope.BindMiscellaneousCharges();
        $scope.BindPaymentStage();
        $scope.bindCalculationtype();
        $scope.bindPlcRateApplicableArea();
        $scope.BindPLCTypeID();
        $scope.OH_Insert_Developer_Miscellaneous_Charges("Get", $scope.InventoryProjID, "", "", "", "", "INR", "0", "", "", "", "", "", "", "", "", "", "", "", "0", "0");
        $scope.OH_insert_Wings("Get", $scope.InventoryProjID, "0", "", "0");
        $scope.Get_Premium_Location_Charges();
        $scope.OH_Insert_TermsAndConditions("Get", $scope.InventoryProjID, "", "", "", "", "0", "0");
        $scope.OH_Insert_Unit_Naming_Convention("Get", $scope.InventoryProjID, "", "", "", "", "", "", "", "");
        $scope.OH_Insert_Project_Features("Get", $scope.InventoryProjID, "");
        crm_bindKnowledgeBaseArticleClass();
        crm_bindKnowledgeBaseArticleFileTypes();
        crm_bindcrm_KnowledgeBase();
        crm_bindKnowledgeBaseContent("1", "1");
        $scope.BindCreditType();
        $scope.bind_CustomerTaxType();
        bindprojectsubtype();
        $scope.OH_Insert_Project_Credits("Get", $scope.InventoryProjID, "0", "0");
        $scope.OH_Insert_Project_SubType_Association("Get", $scope.InventoryProjID, "0");
        $scope.OH_Insert_Projects_TaxGroups("Get", $scope.InventoryProjID, "0", "0", "0", "0");
        $scope.OH_Insert_Projects_QuesAns("Get", $scope.InventoryProjID, "0", "", "", "0");
        //$scope.bind_financial_inst();
        $scope.FI_search_pages("");
        $scope.OH_Insert_Bank_Approvals("Get", $scope.InventoryProjID, "", "", "", "", "", "");
        //$scope.OH_Insert_Agreement_Payment_CollectionSchedule("Get", 4, "", "", "", "", "", "");
        $scope.OH_Insert_Agreement_Payment_CollectionSchedule("Get", $scope.InventoryProjID, "0", "", "", "", "", "");
    }
    $scope.FI_search_pages = function (SearchString) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/crm_get_feed_search_pages?LoginFeedChannelID=" + LoginFeedChannelID + "&SearchString" + SearchString + "&PageTypeID=3&PageCategoryID=87,117&PageID=1&PageSize=20&FeedChannelID=0").then(function mySuccess(response) {
            $scope.FI_Details = response.data._ListingAgencyDev;
        });
    }
    $scope.Select_FI = function (FeedChannelID) {
        $('#Bank_FI_FeedChannelID').val(FeedChannelID);
        $scope.crm_get_feed_Page_Addresses_FI(FeedChannelID);
        $("#Bank_FI_AddressID").val("0");
        $(".Bank_FIAddressName").html("Select");
    }
    $scope.housingunitconfigid = "0";
    $scope.Price_Config = function (housingunitconfigid) {
        $scope.ConfigFilter = housingunitconfigid;
    }
    function Config_H_Config() {
        var housingunitconfigid = $("#HConfig").val();
        $scope.housingunitconfigid = housingunitconfigid;
    }
    $scope.Config_HConfig = function (housingunitconfigid) {
        $scope.housingunitconfigid = housingunitconfigid;
    }
    $scope.GenerateInventory = function () {
        var Project_ID = $scope.InventoryProjID;
        $http.get("/workplace/OH_generate_inventory?Project_ID=" + Project_ID).then(function mySuccess(response) {
            M.toast({ html: "Generated Successfully." }, 1000);
        });
    }
    function OH_get_project_configuration(project_id, ReraID, From) {
        $http.get("/workplace/OH_get_project_configuration?project_id=" + project_id + "&ReraID=" + ReraID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.ProjPriceConfigList = Data.table1;
            $scope.ProjectConfigList = Data.table;
            $scope.ProjConfigList = Data.table;
            if (From == "BidBuyers") {
                $scope.BidProjData = Data.table2;
                $scope.ConfigList = Data.table;
            }
        });
    }
    function crm_showKnowledgeBaseArticles(ProjectID) {
        $http.get("/workplace/crm_showKnowledgeBaseArticles?ProjectID=" + ProjectID).then(function mySuccess(response) {
            $scope.ProjMedia = $.parseJSON(response.data.ActionResult.result);
        });
    }
    function GetProject_Price_Sheet(Project_Id, ProjectpriceSheetID) {
        $http.get("/workplace/GetProject_Price_Sheet?Project_Id=" + Project_Id + "&ProjectpriceSheetID=" + ProjectpriceSheetID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.ProjPricSheetList = Data.table;
        });
    }
    $scope.DeleteProj_Price = function () {
        $scope.DataToDelete = {};
        $scope.DataToDelete.Mode = "Proj_Prices";
        $scope.DataToDelete.ProjectpriceSheetID = $scope.ProjectpriceSheetID;
    }
    $scope.SaveProject_Price = function () {
        var Project_Id = $scope.InventoryProjID;
        var VersionNO = $("#ProjPriceVersion").val();
        var witheffectfrom = $("#WEFDate").val();
        var BaseSaleablerate = $("#BaseSaleablerate").val();
        if (BaseSaleablerate == "") {
            BaseSaleablerate = "0";
        }
        var Currency = $("#ConstrCurrency").val();
        var AreaUnit = $("#Constr_AreaUnit").val();
        var landrate = $("#ProjPrice_LandRate").val();
        if (landrate == "") {
            landrate = "0";
        }
        var Rateappliedon = $("#Rateappliedon").val();
        if (!Rateappliedon || Rateappliedon == "0") {
            Rateappliedon = "3";
        }
        var Projectconfigid = $("#Proj_PriceConfig").val();
        if (!Projectconfigid) {
            Projectconfigid = "0";
        }
        var ProjectpriceSheetID = "0";
        if ($scope.ProjectpriceSheetMode == "Edit") {
            ProjectpriceSheetID = $scope.ProjectpriceSheetID;
        }
        if (Currency == "" || Currency == undefined || Currency == "0") {
            Currency = "INR";
        }
        var BuildingID = $("#PriceBuildingID").val();
        if (!BuildingID) {
            Rateappliedon = "0";
        }
        OH_Insert_Project_Price_Sheet("Insert", Project_Id, VersionNO, witheffectfrom, BaseSaleablerate, Currency, AreaUnit, landrate, Rateappliedon, Projectconfigid, BuildingID, ProjectpriceSheetID);
    }
    function OH_Insert_Project_Price_Sheet(ActionType, Project_Id, VersionNO, witheffectfrom, BaseSaleablerate, Currency, AreaUnit, landrate, Rateappliedon, Projectconfigid, BuildingID, ProjectpriceSheetID) {
        $http.get("/workplace/OH_Insert_Project_Price_Sheet?ActionType=" + ActionType + "&Project_Id=" + Project_Id + "&VersionNO=" + VersionNO + "&witheffectfrom=" + witheffectfrom +
            "&BaseSaleablerate=" + BaseSaleablerate + "&Currency=" + Currency + "&AreaUnit=" + AreaUnit + "&landrate=" + landrate + "&Rateappliedon=" + Rateappliedon +
            "&Projectconfigid=" + Projectconfigid + "&BuildingID=" + BuildingID + "&ProjectpriceSheetID=" + ProjectpriceSheetID).then(function mySuccess(response) {
                if (ActionType == "Insert" || ActionType == "Delete") {
                    GetProject_Price_Sheet($scope.InventoryProjID, "0");
                }
            });
    }
    $scope.OpenProjectPrice = function (Mode) {
        $scope.ProjectpriceSheetMode = Mode;
        $(".AddEditPricename").html("Add - ");
        $(".Projet_PriceName").html($scope.InventoryProjName);
        $("#Rateappliedon,#Proj_PriceConfig,#PriceBuildingID").find("option").removeAttr("selected");
        if (Mode == "Add") {
            $("#Land_AreaUnit,#Constr_AreaUnit,#ConstrCurrency,#LandCurrency").find("option").removeAttr("selected");
            $("#Land_AreaUnit,#Constr_AreaUnit").find("option[value='4']").attr("selected", "selected");
            $(".Land_AreaUnitName,.ConstrAreaUnitName").html("Sq Ft");

            $("#ConstrCurrency,#LandCurrency").find("option[value='INR']").attr("selected", "selected");
            $(".ConstrCurrencyName,.LandCurrencyName").html("INR");
            $("#Rateappliedon,#Proj_PriceConfig,#PriceBuildingID").find("option[value='0']").attr("selected", "selected");
            $(".RateappliedonName,.ProjPriceConfigName,.PriceBuildingName").html("Select");
            $("#ProjPriceVersion,#WEFDate,#BaseSaleablerate,#ProjPrice_LandRate").val("");
        }
        else {
            $(".AddEditPricename").html("Edit - ");
            var Data = this.x;
            $scope.ProjectpriceSheetID = Data.projectprice_sheetid;
            $("#ProjPriceVersion").val(Data.versionno);
            $("#WEFDate").val(Data.with_effect_from);
            var base_saleable_rate = Data.base_saleable_rate;
            base_saleable_rate = base_saleable_rate.replace(/,/g, '');
            $("#BaseSaleablerate").val(base_saleable_rate);
            $("#Constr_AreaUnit,#ConstrCurrency").find("option").removeAttr("selected");
            $("#ConstrCurrency").find("option[value='" + Data.currency + "']").attr("selected", "selected");
            $("#Constr_AreaUnit").find("option[value='" + Data.area_unit_id + "']").attr("selected", "selected");
            var CName = $("#ConstrCurrency").find("option[value='" + Data.currency + "']").text();
            $(".ConstrCurrencyName").html(CName);
            $(".LandCurrencyName").html(CName);
            var AUName = $("#Constr_AreaUnit").find("option[value='" + Data.area_unit_id + "']").text();
            $(".Land_AreaUnitName").html(AUName);
            $(".ConstrAreaUnitName").html(AUName);

            $("#ProjPrice_LandRate").val(Data.land_rate);
            $("#Rateappliedon").find("option[value='" + Data.rateappliedonareaid + "']").attr("selected", "selected");
            var Rname = $("#Rateappliedon").find("option[value='" + Data.rateappliedonareaid + "']").text();
            $(".RateappliedonName").html(Rname);
            $(".ProjPriceConfigName").html(Data.housingunitconfig);
            $("#Proj_PriceConfig option[value='" + Data.project_config_id + "']").attr("selected", "selected");
            $(".PriceBuildingName").html(Data.building_name);
            $("#PriceBuildingID option[value='" + Data.buildingid + "']").attr("selected", "selected");
        }
    }
    $(document).on("focus", "#ConstructionRate", function () {
        SetAreaUnit();
        SetCurrency();
    });
    function SetCurrency(Name) {
        var value = $("#ConstrCurrency").val();
        var Name = $("#ConstrCurrency").find("option[value='" + value + "']").text();
        $(".LandCurrencyName").html(Name);
    }
    function SetAreaUnit() {
        var value = $("#Constr_AreaUnit").val();
        var Name = $("#Constr_AreaUnit").find("option[value='" + value + "']").text();
        $(".Land_AreaUnitName").html(Name);
    }
    $scope.SetUpdateInventory = function () {
        var Data = this.y;
        $scope.Inventory_Id = Data.inventory_id;
        var Unit_StatusID = Data.unit_statusid;
        $(".UpdateFloorStatus").prop("checked", false).removeAttr("checked");
        $(".UpdateFloorStatus[Unit_StatusId='" + Unit_StatusID + "']").prop("checked", true).attr("checked", "checked");
    }
    $(document).on("change", ".UpdateFloorStatus", function () {
        var Inventory_ID = $scope.Inventory_Id;
        var Unit_StatusID = $(this).attr("Unit_StatusId");
        $http.get("/workplace/updateInventoryStatus?Inventory_ID=" + Inventory_ID + "&Unit_StatusID=" + Unit_StatusID).then(function mySuccess(response) {
            Get_Inventory();
        });
    });
    function Get_Inventory() {
        var Project_id = $scope.BProject_id;
        var BuildingID = $scope.BBuildingID;
        if ($("#Project_Prices_Details").hasClass("open")) {
            BuildingID = $(".BuildingComp:checked").attr("Building_Id");
            if (BuildingID == undefined) {
                BuildingID = "0";
            }
        }
        var Wing = $(".WingComp:checked").attr("Wing_ID");
        var FloorNo = $(".FloorComp:checked").attr("FloorNumber");
        var UnitCode = $(".UnitComp:checked").attr("Unit_Code");
        var Project_Config_Id = $(".AreaComp:checked").attr("Project_Config_ID");
        var UnitStatusID = $(".StatusComp:checked").attr("Unit_StatusId");
        var ViewText = $(".ViewComp:checked").attr("ViewText");
        Building_Availability(Project_id, BuildingID, Wing, FloorNo, UnitCode, Project_Config_Id, "0", UnitStatusID, ViewText);
    }
    $scope.OpenAddEditConfiguration = function (Mode) {
        $("#Config_AreaUnit,#HConfig").find("option").removeAttr("selected");
        $("#Config_2DPlan,#Config_3DPlan,#Config_360Plan,#Config_VR,#Config_Motion").val("");
        $scope.ConfigMode = Mode;
        if (Mode == "Edit") {
            var Data = this.x;
            if (Data.active == "1") {
                $("#Config_Active").prop("checked", true);
            }
            else {
                $("#Config_Active").prop("checked", false);
            }
            $("#HConfig").find("option[value='" + Data.housingunit_configid + "']").attr("selected", "selected");
            $(".HConfigname").html(Data.config);
            $scope.housingunitconfigid = Data.housingunit_configid;
            $("#Config_Description").val(Data.description);
            $(".Config_AreaUnitname").html(Data.area_unit);
            $("#Config_AreaUnit").find("option[value='" + Data.area_unitid + "']").attr("selected", "selected");
            $("#Config_LandArea").val(Data.land_area);
            $("#Config_CarpetArea").val(Data.area);
            $("#Config_SaleableArea").val(Data.salable_area);
            $("#Config_RERACarpetArea").val(Data.carpet_area_rera);
            $("#Config_RERAExtensionArea").val(Data.extension_area_rera);
            $("#Config_RERATotalArea").val(Data.total_area_rera);
            $("#Config_2DPlanSrc").attr("src", Data.image_2d);
            $("#Config_3DPlanSrc").attr("src", Data.image_3d);
            $("#Config_360PlanSrc").attr("src", Data.image_360);
            $(".Config_2DPlanName").html("Edit 2D Image");
            $(".Config_3DPlanName").html("Edit 3D Image");
            $(".Config_360PlanName").html("Edit 360 degree Image");
            $scope.InventoryProjID = Data.project_id;
            $scope.Project_Config_ID = Data.project_config_id;
            $("#AddEdit_Configuration_page").modal("open");
        }
        else {
            $("#HConfig").find("option[value='0']").attr("selected", "selected");
            $(".HConfigname").html("Select");
            $("#Config_AreaUnit").find("option[value='4']").attr("selected", "selected");
            $(".Config_AreaUnitname").html("Sq Ft");
            $("#Config_Description,#Config_RERACarpetArea,#Config_RERAExtensionArea,#Config_RERATotalArea,#Config_LandArea,#Config_CarpetArea,#Config_SaleableArea").val("");
            $("#Config_2DPlanSrc,#Config_3DPlanSrc,#Config_360PlanSrc,#Config_VRSrc,#Config_MotionSrc").attr("src", "../workplace_resfile/images/icons/picture.png")
        }
    }
    $scope.Delete_Proj_Configuration = function () {
        $scope.DataToDelete = {};
        $scope.DataToDelete.Mode = "Proj_Configuration";
        $scope.DataToDelete.Project_Config_ID = $scope.Project_Config_ID;
    }
    $scope.SaveConfiguration = function () {
        var ActionType = "Insert";
        var Project_Config_ID = "0";
        if ($scope.ConfigMode == "Edit") {
            Project_Config_ID = $scope.Project_Config_ID;
        }
        var ProjectID = $scope.InventoryProjID;
        var HousingUnit_ConfigID = $("#HConfig").val();
        var Land_Area = $("#Config_LandArea").val();
        Land_Area = Land_Area.replace(/,/g, '');
        var Carpet_Area = $("#Config_CarpetArea").val();
        Carpet_Area = Carpet_Area.replace(/,/g, '');
        var Salable_Area = $("#Config_SaleableArea").val();
        Salable_Area = Salable_Area.replace(/,/g, '');

        var Description = $("#Config_Description").val();
        var Area_UNIT = $("#Config_AreaUnit").val();
        var CARPET_AREA_RERA = $("#Config_RERACarpetArea").val();
        var ExtenSION_Area_RERA = $("#Config_RERAExtensionArea").val();
        var Total_AREA_RERA = $("#Config_RERATotalArea").val();
        CARPET_AREA_RERA = CARPET_AREA_RERA.replace(/,/g, '');
        ExtenSION_Area_RERA = ExtenSION_Area_RERA.replace(/,/g, '');
        Total_AREA_RERA = Total_AREA_RERA.replace(/,/g, '');

        var Active = "0";
        if ($("#Config_Active").prop("checked")) {
            Active = "1";
        }
        OH_insert_projectconfig(ActionType, Project_Config_ID, ProjectID, HousingUnit_ConfigID, Land_Area, Carpet_Area, CARPET_AREA_RERA, ExtenSION_Area_RERA,
            Total_AREA_RERA, Salable_Area, Area_UNIT, Description, Active, "");
        $("#AddEdit_Configuration_page").modal("close");
    }
    $(document).on("change", "#Config_RERACarpetArea,#Config_RERAExtensionArea", function () {
        var Carpet = $("#Config_RERACarpetArea").val();
        var Extension = $("#Config_RERAExtensionArea").val();
        var value = 0;
        if (Carpet) {
            value = parseInt(Carpet);
        }
        if (Extension) {
            value = value + parseInt(Extension);
        }
        if (value != 0) {
            $("#Config_RERATotalArea,#Config_CarpetArea,#Config_SaleableArea").val(value);
        }
        else {
            $("#Config_RERATotalArea").val(value);
        }

    })
    function OH_insert_projectconfig(ActionType, Project_Config_ID, ProjectID, HousingUnit_ConfigID, Land_Area, Carpet_Area, CARPET_AREA_RERA, ExtenSION_Area_RERA,
        Total_AREA_RERA, Salable_Area, Area_UNIT, Description, Active, Image_Path
    ) {
        $http.get("/workplace/OH_insert_projectconfig_combinationarea?ActionType=" + ActionType + "&Project_Config_ID=" + Project_Config_ID + "&ProjectID=" + ProjectID +
            "&HousingUnit_ConfigID=" + HousingUnit_ConfigID + "&Land_Area=" + Land_Area + "&Carpet_Area=" + Carpet_Area + "&CARPET_AREA_RERA=" + CARPET_AREA_RERA +
            "&ExtenSION_Area_RERA=" + ExtenSION_Area_RERA + "&Total_AREA_RERA=" + Total_AREA_RERA + "&Salable_Area=" + Salable_Area + "&Area_UNIT=" + Area_UNIT +
            "&Description=" + Description + "&Active=" + Active + "&Image_Path=" + Image_Path).then(function mySuccess(response) {
                $scope.ProjectConfigID = response.data;
                if (ActionType == "Insert") {
                    if ($("#Config_2DPlan").get(0).files.length > 0) {
                        
                            UploadConfigMedia(ProjectID, $scope.ProjectConfigID, $scope.ProjDeveloper_ID, "2D");
                        
                    }
                    if ($("#Config_3DPlan").get(0).files.length > 0) {
                            UploadConfigMedia(ProjectID, $scope.ProjectConfigID, $scope.ProjDeveloper_ID, "3D");
                        
                    }
                    if ($("#Config_360Plan").get(0).files.length > 0) {
                            UploadConfigMedia(ProjectID, $scope.ProjectConfigID, $scope.ProjDeveloper_ID, "360");
                        
                    }
                    if ($("#Config_VR").get(0).files.length > 0) {
                        
                            UploadConfigMedia(ProjectID, $scope.ProjectConfigID, $scope.ProjDeveloper_ID, "Config_VR");
                       
                    }
                    if ($("#Config_Motion").get(0).files.length > 0) {
                        
                            UploadConfigMedia(ProjectID, $scope.ProjectConfigID, $scope.ProjDeveloper_ID, "Config_Motion");
                        
                    }
                    $scope.ConfigFilter = "";
                    OH_get_project_configuration($scope.InventoryProjID, "0");
                }
                else if (ActionType == "Image 2D" || ActionType == "Image 3D" || ActionType == "Image 360") {
                    $scope.ConfigFilter = "";
                    OH_get_project_configuration($scope.InventoryProjID, "0");
                }
                else if (ActionType == "Delete") {
                    OH_get_project_configuration($scope.InventoryProjID, "0");
                }
                M.toast({ html: "Update Successfully." }, 1000);
            });
    }
    function UploadConfigMedia(ProjectID, Project_Config_ID, ProjDeveloper_ID, Mode) {
        if (window.FormData !== undefined) {
            var fileUpload = "";
            if (Mode == "2D") {
                fileUpload = $("#Config_2DPlan").get(0);
            }
            else if (Mode == "3D") {
                fileUpload = $("#Config_3DPlan").get(0);
            }
            else if (Mode == "360") {
                fileUpload = $("#Config_360Plan").get(0);
            }
            else if (Mode == "Config_VR") {
                fileUpload = $("#Config_VR").get(0);
            }
            else if (Mode == "Config_Motion") {
                fileUpload = $("#Config_Motion").get(0);
            }
            var file_name = "";
            var files = fileUpload.files;
            var fileData = new FormData();
            var FileSize = "";
            for (var i = 0; i < files.length; i++) {

                if (files[i].type.indexOf("video") != -1 || files[i].type.indexOf("audio") != -1) {

                    if (files[i].type.indexOf("video") != -1) {
                        var file = files[i];
                        var reader = new FileReader();
                        var fileType = file.type;
                        console.log("type", fileType);
                        reader.addEventListener("load", function () {
                            var dataUrl = reader.result;
                            var videoId = "videoMain";
                            var $videoEl = $('<video id="' + videoId + '" class="hide"></video>');
                            $("body").append($videoEl);
                            $videoEl.attr('src', dataUrl);

                            var videoTagRef = $videoEl[0];
                            videoTagRef.addEventListener('loadedmetadata', function (e) {
                                $scope.videoWidth = videoTagRef.videoWidth;
                                $scope.videoHeight = videoTagRef.videoHeight;
                                console.log(videoTagRef.videoWidth, videoTagRef.videoHeight);
                            });

                        }, false);

                        if (file) {
                            reader.readAsDataURL(file);
                        }
                    }


                    var fileURL = URL.createObjectURL(files[i]);

                    vid.src = fileURL;
                    // wait for duration to change from NaN to the actual duration
                    vid.ondurationchange = function () {

                        files_duration.push(this.duration);
                    };

                }
                else {
                    files_duration.push("0.0");
                }
                if (file_name == "") {
                    file_name = files[i].name;
                    FileSize = files[i].size;
                }
                else {
                    file_name = file_name + "," + files[i].name;
                    FileSize = FileSize + files[i].size;
                }
                sessionStorage.setItem("Name", files[i].name);
                sessionStorage.setItem("File", files[i]);
                fileData.append(files[i].name, files[i]);
            }
            if (FileSize > 100000) {
                $("#filedownload_progress").modal("open");
            }
            FileSize = formatBytes(FileSize, 2);
            //DeleteTempFiles(FeedChannelID, "");
            $(".FileProgressFileName").html(file_name);
            $(".FileProgressSize").html(FileSize);
            $(".FileProgress[progresstype='Loading']").removeClass("d-none");
            $(".FileProgress[progresstype='Complete']").addClass("d-none");
            $(".FileProgress[progresstype='Error']").addClass("d-none");
            var FolderPath = "SoftwareImages/" + ProjDeveloper_ID + "/" + ProjectID + "/" + "Project Downloads";
            $.ajax({
                cache: false,
                type: 'POST',
                url: "/workplace/SendFileToFTP?FolderPath=" + FolderPath + "&website_id=3&FileName=" + name,
                data: fileData,
                contentType: false,
                processData: false,
                complete: function (response) {
                    response = JSON.parse(response.responseText);
                    $.each(response, function (i) {
                        var url = response[i].FileUrl;
                        var ImageFileLength = response[i].ImageFileLength;
                        var FeedObjectTypeID = response[i].FeedObjectTypeID;
                        url = url.replace("https://cdn.oxyzenhomes.com/oxyzenhomes", "");
                        if (Mode == "2D") {
                            OH_insert_projectconfig("Image 2D", Project_Config_ID, ProjectID, "", "", "", "", "", "", "", "", "", "", url);
                        }
                        else if (Mode == "3D") {
                            OH_insert_projectconfig("Image 3D", Project_Config_ID, ProjectID, "", "", "", "", "", "", "", "", "", "", url);
                        }
                        else if (Mode == "360") {
                            OH_insert_projectconfig("Image 360", Project_Config_ID, ProjectID, "", "", "", "", "", "", "", "", "", "", url);
                        }
                        else if (Mode == "Config_VR") {
                            OH_insert_projectconfig("Virual reality", Project_Config_ID, ProjectID, "", "", "", "", "", "", "", "", "", "", url);
                        }
                        else if (Mode == "Config_Motion") {
                            OH_insert_projectconfig("Motion", Project_Config_ID, ProjectID, "", "", "", "", "", "", "", "", "", "", url);
                        }
                    });
                }
            });
        }
    }

    $(document).on("change", "#Config_2DPlan", function () {
        resizePhotos(this).then((response) => {
            var fileUpload = $("#Config_2DPlan").get(0);
            var files = fileUpload.files;
            var name = files[0].name;
            $("#Config_2DPlanSrc").attr("src", URL.createObjectURL(files[0]));
            $(".Config_2DPlanName").attr("name", name);
            $(".Config_2DPlanName").html(name);
        });
    });

    $(document).on("change", "#Config_3DPlan", function () {
        resizePhotos(this).then((response) => {
        var fileUpload = $("#Config_3DPlan").get(0);
        var files = fileUpload.files;
        var name = files[0].name;
        $("#Config_3DPlanSrc").attr("src", URL.createObjectURL(files[0]));
        $(".Config_3DPlanName").attr("name", name);
        $(".Config_3DPlanName").html(name);
        });
    });
    $(document).on("change", "#Config_360Plan", function () {
        resizePhotos(this).then((response) => {
            var fileUpload = $("#Config_360Plan").get(0);
            var files = fileUpload.files;
            var name = files[0].name;
            $("#Config_360PlanSrc").attr("src", URL.createObjectURL(files[0]));
            $(".Config_360PlanName").attr("name", name);
            $(".Config_360PlanName").html(name);
        });
    });

    $(document).on("change", "#Config_VR", function () {
        resizePhotos(this).then((response) => {
            var fileUpload = $("#Config_VR").get(0);
            var files = fileUpload.files;
            var name = files[0].name;
            $("#Config_VRSrc").attr("src", URL.createObjectURL(files[0]));
        });
    });
    $(document).on("change", "#Config_Motion", function () {
        resizePhotos(this).then((response) => {
            var fileUpload = $("#Config_Motion").get(0);
            var files = fileUpload.files;
            var name = files[0].name;
            $("#Config_MotionSrc").attr("src", URL.createObjectURL(files[0]));
        });
    });
    $scope.CloseModal = function () {
        if ($("#addcollege").hasClass("open")) {
            $("#addcollege").modal("close");
        }
        else {
            $("#addworkplace").modal("close");
            $("#Advancedaddworkplace").modal("close");
        }
    }


    function crm_bindKnowledgeBaseArticleClass() {
        $http.get("/workplace/crm_bindKnowledgeBaseArticleClass").then(function mySuccess(response) {
            $scope.ArticleClassList = $.parseJSON(response.data.ActionResult.result);
        });
    }
    function crm_bindKnowledgeBaseArticleFileTypes() {
        $http.get("/workplace/crm_bindKnowledgeBaseArticleFileTypes").then(function mySuccess(response) {
            $scope.ArticleFileTypeList = $.parseJSON(response.data.ActionResult.result);
        });
    }
    function crm_bindcrm_KnowledgeBase() {
        $http.get("/workplace/crm_bindcrm_KnowledgeBase").then(function mySuccess(response) {
            $scope.KnowledgeBaseList = $.parseJSON(response.data.ActionResult.result);
        });
    }
    function crm_bindKnowledgeBaseContent(ParentContentID, Level) {
        $http.get("/workplace/crm_bindKnowledgeBaseContent?ParentContentID=" + ParentContentID).then(function mySuccess(response) {
            if (Level == "1") {
                $scope.ContentLevel1 = $.parseJSON(response.data.ActionResult.result);
            }
            else if (Level == "2") {
                $scope.ContentLevel2 = $.parseJSON(response.data.ActionResult.result);
            }
            else if (Level == "3") {
                $scope.ContentLevel3 = $.parseJSON(response.data.ActionResult.result);
            }
        });
    }
    $("#KnowledgeBase").change(function () {
        var value = $(this).val();
        crm_bindKnowledgeBaseContent(value, "1");
    })
    $scope.BindLevel = function (Level) {
        crm_bindKnowledgeBaseContent(this.x.knowledgebasecontentid, Level);
    }

    $scope.GetValue = function (Value, Text) {
        $("#BaseContent").val(Text);
        $("#BaseContent").attr("BaseContentID", Value);
    }
    $scope.OpenMedia = function (Mode) {
        $scope.MediaMode = Mode;
        $("#MediaFile").val("");
        $(".FileNameMedia").html("");
        $("#KnowledgeBase,#ArticleFileType,#ArticleClass").find("option").removeAttr("selected");
        if (Mode == "Edit") {
            $("#AddMedia_page").modal("open");
            var Data = this.x;
            $scope.MediaArticleID = Data.articleid;
            $("#KnowledgeBase option[value='" + Data.knowledgebaseid + "']").attr("selected", "selected");
            $(".KnowledgeBaseName").html(Data.knowledgebasedescription);
            $("#BaseContent").val(Data.knowledgebasecontentdescription);
            $("#BaseContent").attr("BaseContentID", Data.knowledgebasecontentid);
            $("#ArticleTitle").val(Data.articletitle);
            $("#ArticleClass option[value='" + Data.knowledgebasearticleclassid + "']").attr("selected", "selected");
            $(".ArticleClassName").html(Data.knowledgebasearticleclassdescription);

            $("#ArticleFileType option[value='" + Data.knowledgebasefiletypeid + "']").attr("selected", "selected");
            $(".ArticleFileTypeName").html(Data.filetype);
            $("#Status_Media option[value='" + Data.status + "']").attr("selected", "selected");
            $(".Status_MediaName").html(Data.status);
            $("#MediaDocDate").val(Data.documentdate);
            $("#MediaDocValidDate").val(Data.documentvalidupto);
            $("#MediaSortOrder").val(Data.sortorder);
            var shareonleadcreation = Data.shareonleadcreation;
            if (shareonleadcreation == "Yes") {
                $("#MediaLeadCreation").prop("checked", true);
            }
            else {
                $("#MediaLeadCreation").prop("checked", false);
            }
            $(".FileNameMedia").html("");
            $("#MediaFileSrc").attr("src", Data.articlefilepath);
        }
        else {
            $(".KnowledgeBaseName,.ArticleClassName,.ArticleFileTypeName").html("Select");
            $("#KnowledgeBase,#ArticleFileType,#ArticleClass").find("option[value='0']").attr("selected", "selected");
            $("#BaseContent,#ArticleTitle,#MediaDocDate,#MediaDocValidDate,#MediaSortOrder").val("");
            $("#MediaFileSrc").attr("src", "../workplace_resfile/images/icons/picture.png");
        }
    }
    $scope.SaveMedia = function () {
        var ProjectID = $scope.InventoryProjID;
        var KnowledgeBaseId = $("#KnowledgeBase").val();
        var KnowledgeBaseContentID = $("#BaseContent").attr("BaseContentID");
        var ArticleTitle = $("#ArticleTitle").val();
        var ArticleSynopsys = "";
        var KnowledgeBaseArticleClassID = $("#ArticleClass").val();
        var KnowledgeBaseFileTypeID = $("#ArticleFileType").val();
        var classText = "Public";
        var status = $("#Status_Media").val();
        var DocumentDate = $("#MediaDocDate").val();
        var DocumentValidUpto = $("#MediaDocValidDate").val();
        var SortOrder = $("#MediaSortOrder").val();
        var ShareOnLeadCreation = "0";
        if ($("#MediaLeadCreation").prop("checked")) {
            ShareOnLeadCreation = "1";
        }
        var ArticleFilePath = $("#MediaFile").attr("Path");
        if (ArticleFilePath == undefined) {
            ArticleFilePath = "";
        }
        var ArticleID = "0";
        if ($scope.MediaMode == "Edit") {
            ArticleID = $scope.MediaArticleID;
        }
        if (KnowledgeBaseId == "") {
            M.toast({ html: "Select Knowledge Base." }, 1000);
            return false;
        }
        if (ArticleTitle == "") {
            M.toast({ html: "Enter Article Title." }, 1000);
            return false;
        }
        if (KnowledgeBaseContentID == undefined) {
            M.toast({ html: "Select Knowledge Base Content." }, 1000);
            return false;
        }
        if (KnowledgeBaseArticleClassID == "") {
            M.toast({ html: "Select Article Class." }, 1000);
            return false;
        }
        if (KnowledgeBaseFileTypeID == "") {
            M.toast({ html: "Select File Type." }, 1000);
            return false;
        }
        $("#AddMedia_page").modal("close");
        crm_insertKnowledgeBaseArticles("Insert", ProjectID, KnowledgeBaseId, KnowledgeBaseContentID, ArticleTitle, ArticleSynopsys, KnowledgeBaseArticleClassID, KnowledgeBaseFileTypeID, ArticleFilePath,
            classText, status, DocumentDate, DocumentValidUpto, SortOrder, ShareOnLeadCreation, ArticleID);
    }
    $scope.DeleteMedia = function () {
        $scope.DataToDelete = {};
        $scope.DataToDelete.Mode = "Media";
        $scope.DataToDelete.ArticleID = $scope.MediaArticleID;
    }
    function crm_insertKnowledgeBaseArticles(ActionType, ProjectID, KnowledgeBaseId, KnowledgeBaseContentID, ArticleTitle, ArticleSynopsys, KnowledgeBaseArticleClassID, KnowledgeBaseFileTypeID, ArticleFilePath,
        classText, status, DocumentDate, DocumentValidUpto, SortOrder, ShareOnLeadCreation, ArticleID) {
        $http.get("/workplace/crm_insertKnowledgeBaseArticles?ActionType=" + ActionType + "&ProjectID=" + ProjectID + "&KnowledgeBaseId=" + KnowledgeBaseId + "&KnowledgeBaseContentID=" + KnowledgeBaseContentID + "&ArticleTitle=" + ArticleTitle +
            "&ArticleSynopsys=" + ArticleSynopsys + "&KnowledgeBaseArticleClassID=" + KnowledgeBaseArticleClassID + "&KnowledgeBaseFileTypeID=" + KnowledgeBaseFileTypeID + "&ArticleFilePath=" + ArticleFilePath +
            "&classText=" + classText + "&status=" + status + "&DocumentDate=" + DocumentDate + "&DocumentValidUpto=" + DocumentValidUpto + "&SortOrder=" + SortOrder +
            "&ShareOnLeadCreation=" + ShareOnLeadCreation + "&ArticleID=" + ArticleID).then(function mySuccess(response) {
                M.toast({ html: "Saved Successfully." }, 1000);
                var ProjectID = $scope.InventoryProjID;
                crm_showKnowledgeBaseArticles(ProjectID);
            });
    }
    $(document).on("change", "#MediaFile", function () {
        var ProjectID = $scope.InventoryProjID;
        resizePhotos(this).then((response) => {
            var fileUpload = $("#MediaFile").get(0);
            var files = fileUpload.files;
            var name = files[0].name;
            $(".FileNameMedia").html(name);
            $("#MediaFileSrc").attr("src", URL.createObjectURL(files[0]));
            var FolderPath = "MediaImages/" + ProjectID;
            var FileSize = "";
            if (window.FormData !== undefined && files.length > 0) {
                // Create FormData object
                var fileData = new FormData();
                // Looping over all files and add it to FormData object
                for (var i = 0; i < files.length; i++) {
                    fileData.append(files[i].name, files[i]);
                    FileSize = files[i].size;
                }
                if (FileSize > 100000) {
                    $("#filedownload_progress").modal("open");
                }
                FileSize = formatBytes(FileSize, 2);
                $.ajax({
                    cache: false,
                    type: "POST",
                    url: "/workplace/SendFileToFTP?FolderPath=" + FolderPath + "&website_id=3&FileName=" + name,
                    data: fileData,
                    processData: false,
                    contentType: false,
                    async: false,
                    complete: function (response) {
                        response = JSON.parse(response.responseText);
                        $.each(response, function (i) {
                            var url = response[i].FileUrl;
                            var ImageFileLength = response[i].ImageFileLength;
                            var FeedObjectTypeID = response[i].FeedObjectTypeID;
                            url = url.replace("https://cdn.oxyzenhomes.com/oxyzenhomes", "");
                            $("#MediaFile").attr("Path", url);
                        });
                    }
                });
            }
            if (window.FormData !== undefined) {
                // Create FormData object
                var fileData = new FormData();
                // Looping over all files and add it to FormData object
                for (var i = 0; i < files.length; i++) {
                    fileData.append(files[i].name, files[i]);
                }

            }
        });
    });

    $scope.bindReradetails = function (ProjectID) {
        $http.get("/workplace/bindReradetails?ProjectID=" + ProjectID).then(function mySuccess(response) {
            $scope.ReraList = $.parseJSON(response.data.ActionResult.result);
        });
    }
    $scope.bindAgreepaymentCollSchedule = function (ProjectID) {
        $http.get("/workplace/bindAgreepaymentCollSchedule?ProjectID=" + ProjectID).then(function mySuccess(response) {
            $scope.ACPaySchList = $.parseJSON(response.data.ActionResult.result);
        });
    }
    $scope.bindstageIdwithscheduleid = function (Mode) {
        var scheduleid = $("#AgreementScheduleID").val();
        $http.get("/workplace/bindstageIdwithscheduleid?scheduleid=" + scheduleid).then(function mySuccess(response) {
            $scope.BuildingStageList = $.parseJSON(response.data.ActionResult.result);
            setTimeout(function () {
                if (Mode == "Edit") {
                    $("#AgreementStageScheduleID option").removeAttr("selected");
                    $("#AgreementStageScheduleID option[value='" + $scope.stage_id + "']").attr("selected", "selected");
                    var Name = $("#AgreementStageScheduleID option[value='" + $scope.stage_id + "']").text();
                    $(".AgreementStageScheduleName").html(Name);
                }
            }, 500)

        });
    }
    var BindTax = 0;
    $scope.BindTaxGroup = function () {
        if (BindTax == 0) {
            $http.get("/workplace/BindTaxGroup").then(function mySuccess(response) {
                $scope.Buil_TaxGroup = $.parseJSON(response.data.ActionResult.result);
                BindTax = 1;
            });
        }
    }
    $scope.Mis_stageIdwithscheduleid = function (Mode) {
        var scheduleid = $("#Add_Mis_Payment_Coll_SchID").val();
        $http.get("/workplace/bindstageIdwithscheduleid?scheduleid=" + scheduleid).then(function mySuccess(response) {
            $scope.BuildingStageList = $.parseJSON(response.data.ActionResult.result);
            setTimeout(function () {
                if (Mode == "Edit") {
                    $("#Add_Mis_Payment_Coll_StageID option[value='" + $scope.Misstage_id + "']").attr("selected", "selected");
                    $(".Add_Mis_Payment_Coll_StageName").html($scope.Mis_stage_desc);
                }
            }, 500)

        });
    }
    $scope.OpenBuildings = function (Mode) {
        $scope.OpenBuildingsMode = Mode;
        $("#BuildingReraID,#AgreementScheduleID,#BuildingStatus,#Building_TaxGroup,#AgreementStageScheduleID").find("option").removeAttr("selected");
        if (Mode == "Edit") {
            var Data = this.x;
            $scope.Building_Id = Data.building_id;
            $("#AddEdit_Buildings_page").modal("open");
            //$("#BuildingReraID option[value='" + Data.reraid + "']").attr("selected", "selected");
            //var Name = $("#BuildingReraID option[value='" + Data.reraid + "']").text();
            //$(".BuildingReraName").html(Name);
            $("#BuildingName").val(Data.building_name);
            $("#BuildingWings").val(Data.no_of_wings);
            $("#BuildingFloors").val(Data.no_of_floors);
            $("#BuildingUnits").val(Data.total_units);
            $("#BuildingPendingSalesUnit").val(Data.pending_sales_units);
            $("#BuildingCommencementDate").val(Data.commencement_date);
            $("#BuildingPossessinDate").val(Data.proposed_possession_date);
            $("#AgreementScheduleID option[value='" + Data.schedule_id + "']").attr("selected", "selected");

            $scope.stage_id = Data.stage_id;
            $scope.bindstageIdwithscheduleid("Edit");

            $(".AgreementScheduleName").html(Data.collection_schedulename);
            $(".AgreementStageScheduleName").html(Data.collectionstagename);
            $(".BuildingStatusName").html(Data.building_status_description);
            if (Data.buildingstatusid != 0) {
                $("#BuildingStatus option[value='" + Data.buildingstatusid + "']").attr("selected", "selected");
            }
            if (Data.tax_groupid != null && Data.tax_groupid != 0) {
                $(".Building_TaxGroupName").html(Data.tax_groupdesc);
                $("#Building_TaxGroup option[value='" + Data.tax_groupid + "']").attr("selected", "selected");
            }
            $("#BuildingFrontDir").val(Data.building_front_direction);
            $("#BuildingTotalClosedParking").val(Data.totalclosedparking);
            $("#BuildingBasementFloors").val(Data.basement_floors);
            $("#BuildingPodiumFloors").val(Data.podium_floors);
            $("#BuildingTotalOpenParking").val(Data.totalopenparking);
            $("#BuildingPendingClosedParking").val(Data.pendingclosedparking);
            $("#BuildingPendingOpenParking").val(Data.pendingopenparking);
        }
        else {
            $(".BuildingReraName,.AgreementScheduleName,.BuildingStatusName,.Building_TaxGroupName,.AgreementStageScheduleName").html("Select");
            $("#BuildingReraID,#AgreementScheduleID,#BuildingStatus,#Building_TaxGroup,#AgreementStageScheduleID").find("option[value='0']").attr("selected", "selected");
            $("#BuildingName,#BuildingWings,#BuildingFloors,#BuildingUnits,#BuildingTotalClosedParking,#BuildingTotalOpenParking,#BuildingPendingSalesUnit").val("");
            $("#BuildingPendingClosedParking,#BuildingPendingOpenParking,#BuildingCommencementDate,#BuildingPossessinDate,#BuildingFrontDir,#BuildingBasementFloors,#BuildingPodiumFloors").val("");
        }
    }
    $scope.DeleteBuilding = function () {
        $scope.DataToDelete = {};
        $scope.DataToDelete.Mode = "Buildings";
        $scope.DataToDelete.Building_Id = $scope.Building_Id;
    }
    $scope.SaveBuilding = function () {
        var Project_Id = $scope.InventoryProjID;
        var Building_Id = "0";
        if ($scope.OpenBuildingsMode == "Edit") {
            Building_Id = $scope.Building_Id;
        }
        var Building_Name = $("#BuildingName").val();
        var No_of_Wings = $("#BuildingWings").val();
        var No_Of_Floors = $("#BuildingFloors").val();
        var Total_Units = $("#BuildingUnits").val();
        var Pending_Sales_Units = $("#BuildingPendingSalesUnit").val();
        var Commencement_Date = $("#BuildingCommencementDate").val();
        var Possession_Date = $("#BuildingPossessinDate").val();
        var Stage_Id = $("#AgreementStageScheduleID").val();
        var Building_Status = $("#BuildingStatus").val();
        var TaxGroup = $("#Building_TaxGroup").val();
        if (TaxGroup == undefined) {
            TaxGroup = "0";
        }
        if (Stage_Id == undefined) {
            Stage_Id = "0";
        }
        if (Building_Status == undefined || Building_Status == "0" || Building_Status == "" || Building_Status == null) {
            M.toast({ html: "Select Business status." }, 1000);
            return false;
        }
        var Building_front_direction = $("#BuildingFrontDir").val();
        var Total_Parking = $("#BuildingTotalClosedParking").val();
        var basementfloors = $("#BuildingBasementFloors").val();
        var podiumfloors = $("#BuildingPodiumFloors").val();
        //var reraid = $("#BuildingReraID").val();
        //if (reraid == undefined) {
        //    reraid = "0";
        //}
        var totalopenparking = $("#BuildingTotalOpenParking").val();
        var PendingClosedparking = $("#BuildingPendingClosedParking").val();
        var pendingOpenparking = $("#BuildingPendingOpenParking").val();
        $scope.OH_insert_Buildings("Insert", Project_Id, Building_Id, Building_Name, No_of_Wings, No_Of_Floors, Total_Units, Pending_Sales_Units, Commencement_Date, Possession_Date,
            Stage_Id, Building_Status, Building_front_direction, Total_Parking, basementfloors, podiumfloors, totalopenparking, PendingClosedparking, pendingOpenparking, TaxGroup);
        $("#AddEdit_Buildings_page").modal("close");
    }
    $scope.OH_insert_Buildings = function (ActionType, Project_Id, Building_Id, Building_Name, No_of_Wings, No_Of_Floors, Total_Units, Pending_Sales_Units, Commencement_Date, Possession_Date,
        Stage_Id, BuildingStatusID, Building_front_direction, Total_Parking, basementfloors, podiumfloors, totalopenparking, PendingClosedparking, pendingOpenparking, TaxGroupID
    ) {
        $http.get("/workplace/OH_insert_Buildings?ActionType=" + ActionType + "&Project_Id=" + Project_Id + "&Building_Id=" + Building_Id +
            "&Building_Name=" + Building_Name + "&No_of_Wings=" + No_of_Wings + "&No_Of_Floors=" + No_Of_Floors + "&Total_Units=" + Total_Units +
            "&Pending_Sales_Units=" + Pending_Sales_Units + "&Commencement_Date=" + Commencement_Date + "&Possession_Date=" + Possession_Date + "&Stage_Id=" + Stage_Id +
            "&BuildingStatusID=" + BuildingStatusID + "&Building_front_direction=" + Building_front_direction + "&Total_Parking=" + Total_Parking + "&basementfloors=" + basementfloors +
            "&podiumfloors=" + podiumfloors + "&totalopenparking=" + totalopenparking + "&PendingClosedparking=" + PendingClosedparking +
            "&pendingOpenparking=" + pendingOpenparking + "&TaxGroupID=" + TaxGroupID).then(function mySuccess(response) {
                if (ActionType == "Get") {
                    $scope.PricesBuildingList = $.parseJSON(response.data.ActionResult.result);
                }
                else {
                    $scope.OH_insert_Buildings("Get", $scope.InventoryProjID, "0", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "");
                }
            });
    }

    $scope.BindFloorLayoutType = function () {
        $http.get("/workplace/BindFloorLayoutType").then(function mySuccess(response) {
            $scope.Floor_LayoutTypes = $.parseJSON(response.data.ActionResult.result);
        });
    }
    $scope.Bind_FloorLayoutType_PID = function (projectid) {
        $http.get("/workplace/Bind_FloorLayoutType_PID?projectid=" + projectid).then(function mySuccess(response) {
            $scope.ProjFloor_LayoutTypes = $.parseJSON(response.data.ActionResult.result);
        });
    }
    $scope.Bind_FloorLayoutName = function () {
        var Projectid = $scope.InventoryProjID;
        var FloorlayouttypeID = $("#Wings_LayoutTypeID").val();
        $http.get("/workplace/Bind_FloorLayoutName?Projectid=" + Projectid + "&FloorlayouttypeID=" + FloorlayouttypeID).then(function mySuccess(response) {
            $scope.Floor_LayoutNames = $.parseJSON(response.data.ActionResult.result);
        });
    }
    $scope.FloorLayout_Image2DUpload = function () {
        //$(document).on("change", "#FloorLayout_Image2D", function () {
        resizePhotos(this).then((response) => {
            var fileUpload = $("#FLoorLayout_ImageD").get(0);
            var files = fileUpload.files;
            var name = files[0].name;
            var ImageUrl2 = "/AdminSetup/Developers/Imgss/" + name;
            $("#FLoorLayout_Image2Dsrc").attr("src", URL.createObjectURL(files[0]));
            $("#FLoorLayout_Image2Dsrc").attr("Path", ImageUrl2);
            $(".FileName2D").html(name);
            UploadLayoutImage("FloorLayout_Image2D");
        });

    }
    $(document).on("change", "#FLoorLayout_Image3D", function () {
        resizePhotos(this).then((response) => {
            var fileUpload = $("#FLoorLayout_Image3D").get(0);
            var files = fileUpload.files;
            var name = files[0].name;
            var ImageUrl3 = "/AdminSetup/Developers/Imgss/" + name;
            $("#FLoorLayout_Image3Dsrc").attr("src", URL.createObjectURL(files[0]));
            $("#FLoorLayout_Image3Dsrc").attr("Path", ImageUrl3);
            $(".FileName3D").html(name);
            UploadLayoutImage("FLoorLayout_Image3D");
        });
    });
    $scope.OpenFloorLayout = function (Mode) {
        $scope.FloorLayoutMode = Mode;
        $("#Add_LayoutTypeID option").removeAttr("selected");
        $("#FLoorLayout_ImageD,#FLoorLayout_Image3D").val("");
        $(".FileName2D,.FileName3D").html("");
        if (Mode == "Edit") {
            var Data = this.x;
            $("#Add_LayoutName").val(Data.floor_layout_shortname);
            $(".Add_LayoutTypeName").html(Data.floor_layout_type);
            $("#Add_LayoutTypeID option[value='" + Data.floor_layout_typeid + "']").attr("selected", "selected");
            $("#FLoorLayout_Image2Dsrc").attr("src", Data.floorlayout_image2d);
            $("#FLoorLayout_Image3Dsrc").attr("src", Data.floorlayout_image3d);
            $scope.FloorLayoutID = Data.floor_layoutid;
        }
        else {
            $(".Add_LayoutTypeName").html("Select");
            $("#Add_LayoutTypeID option[value='0']").attr("selected", "selected");
            $("#Add_LayoutName").val("");
            $("#FLoorLayout_ImageD").attr("src", "../workplace_resfile/images/icons/picture.png");
            $("#FLoorLayout_Image3D").attr("src", "../workplace_resfile/images/icons/picture.png");
        }
    }
    $scope.SaveLayout = function () {
        var FloorLayoutTypeID = $("#Add_LayoutTypeID").val();
        var Floor_Layout_ShortName = $("#Add_LayoutName").val();
        var FloorLayout_Image2D = $("#FLoorLayout_Image2Dsrc").attr("Path");

        var FLoorLayout_Image3D = $("#FLoorLayout_Image3Dsrc").attr("Path");
        if (FloorLayout_Image2D == undefined) {
            FloorLayout_Image2D = "";
        }
        if (FLoorLayout_Image3D == undefined) {
            FLoorLayout_Image3D = "";
        }
        var Floor_LayoutID = "0";
        if ($scope.FloorLayoutMode == "Edit") {
            Floor_LayoutID = $scope.FloorLayoutID;
        }
        $scope.OH_insert_FloorLayouts("Insert", Floor_LayoutID, FloorLayoutTypeID, Floor_Layout_ShortName, FloorLayout_Image2D, FLoorLayout_Image3D);
    }
    $scope.DeleteLayout = function () {
        $scope.DataToDelete = {};
        $scope.DataToDelete.Mode = "Floor_Layout";
        $scope.DataToDelete.Floor_LayoutID = $scope.FloorLayoutID;
    }


    $scope.OH_insert_FloorLayouts = function (ActionType, Floor_LayoutID, FloorLayoutTypeID, Floor_Layout_ShortName, FloorLayout_Image2D, FLoorLayout_Image3D) {
        var Project_ID = $scope.InventoryProjID;
        $http.get("/workplace/OH_insert_FloorLayouts?ActionType=" + ActionType + "&Project_ID=" + Project_ID + "&Floor_LayoutID=" + Floor_LayoutID +
            "&FloorLayoutTypeID=" + FloorLayoutTypeID + "&Floor_Layout_ShortName=" + Floor_Layout_ShortName + "&FloorLayout_Image2D=" + FloorLayout_Image2D +
            "&FLoorLayout_Image3D=" + FLoorLayout_Image3D).then(function mySuccess(response) {
                if (ActionType == "Get") {
                    var obj = $.parseJSON(response.data.ActionResult.result);
                    $scope.Floor_LayoutList = obj.table;
                }
                if (ActionType == "Insert" || ActionType == "Delete") {
                    $scope.OH_insert_FloorLayouts("Get", "", "", "", "", "");
                }
            });
    }
    function UploadLayoutImage(Type) {
        var fileUpload = "";
        if (Type == "FLoorLayout_Image3D") {
            fileUpload = $("#FLoorLayout_Image3D").get(0);
        }
        else if (Type == "FloorLayout_Image2D") {
            fileUpload = $("#FLoorLayout_ImageD").get(0);
        }
        var files = fileUpload.files;
        var name = files[0].name;
        var FolderPath = "AdminSetup/Developers/Imgss";

        if (window.FormData !== undefined && files.length > 0) {
            // Create FormData object
            var fileData = new FormData();
            // Looping over all files and add it to FormData object
            for (var i = 0; i < files.length; i++) {
                fileData.append(files[i].name, files[i]);
            }
            $.ajax({
                cache: false,
                type: "POST",
                url: "/workplace/SendFileToFTP?FolderPath=" + FolderPath + "&website_id=3&FileName=" + name,
                data: fileData,
                processData: false,
                contentType: false,
                async: false,
                complete: function (response) {
                }
            });
        }
    }

    $scope.DeleteWings = function () {
        var Data = this.z;
        $scope.DataToDelete = {};
        $scope.DataToDelete.Mode = "Floor_Layout_Wings";
        $scope.DataToDelete.Floor_LayoutID = Data.floor_layoutid;
        $scope.DataToDelete.Wing_ID = Data.wing_id;
    }
    $scope.OpenWings = function (Mode) {
        var Data = this.x;
        $scope.FloorLayoutID = Data.floor_layoutid;
        if (Mode == "Add") {
            $("#Add_WingName").val("");
        }
    }
    $scope.SaveWings = function () {
        var FloorLayoutID = $scope.FloorLayoutID;
        var Project_ID = $scope.InventoryProjID;
        var Wing_ID = "0"
        var WingName = $("#Add_WingName").val();
        $scope.OH_insert_Wings("Insert", Project_ID, Wing_ID, WingName, FloorLayoutID);
    }
    $scope.OH_insert_Wings = function (ActionType, Project_ID, Wing_ID, WingName, FloorLayoutID) {
        $http.get("/workplace/OH_insert_Wings?ActionType=" + ActionType + "&Project_ID=" + Project_ID + "&Wing_ID=" + Wing_ID + "&WingName=" + WingName + "&FloorLayoutID=" + FloorLayoutID).then(function mySuccess(response) {
            if (ActionType == "Get") {
                var obj = $.parseJSON(response.data.ActionResult.result);
                $scope.WingsList = obj.table;
            }
            else if (ActionType == "Insert" || ActionType == "Delete") {
                $scope.OH_insert_Wings("Get", Project_ID, "0", "", "");
                $scope.OH_insert_FloorLayouts("Get", "", "", "", "", "");
            }
        });
    }
    $scope.OpenUnits = function (Mode) {
        $("#Units_Project_Config_id option").removeAttr("selected");
        $scope.FloorLayout_WingsMode = Mode;
        var DataFloor = this.x;
        $scope.main_model.FloorLayoutID = DataFloor.floor_layoutid;
        $scope.main_model.floor_layout_shortname = DataFloor.floor_layout_shortname;
        $scope.main_model.floor_layout_type = DataFloor.floor_layout_type;
        //$scope.main_model.floor_layout_typeid = Data.floor_layout_typeid;
        var DataWing = this.z;
        $scope.main_model.wing_name = DataWing.wing_name;
        $scope.main_model.wing_id = DataWing.wing_id;
        if (Mode == "Edit") {
            var Data = this.y;
            $("#Units_Project_Config_id option[value='" + Data.project_config_id + "']").attr("selected", "selected");
            $("#Units_UnitCode").val(Data.unit_code);
            $("#Units_EntryDirection").val(Data.entry_orientation);
            $("#Units_ViewText").val(Data.viewtext);
            $scope.FloorLayout_WingsID = Data.floorlayout_wingsid;
            $(".Units_Project_Config_Name").html(Data.ProjPriceConfigList.projectconfig + "-" + Data.ProjPriceConfigList.config_name_extension);
        }
        else {
            $("#Units_UnitCode,#Units_EntryDirection,#Units_ViewText").val("");
            $(".Units_Project_Config_Name").html("Select");
            $("#Units_Project_Config_id option[value='0']").attr("selected", "selected");
        }
    }
    $scope.GetFloor_Wing_Units = function (Wing_ID) {
        var Project_ID = $scope.InventoryProjID;
        $scope.OH_insert_Floor_Wing_Units("Get", Project_ID, "", Wing_ID, "", "", "", "", "");
    }
    $scope.DeleteFloor_Wings_Units = function () {
        $scope.DataToDelete = {};
        $scope.DataToDelete.Mode = "Floor_Layout_Wings_Units";
        //$scope.DataToDelete.Floor_LayoutID = $scope.main_model.FloorLayoutID;
        //$scope.DataToDelete.Wing_ID = $scope.main_model.wing_id;
        $scope.DataToDelete.FloorLayout_WingsID = $scope.FloorLayout_WingsID;
    }
    $scope.SaveFloor_Wings_Units = function () {
        var FloorLayoutID = $scope.main_model.FloorLayoutID;
        var Project_ID = $scope.InventoryProjID;
        var Wing_ID = $scope.main_model.wing_id;
        var FloorLayout_WingsID = "0";
        var Unit_Code = $("#Units_UnitCode").val();
        var Project_Config_Id = $("#Units_Project_Config_id").val();
        var Entry_Orientation = $("#Units_EntryDirection").val();
        var ViewText = $("#Units_ViewText").val();
        if ($scope.FloorLayout_WingsMode == "Edit") {
            FloorLayout_WingsID = $scope.FloorLayout_WingsID;
        }
        $scope.OH_insert_Floor_Wing_Units("Insert", Project_ID, FloorLayoutID, Wing_ID, FloorLayout_WingsID, Unit_Code, Project_Config_Id, Entry_Orientation, ViewText)
    }

    $scope.OH_insert_Floor_Wing_Units = function (ActionType, Project_ID, FloorLayoutID, Wing_ID, FloorLayout_WingsID, Unit_Code, Project_Config_Id, Entry_Orientation, ViewText) {
        $http.get("/workplace/OH_insert_Floor_Wing_Units?ActionType=" + ActionType + "&Project_ID=" + Project_ID + "&FloorLayoutID=" + FloorLayoutID + "&Wing_ID=" + Wing_ID +
            "&FloorLayout_WingsID=" + FloorLayout_WingsID + "&Unit_Code=" + Unit_Code + "&Project_Config_Id=" + Project_Config_Id + "&Entry_Orientation=" + Entry_Orientation + "&ViewText=" + ViewText).then(function mySuccess(response) {
                if (ActionType == "Get") {
                    var obj = $.parseJSON(response.data.ActionResult.result);
                    $scope.UnitsList = obj.table;

                    if ($scope.UnitsList.length > 0) {
                        for (var i = 0; i < $scope.UnitsList.length; i++) {
                            var k = $scope.ProjPriceConfigList.findIndex(x => x.project_config_id == $scope.UnitsList[i].project_config_id);
                            if (k != -1) {
                                $scope.UnitsList[i].ProjPriceConfigList = $scope.ProjPriceConfigList[k];
                            }

                        }
                    }
                }
                else if (ActionType == "Insert" || ActionType == "Delete") {
                    $scope.OH_insert_Floor_Wing_Units("Get", Project_ID, "", "", "", "", "", "", "");
                }
            });
    }

    $scope.GetFloors = function () {
        var Data = this.x;
        $scope.main_model.FloorLayoutID = Data.floor_layoutid;
        var Project_ID = $scope.InventoryProjID;
        $scope.OH_Insert_Building_Floor_Layout_Association("Get", Project_ID, "", $scope.main_model.FloorLayoutID, "", "", "", "", "", "", "", "", "", "");
    }
    $scope.OpenFloor = function (Mode) {
        $scope.OpenFloorMode = Mode;
        $("#AddFloor_BuildingID,#AddFloor_Currency,#AddFloor_AreaUnit").find("option").removeAttr("selected");
        if (Mode == "Edit") {
            var Data = this.x;
            $scope.Building_Id = Data.building_id;
            $scope.Floor_Number = Data.floor_number;
            $("#AddFloor_BuildingID option[value='" + Data.building_id + "']").attr("selected", "selected");
            //$("#AddFloor_FloorName").val(Data.floor_number);
            $("#AddFloor_FromFloorNumber").val(Data.floor_number);
            $("#AddFloor_ToFloorNumber").val(Data.floor_number);
            $("#AddFloor_RepeatIncrement").val("1");
            $(".AddFloor_BuildingName").html(Data.building_name);
            $("#AddFloor_PLC_Value").val(Data.floorrise_plcvalue);
            $("#AddFloor_Currency option[value='" + Data.currency + "']").attr("selected", "selected");
            $(".AddFloor_CurrencyName").html(Data.currency);
            $("#AddFloor_AreaUnit option[value='" + Data.area_unit + "']").attr("selected", "selected");
            $(".AddFloor_AreaUnitName").html(Data.unit_name);
            $("#FloorRisePLCID option[value='" + Data.floorrise_plcid + "']").attr("selected", "selected");
            $(".FloorRisePLC_Name").html(Data.project_plc_description);
            $("#AddFloor_FloorCode").val(Data.floor_code);
            $("#AddFloor_Description").val(Data.floor_description);
            $scope.FloorLayoutID = Data.floor_layoutid;
        }
        else {
            $("#AddFloor_BuildingID option[value='0']").attr("selected", "selected");
            $(".AddFloor_BuildingName").html("Select");
            $(".AddFloor_AreaUnitName").html("Sq Ft");
            $(".AddFloor_CurrencyName").html("INR");
            $("#AddFloor_Currency option[value='INR']").attr("selected", "selected");
            $("#AddFloor_AreaUnit option[value='4']").attr("selected", "selected");
            $("#AddFloor_FloorName,#AddFloor_FloorCode,#AddFloor_Description,#AddFloor_PLC_Value").val("");
        }
    }

    $scope.DeleteFloor = function () {
        $scope.DataToDelete = {};
        $scope.DataToDelete.Mode = "Proj_FloorLayout_Floor";
        $scope.DataToDelete.Building_Id = $scope.Building_Id;
        $scope.DataToDelete.FloorLayoutID = $scope.FloorLayoutID;
        $scope.DataToDelete.Floor_Number = $scope.Floor_Number;
    }
    $scope.SaveFloor = function () {
        var FloorLayoutID = $scope.main_model.FloorLayoutID;
        var Project_ID = $scope.InventoryProjID;
        var Floor_Rise_PlC_ID = "0";
        var Building_Id = $("#AddFloor_BuildingID").val();
        var Floor_Rise_PlC_Value = $("#AddFloor_PLC_Value").val();
        var Currency = $("#AddFloor_Currency").val();
        var Area_Unit = $("#AddFloor_AreaUnit").val();
        //var Floor_Number = $("#AddFloor_FloorName").val();
        var Floor_Number = "";
        var floorcode = $("#AddFloor_FloorCode").val();
        var floordescription = $("#AddFloor_Description").val();
        var FromFloorNumber = $("#AddFloor_FromFloorNumber").val();
        var ToFloorNumber = $("#AddFloor_ToFloorNumber").val();
        var RepeatIncrement = $("#AddFloor_RepeatIncrement").val();
        if (!RepeatIncrement || RepeatIncrement == "0") {
            RepeatIncrement = "1";
        }
        $scope.OH_Insert_Building_Floor_Layout_Association("Insert", Project_ID, Building_Id, FloorLayoutID, Floor_Rise_PlC_ID, Floor_Rise_PlC_Value, Currency, Area_Unit, Floor_Number, floorcode, floordescription,
            FromFloorNumber, ToFloorNumber, RepeatIncrement);
    }

    $scope.OH_Insert_Building_Floor_Layout_Association = function (ActionType, Project_ID, Building_Id, Floor_Layout_Id, Floor_Rise_PlC_ID, Floor_Rise_PlC_Value, Currency, Area_Unit, Floor_Number, floorcode, floordescription,
        FromFloorNumber, ToFloorNumber, RepeatIncrement) {
        $http.get("/workplace/OH_Insert_Building_Floor_Layout_Association?ActionType=" + ActionType + "&Project_ID=" + Project_ID + "&Building_Id=" + Building_Id + "&Floor_Layout_Id=" + Floor_Layout_Id +
            "&Floor_Rise_PlC_ID=" + Floor_Rise_PlC_ID + "&Floor_Rise_PlC_Value=" + Floor_Rise_PlC_Value + "&Currency=" + Currency + "&Area_Unit=" + Area_Unit + "&Floor_Number=" + Floor_Number +
            "&floorcode=" + floorcode + "&floordescription=" + floordescription + "&FromFloorNumber=" + FromFloorNumber + "&ToFloorNumber=" + ToFloorNumber + "&RepeatIncrement=" + RepeatIncrement).then(function mySuccess(response) {
                if (ActionType == "Get") {
                    var obj = $.parseJSON(response.data.ActionResult.result);
                    $scope.FloorList = obj.table;
                }
                else if (ActionType == "Insert" || ActionType == "Delete") {
                    var FloorLayoutID = $scope.main_model.FloorLayoutID;
                    if (FloorLayoutID == undefined) {
                        FloorLayoutID = "";
                    }
                    var FromFloorNumber = "";
                    $scope.OH_Insert_Building_Floor_Layout_Association("Get", Project_ID, "", FloorLayoutID, "", "", "", "", "", "", "", FromFloorNumber, "", "");
                }
            });
    }
    $scope.OpenRera = function (Mode) {
        $scope.OpenReraMode = Mode;
        $("#Rera_Certificate").val("");
        $(".ReraFileName").html("");
        $("#Add_Rera_BuildingID option").removeAttr("selected");
        $("#Rera_CertificateSrc").attr("src", "../workplace_resfile/images/icons/picture.png");
        if (Mode == "Edit") {
            var Data = this.x;
            $("#Add_Rera_Number").val(Data.rera_registration_number);
            if (Data.possession_date) {
                $("#Add_Rera_Poss_Date").val(Data.possession_date);
            }
            $("#Add_Rera_Phase_Desc").val(Data.projectphasedescription);
            $("#Add_Rera_BuildingID option[value='" + Data.buildingid + "']").attr("selected", "selected");

            $(".Add_Rera_State").attr("StateID", Data.rerastate_id);
            $(".Add_Rera_State").html(Data.state_name);
            if (Data.building_name == null) {
                Data.building_name = "Select";
            }
            $(".Add_Rera_BuildingName").html(Data.building_name);
            $scope.BuildingID = Data.buildingid;
        }
        else {
            $scope.BuildingID = "0";
            $(".Add_Rera_BuildingName").html("Select");
            $("#Add_Rera_BuildingID option[value='0']").attr("selected", "selected");
            $("#Add_Rera_Number,#Add_Rera_Phase_Desc,#Add_Rera_Poss_Date,#Add_Rera_Phase_Desc").val("");
            $("#Rera_CertificateSrc").attr("src", "../workplace_resfile/images/icons/picture.png");
        }
    }
    $scope.DeleteRera = function () {
        $scope.DataToDelete = {};
        $scope.DataToDelete.Mode = "Proj_Rera";
        $scope.DataToDelete.BuildingID = $scope.BuildingID;
    }
    $scope.SaveRera = function () {
        var Project_ID = $scope.InventoryProjID;
        var BuildingID = $("#Add_Rera_BuildingID").val();
        if (BuildingID == undefined || BuildingID == "") {
            BuildingID = "0";
        }
        var ReraStateID = $(".Add_Rera_State").attr("StateID");
        var Rera_Registration_Number = $("#Add_Rera_Number").val();
        var Rera_Url = "";
        var PossessionDate = $("#Add_Rera_Poss_Date").val();
        var ProjectPhaseDescription = $("#Add_Rera_Phase_Desc").val();
        $scope.OH_Insert_Rera_Details("Insert", Project_ID, BuildingID, ReraStateID, Rera_Registration_Number, Rera_Url, PossessionDate, ProjectPhaseDescription, "");
    }
    $scope.OH_Insert_Rera_Details = function (ActionType, Projectid, BuildingID, ReraStateID, Rera_Registration_Number, Rera_Url, PossessionDate, ProjectPhaseDescription, Mode) {
        $http.get("/workplace/OH_Insert_Rera_Details?ActionType=" + ActionType + "&Projectid=" + Projectid + "&BuildingID=" + BuildingID + "&ReraStateID=" + ReraStateID +
            "&Rera_Registration_Number=" + Rera_Registration_Number + "&Rera_Url=" + Rera_Url + "&PossessionDate=" + PossessionDate + "&ProjectPhaseDescription=" + ProjectPhaseDescription).then(function mySuccess(response) {
                if (ActionType == "Get") {
                    var obj = $.parseJSON(response.data.ActionResult.result);
                    $scope.Inven_ReraList = obj.table;
                }
                else if (ActionType == "Insert" || ActionType == "Delete") {
                    if (Mode != "FileUploaded" && ActionType != "Delete") {
                        var fileUpload = $("#Rera_Certificate").get(0);
                        var files = fileUpload.files;
                        if (files.length > 0) {

                            UploadRera_Certificate(Projectid, BuildingID, ReraStateID, Rera_Registration_Number, PossessionDate, ProjectPhaseDescription);
                        }
                    }
                    $scope.OH_Insert_Rera_Details("Get", Projectid, "", "", "", "", "", "");
                }
            });
    }
    $(document).on("change", "#Rera_Certificate", function () {
        resizePhotos(this).then((response) => {
            var fileUpload = $("#Rera_Certificate").get(0);
            var files = fileUpload.files;
            var name = files[0].name;
            $("#Rera_CertificateSrc").attr("src", URL.createObjectURL(files[0]));
            $(".ReraFileName").html(name);
        });
    });
    function UploadRera_Certificate(Project_ID, BuildingID, ReraStateID, Rera_Registration_Number, PossessionDate, ProjectPhaseDescription) {
        var fileUpload = $("#Rera_Certificate").get(0);
        var files = fileUpload.files;
        var name = files[0].name;
        var FolderPath = "ReraFile/" + Project_ID;

        if (window.FormData !== undefined && files.length > 0) {
            // Create FormData object
            var fileData = new FormData();
            // Looping over all files and add it to FormData object
            for (var i = 0; i < files.length; i++) {
                fileData.append(files[i].name, files[i]);
            }
            $.ajax({
                cache: false,
                type: "POST",
                url: "/workplace/SendFileToFTP?FolderPath=" + FolderPath + "&website_id=3&FileName=" + name,
                data: fileData,
                processData: false,
                contentType: false,
                async: false,
                complete: function (response) {
                    response = JSON.parse(response.responseText);
                    $.each(response, function (i) {
                        var url = response[i].FileUrl;
                        var ImageFileLength = response[i].ImageFileLength;
                        var FeedObjectTypeID = response[i].FeedObjectTypeID;
                        url = url.replace("https://cdn.oxyzenhomes.com/oxyzenhomes", "");
                        $scope.OH_Insert_Rera_Details("Insert", Project_ID, BuildingID, ReraStateID, Rera_Registration_Number, url, PossessionDate, ProjectPhaseDescription, "FileUploaded");
                    });
                }
            });
        }
    }

    $scope.BindMiscellaneousCharges = function () {
        $http.get("/workplace/BindMiscellaneousCharges").then(function mySuccess(response) {
            $scope.Miscellaneous_Charges = $.parseJSON(response.data.ActionResult.result);
        });
    }

    $scope.BindPaymentStage = function () {
        $http.get("/workplace/BindPaymentStage").then(function mySuccess(response) {
            $scope.Payment_Stages = $.parseJSON(response.data.ActionResult.result);
        });
    }

    $scope.bindCalculationtype = function () {
        $http.get("/workplace/bindCalculationtype").then(function mySuccess(response) {
            $scope.Calculation_Types = $.parseJSON(response.data.ActionResult.result);
        });
    }

    $scope.bindPlcRateApplicableArea = function () {
        $http.get("/workplace/bindPlcRateApplicableArea").then(function mySuccess(response) {
            $scope.PlcRate_Areas = $.parseJSON(response.data.ActionResult.result);
        });
    }
    $scope.BindPLCTypeID = function () {
        $http.get("/workplace/BindPLCTypeID").then(function mySuccess(response) {
            $scope.PlcTypes = $.parseJSON(response.data.ActionResult.result);
        });
    }
    $scope.Check_Cal_Type = function () {
        var CalculationType = $("#Add_Mis_CalculationType").val();
        $(".Mis_ProjConfigShowHide,.Mis_HousingConfigShowHide,.Mis_PerAppShowHide,.Mis_RateAppShowHide,.Mis_LoadingShowHide,.Mis_CurrencyShowHide,.Mis_AreaUnitShowHide,.Mis_ValueShowHide").addClass("hide");

        if (CalculationType == "1") {
            $(".Mis_PerAppShowHide,.Mis_ValueShowHide").removeClass("hide");
        }
        else if (CalculationType == "2") {
            $(".Mis_CurrencyShowHide,.Mis_ValueShowHide").removeClass("hide");
        }
        else if (CalculationType == "3") {
            $(".Mis_RateAppShowHide,.Mis_CurrencyShowHide,.Mis_ValueShowHide,.Mis_AreaUnitShowHide").removeClass("hide");
        }
        else if (CalculationType == "4") {
            $(".Mis_RateAppShowHide,.Mis_LoadingShowHide,.Mis_ProjConfigShowHide,.Mis_AreaUnitShowHide").removeClass("hide");
        }
        else if (CalculationType == "7") {
            $(".Mis_HousingConfigShowHide,.Mis_CurrencyShowHide,.Mis_ValueShowHide").removeClass("hide");
        }
    }
    $scope.Check_Payment_Stage = function () {
        var Payment_StageID = $("#Add_Mis_Payment_StageID").val();
        $(".Mis_Payment_Coll_ShowHide").addClass("hide");
        if (Payment_StageID == "7") {
            $(".Mis_Payment_Coll_ShowHide").removeClass("hide");
        }
        else {
            $(".Mis_Payment_Coll_ShowHide").addClass("hide");
        }
    }
    $scope.Open_MisCharges = function (Mode) {
        $scope.MisChargesMode = Mode;
        $("#Add_Mis_Charges,#Add_Mis_CalculationType,#Add_Mis_Per_Value_Appliedon,#Add_Mis_Rate_Appliedon,#Add_Mis_ProjConfig,#Mis_BuildingID").find("option").removeAttr("selected");
        $("#Add_Mis_HouseConfig,#Add_Mis_Currency,#Add_Mis_AreaUnit,#Add_Mis_Payment_StageID,#Add_Mis_Payment_Coll_SchID,#Add_Mis_Payment_Coll_StageID").find("option").removeAttr("selected");
        if (Mode == "Edit") {
            var Data = this.x;
            $scope.MisChargesID = Data.developer_miscellaneous_charges_id;
            $("#Add_Mis_Charges option[value='" + Data.charges_id + "']").attr("selected", "selected");
            $(".Add_Mis_ChargeName").html(Data.charges_nmame);
            $("#Add_Mis_FromDate").val(Data.from_date);
            $("#Add_Mis_CalculationType option[value='" + Data.calculationtype_id + "']").attr("selected", "selected");
            $(".Add_Mis_CalculationTypeName").html(Data.calculationtype_description);
            $("#Add_Mis_Per_Value_Appliedon option[value='" + Data.percentage_value_applied_on + "']").attr("selected", "selected");
            $(".Add_Mis_Per_Value_AppliedonName").html(Data.percentage_value_applied_on);
            $("#Add_Mis_Rate_Appliedon option[value='" + Data.rate_applied_on + "']").attr("selected", "selected");
            $(".Add_Mis_Rate_AppliedonName").html(Data.rate_applied_area_description);
            $("#Add_Mis_Up_LoadPer").val(Data.upward_loading_percentage);
            $(".Mis_BuildingName").html(Data.building_name);
            $("#Mis_BuildingID option[value='" + Data.buildingid + "']").attr("selected", "selected");
            $("#Add_Mis_ProjConfig option[value='" + Data.project_config_id + "']").attr("selected", "selected");
            $("#Add_Mis_HouseConfig option[value='" + Data.housingconfigtypeid + "']").attr("selected", "selected");
            //$(".Add_Mis_ProjConfigName").html(Data.rate_applied_area_description);
            $(".Add_Mis_HouseConfigName").html(Data.housingconfigname);
            $("#Add_Mis_Currency option[value='" + Data.currency + "']").attr("selected", "selected");
            $(".Add_Mis_CurrencyName").html(Data.currency);
            $("#Add_Mis_AreaUnit option[value='" + Data.area_unit + "']").attr("selected", "selected");
            $(".Add_Mis_AreaUnitName").html(Data.area_unit_description);
            $("#Add_Mis_Value").val(Data.value);
            var include_in_agreement_value_id = Data.include_in_agreement_value_id;
            if (include_in_agreement_value_id == true) {
                $("#Add_Mis_Include_AgreeValue").prop("checked", true);
            }
            else {
                $("#Add_Mis_Include_AgreeValue").prop("checked", false);
            }
            var include_in_commission_payment_id = Data.include_in_commission_payment_id;
            if (include_in_commission_payment_id == true) {
                $("#Add_Mis_Include_CommissionPayment").prop("checked", true);
            }
            else {
                $("#Add_Mis_Include_CommissionPayment").prop("checked", false);
            }
            var GST_Included = Data.gst_included;
            if (GST_Included == true) {
                $("#Add_Mis_GST").prop("checked", true);
            }
            else {
                $("#Add_Mis_GST").prop("checked", false);
            }
            $(".Add_Mis_Payment_StageName").html(Data.paymentstagedescription);
            $("#Add_Mis_Payment_StageID option[value='" + Data.paymentstage_id + "']").attr("selected", "selected");
            if (Data.paymentstage_id == "7") {
                $("#Add_Mis_Payment_Coll_SchID option[value='" + Data.schedule_id + "']").attr("selected", "selected");
                $(".Add_Mis_Payment_Coll_SchName").html(Data.schedule);
                $scope.Misstage_id = Data.stage_id;
                $scope.Mis_stage_desc = Data.stage_description;
                $scope.Mis_stageIdwithscheduleid("Edit");
                $(".Mis_Payment_Coll_ShowHide").removeClass("hide");
            }
            else {
                $(".Mis_Payment_Coll_ShowHide").addClass("hide");
            }
            //$("#Add_Mis_Payment_Coll_StageID").val(Data.stage_id);
            //$("#DD_Mis_Payment_Coll_StageID option[value='" + Data.stage_id+"']").attr("selected", "selected");
            //$(".Add_Mis_Payment_Coll_StageName").html(Data.stage_description);

            $("#Add_Mis_Sort_Order").val(Data.sort_order);
            $scope.Check_Cal_Type();
            /*$scope.Check_Payment_Stage();*/
        }
        else {
            $(".Add_Mis_ChargeName,.Add_Mis_CalculationTypeName,.Add_Mis_Per_Value_AppliedonName,.Add_Mis_Rate_AppliedonName,.Add_Mis_ProjConfigName,.Mis_BuildingName").html("Select");
            $(".Add_Mis_HouseConfigName,.Add_Mis_AreaUnitName,.Add_Mis_Payment_StageName,.Add_Mis_Payment_Coll_SchName,.Add_Mis_Payment_Coll_StageName").html("Select");
            $("#Add_Mis_Charges,#Add_Mis_CalculationType,#Add_Mis_Per_Value_Appliedon,#Add_Mis_Rate_Appliedon,#Add_Mis_ProjConfig,#Mis_BuildingID").find("option[value='0']").attr("selected", "selected");
            $("#Add_Mis_HouseConfig,#Add_Mis_Currency,#Add_Mis_AreaUnit,#Add_Mis_Payment_StageID,#Add_Mis_Payment_Coll_SchID,#Add_Mis_Payment_Coll_StageID").find("option[value='0']").attr("selected", "selected");
            $("#Add_Mis_Currency").find("option[value='INR']").attr("selected", "selected");
            $(".Add_Mis_CurrencyName").html("INR");
            $("#Add_Mis_FromDate,#Add_Mis_Up_LoadPer,#Add_Mis_Value,#Add_Mis_Sort_Order").val();
        }
    }
    $scope.Delete_MisCharges = function () {

        $scope.DataToDelete = {};
        $scope.DataToDelete.Mode = "MisCharges";
        $scope.DataToDelete.MisChargesID = $scope.MisChargesID;
    }
    $scope.Save_MisCharges = function () {
        var ProjectId = $scope.InventoryProjID;
        var develomermiscellaneouschargesid = "0";
        if ($scope.MisChargesMode == "Edit") {
            develomermiscellaneouschargesid = $scope.MisChargesID;
        }
        var CalculationType = $("#Add_Mis_CalculationType").val();
        var includeinagreementvalue = "1";
        if ($("#Add_Mis_Include_AgreeValue").prop("checked")) {
            includeinagreementvalue = "1";
        }
        else {
            includeinagreementvalue = "0";
        }
        var GST_Included = "1";
        if ($("#Add_Mis_GST").prop("checked")) {
            GST_Included = "1";
        }
        else {
            GST_Included = "0";
        }
        var includeincommissionpayment = "1";
        if ($("#Add_Mis_Include_CommissionPayment").prop("checked")) {
            includeincommissionpayment = "1";
        }
        else {
            includeincommissionpayment = "0";
        }
        var stageid = $("#Add_Mis_Payment_Coll_StageID").val();
        var sortorder = $("#Add_Mis_Sort_Order").val();
        var Fromdate = $("#Add_Mis_FromDate").val();
        var PaymentStageId = $("#Add_Mis_Payment_StageID").val();
        var ChargesId = $("#Add_Mis_Charges").val();

        var percentagevalueappliedon = "0";
        var currency = "INR";
        var value = "0";
        var Project_configid = "0";
        var HousingConfigTypeID = "0";
        var AreaUnit = "0";
        var Rateappliedon = "0";
        var upwardloadingpercentage = "";
        if (CalculationType == "1") {
            percentagevalueappliedon = $("#Add_Mis_Per_Value_Appliedon").val();
            value = $("#Add_Mis_Value").val();
        }
        else if (CalculationType == "2") {
            currency = $("#Add_Mis_Currency").val();
            value = $("#Add_Mis_Value").val();

        }
        else if (CalculationType == "3") {
            currency = $("#Add_Mis_Currency").val();
            value = $("#Add_Mis_Value").val();
            AreaUnit = $("#Add_Mis_AreaUnit").val();
        }
        else if (CalculationType == "4") {
            Rateappliedon = $("#Add_Mis_Rate_Appliedon").val();
            upwardloadingpercentage = $("#Add_Mis_Up_LoadPer").val();
            Project_configid = $("#Add_Mis_ProjConfig").val();
            AreaUnit = $("#Add_Mis_AreaUnit").val();
        }
        else if (CalculationType == "7") {
            HousingConfigTypeID = $("#Add_Mis_HouseConfig").val();
            currency = $("#Add_Mis_Currency").val();
            value = $("#Add_Mis_Value").val();
        }
        if (!currency) {
            currency = "INR";
        }
        if (!CalculationType) {
            CalculationType = "0";
        }
        if (!stageid) {
            stageid = "0";
        }
        if (!PaymentStageId) {
            PaymentStageId = "0";
        }
        if (!ChargesId) {
            ChargesId = "0";
        }
        var BuildingID = $("#Mis_BuildingID").val();
        if (!BuildingID) {
            BuildingID = "0";
        }
        $scope.OH_Insert_Developer_Miscellaneous_Charges("Insert", ProjectId, CalculationType, percentagevalueappliedon, HousingConfigTypeID, Rateappliedon,
            currency, value, includeinagreementvalue, GST_Included, includeincommissionpayment, stageid, sortorder, Fromdate, AreaUnit, Project_configid, PaymentStageId, upwardloadingpercentage,
            ChargesId, develomermiscellaneouschargesid, BuildingID);
    }
    $scope.OH_Insert_Developer_Miscellaneous_Charges = function (ActionType, ProjectId, chargecalculationtype, percentagevalueappliedon, HousingConfigTypeID, Rateappliedon,
        currency, value, includeinagreementvalue, GST_Included, includeincommissionpayment, stageid, sortorder, Fromdate, AreaUnit, Project_configid, PaymentStageId, upwardloadingpercentage,
        ChargesId, develomermiscellaneouschargesid, BuildingID) {
        $http.get("/workplace/OH_Insert_Developer_Miscellaneous_Charges?ActionType=" + ActionType + "&ProjectId=" + ProjectId + "&chargecalculationtype=" + chargecalculationtype +
            "&percentagevalueappliedon=" + percentagevalueappliedon + "&HousingConfigTypeID=" + HousingConfigTypeID + "&Rateappliedon=" + Rateappliedon + "&currency=" + currency +
            "&value=" + value + "&includeinagreementvalue=" + includeinagreementvalue + "&GST_Included=" + GST_Included + "&includeincommissionpayment=" + includeincommissionpayment +
            "&stageid=" + stageid + "&sortorder=" + sortorder + "&Fromdate=" + Fromdate + "&AreaUnit=" + AreaUnit + "&Project_configid=" + Project_configid +
            "&PaymentStageId=" + PaymentStageId + "&upwardloadingpercentage=" + upwardloadingpercentage + "&ChargesId=" + ChargesId +
            "&develomermiscellaneouschargesid=" + develomermiscellaneouschargesid + "&BuildingID=" + BuildingID).then(function mySuccess(response) {
                if (ActionType == "Get") {
                    $scope.Dev_Misc_ChargesList = $.parseJSON(response.data.ActionResult.result);
                }
                else if (ActionType == "Insert" || ActionType == "Delete") {
                    $scope.OH_Insert_Developer_Miscellaneous_Charges("Get", ProjectId, "", "", "", "", "INR", "0", "", "", "", "", "", "", "", "", "", "", "", "0", "0");
                }
            });
    }
    $scope.Check_PLCTypeDesc = function () {
        var PLCType = $("#Add_PreLoc_PLCType").val();
        $(".PremiumViewShowHide,.ConfigSpecificShowHide,.FloorRiseShowHide").addClass("hide");
        if (PLCType == "1") {
            $(".FloorRiseShowHide").removeClass("hide");
        }
        else if (PLCType == "2") {
            $(".PremiumViewShowHide").removeClass("hide");
        }
        else if (PLCType == "6") {
            $(".ConfigSpecificShowHide").removeClass("hide");
        }
    }
    $scope.Check_PreLoc_Cal_Type = function () {
        var CalculationType = $("#Add_PreLoc_CalculationType").val();
        $(".PreLoc_ProjConfigShowHide,.PreLoc_RateAppShowHide,.PreLoc_LoadingShowHide,.PreLoc_CurrencyShowHide,.PreLoc_AreaUnitShowHide,.PreLoc_ValueShowHide").addClass("hide");

        if (CalculationType == "1") {
            $(".PreLoc_ValueShowHide").removeClass("hide");
        }
        else if (CalculationType == "2" || CalculationType == "3" || CalculationType == "7") {
            $(".PreLoc_CurrencyShowHide,.PreLoc_ValueShowHide").removeClass("hide");
            if (CalculationType == "3") {
                $(".PreLoc_AreaUnitShowHide").removeClass("hide");
            }
        }
        else if (CalculationType == "4") {
            $(".PreLoc_RateAppShowHide,.PreLoc_LoadingShowHide,.PreLoc_ProjConfigShowHide,.PreLoc_AreaUnitShowHide").removeClass("hide");
        }
    }
    $scope.Open_PremLocCharges = function (Mode) {
        $scope.PremLocChargesMode = Mode;
        $("#Add_PreLoc_PLCType,#Add_PreLoc_BuildingID,#Add_PreLoc_FloorLayoutID,#Add_PreLoc_Wings,#Add_PreLoc_ProjConfigDesc").find("option").removeAttr("selected");
        $("#Add_PreLoc_CalculationType,#Add_PreLoc_Rate_Appliedon,#Add_PreLoc_Currency,#Add_PreLoc_AreaUnit,#Add_PreLoc_ProjConfig").find("option").removeAttr("selected");

        if (Mode == "Edit") {
            var Data = this.x;
            //$scope.Check_PLCTypeDesc();
            $scope.Check_PreLoc_Cal_Type();
            var PLCType = Data.plctype_id;
            $scope.PreLocationChargesID = Data.premiumlocation_chargesid;
            $("#Add_PreLoc_PLCType option[value='" + PLCType + "']").attr("selected", "selected");
            $(".PreLoc_PLCTypeName").html(Data.plctype_description);

            if (PLCType == 1) {
                $(".FloorRiseShowHide").removeClass("hide");
                $("#Add_PreLoc_FromFloorNumber").val(Data.from_floor_number);
                $("#Add_PreLoc_ToFloorNumber").val(Data.to_floor_number);
                $("#Add_PreLoc_FloorCount").val(Data.floor_count_for_increase);
            }
            else if (PLCType == 2) {
                $(".PremiumViewShowHide").removeClass("hide");
                $("#Add_PreLoc_BuildingID option[value='" + Data.building_id_id + "']").attr("selected", "selected");
                $(".PreLoc_BuildingName").html(Data.building_name);

                $("#Add_PreLoc_FloorLayoutID option[value='" + Data.floor_layoutid + "']").attr("selected", "selected");
                $(".PreLoc_FloorLayoutName").html(Data.floorlayoutshortname);

                $("#Add_PreLoc_Wings option[value='" + Data.wing_id_id + "']").attr("selected", "selected");
                $(".PreLoc_WingsName").html(Data.wingname);

                $("#Add_PreLoc_Unit").val(Data.unit_number);
            }
            else if (PLCType == 6) {
                $(".ConfigSpecificShowHide").removeClass("hide");
                $("#Add_PreLoc_ProjConfigDesc option[value='" + Data.project_config_id + "']").attr("selected", "selected");
                $(".PreLoc_ProjConfigDescName").html(Data.configname);
            }
            var CalculationTypeID = Data.calculationtype_id;
            $("#Add_PreLoc_CalculationType option[value='" + Data.calculationtype_id + "']").attr("selected", "selected");
            $(".PreLoc_CalculationTypeName").html(Data.calculation_description);
            if (CalculationTypeID == 1) {
            }
            else if (CalculationTypeID == 2 || CalculationTypeID == 3 || CalculationTypeID == 7) {
                $("#Add_PreLoc_Currency option[value='" + Data.currency + "']").attr("selected", "selected");
                $(".PreLoc_CurrencyName").html(Data.currency);

                $("#Add_PreLoc_Value").val(Data.value);
                value = $("#Add_PreLoc_Value").val();
                if (CalculationType == 3) {
                    $("#Add_PreLoc_AreaUnit option[value='" + Data.area_unit_id + "']").attr("selected", "selected");
                    $(".PreLoc_AreaUnitName").html(Data.area_unit);
                }
            }
            else if (CalculationTypeID == 4) {
                $("#Add_PreLoc_Rate_Appliedon option[value='" + Data.areatype_id + "']").attr("selected", "selected");
                $(".PreLoc_Rate_AppliedonName").html(Data.areatype_description);
                $("#Add_PreLoc_Up_LoadPer").val(Data.upward_loading_percentage);
                $("#Add_PreLoc_ProjConfig option[value='" + Data.calcu_type_project_config_id + "']").attr("selected", "selected");
                $(".PreLoc_ProjConfigName").html(Data.calctypeconfigname);
                $("#Add_PreLoc_AreaUnit option[value='" + Data.area_unit_id + "']").attr("selected", "selected");
                $(".PreLoc_AreaUnitName").html(Data.area_unit);
            }
            $("#Add_PreLoc_PLCDesc").val(Data.project_plc_description);
        }
        else {
            $(".PreLoc_PLCTypeName,.PreLoc_BuildingName,.PreLoc_FloorLayoutName,.PreLoc_WingsName,.PreLoc_ProjConfigDescName").html("Select");
            $(".PreLoc_CalculationTypeName,.PreLoc_Rate_AppliedonName,.PreLoc_CurrencyName,.PreLoc_AreaUnitName,.PreLoc_ProjConfigName").html("Select");
            $("#Add_PreLoc_PLCType,#Add_PreLoc_BuildingID,#Add_PreLoc_FloorLayoutID,#Add_PreLoc_Wings,#Add_PreLoc_ProjConfigDesc").find("option[value='0']").attr("selected", "selected");
            $("#Add_PreLoc_CalculationType,#Add_PreLoc_Rate_Appliedon,#Add_PreLoc_Currency,#Add_PreLoc_AreaUnit,#Add_PreLoc_ProjConfig").find("option[value='0']").attr("selected", "selected");
            $("#Add_PreLoc_Unit,#Add_PreLoc_FromFloorNumber,#Add_PreLoc_ToFloorNumber,#Add_PreLoc_FloorCount,#Add_PreLoc_Value,#Add_PreLoc_Up_LoadPer,#Add_PreLoc_PLCDesc").val("");
        }
    }
    $scope.Delete_PremiumLocationCharges = function () {

        $scope.DataToDelete = {};
        $scope.DataToDelete.Mode = "PreLocationCharges";
        $scope.DataToDelete.PreLocationChargesID = $scope.PreLocationChargesID;
    }
    $scope.Save_PremiumLocationCharges = function () {
        var Project_ID = $scope.InventoryProjID;
        var PLCType = $("#Add_PreLoc_PLCType").val();
        var Project_Config_Id = "0";
        var Building_Id = "0";
        var Floor_LayoutId = "0";
        var Wing_Id = "0";
        var Unit_Number = "";
        var From_Floor_Number = "0";
        var To_Floor_Number = "0";
        var Floor_count_for_Increase = "0";
        var Projectplcdescription = $("#Add_PreLoc_PLCDesc").val();
        var PremiumLocation_ChargesID = "0";
        if ($scope.PremLocChargesMode == "Edit") {
            PremiumLocation_ChargesID = $scope.PreLocationChargesID;
        }
        if (PLCType == "1") {
            From_Floor_Number = $("#Add_PreLoc_FromFloorNumber").val();
            To_Floor_Number = $("#Add_PreLoc_ToFloorNumber").val();
            Floor_count_for_Increase = $("#Add_PreLoc_FloorCount").val();
        }
        else if (PLCType == "2") {
            Building_Id = $("#Add_PreLoc_BuildingID").val();
            Floor_LayoutId = $("#Add_PreLoc_FloorLayoutID").val();
            Wing_Id = $("#Add_PreLoc_Wings").val();
            Unit_Number = $("#Add_PreLoc_Unit").val();
        }
        else if (PLCType == "6") {
            Project_Config_Id = $("#Add_PreLoc_ProjConfigDesc").val();
        }
        var currency = "";
        var value = "0";
        var CalcutypeProjectconfigid = "0";
        var Area_unit = "";
        var AreaType_Id = "0";
        var Upward_loading_Percentage = "0";
        var CalculationType = $("#Add_PreLoc_CalculationType").val();
        if (CalculationType == "1") {
        }
        else if (CalculationType == "2" || CalculationType == "3" || CalculationType == "7") {
            currency = $("#Add_PreLoc_Currency").val();
            value = $("#Add_PreLoc_Value").val();
            if (CalculationType == "3") {
                Area_unit = $("#Add_PreLoc_AreaUnit").val();
            }
        }
        else if (CalculationType == "4") {
            AreaType_Id = $("#Add_PreLoc_Rate_Appliedon").val();
            Upward_loading_Percentage = $("#Add_PreLoc_Up_LoadPer").val();
            if (Upward_loading_Percentage == "") {
                Upward_loading_Percentage = "0";
            }
            CalcutypeProjectconfigid = $("#Add_PreLoc_ProjConfig").val();
            AreaUnit = $("#Add_PreLoc_AreaUnit").val();
        }
        $scope.OH_Insert_Premium_Location_Charges("Insert", Project_ID, PLCType_ID, Project_Config_Id, Building_Id, Floor_LayoutId, Wing_Id, Unit_Number, From_Floor_Number,
            To_Floor_Number, Floor_count_for_Increase, CalculationType_ID, AreaType_Id, Upward_loading_Percentage, currency, Area_unit, value, CalcutypeProjectconfigid, Projectplcdescription,
            PremiumLocation_ChargesID);
    }
    $scope.OH_Insert_Premium_Location_Charges = function (ActionType, Project_ID, PLCType_ID, Project_Config_Id, Building_Id, Floor_LayoutId, Wing_Id, Unit_Number, From_Floor_Number,
        To_Floor_Number, Floor_count_for_Increase, CalculationType_ID, AreaType_Id, Upward_loading_Percentage, currency, Area_unit, value, CalcutypeProjectconfigid, Projectplcdescription,
        PremiumLocation_ChargesID) {
        $http.get("/workplace/OH_Insert_Premium_Location_Charges?ActionType=" + ActionType + "&Project_ID=" + Project_ID + "&PLCType_ID=" + PLCType_ID + "&Project_Config_Id=" + Project_Config_Id +
            "&Building_Id=" + Building_Id + "&Floor_LayoutId=" + Floor_LayoutId + "&Wing_Id=" + Wing_Id + "&Unit_Number=" + Unit_Number + "&From_Floor_Number=" + From_Floor_Number +
            "&To_Floor_Number=" + To_Floor_Number + "&Floor_count_for_Increase=" + Floor_count_for_Increase + "&CalculationType_ID=" + CalculationType_ID +
            "&AreaType_Id=" + AreaType_Id + "&Upward_loading_Percentage=" + Upward_loading_Percentage + "&currency=" + currency + "&Area_unit=" + Area_unit + "&value=" + value +
            "&CalcutypeProjectconfigid=" + CalcutypeProjectconfigid + "&Projectplcdescription=" + Projectplcdescription +
            "&PremiumLocation_ChargesID=" + PremiumLocation_ChargesID).then(function mySuccess(response) {
                if (ActionType == "Insert" || ActionType == "Delete") {
                    $scope.Get_Premium_Location_Charges();
                }
            });
    }

    $scope.Get_Premium_Location_Charges = function () {
        var Project_ID = $scope.InventoryProjID;
        //var Project_ID = "37";
        $http.get("/workplace/Get_Premium_Location_Charges?Project_ID=" + Project_ID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.data.ActionResult.result);
            $scope.PreLoc_ChargeList = obj.table;
        });
    }
    $scope.Check_Booking_Amount_Type = function () {
        var BookAmountType = $("#Add_TaC_BookAmountType").val();
        $(".Tac_AmountShowHide,.Tac_PercentShowHide").addClass("hide");
        if (BookAmountType == "Fixed Amount") {
            $(".Tac_AmountShowHide").removeClass("hide");
        }
        if (BookAmountType == "Percentage of Agreement Value") {
            $(".Tac_PercentShowHide").removeClass("hide");
        }
    }
    $scope.DeleteTermsAndCond = function () {
        $scope.DataToDelete = {};
        $scope.DataToDelete.Mode = "TermAndCond";
        $scope.DataToDelete.ProjectTerms_ConditionID = $scope.ProjectTerms_ConditionID;
    }
    $scope.OpenTermsAndCond = function (Mode) {
        $scope.TermAndCondMode = Mode;
        $("#Add_TaC_BookAmountType,#Add_TaC_Currency").find("option").removeAttr("selected");
        if (Mode == "Edit") {
            var Data = this.x;
            $scope.ProjectTerms_ConditionID = Data.projectterms_conditionid;
            $("#Add_TaC_BookAmountType option[value='" + Data.minimum_booking_amount_type + "']").attr("selected", "selected");
            $(".TaC_BookAmountTypeName").html(Data.minimum_booking_amount_type);
            $("#Add_TaC_Currency option[value='" + Data.currency + "']").attr("selected", "selected");
            $(".TaC_CurrencyName").html(Data.currency);
            $("#Add_TaC_Amount").val(Data.amount);
            $("#Add_TaC_Percentage").val(Data.percentage);
            $("#Add_TaC_Description").val(Data.project_terms_and_condition);
        }
        else {
            $("#Add_TaC_BookAmountType option[value='Fixed Amount']").attr("selected", "selected");
            $(".TaC_BookAmountTypeName").html("Fixed Amount");
            $(".TaC_CurrencyName").html("INR");
            $("#Add_TaC_Currency option[value='INR']").attr("selected", "selected");
            $("#Add_TaC_Amount,#Add_TaC_Percentage,#Add_TaC_Description").val("");
        }
    }
    $scope.SaveTermsAndCond = function () {
        var Project_ID = $scope.InventoryProjID;
        var ProjectTerms_ConditionID = "0";
        if ($scope.TermAndCondMode == "Edit") {
            ProjectTerms_ConditionID = $scope.ProjectTerms_ConditionID;
        }
        var BookAmountType = $("#Add_TaC_BookAmountType").val();
        var Project_Terms_And_Condition = $("#Add_TaC_Description").val();
        var Amount = "0";
        var Percentage = "0";
        var Currency = $("#Add_TaC_Currency").val();
        if (BookAmountType == "Fixed Amount") {
            Amount = $("#Add_TaC_Amount").val();
        }
        else if (BookAmountType == "Percentage of Agreement Value") {
            Percentage = $("#Add_TaC_Percentage").val();
        }
        if (Amount == "") {
            Amount = "0";
        }
        if (Percentage == "") {
            Percentage = "0";
        }
        $scope.OH_Insert_TermsAndConditions("Insert", Project_ID, ProjectTerms_ConditionID, Project_Terms_And_Condition, BookAmountType, Currency, Amount, Percentage);
    }
    $scope.OH_Insert_TermsAndConditions = function (ActionType, Project_ID, ProjectTerms_ConditionID, Project_Terms_And_Condition, Minimum_Booking_Amount_Type, Currency, Amount, Percentage) {
        $http.get("/workplace/OH_Insert_TermsAndConditions?ActionType=" + ActionType + "&Project_ID=" + Project_ID + "&ProjectTerms_ConditionID=" + ProjectTerms_ConditionID +
            "&Project_Terms_And_Condition=" + Project_Terms_And_Condition +
            "&Minimum_Booking_Amount_Type=" + Minimum_Booking_Amount_Type + "&Currency=" + Currency + "&Amount=" + Amount + "&Percentage=" + Percentage).then(function mySuccess(response) {
                if (ActionType == "Get") {
                    var obj = $.parseJSON(response.data.ActionResult.result);
                    $scope.TaCList = obj.table;
                }
                else if (ActionType == "Insert" || ActionType == "Delete") {
                    $scope.OH_Insert_TermsAndConditions("Get", Project_ID, "", "", "", "", "0", "0");
                }
            });
    }
    $scope.SaveUnitNamingConvention = function () {
        var Project_ID = $scope.InventoryProjID;
        var UnitNaming_ConventionID = "0";
        if ($scope.UNC_Mode == "Edit") {
            UnitNaming_ConventionID = $scope.UnitNaming_ConventionID;
        }
        var General_Prefix = $("#Add_UNC_GeneralPrefix").val();
        var General_Suffix = $("#Add_UNC_GeneralSuffix").val();
        var Building_Name = "0";
        if ($("#Add_UNC_Building").prop("checked")) {
            Building_Name = "1";
        }
        else {
            Building_Name = "0";
        }
        var BuildingName_WingNameJoining = $("#Add_UNC_Building_Wing_Text").val();
        var Wing_Name = "0";
        if ($("#Add_UNC_Wing").prop("checked")) {
            Wing_Name = "1";
        }
        else {
            Wing_Name = "0";
        }
        var WingName_FloorCode_JoiningText = $("#Add_UNC_Wing_Floor_Text").val();
        var FloorCode_UnitCode_JoiningText = $("#Add_UNC_Floor_Unit_Text").val();
        $scope.OH_Insert_Unit_Naming_Convention("Insert", Project_ID, UnitNaming_ConventionID, General_Prefix, General_Suffix, Building_Name, BuildingName_WingNameJoining, Wing_Name,
            WingName_FloorCode_JoiningText, FloorCode_UnitCode_JoiningText);
    }
    $scope.DeleteUNC = function () {
        $scope.DataToDelete = {};
        $scope.DataToDelete.Mode = "UNC";
        $scope.DataToDelete.UnitNaming_ConventionID = $scope.UnitNaming_ConventionID;
    }
    $scope.Clear_UNC_Form = function () {
        $scope.UNC_Mode = "Add";
        $("#Add_UNC_GeneralPrefix").val("");
        $("#Add_UNC_GeneralSuffix").val("");
        $("#Add_UNC_Building_Wing_Text").val("");
        $("#Add_UNC_Wing_Floor_Text").val("");
        $("#Add_UNC_Floor_Unit_Text").val("");
        $("#Add_UNC_Building").prop("checked", false);
        $("#Add_UNC_Wing").prop("checked", false);
    }
    $scope.SetUNC_Form = function (Data) {
        $scope.UNC_Mode = "Edit";
        $scope.UnitNaming_ConventionID = Data.unitnaming_conventionid;
        $("#Add_UNC_GeneralPrefix").val(Data.general_prefix);
        $("#Add_UNC_GeneralSuffix").val(Data.general_suffix);
        $("#Add_UNC_Building_Wing_Text").val(Data.buildingname_wingnamejoining);
        $("#Add_UNC_Wing_Floor_Text").val(Data.wingname_floorcode_joiningtext);
        $("#Add_UNC_Floor_Unit_Text").val(Data.floorcode_unitcode_joiningtext);
        if (Data.building_name == true) {
            $("#Add_UNC_Building").prop("checked", true);
        }
        else {
            $("#Add_UNC_Building").prop("checked", false);
        }
        if (Data.wing_name == true) {
            $("#Add_UNC_Wing").prop("checked", true);
        }
        else {
            $("#Add_UNC_Wing").prop("checked", false);
        }
    }
    $scope.OH_Insert_Unit_Naming_Convention = function (ActionType, Project_ID, UnitNaming_ConventionID, General_Prefix, General_Suffix, Building_Name, BuildingName_WingNameJoining, Wing_Name,
        WingName_FloorCode_JoiningText, FloorCode_UnitCode_JoiningText) {
        $http.get("/workplace/OH_Insert_Unit_Naming_Convention?ActionType=" + ActionType + "&Project_ID=" + Project_ID + "&UnitNaming_ConventionID=" + UnitNaming_ConventionID +
            "&General_Prefix=" + General_Prefix + "&General_Suffix=" + General_Suffix + "&Building_Name=" + Building_Name + "&BuildingName_WingNameJoining=" + BuildingName_WingNameJoining +
            "&Wing_Name=" + Wing_Name + "&WingName_FloorCode_JoiningText=" + WingName_FloorCode_JoiningText + "&FloorCode_UnitCode_JoiningText=" + FloorCode_UnitCode_JoiningText).then(function mySuccess(response) {
                if (ActionType == "Get") {
                    var obj = $.parseJSON(response.data.ActionResult.result);
                    $scope.UNC_List = obj.table;
                    if ($scope.UNC_List.length > 0) {
                        $scope.SetUNC_Form($scope.UNC_List[0]);
                    }
                    else {
                        $scope.Clear_UNC_Form();
                    }
                }
                else if (ActionType == "Insert" || ActionType == "Delete") {
                    $scope.OH_Insert_Unit_Naming_Convention("Get", Project_ID, "", "", "", "", "", "", "", "");
                }
            });
    }
    $scope.Check_Feature_Cat = function () {
        var Feature_Category = $("#Add_Fea_Feature_Category").val();
        $scope.Fea_FeaCatID = Feature_Category;
        $scope.$apply(function () {
            $scope.Fea_AmenityTypeList = $scope.AmenityTypeList.filter(y => y.features_catid == Feature_Category);
        });
    }
    $scope.Check_Feature_Type = function () {
        var Feature_Type = $("#Add_Fea_Feature_Type").val();
        $scope.Fea_FeaTypeID = Feature_Type;
        $scope.$apply(function () {
            $scope.Fea_AmenitySubTypeList = $scope.AmenitySubTypeList.filter(y => y.feature_typeid == Feature_Type && y.features_catid == $scope.Fea_FeaCatID);
        });
    }
    $scope.SaveFeatures = function () {
        var Project_ID = $scope.InventoryProjID;
        var Feature_subtypeid = $("#Add_Fea_Feature_SubType").val();
        $scope.OH_Insert_Project_Features("Insert", Project_ID, Feature_subtypeid);
    }

    $scope.DeleteFeatures = function () {
        $scope.DataToDelete = {};
        $scope.DataToDelete.Mode = "Features";
        $scope.DataToDelete.Feature_subtypeid = this.x.feature_subtypeid;
    }
    $scope.OH_Insert_Project_Features = function (ActionType, Project_ID, Feature_subtypeid) {
        $http.get("/workplace/OH_Insert_Project_Features?ActionType=" + ActionType + "&Project_ID=" + Project_ID + "&Feature_subtypeid=" + Feature_subtypeid).then(function mySuccess(response) {
            if (ActionType == "Get") {
                var obj = $.parseJSON(response.data.ActionResult.result);
                $scope.Inven_FeaturesList = obj.table;
            }
            else if (ActionType == "Insert" || ActionType == "Delete") {
                $scope.OH_Insert_Project_Features("Get", Project_ID, "");
            }
        });
    }
    $scope.GetConfig_Prices = function () {
        var Data = this.x;
        $scope.ConfigPrice_project_config_id = Data.project_config_id;
        $scope.OH_insert_projectconfig_combinationvalue("Get", Data.project_config_id, "", "", "0", "0", "0", "0", "0");
        $(".ConfigPriceHeader").html(Data.project_name + "-" + Data.area + " " + Data.area_unit + " " + Data.area_type);
    }
    $scope.SaveConfig_Prices = function () {
        var project_config_id = $scope.ConfigPrice_project_config_id;
        var Currency = $("#Add_ConfigPrice_Active").val();
        var Effective_Date = $("#Add_ConfigPrice_EffectiveDate").val();
        var Land_Value = $("#Add_ConfigPrice_LandValue").val();
        var Construction_Value = $("#Add_ConfigPrice_ConstructionValue").val();
        var Basic_Value = $("#Add_ConfigPrice_BasicValue").val();
        var Total_Value = $("#Add_ConfigPrice_TotalValue").val();
        var Active = $("#Add_ConfigPrice_Active").val();
        $scope.OH_insert_projectconfig_combinationvalue("Insert", project_config_id, Currency, Effective_Date, Land_Value, Construction_Value, Basic_Value, Total_Value, Active);
    }
    $scope.OH_insert_projectconfig_combinationvalue = function (ActionType, Project_Config_ID, Currency, Effective_Date, Land_Value, Construction_Value, Basic_Value, Total_Value, Active) {
        $http.get("/workplace/OH_insert_projectconfig_combinationvalue?ActionType=" + ActionType + "&Project_Config_ID=" + Project_Config_ID + "&Currency=" + Currency +
            "&Effective_Date=" + Effective_Date + "&Land_Value=" + Land_Value + "&Construction_Value=" + Construction_Value + "&Basic_Value=" + Basic_Value +
            "&Total_Value=" + Total_Value + "&Active=" + Active).then(function mySuccess(response) {
                if (ActionType == "Get") {
                    var obj = $.parseJSON(response.data.ActionResult.result);
                    $scope.Inven_Config_PricesList = obj.table;
                }
                else if (ActionType == "Insert") {
                    $scope.OH_insert_projectconfig_combinationvalue("Get", Project_Config_ID, "", "", "0", "0", "0", "0", "0");
                    $("#Add_ConfigPrice_EffectiveDate").val("0");
                    $("#Add_ConfigPrice_LandValue").val("0");
                    $("#Add_ConfigPrice_ConstructionValue").val("0");
                    $("#Add_ConfigPrice_BasicValue").val("0");
                    $("#Add_ConfigPrice_TotalValue").val("0");
                    $("#Add_ConfigPrice_Active").prop("checked", false);
                }
            });
    }

    $scope.DeleteConfig_AreaBreakUp = function () {
        $scope.DataToDelete = {};
        $scope.DataToDelete.Mode = "AreaBreakUp";
        $scope.DataToDelete.Project_Config_Id = $scope.ConfigArea_project_config_id;
        $scope.DataToDelete.component_name = this.x.component_name;
        $scope.DataToDelete.ProjectAreaTypeID = this.x.projectareatypeid;
    }
    $scope.SaveConfig_AreaBreakUp = function () {
        var Project_ID = $scope.InventoryProjID;
        var Project_Config_Id = $scope.ConfigArea_project_config_id;
        var Component_Name = $("#Add_ConfigArea_ComponentName").val();
        var Length = $("#Add_ConfigArea_Length").val();
        var Width = $("#Add_ConfigArea_Width").val();
        var Length_Unit = $("#Add_ConfigArea_LengthUnit").val();
        var Actual_Area = $("#Add_ConfigArea_Area").val();
        var Area_Unit = $("#Add_ConfigArea_AreaUnit").val();
        var projectareatypeid = $("#Add_ConfigArea_AreaType").val();
        $scope.OH_Insert_Project_Config_Area_Breakup("Insert", Project_ID, Project_Config_Id, Component_Name, Length, Width, Length_Unit, Actual_Area, Area_Unit, projectareatypeid);
    }
    $scope.GetConfig_AreaBreakup = function () {
        var Data = this.x;
        var Project_ID = $scope.InventoryProjID;
        $scope.ConfigArea_project_config_id = Data.project_config_id;
        //$scope.ConfigArea_project_config_id = "1047";
        $scope.OH_Insert_Project_Config_Area_Breakup("Get", Project_ID, $scope.ConfigArea_project_config_id, "", "0", "0", "0", "0", "0", "0");
        $(".ConfigAreaHeader").html(Data.project_name + "-" + Data.area + " " + Data.area_unit + " " + Data.area_type);
    }

    $scope.OH_Insert_Project_Config_Area_Breakup = function (ActionType, Project_ID, Project_Config_Id, Component_Name, Length, Width, Length_Unit, Actual_Area, Area_Unit, projectareatypeid) {
        $http.get("/workplace/OH_Insert_Project_Config_Area_Breakup?ActionType=" + ActionType + "&Project_ID=" + Project_ID + "&Project_Config_Id=" + Project_Config_Id +
            "&Component_Name=" + Component_Name + "&Length=" + Length + "&Width=" + Width + "&Length_Unit=" + Length_Unit +
            "&Actual_Area=" + Actual_Area + "&Area_Unit=" + Area_Unit + "&projectareatypeid=" + projectareatypeid).then(function mySuccess(response) {
                if (ActionType == "Get") {
                    var obj = $.parseJSON(response.data.ActionResult.result);
                    $scope.Inven_Config_AreabreakupList = obj.table;
                }
                else if (ActionType == "Insert") {
                    $scope.OH_Insert_Project_Config_Area_Breakup("Get", Project_ID, Project_Config_Id, "", "0", "0", "0", "0", "0", "0");
                    $("#Add_ConfigArea_ComponentName").val();
                    $("#Add_ConfigArea_Length").val("");
                    $("#Add_ConfigArea_Width").val("");
                    $("#Add_ConfigArea_Area").val("");
                }
            });
    }

    $scope.Select_Company = function () {
        var Data = this.x;
        $(".Add_Credit_CompanyName").html(Data.name);
        $(".Add_Credit_CompanyName").attr("Company_FeedChannelID", Data.pagefeedchannelid);
    }
    $scope.BindCreditType = function () {
        $http.get("/workplace/BindCreditType").then(function mySuccess(response) {
            $scope.Credit_Types = $.parseJSON(response.data.ActionResult.result);
        });
    }
    $scope.bind_CustomerTaxType = function () {
        $http.get("/workplace/bind_CustomerTaxType").then(function mySuccess(response) {
            $scope.CustomerTaxType = $.parseJSON(response.data.ActionResult.result);
        });
    }
    $(document).on("keyup", ".SearchCompany_search", function () {
        var SearchString = $(this).val();
        if (SearchString.length >= 3) {
            $scope.Bind_CompanyLists(SearchString);
        }
    });
    $scope.Bind_CompanyLists = function (FilterName) {
        $http.get("/workplace/Company_List?FilterName=" + FilterName).then(function mySuccess(response) {
            $scope.CompanyLists = $.parseJSON(response.data.ActionResult.result);
        });
    }
    $scope.OpenCredit = function (Mode) {
        $scope.CreditMode = Mode;
        $("#Add_Credit_CreditType option").removeAttr("selected");
        if (Mode == "Edit") {
            var Data = this.x;
            $scope.CreditTypeID = Data.credit_typeid;
            $scope.Company_FeedChannelID = Data.company_feedchannelid;
            $("#Add_Credit_CreditType option[value='" + Data.credit_typeid + "']").attr("selected", "selected");
            $(".Credit_CreditTypeName").html(Data.credit_type);
            $(".Add_Credit_CompanyName").html(Data.companyname);
            $(".Add_Credit_CompanyName").attr("Company_FeedChannelID", Data.company_feedchannelid);
            $(".CreditTypeShowHide").addClass("disabled-content");
        }
        else {
            $("#Add_Credit_CreditType option[value='0']").attr("selected", "selected");
            $(".Credit_CreditTypeName").html("Select");
            $(".CreditTypeShowHide").removeClass("disabled-content");
            $(".Add_Credit_CompanyName").html("");
            $(".Add_Credit_CompanyName").attr("Company_FeedChannelID", "0");
        }
    }
    $scope.SaveCredits = function () {
        var Project_ID = $scope.InventoryProjID;
        var Credit_TypeID = $("#Add_Credit_CreditType").val();
        var Company_FeedChannelID = $(".Add_Credit_CompanyName").attr("Company_FeedChannelID");
        if (Company_FeedChannelID == "0" || Company_FeedChannelID == "" || Company_FeedChannelID == undefined) {
            M.toast({ html: "Select Company" }, 1000);
            return false;
        }
        if ($scope.CreditMode == "Edit") {
            Credit_TypeID = $scope.CreditTypeID;
        }
        $scope.OH_Insert_Project_Credits("Insert", Project_ID, Credit_TypeID, Company_FeedChannelID);
    }

    $scope.DeleteCredits = function () {
        $scope.DataToDelete = {};
        $scope.DataToDelete.Mode = "Credits";
        $scope.DataToDelete.Credit_TypeID = $scope.CreditTypeID;
        $scope.DataToDelete.Company_FeedChannelID = $scope.Company_FeedChannelID;
    }
    $scope.OH_Insert_Project_Credits = function (ActionType, Project_ID, Credit_TypeID, Company_FeedChannelID) {
        $http.get("/workplace/OH_Insert_Project_Credits?ActionType=" + ActionType + "&Project_ID=" + Project_ID + "&Credit_TypeID=" + Credit_TypeID + "&Company_FeedChannelID=" + Company_FeedChannelID).then(function mySuccess(response) {
            if (ActionType == "Get") {
                var obj = $.parseJSON(response.data.ActionResult.result);
                $scope.Inven_CreditList = obj.table;
            }
            else if (ActionType == "Insert") {
                $scope.OH_Insert_Project_Credits("Get", Project_ID, "0", "0");
                $(".Add_Credit_CompanyName").html("");
                $(".Add_Credit_CompanyName").attr("Company_FeedChannelID", "0");
            }
        });
    }
    $scope.SaveSubTypeAssociation = function () {
        var Project_ID = $scope.InventoryProjID;
        var Project_SubTypeID = $("#Add_Asso_SubType").val();
        $scope.OH_Insert_Project_SubType_Association("Insert", Project_ID, Project_SubTypeID);
    }
    $scope.DeleteSubTypeAssociation = function () {
        $scope.DataToDelete = {};
        $scope.DataToDelete.Mode = "SubTypeAssociation";
        $scope.DataToDelete.Project_SubTypeID = this.x.project_subtypeid;
    }
    $scope.OH_Insert_Project_SubType_Association = function (ActionType, Project_ID, Project_SubTypeID) {
        $http.get("/workplace/OH_Insert_Project_SubType_Association?ActionType=" + ActionType + "&Project_ID=" + Project_ID + "&Project_SubTypeID=" + Project_SubTypeID).then(function mySuccess(response) {
            if (ActionType == "Get") {
                var obj = $.parseJSON(response.data.ActionResult.result);
                $scope.Inven_SubType_AssociationList = obj.table;
            }
            else if (ActionType == "Insert") {
                $scope.OH_Insert_Project_SubType_Association("Get", Project_ID, "0");
            }
        });
    }

    $scope.OpenTaxGroup = function (Mode) {
        $scope.TaxGroupMode = Mode;
        $("#Add_TaxGroupTypeID,#Add_Tax_CustomerTaxType,#Add_Tax_HousingID").find("option").removeAttr("selected");

        if (Mode == "Edit") {
            var Data = this.x;
            $scope.Tax_GroupID = Data.tax_groupid;
            $scope.CustomerTaxType_ID = Data.customertaxtype_id;
            $scope.HousingConfigurationType_ID = Data.housingconfigurationtype_id;
            $("#Add_TaxGroupTypeID option[value='" + Data.tax_groupid + "']").attr("selected", "selected");
            $(".TaxGroupTypeName").html(Data.tax_groupdesc);

            $("#Add_Tax_CustomerTaxType option[value='" + Data.customertaxtype_id + "']").attr("selected", "selected");
            $(".Tax_CustomerTaxType").html(Data.customertaxtype);

            $("#Add_Tax_HousingID option[value='" + Data.housingconfigurationtype_id + "']").attr("selected", "selected");
            $(".Tax_HousingName").html(Data.housingconfigname);
            if (Data.primary == true) {
                $scope.Primary = "1";
                $("#Add_Tax_Primary").prop("checked", true);
            }
            else {
                $scope.Primary = "0";
                $("#Add_Tax_Primary").prop("checked", false);
            }
        }
        else {
            $(".TaxGroupTypeName,.Tax_CustomerTaxType,.Tax_HousingName").html("Select");
            $("#Add_TaxGroupTypeID,#Add_Tax_CustomerTaxType,#Add_Tax_HousingID").find("option[value='0']").attr("selected", "selected");
        }
    }
    $scope.SaveTaxGroup = function () {
        var Project_ID = $scope.InventoryProjID;
        var Tax_GroupID = $("#Add_TaxGroupTypeID").val();
        var CustomerTaxType_ID = $("#Add_Tax_CustomerTaxType").val();
        var HousingConfigurationType_ID = $("#Add_Tax_HousingID").val();
        var Primary = "0";
        if ($("#Add_Tax_Primary").prop("checked")) {
            Primary = "1";
        }
        else {
            Primary = "0";
        }
        $scope.OH_Insert_Projects_TaxGroups("Insert", Project_ID, Tax_GroupID, CustomerTaxType_ID, HousingConfigurationType_ID, Primary);
    }
    $scope.DeleteTaxGroup = function () {
        $scope.DataToDelete = {};
        $scope.DataToDelete.Mode = "TaxGroup";
        $scope.DataToDelete.Tax_GroupID = $scope.Tax_GroupID;
        $scope.DataToDelete.CustomerTaxType_ID = $scope.CustomerTaxType_ID;
        $scope.DataToDelete.HousingConfigurationType_ID = $scope.HousingConfigurationType_ID;
        $scope.DataToDelete.Primary = $scope.Primary;
    }
    $scope.OH_Insert_Projects_TaxGroups = function (ActionType, Project_ID, Tax_GroupID, CustomerTaxType_ID, HousingConfigurationType_ID, Primary) {
        $http.get("/workplace/OH_Insert_Projects_TaxGroups?ActionType=" + ActionType + "&Project_ID=" + Project_ID + "&Tax_GroupID=" + Tax_GroupID + "&CustomerTaxType_ID=" + CustomerTaxType_ID +
            "&HousingConfigurationType_ID=" + HousingConfigurationType_ID + "&Primary=" + Primary).then(function mySuccess(response) {
                if (ActionType == "Get") {
                    var obj = $.parseJSON(response.data.ActionResult.result);
                    $scope.TaxGroupList = obj;
                }
                else if (ActionType == "Insert" || ActionType == "Delete") {
                    $scope.OH_Insert_Projects_TaxGroups("Get", Project_ID, "0", "0", "0", "0");
                }
            });
    }
    $scope.OpenQuesAns = function (Mode) {
        $scope.QuesAnsMode = Mode;
        if (Mode == "Edit") {
            var Data = this.x;
            $scope.QuestionID = Data.questionid;
            $("#Add_QA_Question").val(Data.question);
            $("#Add_QA_Answer").val(Data.answer);
            $("#Add_QA_SortOrder").val(Data.sortorder);
        }
        else {
            $("#Add_QA_Question,#Add_QA_Answer,#Add_QA_SortOrder").val("");
        }
    }
    $scope.SaveQuesAns = function () {
        var Project_ID = $scope.InventoryProjID;
        var QuestionID = "0";
        if ($scope.QuesAnsMode == "Edit") {
            QuestionID = $scope.QuestionID;
        }
        var Question = $("#Add_QA_Question").val();
        var Answer = $("#Add_QA_Answer").val();
        var SortOrder = $("#Add_QA_SortOrder").val();
        $scope.OH_Insert_Projects_QuesAns("Insert", Project_ID, QuestionID, Question, Answer, SortOrder);
    }
    $scope.DeleteQuesAns = function () {
        $scope.DataToDelete = {};
        $scope.DataToDelete.Mode = "QuesAns";
        $scope.DataToDelete.QuestionID = $scope.QuestionID;
    }
    $scope.OH_Insert_Projects_QuesAns = function (ActionType, Project_ID, QuestionID, Question, Answer, SortOrder) {
        $http.get("/workplace/OH_Insert_Projects_QuesAns?ActionType=" + ActionType + "&Project_ID=" + Project_ID + "&QuestionID=" + QuestionID + "&Question=" + Question +
            "&Answer=" + Answer + "&SortOrder=" + SortOrder).then(function mySuccess(response) {
                if (ActionType == "Get") {
                    var obj = $.parseJSON(response.data.ActionResult.result);
                    $scope.QuesAndAnsList = obj;
                }
                else if (ActionType == "Insert" || ActionType == "Delete") {
                    $scope.OH_Insert_Projects_QuesAns("Get", Project_ID, "0", "", "", "0");
                }
            });
    }

    $scope.bind_financial_inst = function () {
        $http.get("/workplace/bind_financial_inst").then(function mySuccess(response) {
            $scope.FI_List = $.parseJSON(response.data.ActionResult.result);
        });
    }
    $scope.APFLetterUpload = function () {
        resizePhotos($("#APFLetterImage")).then((response) => {
            var fileUpload = $("#APFLetterImage").get(0);
            var files = fileUpload.files;
            var name = files[0].name;
            var Project_ID = $scope.InventoryProjID;
            var ImageUrl2 = "/APFLetter/" + Project_ID + "/" + name;
            // var Path = "APFLetter/" + Project_ID;
            $("#APFLetterImagesrc").attr("src", URL.createObjectURL(files[0]));
            //$("#APFLetterImagesrc").attr("Path", ImageUrl2);
            $(".APFLetterImageName").html(name);
            //Upload_ImageWithName("APFLetterImage", Path);
        });

    }
    $scope.Open_BankApproval = function (Mode) {
        $scope.BankApprovalMode = Mode;
        $(".BankEditDisabled").removeClass("disabled-content")
        $("#Bank_BuildingID,#Bank_FI_ID").find("option").removeAttr("selected");
        if (Mode == "Edit") {
            var Data = this.x;
            $(".BankEditDisabled").addClass("disabled-content")
            $scope.Building_ID = Data.building_id;
            $scope.FI_FeedChannelID = Data.fi_feedchannelid;
            $scope.apf_letter_feedid = Data.apf_letter_feedid;
            $("#Bank_BuildingID option[value='" + Data.building_id + "']").attr("selected", "selected");
            $(".Bank_BuildingName").html(Data.building_name);
            $("#Bank_FI_FeedChannelID").val(Data.fi_feedchannelid);
            $("#Bank_FI_AddressID").val(Data.fi_addressid);
            $("#DD_Bank_FI_FeedChannelID option[value='" + Data.fi_feedchannelid + "']").attr("selected", "selected");
            $("#DD_Bank_FI_AddressID option[value='" + Data.fi_addressid + "']").attr("selected", "selected");
            $(".Bank_FIName").html(Data.fi_name);
            $(".Bank_FIAddressName").html(Data.fi_addessname);
            $("#Bank_APFNumber").val(Data.apfnumber);
            $("#Bank_APFDate").val(Data.apf_date);
            $("#APFLetterImagesrc").attr("src", Data.apfletter_logo);
            //$("#APFLetterImagesrc").attr("Path", Data.apfletterimage);
        }
        else {
            $("#Bank_BuildingID,#Bank_FI_ID").find("option[value='0']").attr("selected", "selected");
            $(".Bank_BuildingName,.Bank_FIName").html("Select");
            $("#Bank_APFNumber,#Bank_APFDate,#APFLetterImage").val("");
            $(".APFLetterImageName").html("");
            $("#APFLetterImagesrc").attr("src", "../workplace_resfile/images/icons/picture.png");
        }
    }
    $scope.DeleteBankApproval = function () {
        $scope.DataToDelete = {};
        $scope.DataToDelete.Mode = "BankApproval";
        $scope.DataToDelete.Building_ID = $scope.Building_ID;
        $scope.DataToDelete.FI_FeedChannelID = $scope.FI_FeedChannelID;
    }

    $scope.Save_BankApproval = function () {
        var Project_ID = $scope.InventoryProjID;
        var Building_ID = $("#Bank_BuildingID").val();
        var FI_FeedChannelID = $("#Bank_FI_FeedChannelID").val();
        var FI_AddressID = $("#Bank_FI_AddressID").val();
        if ($scope.BankApprovalMode == "Edit") {
            Building_ID = $scope.Building_ID;
            FI_FeedChannelID = $scope.FI_FeedChannelID;
        }
        var APFNumber = $("#Bank_APFNumber").val();
        var APF_date = $("#Bank_APFDate").val();
        var APF_Letter_FeedID = "0";
        $scope.OH_Insert_Bank_Approvals("Insert", Project_ID, Building_ID, FI_FeedChannelID, FI_AddressID, APFNumber, APF_date, APF_Letter_FeedID, "FileUpload");
    }
    $scope.OH_Insert_Bank_Approvals = function (ActionType, Project_ID, Building_ID, FI_FeedChannelID, FI_AddressID, APFNumber, APF_date, APF_Letter_FeedID, Mode) {
        $http.get("/workplace/OH_Insert_Bank_Approvals?ActionType=" + ActionType + "&Project_ID=" + Project_ID + "&Building_ID=" + Building_ID + "&FI_FeedChannelID=" + FI_FeedChannelID +
            "&FI_AddressID=" + FI_AddressID + "&APFNumber=" + APFNumber + "&APF_date=" + APF_date + "&APF_Letter_FeedID=" + APF_Letter_FeedID).then(function mySuccess(response) {
                if (ActionType == "Get") {
                    var obj = $.parseJSON(response.data.ActionResult.result);
                    $scope.Bank_ApprovalList = obj;
                }
                else if (ActionType == "Insert" || ActionType == "Delete") {
                    if (Mode == "FileUpload") {
                        var fileUpload = $("#APFLetterImage").get(0);
                        var files = fileUpload.files;
                        if (files.length > 0) {
                            var Path = "APFLetter/" + FI_FeedChannelID;
                           
                                UploadWithFeedID(FI_FeedChannelID, "APFLetterImage", Path, Building_ID);
                           
                        }
                    }
                    else {
                        $scope.OH_Insert_Bank_Approvals("Get", Project_ID, "", "", "", "", "", "");
                    }
                }
            });
    }
    function UploadWithFeedID(FeedChannelID, ImageID, FolderPath, Building_ID) {
        var fileUpload = $("#" + ImageID).get(0);
        var files = fileUpload.files;
        var name = files[0].name;
        var FileSize = "";
        if (window.FormData !== undefined && files.length > 0) {
            // Create FormData object
            var fileData = new FormData();
            // Looping over all files and add it to FormData object
            for (var i = 0; i < files.length; i++) {
                fileData.append(files[i].name, files[i]);
                FileSize = files[i].size;
            }
            if (FileSize > 100000) {
                $("#filedownload_progress").modal("open");
            }
            FileSize = formatBytes(FileSize, 2);
            $.ajax({
                cache: false,
                type: "POST",
                url: "/workplace/SendFileToFTP?FolderPath=" + FolderPath + "&website_id=9&FileName=" + name,
                data: fileData,
                processData: false,
                contentType: false,
                async: false,
                complete: function (response) {
                    response = JSON.parse(response.responseText);
                    $.each(response, function (i) {
                        var url = response[i].FileUrl;
                        var ImageFileLength = response[i].ImageFileLength;
                        var FeedObjectTypeID = response[i].FeedObjectTypeID;
                        var ApplicationFeedEventType_ID = "1";
                        var Target_ID = "1";
                        var BOTID = "0";
                        var FeedByContactid = "";
                        var Type = "";
                        var FeedID = get_sequence_FeedID(1);
                        crm_Insert_Feed_Post(FeedChannelID, "0", "", FeedObjectTypeID, "1", "3", ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "Text", "0", "0", "0", FeedID, "1");
                        crm_insert_feed_objects(FeedID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "", ImageFileLength, "2", "0.0");
                        var Project_ID = $scope.InventoryProjID;

                        $scope.OH_Insert_Bank_Approvals("Insert", Project_ID, Building_ID, FeedChannelID, "0", "", "", FeedID);
                    });
                }
            });
        }
    }

    function Upload_ImageWithName(ImageID, FolderPath) {
        if (ImageID) {
            var fileUpload = $("#" + ImageID).get(0);
            var files = fileUpload.files;
            var name = files[0].name;
            if (window.FormData !== undefined && files.length > 0) {
                // Create FormData object
                var fileData = new FormData();
                // Looping over all files and add it to FormData object
                for (var i = 0; i < files.length; i++) {
                    fileData.append(files[i].name, files[i]);
                }
                $.ajax({
                    cache: false,
                    type: "POST",
                    url: "/workplace/SendFileToFTP?FolderPath=" + FolderPath + "&website_id=9&FileName=" + name,
                    data: fileData,
                    processData: false,
                    contentType: false,
                    async: false,
                    complete: function (response) {
                    }
                });
            }
        }
    }
    $scope.ShowPCStage = 0;
    $scope.Open_PCS = function (Mode) {
        $scope.PCSMode = Mode;
        $("#Bank_BuildingID,#Bank_FI_ID").find("option").removeAttr("selected");
        if (Mode == "Edit") {
            var Data = this.x;
            $scope.ShowPCStage = 1;
            $scope.ScheduleID = Data.schedule_id;
            $("#PCS_CSName").val(Data.collection_schedulename);
            $("#PCS_StagePaymentType option[value='" + Data.stage_payment_type_id + "']").attr("selected", "selected");
            $("#PCS_PaymentDueOn option[value='" + Data.paymentdueon + "']").attr("selected", "selected");
            $(".PaymentDueOnName").html(Data.paymentdueonname);
            $(".StagePaymentTypeName").html(Data.stage_payment_typename);
            $("#PCS_GracedDays").val(Data.gracedays);
            $("#PCS_NoticeDays").val(Data.noticedays);
            $scope.OH_Insert_Agreement_Payment_CollectionStages("Get", $scope.ScheduleID, "0", "", "", "", "", "0", "0", "0");
        }
        else {
            $("#PCS_StagePaymentType,#PCS_PaymentDueOn").find("option[value='1']").attr("selected", "selected");
            $(".StagePaymentTypeName").html("Fixed Payment");
            $(".PaymentDueOnName").html("Commencement");
            $("#PCS_CSName").val("");
            $("#PCS_GracedDays").val(0);
            $("#PCS_NoticeDays").val(15);
        }
    }
    $scope.DeletePCS = function () {
        $scope.DataToDelete = {};
        $scope.DataToDelete.Mode = "PCSchedule";
        $scope.DataToDelete.ScheduleID = $scope.ScheduleID;
    }

    $scope.SavePCS = function () {
        var Project_ID = $scope.InventoryProjID;
        var ScheduleID = "0";
        var CollectionScheduleName = $("#PCS_CSName").val();
        var StagePaymentTypeID = $("#PCS_StagePaymentType").val();
        if ($scope.PCSMode == "Edit") {
            ScheduleID = $scope.ScheduleID;
        }
        var GracedDays = $("#PCS_GracedDays").val();
        var NoticeDays = $("#PCS_NoticeDays").val();
        var PaymentDueOn = $("#PCS_PaymentDueOn").val();
        $scope.OH_Insert_Agreement_Payment_CollectionSchedule("Insert", Project_ID, ScheduleID, CollectionScheduleName, StagePaymentTypeID, GracedDays, NoticeDays, PaymentDueOn);
    }
    $scope.OH_Insert_Agreement_Payment_CollectionSchedule = function (ActionType, Project_ID, ScheduleID, CollectionScheduleName, StagePaymentTypeID, GracedDays, NoticeDays, PaymentDueOn) {
        $http.get("/workplace/OH_Insert_Agreement_Payment_CollectionSchedule?ActionType=" + ActionType + "&Project_ID=" + Project_ID + "&ScheduleID=" + ScheduleID + "&CollectionScheduleName=" + CollectionScheduleName +
            "&StagePaymentTypeID=" + StagePaymentTypeID + "&GracedDays=" + GracedDays + "&NoticeDays=" + NoticeDays + "&PaymentDueOn=" + PaymentDueOn).then(function mySuccess(response) {
                if (ActionType == "Get") {
                    var obj = $.parseJSON(response.data.ActionResult.result);
                    $scope.PCSList = obj;
                }
                else if (ActionType == "Insert" || ActionType == "Delete") {
                    $scope.ShowPCStage = 1;
                    var obj = $.parseJSON(response.data.ActionResult.result);
                    $scope.ScheduleID = obj[0].scheduleid;
                    $scope.OH_Insert_Agreement_Payment_CollectionSchedule("Get", Project_ID, "0", "", "", "", "", "");
                }
            });
    }

    $scope.Get_PCStage = function (ScheduleID) {
        $scope.OH_Insert_Agreement_Payment_CollectionStages("Get", ScheduleID, "0", "", "", "", "", "0", "0", "0");
    }
    $scope.StageText = ""
    $scope.StageText2 = "";
    $scope.Open_PCStage = function (Mode) {
        $scope.PCStageMode = Mode;
        var StagePaymentTypeID = $("#PCS_StagePaymentType").val();
        if (StagePaymentTypeID == "1") {
            $scope.StageText = "Amount"
            $scope.StageText2 = "";
        }
        else {
            $scope.StageText = "Percentage"
            $scope.StageText2 = "%";
        }
        if (Mode == "Edit") {
            var obj = this.y;
            $scope.Stage_ID = obj.stage_id;
            $("#PCSt_StageDesc").val(obj.stage_description);
            $("#PCSt_Sortorder").val(obj.sort_order);
            $("#PCSt_Payment_Stage_ID option[value='" + obj.payment_stage_id + "']").attr("selected", "selected");
            $("#PCSt_Currency option[value='" + obj.currency + "']").attr("selected", "selected");
            $(".PCSt_CurrencyName").html(obj.currency);
            $(".PCSt_Payment_StageName").html(obj.payment_stage_name);
            if ($scope.StageText == "Amount") {
                $("#PCSt_AmountPerValue").val(obj.amount);
            }
            else {
                $("#PCSt_AmountPerValue").val(obj.percentage);
            }

        }
        else {
            $("#PCSt_Currency").find("option[value='INR']").attr("selected", "selected");
            $(".PCSt_CurrencyName").html("INR");
            $("#PCSt_AmountPerValue,#PCSt_Sortorder").val("0");
            $("#PCSt_StageDesc").val("");
            $("#PCSt_Payment_Stage_ID").find("option[value='1']").attr("selected", "selected");
            $(".PCSt_Payment_StageName").html("Initial Payment Fixed Value");
        }
    }
    $scope.Save_PCStage = function () {
        var Stage_ID = "0";
        var ScheduleID = $scope.ScheduleID;
        var stagedescription = $("#PCSt_StageDesc").val();
        var sortorder = $("#PCSt_Sortorder").val();
        var Payment_Stage_ID = $("#PCSt_Payment_Stage_ID").val();
        if ($scope.PCStageMode == "Edit") {
            Stage_ID = $scope.Stage_ID;
        }
        var currency = $("#PCSt_Currency").val();
        var Value = $("#PCSt_AmountPerValue").val();
        var amount = "0";
        var percentage = "0";
        if ($scope.StageText == "Amount") {
            amount = Value;
        }
        else {
            percentage = Value;
        }
        $scope.OH_Insert_Agreement_Payment_CollectionStages("Insert", ScheduleID, Stage_ID, sortorder, stagedescription, Payment_Stage_ID, currency, amount, percentage);
    }

    $scope.DeletePCStage = function (ScheduleID, Stage_ID) {
        $scope.DataToDelete = {};
        $scope.DataToDelete.Mode = "PCStage";
        $scope.DataToDelete.ScheduleID = ScheduleID;
        $scope.DataToDelete.Stage_ID = Stage_ID;
    }
    $scope.OH_Insert_Agreement_Payment_CollectionStages = function (ActionType, ScheduleID, Stage_ID, sortorder, stagedescription, Payment_Stage_ID, currency, amount, percentage, cumulativepercentage) {
        $http.get("/workplace/OH_Insert_Agreement_Payment_CollectionStages?ActionType=" + ActionType + "&ScheduleID=" + ScheduleID + "&Stage_ID=" + Stage_ID + "&sortorder=" + sortorder +
            "&stagedescription=" + stagedescription + "&Payment_Stage_ID=" + Payment_Stage_ID + "&currency=" + currency + "&amount=" + amount +
            "&percentage=" + percentage).then(function mySuccess(response) {
                if (ActionType == "Get") {
                    var obj = $.parseJSON(response.data.ActionResult.result);
                    $scope.PCStageList = obj;
                }
                else if (ActionType == "Insert" || ActionType == "Delete") {
                    $scope.OH_Insert_Agreement_Payment_CollectionStages("Get", ScheduleID, "0", "", "", "", "", "0", "0");
                }
            });
    }
    $scope.DeleteData = function () {
        var Data = $scope.DataToDelete;
        var Project_ID = $scope.InventoryProjID;
        if (Data.Mode == "Floor_Layout") {
            var Floor_LayoutID = Data.Floor_LayoutID;
            $scope.OH_insert_FloorLayouts("Delete", Floor_LayoutID, "", "", "", "");

        }
        else if (Data.Mode == "Proj_FloorLayout_Floor") {
            var Floor_LayoutID = Data.Floor_LayoutID;
            var Building_Id = Data.Building_Id;
            var FloorLayoutID = Data.FloorLayoutID;
            var Floor_Number = Data.Floor_Number;
            $scope.OH_Insert_Building_Floor_Layout_Association("Delete", Project_ID, Building_Id, FloorLayoutID, "", "", "", "", Floor_Number, "", "", "", "", "");
        }
        else if (Data.Mode == "Floor_Layout_Wings") {
            var Floor_LayoutID = Data.Floor_LayoutID;
            var Wing_ID = Data.Wing_ID;
            $scope.OH_insert_Wings("Delete", Project_ID, Wing_ID, "", "");
        }
        else if (Data.Mode == "Floor_Layout_Wings_Units") {
            //var Floor_LayoutID = Data.Floor_LayoutID;
            //var Wing_ID = Data.Wing_ID;
            var FloorLayout_WingsID = Data.FloorLayout_WingsID;
            $scope.OH_insert_Floor_Wing_Units("Delete", Project_ID, "", "", FloorLayout_WingsID, "", "", "", "");
        }
        else if (Data.Mode == "Media") {
            var ArticleID = Data.ArticleID;
            crm_insertKnowledgeBaseArticles("Delete", "", "", "", "", "", "", "", "",
                "", "", "", "", "", "", ArticleID);
        }
        else if (Data.Mode == "Buildings") {
            var Building_Id = Data.Building_Id;
            $scope.OH_insert_Buildings("Delete", Project_ID, Building_Id, "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "");
        }
        else if (Data.Mode == "Proj_Prices") {
            var ProjectpriceSheetID = Data.ProjectpriceSheetID;
            OH_Insert_Project_Price_Sheet("Delete", Project_ID, "", "", "0", "", "", "0", "", "", "0", ProjectpriceSheetID);
        }
        else if (Data.Mode == "Proj_Configuration") {
            var Project_Config_ID = Data.Project_Config_ID;
            OH_insert_projectconfig("Delete", Project_Config_ID, Project_ID, "", "", "", "", "", "", "", "", "", "", "");
        }
        else if (Data.Mode == "Proj_Rera") {
            var BuildingID = Data.BuildingID;
            $scope.OH_Insert_Rera_Details("Delete", Project_ID, BuildingID, "", "", "", "", "", "");
        }
        else if (Data.Mode == "MisCharges") {
            var MisChargesID = Data.MisChargesID;
            $scope.OH_Insert_Developer_Miscellaneous_Charges("Delete", Project_ID, "", "", "", "", "INR", "0", "0", "", "0", "", "", "", "", "", "", "0", "", MisChargesID, "0");
        }
        else if (Data.Mode == "PreLocationCharges") {
            var PreLocationChargesID = Data.PreLocationChargesID;
            $scope.OH_Insert_Premium_Location_Charges("Delete", Project_ID, "", "", "", "", "", "", "", "", "", "", "", "0", "", "", "0", "", "", PreLocationChargesID);
        }
        else if (Data.Mode == "Features") {
            var Feature_subtypeid = Data.Feature_subtypeid;
            $scope.OH_Insert_Project_Features("Delete", Project_ID, Feature_subtypeid);
        }
        else if (Data.Mode == "AreaBreakUp") {
            var Project_Config_Id = Data.Project_Config_Id;
            var Component_Name = Data.component_name;
            var ProjectAreaTypeID = Data.ProjectAreaTypeID;
            $scope.OH_Insert_Project_Config_Area_Breakup("Delete", Project_ID, Project_Config_Id, Component_Name, "0", "0", "0", "0", "0", ProjectAreaTypeID);
        }
        else if (Data.Mode == "Credits") {
            var Credit_TypeID = Data.Credit_TypeID;
            var Company_FeedChannelID = Data.Company_FeedChannelID;
            $scope.OH_Insert_Project_Credits("Delete", Project_ID, Credit_TypeID, Company_FeedChannelID);
        }
        else if (Data.Mode == "SubTypeAssociation") {
            var Project_SubTypeID = Data.Project_SubTypeID;
            $scope.OH_Insert_Project_SubType_Association("Delete", Project_ID, Project_SubTypeID);
        }
        else if (Data.Mode == "TaxGroup") {
            var Tax_GroupID = Data.Tax_GroupID;
            var CustomerTaxType_ID = Data.CustomerTaxType_ID;
            var HousingConfigurationType_ID = Data.HousingConfigurationType_ID;
            var Primary = Data.Primary;
            $scope.OH_Insert_Projects_TaxGroups("Delete", Project_ID, Tax_GroupID, CustomerTaxType_ID, HousingConfigurationType_ID, Primary);
        }
        else if (Data.Mode == "QuesAns") {
            var QuestionID = Data.QuestionID;
            $scope.OH_Insert_Projects_QuesAns("Delete", Project_ID, QuestionID, "", "", "0");
        }
        else if (Data.Mode == "BankApproval") {
            var Building_ID = Data.Building_ID;
            var FI_FeedChannelID = Data.FI_FeedChannelID;
            $scope.OH_Insert_Bank_Approvals("Delete", Project_ID, Building_ID, FI_FeedChannelID, "", "", "", "");
        }
        else if (Data.Mode == "TermAndCond") {
            var ProjectTerms_ConditionID = Data.ProjectTerms_ConditionID;
            $scope.OH_Insert_TermsAndConditions("Delete", Project_ID, ProjectTerms_ConditionID, "", "", "", "0", "0");
        }
        else if (Data.Mode == "UNC") {
            var UnitNaming_ConventionID = Data.UnitNaming_ConventionID;
            $scope.OH_Insert_Unit_Naming_Convention("Delete", Project_ID, UnitNaming_ConventionID, "", "", "", "", "",
                "", "");
        }
        else if (Data.Mode == "Developer") {
            var DeveloperFeedChannelID = Data.DeveloperFeedChannelID;
            $scope.OH_Delete_developer(DeveloperFeedChannelID);
        }
        else if (Data.Mode == "Main_Project") {
            var ProjectID = Data.ProjectID;
            $scope.Delete_project(ProjectID);
        }
        else if (Data.Mode == "PCSchedule") {
            var ScheduleID = Data.ScheduleID;
            $scope.OH_Insert_Agreement_Payment_CollectionSchedule("Delete", Project_ID, ScheduleID, "", "", "", "", "");
        }
        else if (Data.Mode == "PCStage") {
            var ScheduleID = Data.ScheduleID;
            var Stage_ID = Data.Stage_ID;
            $scope.OH_Insert_Agreement_Payment_CollectionStages("Delete", ScheduleID, Stage_ID, "", "", "", "", "0", "0");
        }
    }
    $scope.GetLocality = function () {
        var CityID = $(".FilterLocationCityID").attr("CityID");
        $(".AdjaLocalityShowHide,.PopLocalityShowHide").addClass("hide");
        if ($(".ListAppendbox").find(".ListAppendText[typename='Locality']").length == 0) {
            $(".PopLocalityShowHide").removeClass("hide");
            $scope.OH_get_Popular_Locality("", "0", CityID);
        }
        else {
            $(".AdjaLocalityShowHide").removeClass("hide");
            var LocalityID = $(".LocalityAppendbox").find(".ListAppendele:last-child").find(".ListAppendText").attr("AgencySearch_ID");
            //var Locality = $(".LocalityAppendbox").find(".ListAppendText").length;
            //var LocalityID = $(".ListAppendbox").find("[typename='Locality']").attr("AgencySearch_ID");
            $scope.ode_get_Adjacent_Locality("", "0", LocalityID, CityID);
        }

    }
    $(document).on("keyup", "#FindLocalitiesText", function () {
        var value = $(this).val();
        var CityID = $(".FilterLocationCityID").attr("CityID");
        if (value.length > 2) {
            $(".AdjaLocalityShowHide,.PopLocalityShowHide").addClass("hide");
            if ($(".LocalityAppendbox").find(".ListAppendText").length == 0) {
                $(".PopLocalityShowHide").removeClass("hide");
                $scope.OH_get_Popular_Locality(value, "0", CityID);
            }
            else {
                $(".AdjaLocalityShowHide").removeClass("hide");
                var LocalityID = $(".LocalityAppendbox").find(".ListAppendele:last-child").find(".ListAppendText").attr("AgencySearch_ID");
                $scope.ode_get_Adjacent_Locality(value, "0", LocalityID, CityID);
            }
        }
    });
    $scope.OH_get_Popular_Locality = function (SearchString, RegionID, CityID) {
        $http.get("/workplace/OH_get_Popular_Locality?SearchString=" + SearchString + "&RegionID=" + RegionID + "&CityID=" + CityID).then(function mySuccess(response) {
            $scope.Popular_LocalityList = $.parseJSON(response.data.ActionResult.result);
        });
    }
    $(document).on("change", ".Main_AmentiesType", function () {
        var ElementID = $(this).attr("value");
        var Name = $(this).attr("name");
        var Type = "AmentiesCat";
        if ($(this).prop("checked")) {
            if ($(".AmenitiesAppendList").find(".ListAppendText[Type='AmentiesCat'][ElementID='" + ElementID + "']").length == 0) {
                SetAmenitiesBoxDetail(Name, ElementID, Type);
                $scope.SearchButtonEnables();
            }
            else {
                M.toast({ html: "Already Exists." }, 1000);
                return false;
            }
        }
        else {
            $(".AmenitiesAppendList").find(".ListAppendText[Type='AmentiesCat'][ElementID='" + ElementID + "']").parent().remove();
        }
    })
    $(document).on("change", ".Main_AmentiesType", function () {
        var ElementID = $(this).attr("Feature_typeid");
        var Name = $(this).attr("name");
        var Type = "AmentiesType";
        if ($(this).prop("checked")) {
            if ($(".AmenitiesAppendList").find(".ListAppendText[Type='AmentiesType'][ElementID='" + ElementID + "']").length == 0) {
                SetAmenitiesBoxDetail(Name, ElementID, Type);
                $scope.SearchButtonEnables();
            }
            else {
                M.toast({ html: "Already Exists." }, 1000);
                return false;
            }
        }
        else {
            $(".AmenitiesAppendList").find(".ListAppendText[Type='AmentiesType'][ElementID='" + ElementID + "']").parent().remove();
        }
    })
    $(document).on("change", ".Main_AmentiesSubType", function () {
        var ElementID = $(this).attr("Feature_subtypeid");
        var Name = $(this).attr("name");
        var Type = "AmentiesSubType";
        if ($(this).prop("checked")) {
            if ($(".AmenitiesAppendList").find(".ListAppendText[Type='" + Type + "'][ElementID='" + ElementID + "']").length == 0) {
                SetAmenitiesBoxDetail(Name, ElementID, Type);
                $scope.SearchButtonEnables();
            }
            else {
                M.toast({ html: "Already Exists." }, 1000);
                return false;
            }
        }
        else {
            $(".AmenitiesAppendList").find(".ListAppendText[Type='" + Type + "'][ElementID='" + ElementID + "']").parent().remove();
        }
    })
    //$scope.SelectAmenities = function (ElementID, Name, Type) {
    //    if ($("." + Main_AmentiesSubType + "[]")) {

    //    }
    //    if ($(".AmenitiesAppendList").find(".ListAppendText[Type='" + Type + "'][ElementID='" + ElementID + "']").length == 0) {
    //        SetAmenitiesBoxDetail(Name, ElementID, Type);
    //    }
    //    else {
    //        M.toast({ html: "Already Exists." }, 1000);
    //        return false;
    //    }
    //}
    $scope.CheckRent = function () {
        var Type = $(".TypeSelection:checked").attr("value");
        if (Type == "Rent") {
            $(".Main_RentShowHide").removeClass("hide");
        }
        else {
            $(".Main_RentShowHide").addClass("hide");
        }
    }
    $scope.RentOccupantType = function (ele) {
        $scope.Main_OccupantType = ele.val();
        $scope.SearchButtonEnables();
    }
    $scope.RentBookingType = function (ele) {
        $scope.Main_BookingType = ele.val();
        $scope.SearchButtonEnables();
    }
    $scope.RentFurnishingType = function (ele) {
        var arr = ele.val();
        $scope.Main_FurnishingType = arr;
        $scope.SearchButtonEnables();
    }
    $(document).on("change", "#Main_attachbathroom,#Main_Pets,#Main_powerbackup,#Main_inverter,#Main_AgeRestriction", function () {
        $scope.SearchButtonEnables();
    });
    $scope.SearchButtonEnables = function () {
        $(".SearchMainListing").addClass("z-depth-3-yellow");
    }

    //Homes Welcome Page

    $scope.Welcomepage = 0;
    $scope.InitHomes = function () {
        $scope.Welcomepage = 1
        var CityID = $(".FilterLocationCityID").attr("CityID");
        $scope.OH_Insert_Top_Developers("Get Top", CityID, "0");
        $scope.GetHotProject();
        $scope.LastSearches("0", GlobalLoginFeedChannelID, "2");
        var LocalityID = "0";
        if (!$scope.Main_LocalityID) {
            LocalityID = "0";
        }
        var LocalityID = $scope.Main_LocalityID;
        $scope.Get_Agency_Dev("99", "1", "", CityID, LocalityID);
    }
    $scope.Get_Agency_Dev = function (PageCategoryID, PageID, SearchString, CityID, LocalityID) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/Get_Agency_Dev?LoginFeedChannelID=" + LoginFeedChannelID + "&PageCategoryID=" + PageCategoryID + "&PageID=" + PageID + "&SearchString=" + SearchString +
            "&CityID=" + CityID + "&LocalityID=" + LocalityID).then(function mySuccess(response) {
                var obj = $.parseJSON(response.data.ActionResult.result[0]);
                if (PageCategoryID == "99") {
                    $scope.ExpertAgency = obj.table;
                }
                else {
                    $scope.ExpertDev = obj.table;
                }
            });
    }
    $scope.OH_Insert_Top_Developers = function (ActionType, CityID, LocalityID) {
        $http.get("/workplace/OH_Insert_Top_Developers?ActionType=" + ActionType + "&CityID=" + CityID + "&LocalityID=" + LocalityID).then(function mySuccess(response) {
            $scope.TopDevelopers = $.parseJSON(response.data.ActionResult.result[0]);
        });
    }
    $scope.GetHotProject = function () {
        filterparameter = [];
        parameter1 = [];
        parameter2 = [];
        Pushfiltervalues(27, "Hot List", "");
        Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "2");
        $scope.HighDemand("1", "", "", "0", "Trending");
    }
    $scope.HighDemand = function (pageno, sort, Mode, OldSearchID, Type) {
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/OH_get_search_project_List?pageno=" + pageno + "&sort=" + sort + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (pageno == "1") {
                $scope.HighDemand_ProjAll = $.parseJSON(response.data.ActionResult.result[0]);
                $scope.HighDemand_Proj = $.parseJSON(response.data.ActionResult.result[0]).table;
                $scope.HighDemand_Proj.Search_ID = $.parseJSON(response.data.ActionResult.result[1]);
                $scope.HighDemand_Proj.pageno = $.parseJSON(response.data.ActionResult.result[2]);
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
                if (Type == "Trending") {
                    filterparameter = [];
                    parameter1 = [];
                    parameter2 = [];
                    Pushfiltervalues(35, "Trending Projects", "");
                    Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "2");
                    $scope.Trendings("1", "", "", "0", "Featured");
                }
            }
        });
    }

    $scope.Trendings = function (pageno, sort, Mode, OldSearchID, Type) {
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/OH_get_search_project_List?pageno=" + pageno + "&sort=" + sort + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (pageno == "1") {
                $scope.Trending_ProjAll = $.parseJSON(response.data.ActionResult.result[0]);
                $scope.Trending_Proj = $.parseJSON(response.data.ActionResult.result[0]).table;
                $scope.Trending_Proj.Search_ID = response.data.Search_ID;
                $scope.Trending_Proj.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
                if (Type == "Featured") {
                    filterparameter = [];
                    parameter1 = [];
                    parameter2 = [];
                    Pushfiltervalues(34, "Featured Projects", "");
                    Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "2");
                    $scope.Featured("1", "", "", "0");
                }
            }
        });
    }

    $scope.Featured = function (pageno, sort, Mode, OldSearchID) {
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/OH_get_search_project_List?pageno=" + pageno + "&sort=" + sort + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (pageno == "1") {
                $scope.MostPopular_ProjAll = $.parseJSON(response.data.ActionResult.result[0]);
                $scope.MostPopular_Proj = $.parseJSON(response.data.ActionResult.result[0]).table;
                $scope.MostPopular_Proj.Search_ID = response.data.Search_ID;
                $scope.MostPopular_Proj.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
        });
    }

    $scope.GetExpert_Projects = function (FeedChannelID) {
        filterparameter = [];
        parameter1 = [];
        parameter2 = [];
        Pushfiltervalues(32, FeedChannelID, '');
        Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "2");
        $scope.ExpertProjects("1", "", "", "0");
    }
    $scope.ExpertProjects = function (pageno, sort, Mode, OldSearchID) {
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/OH_get_search_project_List?pageno=" + pageno + "&sort=" + sort + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (pageno == "1") {
                $scope.Expert_Proj = $.parseJSON(response.data.ActionResult.result[0]).table;
                $scope.Expert.Search_ID = response.data.Search_ID;
                $scope.Expert.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
        });
    }
    $scope.SeeAllListing = function (Mode) {
        var obj = "";
        if (Mode == "HighDemand") {
            obj = $scope.HighDemand_ProjAll;
            $scope.Proj_Listing = obj.table;
            $scope.Proj_Listing.Search_ID = $scope.HighDemand_Proj.Search_ID;
            $scope.Proj_Listing.pageno = $scope.HighDemand_Proj.pageno;
            
        }
        else if (Mode == "Trending") {
            obj = $scope.Trending_ProjAll;
            $scope.Proj_Listing = $scope.Trending_Proj;
            $scope.Proj_Listing.Search_ID = $scope.Trending_Proj.Search_ID;
            $scope.Proj_Listing.pageno = $scope.Trending_Proj.pageno;
        }
        else if (Mode == "MostPopular") {
            obj = $scope.MostPopular_ProjAll;
            $scope.Proj_Listing = $scope.MostPopular_Proj;
            $scope.Proj_Listing.Search_ID = $scope.MostPopular_Proj.Search_ID;
            $scope.Proj_Listing.pageno = $scope.MostPopular_Proj.pageno;
        }
        if (obj.table.length > 0) {
            $.each(obj.table, function (i) {
                var index = $scope.Proj_Listing.findIndex(x => x.project_id == obj.table[i].project_id);
                var obj2 = obj.table1.filter(x => x.project_id == obj.table[i].project_id);
                if (index != "-1") {
                    $scope.Proj_Listing[index]._ConfigurationDetail = obj2;
                }
                var obj3 = obj.table2.filter(x => x.project_id == obj.table[i].project_id);
                if (index != "-1") {
                    $scope.Proj_Listing[index]._ReraDetails = obj3;
                }
                $scope.Proj_Listing[index]._Feed_Like_Reactions = $scope.GetAllReactions(obj.table[i].feedid, "0");

            })
        }
    }
   
    $scope.OH_Insert_Top_Developers = function (ActionType, CityID, LocalityID) {
        $http.get("/workplace/OH_Insert_Top_Developers?ActionType=" + ActionType + "&CityID=" + CityID + "&LocalityID=" + LocalityID).then(function mySuccess(response) {
            $scope.TopDevelopers = $.parseJSON(response.data.ActionResult.result[0]);

        });
    }
    $scope.GetTopDevProjects = function () {
        var FeedChannelID = this.x.developer_feedchannelid;
        filterparameter = [];
        parameter1 = [];
        parameter2 = [];
        if (FeedChannelID) {
            Pushfiltervalues(31, FeedChannelID, '');
            Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "2");
            $scope.TopDevProjects("1", "", "", "0");
        }

    }
    $scope.TopDevProjects = function (pageno, sort, Mode, OldSearchID) {
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/OH_get_search_project_List?pageno=" + pageno + "&sort=" + sort + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            $scope.TopDev_Proj = $.parseJSON(response.data.ActionResult.result[0]).table;
        });
    }
    $scope.LastSearches = function (SearchID, FeedChannelID, SearchForID) {
        $http.get("/workplace/OH_Get_Search_Details?SearchID=" + SearchID + "&FeedChannelID=" + FeedChannelID + "&SearchForID=" + SearchForID).then(function mySuccess(response) {
            if (SearchID == "0") {
                var obj = $.parseJSON(response.data.ActionResult.result[0]);
                $scope.SearchID_Detail = obj.table;
            }
        });
    }
    $scope.Welcome_Search = 0;
    $scope.WelcomePageType = "Buy";
    $scope.HomesType = function (Type) {
        $scope.WelcomePageType = Type;
        $scope.Welcome_Search = 1;
        if (Type == "Buy") {
            $("#AddMoreLocalities_page").modal("open");
            $scope.GetLocality();
        }
        else if (Type == "Projects") {
        }
        else if (Type == "Rent") {
            $("#AddMoreLocalities_page").modal("open");
            $scope.GetOwnerRent();
        }
    }

    $scope.SearchAllListing = function (SearchID) {
        if (SearchID) {
            $scope.OH_get_search_sale_List("1", "", "4", "SearchAgain", SearchID);
        }
        else {
                $scope.OH_get_search_sale_List("1", "", "4", "", "0")
        }
    }
    $scope.GetOwnerRent = function () {
        filterparameter = [];
        parameter1 = [];
        parameter2 = [];
        var listingby = "3";//Owner
        Pushfiltervalues(33, listingby, "");
        Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "3");
        $scope.OwnerRentProp("1", "","4", "", "0", "Recent");
    }
    $scope.OwnerRentProp = function (pageno, sort, ListingStatusID, Mode, OldSearchID,Type) {
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/Show_rent_Listing?pageno=" + pageno + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (pageno == "1") {
                $scope.OwnerRentAll = $.parseJSON(response.data.ActionResult.result[0]);
                $scope.OwnerRent = $.parseJSON(response.data.ActionResult.result[0]).table;
                $scope.OwnerRent.Search_ID = $.parseJSON(response.data.ActionResult.result[1]);
                $scope.OwnerRent.pageno = $.parseJSON(response.data.ActionResult.result[2]);
                $.each($scope.OwnerRent, function (i) {
                    $scope.OwnerRent[i]._Feed_Like_Reactions = $scope.GetAllReactions($scope.OwnerRent[i].feedid, "0");
                });
            }
                if (Type == "Recent") {
                    filterparameter = [];
                    parameter1 = [];
                    parameter2 = [];
                    var CityID = $scope.FilterCityID;
                    if (CityID) {
                        Pushfiltervalues(1, CityID, '');
                    }
                    var FromDateTime = GetWeekAgoDateTime();
                    var ToDateTime = SaerchGetTodayDateTime();
                    Pushfiltervalues(45, FromDateTime, ToDateTime);
                    Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "3");
                    $scope.RecentRentProp("1", "","4", "", "0", "Furnished");
                }
        });
    }
    $scope.RecentRentProp = function (pageno, sort, ListingStatusID, Mode, OldSearchID, Type) {
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/Show_rent_Listing?pageno=" + pageno + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (pageno == "1") {
                $scope.RecentRentAll = $.parseJSON(response.data.ActionResult.result[0]);
                $scope.RecentRent = $.parseJSON(response.data.ActionResult.result[0]).table;
                $scope.RecentRent.Search_ID = $.parseJSON(response.data.ActionResult.result[1]);
                $scope.RecentRent.pageno = $.parseJSON(response.data.ActionResult.result[2]);
                $.each($scope.RecentRent, function (i) {
                    $scope.RecentRent[i]._Feed_Like_Reactions = $scope.GetAllReactions($scope.RecentRent[i].feedid, "0");
                });
            }
            if (Type == "Furnished") {
                filterparameter = [];
                parameter1 = [];
                parameter2 = [];
                var FurnishedType = "1";
                Pushfiltervalues(48, FurnishedType, '');
                Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "3");
                $scope.FurnishedRentProp("1", "", "4", "", "0");
            }
        });
    }
    $scope.FurnishedRentProp = function (pageno, sort, ListingStatusID, Mode, OldSearchID) {
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/Show_rent_Listing?pageno=" + pageno + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (pageno == "1") {
                $scope.FurnishRentAll = $.parseJSON(response.data.ActionResult.result[0]);
                $scope.FurnishRent = $.parseJSON(response.data.ActionResult.result[0]).table;
                $scope.FurnishRent.Search_ID = $.parseJSON(response.data.ActionResult.result[1]);
                $scope.FurnishRent.pageno = $.parseJSON(response.data.ActionResult.result[2]);
                $.each($scope.FurnishRent, function (i) {
                    $scope.FurnishRent[i]._Feed_Like_Reactions = $scope.GetAllReactions($scope.FurnishRent[i].feedid, "0");
                });
            }
        });
    }
    //Homes Welcome Page End

    $scope.MakeContact = function () {
        var Data = this.x;
        $scope.SL_Obj = Data;
        $scope.SL_PID = Data.propertyid;
        filterparameter = [];
        parameter1 = [];
        parameter2 = [];
        var LocalityID = Data.localityid;
        var ProjectSubTypeID = Data.propertysubtypeid;
        if (LocalityID) {
            Pushfiltervalues(3, LocalityID, '');
        }
        if (ProjectSubTypeID) {
            Pushfiltervalues(14, ProjectSubTypeID, '');
        }
        Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "2");
        $scope.Similar_sale_List("1", "", "4", "", "0");
    }
    $scope.Similar_sale_List = function (pageno, sort, ListingStatusID, Mode, OldSearchID) {
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/OH_get_search_sale_List?pageno=" + pageno + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (pageno == "1") {
                $scope.Similar_ListingAll = $.parseJSON(response.data.ActionResult.result[0]).table;
                $scope.Similar_Listing = $.parseJSON(response.data.ActionResult.result[0]).table;
                $scope.Similar_Listing.Search_ID = $.parseJSON(response.data.ActionResult.result[1]);
                $scope.Similar_Listing.pageno = $.parseJSON(response.data.ActionResult.result[2]);

                $.each($scope.Similar_Listing, function (i) {
                    $scope.Similar_Listing[i]._Feed_Like_Reactions = $scope.GetAllReactions($scope.Similar_Listing[i].feedid, "0");
                });
            }
            else {
                var obj = $.parseJSON(response.data.ActionResult.result[0]);
                if (obj.table.length > 0) {
                    $scope.Similar_Listing = $scope.Similar_Listing.concat(obj.table);
                    $scope.Similar_Listing.Search_ID = $.parseJSON(response.data.ActionResult.result[1]);
                    $scope.Similar_Listing.pageno = $.parseJSON(response.data.ActionResult.result[2]);
                }
                $.each(obj.table, function (i) {
                    var index = $scope.Similar_Listing.findIndex(x => x.feedid == obj.table[i].feedid);
                    $scope.Similar_Listing[index]._Feed_Like_Reactions = $scope.GetAllReactions(obj.table[i].feedid, "0");
                });
            }
            setTimeout(function () {
                dom_pxvalue();
            }, 500);
            $("body").removeClass("bottomloader");
        });
    }
    $scope.MakeContactProj = function (ProjectID) {
        var Data = this.x;
        $scope.SLP_Obj = Data;
        $scope.SLP_ProjectID = ProjectID;
        filterparameter = [];
        parameter1 = [];
        parameter2 = [];
        var LocalityID = Data.locality_id;
        if (LocalityID != "" && LocalityID != undefined) {
            Pushfiltervalues(3, LocalityID, '');
        }
        Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "1");
        $scope.SimilarProjects("1", "", "", "0");
    }
    $scope.SimilarProjects = function (pageno, sort, Mode, OldSearchID) {
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/OH_get_search_project_List?pageno=" + pageno + "&sort=" + sort + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (pageno == "1") {
                $scope.Similar_Proj = $.parseJSON(response.data.ActionResult.result[0]).table;
                $scope.Similar.Search_ID = response.data.Search_ID;
                $scope.Similar.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
        });
    }
    $scope.MakeContactRent = function (ProjectID) {
        var Data = this.x;
        $scope.SLR_Obj = Data;
        filterparameter = [];
        parameter1 = [];
        parameter2 = [];
        var LocalityID = Data.locality_id;
        if (LocalityID != "" && LocalityID != undefined) {
            Pushfiltervalues(3, LocalityID, '');
        }
        Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "1");
        $scope.SimilarProjects("1", "", "", "0");
    }
});