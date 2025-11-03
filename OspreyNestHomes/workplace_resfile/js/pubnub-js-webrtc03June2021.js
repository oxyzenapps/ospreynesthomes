var turnToken = {
    urls: ["stun:stun.l.google.com:19302"]
}
var MyVideoStream;
var PeerMyVideoStream;
var MyRole = "";
var SubscriberIndex = "";
var UrlFeedID = urlPubnubParam("FeedID");
var ObjectID = urlPubnubParam("ObjectID");
var MyRelayUUID = "";
var ConnectedRemoteVideo = "";
var offersent = 0;
var addTrackCount = 0;
function Get_Feed_FileObjectPathJson(FeedID, ObjectID, ActivityID, FeedObjectTypeID) {
    var result = "";
    $.ajax({
        type: "GET",
        url: "/workplace/Get_Feed_FileObjectPathJson",
        data: { FeedID: FeedID, ObjectID: ObjectID, ActivityID: ActivityID, FeedObjectTypeID: FeedObjectTypeID },
        async: false,
        success: function (response) {
            result = response;
        }
    });
    return result;
}
function GetLiveComments(FeedID, ReplyToCommentID, CommentCount, ObjectID, CommentID) {
    $.ajax({
        type: "GET",
        url: "/workplace/GetLiveComments",
        data: {
            FeedID: FeedID, ReplyToCommentID: ReplyToCommentID,
            CommentCount: CommentCount, ObjectID: ObjectID
            , CommentID: CommentID
        },
        async: false,
        success: function (response) {
            //response = $compile(response)($scope);
            if (ReplyToCommentID == "0") {
                $("#LiveComments").append(response);
            }
            else {
                $("#LiveCommentsReplies_" + ReplyToCommentID).append(response);
            }
        }
    })
}
function renderMessage(message) {
    var FromUUID = message.publisher;
    var UserDetail = GetUserName(FromUUID);

    var Username = UserDetail.full_name;
    var UserPic = UserDetail.Profile_Pic;

    var UserContactID = UserDetail.ContactID;
    var Message = message.message.text;
    CreateMessages(UserPic, Username, UserContactID, Message, FromUUID);
    if (urlPubnubParam("Signal").indexOf("LCV") == -1 && urlPubnubParam("Signal").indexOf("LCA") == -1 && urlParam("Signal").indexOf("LiveStreaming") == -1) {

        if (!$("#floatmessages").hasClass("open")) {
            $("#floatmessages").modal("open");
        }
    }
}
function CreateMessages(UserPic, Username, UserContactID, Message, FromUUID) {
    if (Message != undefined && Message != "") {
        var messagetext = Message.split("!");
        if ((messagetext[0] == "reaction" || messagetext[0] == "reply") || messagetext[1] != "0") {
            if (messagetext[1] != "0") {
                if (messagetext[0] == "reaction") {
                    if ($(".commentreactions[CommentID='" + messagetext[1] + "']").find("img[UserContactID='" + UserContactID + "']").length > 0) {
                        $(".commentreactions[CommentID='" + messagetext[1] + "']").find("img[UserContactID='" + UserContactID + "']").remove();
                        $(".commentreactions[CommentID='" + messagetext[1] + "']").append("<img src='" + messagetext[2] + "' UserContactID='" + UserContactID + "' class='vam white'>");

                        $(".commentreactionscount[CommentID='" + messagetext[1] + "']").html($(".commentreactions[CommentID='" + messagetext[1] + "']").find("img").length);
                    }
                    else {
                        $(".commentreactions[CommentID='" + messagetext[1] + "']").append("<img src='" + messagetext[2] + "' UserContactID='" + UserContactID + "' class='vam white'>");

                        $(".commentreactionscount[CommentID='" + messagetext[1] + "']").html($(".commentreactions[CommentID='" + messagetext[1] + "']").find("img").length);
                    }
                }
                else if (messagetext[0] == "reply") {
                    GetLiveComments(UrlFeedID, messagetext[3], "0", "0", messagetext[2]);
            //        $("#LiveCommentsReply").append("<div class='d-flex-inline wfc   paddinglr5px  brds5px mb8px upwardeffect' CommentID='" + messagetext[2] + "'>" +
            //   " <img src='" + UserPic + "'  alt_fristleter='" + Username.trim().substring(0, 1) + "' height='30' width='30' class='circle coversize mr10px white mt5'>" +
            //        " <div class='fg1'>" +
            //       " <div class='d-flex'>" +
            //           " <a href='#!' class='fg1 black-text roboto    grey lighten-4 padding10px brds20px waves-effect waves-light'>" +
            //               " <div class='d-flex alignv'>" +
            //                   " <div class='bold f15px text_ellipse1lines '>" + Username.trim() + " </div>" +
            //        "<span class='withdot_before f14px grey-text text-darken-1 '></span>" +
            //               " </div>" +
            //              "  <div class='f14px  grey-text text-darken-1  bold3'>" + messagetext[1] + "</div>" +

            //            "</a>" +
            //           " <div class='align_s_end d-flex align_end withinstance'>" +
            //               " <span class='imgellupse sm d-flex-im commentreactions' CommentID='" + messagetext[2] + "'>" +



            //               " </span>" +
            //               " <span class='grey-text ml2px commentreactionscount' CommentID='" + messagetext[2] + "'>" +

            //                "</span>" +
            //           " </div>" +
            //       " </div>" +
            //      "  <div class='d-flex alignv  ml10px'>" +
            //           " <a href='#!' class='grey-text bold mr10px f15px paddinglr5px emojibox' CommentID='" + messagetext[2] + "' reaction='no_reaction'>" +
            //               " <div class='cr_toggle d-inline'>" +
            //                   " <input type='checkbox' class='cr_input reactioninput'>" +
            //                   " <div class='cr_default likeDescription' CommentID='" + messagetext[2] + "'>Like</div>" +
            //                   " <div class='cr_active d-flex alignv' CommentID='" + messagetext[2] + "'> <div class='reaction_text'></div> </div>" +
            //               " </div>" +
            //           " </a>" +
            //           " <a href='#comment_reply' CommentID='" + messagetext[2] + "' userName='" + Username + "' class='grey-text bold mr10px f15px    mr10px   paddinglr5px ReplyOnComment' nearfocus_class='replycommenting'>Reply</a>" +

            //        "</div>" +

            //    "</div>" +
            //"</div>");

                }
                else if (messagetext[0] != "reply") {
                    if ($("[message_pop]").hasClass("hide")) {
                        $("[message_pop]").removeClass("hide");

                    }
                    
                    if ($('.show-on-small').css('display') == 'block') {
                        $("[message_pop]").addClass($("[message_pop]").attr("tgneartarget_item"));
                        $("[message_pop]").removeClass("darkth_ele");
                        $("[message_pop]").find("[tgneartarget_item]").addClass($("[message_pop]").find("[tgneartarget_item]").attr("tgneartarget_item"));
                    }
                  
                    var CommentID = "0";
                    if (messagetext[0] == "GIF" || messagetext[0] == "Image" || messagetext[0] == "Video" || messagetext[0] == "Audio") {
                        CommentID = messagetext[3];
                        
                       // AppendImageMessage(UserPic, Username, UserContactID, messagetext[1], FromUUID, messagetext[3], messagetext[2], messagetext[0]);
                    }
                    else {
                        CommentID = messagetext[1];
                        //AppendTextMessage(UserPic, Username, UserContactID, messagetext[0], FromUUID, messagetext[1]);
                    }
                    GetLiveComments(UrlFeedID, "0", "0", "0", CommentID);

                //    $("#LiveComments").append("<div class='d-flex-inline wfc   paddinglr5px  brds5px mb8px upwardeffect' tg_on_off CommentID='" + messagetext[1] + "'>" +
                // "           <img src='" + UserPic + "' alt_fristleter='" + Username.trim().substring(0, 1) + "' height='40' width='40' class='circle coversize mr10px white mt5'>" +
                //"<div class='fg1'>" +
                //                "<div class='d-flex'>" +
                //                    "<a href='#!' class='fg1 white-text roboto bg_ultra_tran_white padding10px brds20px waves-effect waves-light tg_on_off'>" +
                //                        "<div class='d-flex alignv'>" +
                //                        "    <div class='bold_ex f17px text_ellipse1lines '>" + Username + " </div>" +
                //                       "     <span class='withdot_before f16px'>0:09</span>" +
                //                      "  </div>" +
                //                     "   <div class='f16px  text-darken-1  bold3'>" + messagetext[0] + "</div>" +

                //                    "</a>" +
                //                    "<div class='align_s_end d-flex align_end withinstance'>" +
                //                      "  <span class='imgellupse sm d-flex-im commentreactions' CommentID='" + messagetext[1] + "'>" +
                //                   "     </span>" +
                //                  "      <span class='white-text ml2px commentreactionscount' CommentID='" + messagetext[1] + "'></span>" +
                //                 "   </div>" +
                //                "</div>" +
                //                "<div class='off_switch'>" +
                //                    "<div class='d-flex alignv  ml10px'>" +
                //                        "<a href='#!' class='white-text bold_ex mr10px f17px paddinglr5px emojibox' CommentID='" + messagetext[1] + "' reaction='no_reaction'>" +
                //                        "    <div class='cr_toggle d-inline'>" +
                //                       "         <input type='checkbox' class='cr_input reactioninput'>" +
                //                      "          <div class='cr_default likeDescription' CommentID='" + messagetext[1] + "'>  Like   </div>" +
                //                     "           <div class='cr_active d-flex alignv'> <div class='reaction_text'></div>  </div>" +
                //                    "        </div>" +
                //                   "     </a>" +
                //                  "      <a href='#comment_reply' CommentID='" + messagetext[1] + "' userName='" + Username + "' class='modal-trigger white-text bold_ex mr10px f17px paddinglr5px ReplyOnComment'>Reply</a>" +
                //                 "   </div>" +
                //                "</div>" +
                //        "    </div>" +
                //        "</div>");
                    goto_bottom("LiveComments");
                }

            }
            else if (messagetext[4] != "0") {
                if (messagetext[0] == "reaction") {

                    var _this1 = $(".like_live_post[LikeIcon='" + messagetext[2] + "']");
                    if (FromUUID != urlPubnubParam("MyFeedChannelID")) {
                        if ($('.show-on-small').css('display') == 'block') {
                            $("[message_pop]").addClass($("[message_pop]").attr("tgneartarget_item"));
                            $("[message_pop]").removeClass("darkth_ele");
                            $("[message_pop]").find("[tgneartarget_item]").addClass($("[message_pop]").find("[tgneartarget_item]").attr("tgneartarget_item"));
                        }
                        flyingimg(_this1, messagetext[2])
                    }
                    //else {
                    //    FloatingReactionOnLive(_this1, UserPic);
                    //}

                }
            }
        }

        else {
            $("#floatmessages").modal("open");
            $("#AllLiveMessages").append(' <div class="d-flex-inline wfc  alignv paddinglr5px bg_tran_white brds5px mb8px upwardeffect">' +
                        '<img src="' + UserPic + '" alt_fristleter="' + Username.trim().substring(0, 1) + '" height="30" width="30" class="circle coversize mr8px white border1pxfff">' +
                        '<div class="fg1 c_black lineheight17px">' +
                            '<div class="bold_ex f13px text_ellipse1lines">' + Username.trim() + '</div>' +
                            '<div class="f12px black-text text-darken-1 text_ellipse1lines bold3">' + Message + '</div>' +
                        '</div>' +
                    '</div>');
            goto_bottom("AllLiveMessages");
        }


    }

}

function AppendImageMessage(UserPic, Username, UserContactID, Message, FromUUID, CommentID, ImageLink,Type) {
    var ImageClass = 'mr10px';
    
    var MessageClass = "brdstl_none";
    var ReactionClass = "";
    var AlignClass = '';
    var MyFeedChannelID=urlPubnubParam("MyFeedChannelID");
    if (FromUUID == MyFeedChannelID) {
        MessageClass = "brdstr_none";
        ReactionClass = "just_fend";
        AlignClass = 'right-align';
        ImageClass = 'ml10px';
    }
    var FeedObjectTypeID = "5";
    if (Type == "Video") {
        FeedObjectTypeID = "6";
    }
    else if (Type == "Audio") {
        FeedObjectTypeID = "13";
    }
    var Files = Get_Feed_FileObjectPathJson(UrlFeedID, "0", "0", FeedObjectTypeID);
    var VideoLink = "";
    var AudioLink = "";
    var index = Files.findIndex(x=>x.CommentID == CommentID);
    var PDuration = "";
    if (FeedObjectTypeID == "6") {
        
        if (index > 0) {
            ImageLink = Files[index].VideoImagePath;
            VideoLink = Files[index].FeedObjectFilePath;
            PDuration = Files[index].PDuration;
        }
        
    }
    else if (FeedObjectTypeID == "13") {
        if (index > 0) {
            AudioLink = Files[index].FeedObjectFilePath;
            PDuration = Files[index].PDuration;
        }
    }
    var ImageHtml = '<img src="' + UserPic + '" class="box40px mw40px circle ' + ImageClass + '" title="' + Username + '">';
    var ReactionsHtml = '<span class="mw40px d-flex ' + ReactionClass + ' flex align_s_end"><span class="imgellupse sm commentreactions" CommentID="' + CommentID + '"></span></span>';
    var MessageHtml = '<div class="mt10">' +
                                                        '<div class="bg_tran_white_light hoverable padding10px brds20px ' + MessageClass + '  shadow_text_black_dark">' +
                                                            '<img src="' + ImageLink + '" class="w100 mxwidth300px coversize materialboxed mb10px">' +
                                                            '<div class="shadow_text_black_dark">' +
                                                                 Message +
                                                            '</div>' +

                                                        '</div>' +
                                                        '<div class="hovershow d-none">' +
                                                            '<div class="d-flex userselect_none alignv bold4 padding5px ">' +
                                                                '<a href="#!" class="fc_inherit mr10px">Now </a>' +
                                                               ' <a href="#!" class="emojibox mr10px fc_inherit" reaction="no_reaction">' +
                                                                   ' <div class="cr_toggle d-inline">' +
                                                                      '  <input type="checkbox" class="cr_input reactioninput likeDescription" CommentID="' + CommentID + '">' +
                                                                        '<div class="cr_default">' +
                                                                           ' <div class="point-flex">' +
                                                                              '  <div class="likeDescription" CommentID="' + CommentID + '">Like</div>' +
                                                                           ' </div>' +
                                                                      '  </div>' +
                                                                       ' <div class="cr_active d-flex alignv">' +
                                                                           ' <div class="point-flex">' +
                                                                              '  <div class="reaction_text"></div>' +
                                                                           ' </div>' +
                                                                        '</div>' +
                                                                   ' </div>' +
                                                              '  </a>' +
                                                              '  <a href="#!" class="fc_inherit mr10px ReplyOnComment" userpic="' + UserPic + '" CommentID="' + CommentID + '" userName="' + Username + '">Reply</a>' +
                                                           ' </div>' +
                                                        '</div>' +
                                                    '</div>';

    if (Type == "Video") {
        MessageHtml='<div class="mt10">' +
                       '<div class="bg_tran_white_light hoverable padding10px brds20px brdstl_none  shadow_text_black_dark">' +
                         '<div class="w100 mxwidth300px">' +
                         ' <div class="" videoselfposter="' + ImageLink + '" video_reciever_self="' + VideoLink + '">' +
                            ' <img src="' + ImageLink + '" class="wh100 videoposter">' +
                              ' <a class="videoselfplayerplay cursor-pointer z14  d-block absolute topleft0px wh100" tgClass="hide">   </a>' +
                                ' <a class="videoselfclick_request cursor-pointer z1  d-block absolute topleft0px wh100"></a>' +
                                  '  <div class="absolute z12 videoselfloader d-none topleft0px wh100">' +
                                      '<div class="point-flex wh100">' +
                                        ' <div class="rippleloader"><div></div><div></div></div>' +
                                          ' </div>' +
                                              ' </div>' +
                                                   '<div class="videoself_controlsbox z4 absolute w100 bottomleft0px hovershow-im">' +
                                                        ' <div class="d-flex  alignv padding5px  bg_trns_b_t white-text bold4">' +
                                                             ' <div class="cr_toggle white-text box35px mw35px circle point-flex waves-effect waves-light">' +
                                                               ' <input type="checkbox" class="cr_input videpself_playcontrol"><div class="cr_default"><i class="material-icons vam">play_circle_outline</i></div><div class="cr_active"><i class="material-icons vam">pause_circle_outline</i></div>' +
                                                              ' </div>' +
                                                              ' <div class="fg1"></div>' +
                                                               '  <span class="ml2px videoself_currenttime mr5px">00:00</span> ' +
                                                                            
                                                                  '<span class="mr2px videoself_durationtime ml5px">' + PDuration + '</span>' +
                                                                  ' <div class="cr_toggle white-text box35px mw35px circle point-flex waves-effect ml5px waves-light"><input type="checkbox" class="cr_input videoself_mutecontrol"><div class="cr_default"><i class="material-icons vam">volume_off</i></div><div class="cr_active"><i class="material-icons vam">volume_up</i></div></div>' +


                                                         ' </div>' +
                                                  ' </div>' +
                                                 ' </div>' +

                                              '</div>' +
                                               '<div class="shadow_text_black_dark">' +
                                                            Message +
                                                 ' </div>' +

                                             ' </div>' +
                                          ' <div class="hovershow d-none">' +
                                                '<div class="d-flex userselect_none alignv bold4 padding5px ">' +
                                                    ' <a href="#!" class="fc_inherit mr10px">Now </a>' +
                                                        ' <a href="#!" class="emojibox mr10px fc_inherit" reaction="no_reaction">' +
                                                            '<div class="cr_toggle d-inline">' +
                                                               ' <input type="checkbox" class="cr_input reactioninput likeDescription" CommentID="' + CommentID + '">' +
                                                                ' <div class="cr_default">' +
                                                                     '  <div class="point-flex">' +
                                                                             '   <div class="likeDescription" CommentID="' + CommentID + '">Like</div>' +
                                                                            '</div>' +
                                                                        '</div>' +
                                                                       ' <div class="cr_active d-flex alignv">' +
                                                                        '    <div class="point-flex">' +
                                                                           '     <div class="reaction_text"></div>' +
                                                                          '  </div>' +
                                                                       ' </div>' +
                                                                    '</div>' +
                                                              '  </a>' +
                                                               ' <a href="#!" class="fc_inherit mr10px ReplyOnComment" CommentID="' + CommentID + '" userpic="' + UserPic + '" userName="' + Username + '">Reply</a>' +
                                                           ' </div>' +
                                                       ' </div>' +
                                                    '</div>';
    }
    else if (Type == "Audio") {
        var FileName = AudioLink.split('/');
        FileName = FileName[FileName.length - 1];
        MessageHtml=' <div class="mt10">'+
                         '<div class="bg_tran_white_light hoverable padding10px brds20px brdstr_none  shadow_text_black_dark">' +
                                                           ' <a class="d-flex alignv relative overflow_hidden mb10px fg1 bg_tran_white_light brds30px padding5px fc_inherit" audio_reciever_self="' + AudioLink + '">' +
                                                                '<div class="brds5px overflow-hidden mw50px">'+
                                                                    '<div class="relative">'+
                                                                        '<img src="/workplace_resfile/images/mp3_play_img.gif" height="50" width="50" class="brds5px mw50px vam coversize">'+
                                                                        '<div class="c_white absolute topleft0px wh100 point-flex">'+
                                                                           ' <i class="fa fa-play vam songmode_icon"></i>'+

                                                                        '</div>'+
                                                                   ' </div>'+
                                                                    '<div class="timeline_bar_self_play widthStyle  topleft0px"></div>'+
                                                                '</div>'+
                                                               ' <div class="fg1 ml10px">'+
                                                                '    <div class="f15px text_ellipse1lines shadow_text_black_dark">' + FileName + '</div>' +

                                                               ' </div>'+
                                                           ' </a>'+

                                                           ' <div class="shadow_text_black_dark">'+ Message +'</div>'+

                                                        '</div>'+
                                                        '<div class="hovershow d-none">'+
                                                           ' <div class="d-flex userselect_none alignv bold4 padding5px ">'+
                                                             '   <a href="#!" class="fc_inherit mr10px">Now </a>'+
                                                              '  <a href="#!" class="emojibox mr10px fc_inherit" reaction="no_reaction">'+
                                                                    '<div class="cr_toggle d-inline">'+
                                                                        '<input type="checkbox" class="cr_input reactioninput likeDescription" CommentID="' + CommentID + '">' +
                                                                       ' <div class="cr_default">'+
                                                                            '<div class="point-flex">'+
                                                                                '<div class="likeDescription" CommentID="' + CommentID + '">Like</div>' +
                                                                            '</div>'+
                                                                       ' </div>'+
                                                                        '<div class="cr_active d-flex alignv">'+
                                                                           ' <div class="point-flex">'+
                                                                               ' <div class="reaction_text"></div>'+
                                                                           ' </div>'+
                                                                        '</div>'+
                                                                    '</div>'+
                                                               ' </a>'+
                                                                '<a href="#!" class="fc_inherit mr10px ReplyOnComment" CommentID="' + CommentID + '" userpic="' + UserPic + '" userName="' + Username + '">Reply</a>' +
                                                            '</div>'+
                                                        '</div>'+
                                                    '</div>';
    }
    AppendFinalMessage(AlignClass, ImageHtml, MessageHtml, ReactionsHtml, FromUUID, MyFeedChannelID);
    if (Type == "Video") {
        setTimeout(function () {
            videoSelfplay($("[video_reciever_self]:not(.waiting)"), 0);
            
            }, 1000);
    }
    
}

function AppendFinalMessage(AlignClass, ImageHtml, MessageHtml, ReactionsHtml, FromUUID, MyFeedChannelID) {
    if (FromUUID == MyFeedChannelID) {
        $("#LiveComments").append('<div class="mb20px hoveronoff touch ' + AlignClass + '">' +
                                                '<div class="d-flex-inline fc_inherit ">' +
                                                    ReactionsHtml +
                                                   MessageHtml +
                                                   ImageHtml +
                                                '</div>' +
                                           ' </div>');
    }
    else {
        $("#LiveComments").append('<div class="mb20px hoveronoff touch ' + AlignClass + '">' +
                                                '<div class="d-flex-inline fc_inherit ">' +
                                                     ImageHtml +
                                                   MessageHtml +
                                                   ReactionsHtml +
                                                '</div>' +
                                           ' </div>');
    }
}

function AppendTextMessage(UserPic, Username, UserContactID, Message, FromUUID, CommentID) {
    var ImageClass = 'mr10px';
    
    var MessageClass = "brdstl_none";
    var ReactionClass = "";
    var AlignClass = '';
    var MyFeedChannelID = urlPubnubParam("MyFeedChannelID");
    if (FromUUID == MyFeedChannelID) {
        MessageClass = "brdstr_none";
        ReactionClass = "just_fend";
        AlignClass = 'right-align';
        ImageClass = 'ml10px';
    }
    var ImageHtml = '<img src="' + UserPic + '" class="box40px mw40px circle ' + ImageClass + '" title="' + Username + '">';
    var ReactionsHtml = '<span class="mw40px d-flex ' + ReactionClass + ' flex align_s_end"><span class="imgellupse sm commentreactions" CommentID="' + CommentID + '"></span></span>';
    var MessageHtml = '<div class="mt10">' +
                                         '<div class="bg_tran_white_light hoverable padding10px brds20px ' + MessageClass + '  shadow_text_black_dark">' + Message + '</div>' +
                                            '<div class="hovershow d-none">' +
                                               '<div class="d-flex userselect_none alignv bold4 padding5px ">' +
                                                  '<a href="#!" class="fc_inherit mr10px">Now </a>' +
                                                  '<a href="#!" class="emojibox mr10px fc_inherit" reaction="no_reaction">' +
                                                    '<div class="cr_toggle d-inline">' +
                                                       '<input type="checkbox" class="cr_input reactioninput likeDescription" CommentID="' + CommentID + '">' +
                                                          '<div class="cr_default">' +
                                                             '<div class="point-flex">' +
                                                                '<div class="likeDescription" CommentID="' + CommentID + '">Like</div>' +
                                                             '</div>' +
                                                          '</div>' +
                                                          '<div class="cr_active d-flex alignv">' +
                                                             '<div class="point-flex">' +
                                                               '<div class="reaction_text"></div>' +
                                                             '</div>' +
                                                          '</div>' +
                                                    '</div>' +
                                                   '</a>' +
                                                   '<a href="#!" class="fc_inherit mr10px ReplyOnComment" CommentID="' + CommentID + '" userpic="' + UserPic + '" userName="' + Username + '">Reply</a>' +
                                             '</div>' +
                                           '</div>' +
                                          '</div>';

   
    AppendFinalMessage(AlignClass, ImageHtml, MessageHtml, ReactionsHtml, FromUUID, MyFeedChannelID);
}

function FloatingReactionOnLive(_this1, flyflipimg) {
    var random_flybox_number = "flybox_" + Math.random();
    var flybottom = Math.floor(Math.random() * 30) + 29
    var flyright = Math.floor(Math.random() * 5) + 4

    _this1.attr("flyerpicker", random_flybox_number)
    _this1.append(' <div class="flybox" idclass="' + random_flybox_number + '" style="bottom:' + flybottom + '%;right:' + flyright + '%">' +
                                '<div class="flexcontent">' +
                                '<img src="../workplace_resfile/images/userphotoicon.jpg" class="blast_flyboximg">' +
                                '<div class="blast_box">' +
                                    '<span class="blast_lines"></span>' +
                                    '<span class="blast_lines"></span>' +
                                    '<span class="blast_lines inhence_color"></span>' +
                                    '<span class="blast_lines inhence_color"></span>' +
                                    '<span class="blast_lines inhence_color"></span>' +
                                    '<span class="blast_lines inhence_color"></span>' +
                                    '<span class="blast_lines"></span>' +
                                    '<span class="blast_lines"></span>' +
                                '</div>' +
                            '</div>' +
                        '</div>');
    var uniboxid = _this1.attr("flyerpicker");

    //var flyflipimg = _this1.closest("[flybox_flipimg]").attr("flybox_flipimg");
    var flyimagsrc = _this1.find(".flyingme").attr("src");
    var inhence_color = _this1.attr("inhence_color");
    $('[idclass="' + uniboxid + '"').find(".blast_flyboximg").attr("src", flyflipimg);
    $this = _this1;
    setTimeout(function () {
        $('[idclass="' + uniboxid + '"').find(".inhence_color").addClass(inhence_color)
        $('[idclass="' + uniboxid + '"').addClass("blast_active");

    }, 400);
    setTimeout(function () {
        $('[idclass="' + uniboxid + '"').find(".blast_flyboximg").css({ "transform": "rotateY(360deg)" })
        $('[idclass="' + uniboxid + '"').find(".blast_flyboximg").attr("src", flyimagsrc);
    }, 1000);
    setTimeout(function () {
        $('[idclass="' + uniboxid + '"').addClass("blast_moves")

    }, 1100);
    setTimeout(function () {
        $('[idclass="' + uniboxid + '"').remove();

    }, 5500);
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
function GetFeedDetail(FeedID) {
    var Result = "";
    var Message = GetUserName(urlPubnubParam("MyFeedChannelID"));
    var ContactID = Message.ContactID;
    $.ajax({
        type: "GET",
        url: "/workplace/GetAllFeedsDetailsForJson?SearchID=0&WebsiteID=9&LoginContactID=" + ContactID + "&EntityTypeID=&EntityID=&FeedChannelID=0&ContactID=&FeedBy=&PageNo=1&FeedID=" + FeedID + "&SearchString=&ParticipantTypeID=0&ObjectTypeID=0&Isposted=1&ExcludeContactID=&DateUpto=0",
        async: false,
        success: function (response) {
            if (response._AllFeeds.length > 0) {
                Result = response._AllFeeds[0];
            }

        }
    })
    return Result;

}
function DisconnectUser(UUID) {
    var index = ConnectedUsers.findIndex(x => x.UserUUID === UUID)
    if (index != -1) {

        var peerConnection = ConnectedUsers[index].peerConnection;
        if (peerConnection) {
            peerConnection.close();
            ConnectedUsers[index].Status = "Disconnected";
            // delete this.peerConnection;
        }
        if (peerConnection) {
            peerConnection.ontrack = null;
            peerConnection.onremovetrack = null;
            peerConnection.onremovestream = null;
            peerConnection.onicecandidate = null;
            peerConnection.oniceconnectionstatechange = null;
            peerConnection.onsignalingstatechange = null;
            peerConnection.onicegatheringstatechange = null;
            peerConnection.onnegotiationneeded = null;


            peerConnection.close();
            peerConnection = null;
        }

        ConnectedUsers.splice(index, 1);
        if (urlPubnubParam("Signal").indexOf("LCV") == -1 && urlPubnubParam("Signal").indexOf("LCA") == -1) {
            DesignVideoCall();
        }


    }
}


function DesignVideoCall() {
    $('.timer').addClass("d-none");
    $('.timer_count').removeClass("d-none");
    var addclass = "";
    if (ConnectedUsers.length > 0) {
        if (ConnectedUsers.length == 2) {
            addclass = "two-ele_res";
        }
        else if (ConnectedUsers.length == 3) {
            addclass = "three-ele_res";
        }
        else if (ConnectedUsers.length == 4) {
            addclass = "four-ele_res";
        }
        if (urlPubnubParam("Signal").indexOf("LCV") != -1 || urlPubnubParam("Signal").indexOf("LCA") != -1) {
            var index = ConnectedUsers.length - 1;
            //var index = ConnectedUsers.findIndex(x=>x.UserUUID == MyRelayUUID);
            if (MyRole == "Subscriber") {

                if (urlPubnubParam("Signal").indexOf("LCA") != -1) {
                    var userDetail = GetFeedDetail(UrlFeedID);
                    //$("#AllRemoteVideo").addClass("d-none");
                    //$("#AllRemoteVideo").prev().removeClass("d-none");
                    //$("#AllRemoteVideo").prev().attr("src", userDetail.FeedByContact_Img);
                    $("#Slidervideos").addClass("d-none");
                    $("#Slidervideos").prev().removeClass("d-none");
                    $("#Slidervideos").prev().attr("src", userDetail.FeedByContact_Img);
                }
                else {
                    $("#Slidervideos").prev().addClass("d-none");
                    //$("#AllRemoteVideo").prev().addClass("d-none");
                }
                $("#AllRemoteVideo").html("");
                if (index != -1) {
                    $("#AllRemoteVideo").removeAttr("class");
                    if (addclass == "") {
                        addclass = "responsive_section wh100";
                    }

                    $("#AllRemoteVideo").attr("class", addclass);
                    if (urlPubnubParam("Signal").indexOf("LCA") != -1) {
                        $("#Slidervideos").addClass("d-none");
                    }
                    else {
                        $("#Slidervideos").prev().addClass("d-none");
                    }
                    var remote_video = document.createElement('video');
                    var stream = ConnectedUsers[index].Stream;
                    var videoid = "remote-video";
                    //var videotracks = stream.getVideoTracks()[0];
                    //var audiotracks = stream.getAudioTracks()[0];
                    remote_video.setAttribute("class", "coversize wh100 floatmodal_withself floatmodal_expand black modal-trigger");
                    
                    remote_video.setAttribute("playsinline", "");
                    remote_video.setAttribute("autoplay", "");
                    remote_video.setAttribute("id", videoid);
                    console.log(stream.getTracks())
                    setSrcObject(stream, remote_video);
                    $("#AllRemoteVideo").append(remote_video);
                    var isPlaying = remote_video.currentTime > 0 && !remote_video.paused && !remote_video.ended
              && remote_video.readyState > 2;

                    if (!isPlaying) {
                        remote_video.addEventListener('load', function () {
                            remote_video.play();

                        }, 0);
                        //remote_video.play();
                    }


                }

            }
        }
        else if (urlPubnubParam("Signal").indexOf("!101.VCS") != -1 || urlPubnubParam("Signal").indexOf("!201.ACS") != -1) {
            $("#AllRemoteVideo").html("");
            $("#AllRemoteVideo").prev().addClass("d-none");
            $("#AddNewUser").modal("close");
            var iconclass = "fa fa-microphone";
            $("#myVideoRinger").addClass("d-none");
            $("#myVideoRinger").prev().removeClass("d-none");
            if (urlPubnubParam("Signal").indexOf("!101.VCS") != -1) {
                iconclass = "fa fa-video-camera";
                $("#myVideoRinger").removeClass("d-none");
                $("#myVideoRinger").prev().addClass("d-none");
            }
            $("#AllRemoteVideo").removeAttr("class");
            if (addclass == "") {
                addclass = "wh100";
            }
            $("#MinimizeFrame").addClass("d-none");

            $("#AllRemoteVideo").attr("class", addclass);
            if (ConnectedUsers.length > 0) {

                $("#Slidervideos").html("");
                var lastindex = "";
                $.each(ConnectedUsers, function (i) {

                    $("#grapevine_videocall").modal("open");
                    $("#grapevine_videocall_reciver").modal("close");
                    $("#grapevine_videocall_controller").modal("open");
                    $("#videocallring").modal("close");
                    if (i == 0 || i % 4 == 0) {
                        lastindex = i;
                        var carouselitem = '<div class="carousel-item" slider="' + i + '"><div class="responsive_section h100vh ' + addclass + '" id="AllRemoteVideo_' + i + '" ></div></div>';

                        $("#Slidervideos").append(carouselitem);

                    }
                    var remote_video = document.createElement('video');
                    var remote_image = document.createElement('img');

                    var stream = ConnectedUsers[i].Stream;

                    var username = ConnectedUsers[i].Username;
                    var UserUUID = ConnectedUsers[i].UserUUID;
                    var UserPic = ConnectedUsers[i].UserPic;
                    var videoid = "remote-video";
                    var imageid = "remote-image";
                    var divid = "videos_div";
                    if (i != 0) {
                        videoid = videoid + "" + i;
                        imageid = imageid + "" + i;
                        divid = divid + "" + i;
                    }

                    remote_image.setAttribute("src", UserPic);
                    remote_image.setAttribute("class", "coversize wh100 floatmodal_withself floatmodal_expand modal-trigger");
                    remote_image.setAttribute("data-target", "grapevine_videocall_controller");

                    remote_image.setAttribute("id", imageid);


                    var ElementDiv = '<div class="responsive_sec_ele relative w100" id="' + divid + '"></div>';

                    $("#Slidervideos").find("#AllRemoteVideo_" + lastindex).append(ElementDiv);
                    //$("#AllRemoteVideo").append(ElementDiv);

                    remote_video.setAttribute("class", "coversize wh100 floatmodal_withself floatmodal_expand black modal-trigger");
                    remote_video.setAttribute("data-target", "grapevine_videocall_controller");
                    remote_video.setAttribute("playsinline", "");
                    remote_video.setAttribute("autoplay", "");

                    //remote_video.setAttribute("poster", UserPic);
                    remote_video.setAttribute("id", videoid);
                    setSrcObject(stream, remote_video);
                    $("#" + divid).append(remote_video);
                    $("#" + divid).append(remote_image);

                    $("#" + divid).append('<span class="bottomright0px absolute text_ellipse1lines w100 white-text bold_ex  padding5px" UserUUID="' + UserUUID + '" for="shownameofuser">' +
                                   '<i class="' + iconclass + '"></i> ' + username +
                               '</span>');
                    var isPlaying = remote_video.currentTime > 0 && !remote_video.paused && !remote_video.ended
                && remote_video.readyState > 2;

                    if (!isPlaying) {
                        remote_video.play();

                    }
                    if (urlPubnubParam("Signal").indexOf("!201.ACS") != -1) {
                        $(remote_image).removeClass("d-none");
                        $(remote_video).addClass("d-none");
                        ConnectedRemoteVideo = remote_video;
                    }
                    else {
                        $(remote_image).addClass("d-none");
                        $(remote_video).removeClass("d-none");
                    }



                    //remote_video.play();

                });
                $('.carousel_fullwidth.carousel.carousel-slider').carousel({
                    fullWidth: true,
                    indicators: true,
                });
            }
        }

    }

}
function getDevices() {
    const devices = navigator.mediaDevices.enumerateDevices();
    const audioDevices = devices.filter(device => device.kind === 'audiooutput');
    remote_video.setSinkId(audioDevices[0].deviceId);
}
function initjoin(userpubnub, globalChannel) {
    var AdminUUID = "";
    if (MyRole == "") {
        MyRole = "Subscriber";
    }
    var Signal = urlPubnubParam("Signal");
    userpubnub.hereNow({
        channels: [globalChannel],
        includeUUIDs: true,
        includeState: true
    },
    (status, response) => {
        var CallToAlluser = response.channels[globalChannel].occupants;

        $.each(CallToAlluser, function (i) {
            if (CallToAlluser[i].uuid != userpubnub.getUUID() && CallToAlluser[i].state != undefined && CallToAlluser[i].state.Role == "Admin") {
                AdminUUID = CallToAlluser[i].uuid;
                if (Signal == "LCV") {
                    userpubnub.signal({
                        channel: globalChannel,
                        message: "#301.LCV." + userpubnub.getUUID(),
                    })
                }
                else {
                    userpubnub.signal({
                        channel: globalChannel,
                        message: "#401.LCA." + userpubnub.getUUID(),
                    })
                }

            }
        })

    });
}
function JoinRequest(userpubnub, UserUUID) {
    var globalChannel = 'grapevine-webrtc-' + UrlFeedID;
    var Signal = urlPubnubParam("Signal");
    if (SubscriberObjects.length == 0) {
        SubscriberIndex = index;
        SubscriberObjects.push({ UUID: UserUUID, RelayUUID: userpubnub.getUUID() });


        if (Signal == "LCV") {
            userpubnub.signal({
                channel: globalChannel,
                message: "#302.LVR." + userpubnub.getUUID() + "." + UserUUID,
            });
        }
        else {
            userpubnub.signal({
                channel: globalChannel,
                message: "#402.LAR." + userpubnub.getUUID() + "." + UserUUID,
            });
        }


    }
    else {
        var index = SubscriberObjects.findIndex(x => x.UUID === UserUUID)
        var RelayUUID = "";
        if (index == -1) {
            index = SubscriberObjects.length - 1;

            RelayUUID = SubscriberObjects[index].UUID;
            SubscriberObjects.push({ UUID: UserUUID, RelayUUID: RelayUUID });
        }
        else {
            RelayUUID = SubscriberObjects[index].RelayUUID;
            if (index > 0) {
                var index1 = SubscriberObjects.findIndex(x => x.UUID === RelayUUID)
                RelayUUID = SubscriberObjects[index1].RelayUUID
                SubscriberObjects[index].RelayUUID = RelayUUID
                SubscriberObjects.splice(index1, 1);
            }

        }


        if (Signal == "LCV") {
            userpubnub.signal({
                channel: globalChannel,
                message: "#302.LVR." + RelayUUID + "." + UserUUID,
            });
        }
        else {
            userpubnub.signal({
                channel: globalChannel,
                message: "#402.LAR." + RelayUUID + "." + UserUUID,
            });
        }

    }
}
var ConnectedUsers = [];
var SubscriberObjects = [];
(function () { function r(e, n, t) { function o(i, f) { if (!n[i]) { if (!e[i]) { var c = "function" == typeof require && require; if (!f && c) return c(i, !0); if (u) return u(i, !0); var a = new Error("Cannot find module '" + i + "'"); throw a.code = "MODULE_NOT_FOUND", a } var p = n[i] = { exports: {} }; e[i][0].call(p.exports, function (r) { var n = e[i][1][r]; return o(n || r) }, p, p.exports, r, e, n, t) } return n[i].exports } for (var u = "function" == typeof require && require, i = 0; i < t.length; i++) o(t[i]); return o } return r })()({
    1: [function (require, module, exports) {
        "use strict";

        function newUuid() {
            return ([1e7] + -1e3 + -4e3 + -8e3 + -1e11).replace(/[018]/g, function (c) {
                return (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16);
            });
        }

        function request(url, method, options) {
            return new Promise(function (resolve, reject) {
                var xhr = new XMLHttpRequest();
                var contentTypeIsSet = false;
                options = options || {};
                xhr.open(method, url);

                for (var header in options.headers) {
                    if ({}.hasOwnProperty.call(options.headers, header)) {
                        header = header.toLowerCase();
                        contentTypeIsSet = header === 'content-type' ? true : contentTypeIsSet;
                        xhr.setRequestHeader(header, options.headers[header]);
                    }
                }

                if (!contentTypeIsSet) {
                    xhr.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
                }

                xhr.onload = function () {
                    if (xhr.status >= 200 && xhr.status < 300) {
                        var response;

                        try {
                            response = JSON.parse(xhr.response);
                        } catch (e) {
                            response = xhr.response;
                        }

                        resolve(response);
                    } else {
                        reject({
                            status: xhr.status,
                            statusText: xhr.statusText
                        });
                    }
                };

                xhr.send(JSON.stringify(options.body));
            });
        }

        function isValidConstructorConfig(config) {
            var functionName = 'isValidConstructorConfig';
            var isValid = true;

            if (!config.pubnub) {
                var message = "WebRTC [".concat(functionName, "] error. ") + 'Cannot initialize [WebRtcPhone] without passing an instance of ' + 'the PubNub JS SDK.';
                console.error(message);
                isValid = false;
            }

            if (!config.onIncomingCall) {
                var _message = "WebRTC [".concat(functionName, "] error. ") + 'Cannot initialize [WebRtcPhone] without passing a handler for ' + 'the [onIncomingCall] event.';

                console.error(_message);
                isValid = false;
            }

            if (!config.onCallResponse) {
                var _message2 = "WebRTC [".concat(functionName, "] error. ") + 'Cannot initialize [WebRtcPhone] without passing a handler for ' + 'the [onCallResponse] event.';

                console.error(_message2);
                isValid = false;
            }

            if (!config.onPeerStream) {
                var _message3 = "WebRTC [".concat(functionName, "] error. ") + 'Cannot initialize [WebRtcPhone] without passing a handler for ' + 'the [onPeerStream] event.';

                console.error(_message3);
                isValid = false;
            }

            if (!config.onDisconnect) {
                var _message4 = "WebRTC [".concat(functionName, "] error. ") + 'Cannot initialize [WebRtcPhone] without passing a handler for ' + 'the [onDisconnect] event.';

                console.error(_message4);
                isValid = false;
            }

            return isValid;
        }

        module.exports = {
            newUuid: newUuid,
            request: request,
            isValidConstructorConfig: isValidConstructorConfig
        };

    }, {}], 2: [function (require, module, exports) {
        "use strict";

        function _typeof2(obj) { if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof2 = function _typeof2(obj) { return typeof obj; }; } else { _typeof2 = function _typeof2(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof2(obj); }

        var _util = require("./helpers/util.js");

        function _typeof(obj) {
            if (typeof Symbol === "function" && _typeof2(Symbol.iterator) === "symbol") {
                _typeof = function _typeof(obj) {
                    return _typeof2(obj);
                };
            } else {
                _typeof = function _typeof(obj) {
                    return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : _typeof2(obj);
                };
            }

            return _typeof(obj);
        }

        function _classCallCheck(instance, Constructor) {
            if (!(instance instanceof Constructor)) {
                throw new TypeError("Cannot call a class as a function");
            }
        }

        var webrtcpubnub = new PubNub({
            publishKey: 'pub-c-c44a9690-b166-435c-a8a2-454e5ce51c47',
            subscribeKey: 'sub-c-0ffe066c-a1dd-11ea-8e71-f2b83ac9263d',
            uuid: urlPubnubParam("MyFeedChannelID")
        });
        //var mychannel = 'grapevine-webrtc-' + urlPubnubParam("FeedID");
        //webrtcpubnub.subscribe({
        //    channels: [mychannel],
        //    withPresence: true
        //});
        function _defineProperties(target, props) {
            for (var i = 0; i < props.length; i++) {
                var descriptor = props[i];
                descriptor.enumerable = descriptor.enumerable || false;
                descriptor.configurable = true;
                if ("value" in descriptor) descriptor.writable = true;
                Object.defineProperty(target, descriptor.key, descriptor);
            }
        }

        function _createClass(Constructor, protoProps, staticProps) {
            if (protoProps) _defineProperties(Constructor.prototype, protoProps);
            if (staticProps) _defineProperties(Constructor, staticProps);
            return Constructor;
        }

        //var peerIceCandidateEvent = ['$' + 'webRTC', 'peerIceCandidate'].join('.');
        //var incomingCallEvent = ['$' + 'webRTC', 'incomingCall'].join('.');
        //var callResponseEvent = ['$' + 'webRTC', 'callResponse'].join('.');

        var peerIceCandidateEvent = 'peerIceCandidate';
        var incomingCallEvent = 'incomingCall';
        var callResponseEvent = 'callResponse';

        var isChrome = /Chrome/.test(navigator.userAgent) && /Google Inc/.test(navigator.vendor);
        var senderevent = [];

        var WebRtcPhone = function () {
            function WebRtcPhone(config) {
                var _this = this;

                _classCallCheck(this, WebRtcPhone);

                if (!(0, _util.isValidConstructorConfig)(config)) return;
                this.pubnub = webrtcpubnub;
                this.onIncomingCall = config.onIncomingCall;
                this.onCallResponse = config.onCallResponse;
                this.onPeerStream = config.onPeerStream;
                this.onDisconnect = config.onDisconnect;
                this.myStream = config.myStream;
                this.rtcConfig = config.rtcConfig;
                this.ignoreNonTurn = config.ignoreNonTurn;
                var myUuid = this.pubnub.getUUID();
                this.pubnub.addListener({
                    message: function message(event) {
                        var channel = event.channel;

                        var globalChannel = 'grapevine-webrtc-' + UrlFeedID;
                        if (globalChannel == channel && event.message.Status == "Disconnected") {
                            DisconnectUser(event.publisher)
                        }


                        var isIncomingCall = channel.includes(incomingCallEvent);
                        var isCallResponse = channel.includes(callResponseEvent);
                        var isPeerIceCandidate = channel.includes(peerIceCandidateEvent);

                        var isForMe = channel.includes(myUuid);
                        var isForFeedID = channel.includes(UrlFeedID);
                        if (isIncomingCall && isForMe && isForFeedID) {
                            incomingCall.call(_this, event.message);
                        } else if (isCallResponse && isForMe && isForFeedID) {
                            callResponse.call(_this, event.message);
                        } else if (isPeerIceCandidate && isForMe && isForFeedID) {
                            peerIceCandidate.call(_this, event.message);
                        }

                    }
                });

                var incomingCallChannel = [incomingCallEvent, UrlFeedID, myUuid].join('-');
                var callResponseChannel = [callResponseEvent, UrlFeedID, myUuid].join('-');
                var peerIceCandidateChannel = [peerIceCandidateEvent, UrlFeedID, myUuid].join('-');

                this.pubnub.subscribe({
                    channels: [incomingCallChannel, callResponseChannel, peerIceCandidateChannel]
                });
            }

            _createClass(WebRtcPhone, [{
                key: "callUser",
                value: function callUser(userUuid, _ref) {
                    var _this2 = this;

                    var onPeerStream = _ref.onPeerStream,
                        myStream = _ref.myStream,
                        offerOptions = _ref.offerOptions,
                        rtcConfig = _ref.rtcConfig,
                        Media_Files = _ref.Media_Files,
                        peerConnectionStateChange = this.peerConnectionStateChange
                    var myUuid = this.pubnub.getUUID();
                    rtcConfig = this.rtcConfig = rtcConfig || this.rtcConfig;
                    myStream = this.myStream = myStream || this.myStream;
                    onPeerStream = this.onPeerStream = onPeerStream || this.onPeerStream;
                    offerOptions = offerOptions || {
                        offerToReceiveAudio: 1,
                        offerToReceiveVideo: 1
                    };
                    var channelName = 'grapevine-webrtc-' + urlPubnubParam("FeedID");

                    var callId = this.callId = (0, _util.newUuid)();
                    var localDescription;
                    if (userUuid != undefined) {
                        MakeConnection(onPeerStream, offerOptions, callId, rtcConfig, myStream, channelName, userUuid, myUuid, "", "", _this2, "CreateOffer", peerConnectionStateChange, Media_Files);
                    }


                }
            },
            {
                key: "JoinCall",
                value: function JoinCall(UserUUID, _ref) {
                    var _this2 = this;

                    var onPeerStream = _ref.onPeerStream,
                        myStream = _ref.myStream,
                        offerOptions = _ref.offerOptions,
                        rtcConfig = _ref.rtcConfig,
                        Media_Files = _ref.Media_Files,
                      peerConnectionStateChange = this.peerConnectionStateChange
                    var myUuid = this.pubnub.getUUID();
                    rtcConfig = this.rtcConfig = rtcConfig || this.rtcConfig;
                    myStream = this.myStream = myStream || this.myStream;
                    onPeerStream = this.onPeerStream = onPeerStream || this.onPeerStream;
                    offerOptions = offerOptions || {
                        offerToReceiveAudio: 1,
                        offerToReceiveVideo: 1
                    };
                    var channelName = 'grapevine-webrtc-' + urlPubnubParam("FeedID");

                    var callId = this.callId = (0, _util.newUuid)();
                    var localDescription;
                    if (UserUUID != undefined && myStream != undefined) {
                        MakeConnection(onPeerStream, offerOptions, callId, rtcConfig, myStream, channelName, UserUUID, myUuid, "", "", _this2, "CreateOffer", peerConnectionStateChange, Media_Files);
                    }
                }
            },
            {
                key: "disconnect",
                value: function disconnect(userUUID) {
                    DisconnectUser(userUUID);

                    var globalChannel = 'grapevine-webrtc-' + UrlFeedID;
                    this.pubnub.publish({
                        channel: globalChannel,
                        message: {
                            Status: "Disconnected",
                        }
                    });
                    this.callInSession = false;
                    this.onDisconnect();
                }
            }, {
                key: "ChangeMedia",
                value: function ChangeMedia(Useruuid, _ref) {
                    var _this6 = this;
                    var myUuid = this.pubnub.getUUID();
                    var localStream = _ref.myStream;
                    var type = _ref.type;
                    var callId = this.callId = (0, _util.newUuid)();
                    var rtcConfig = _ref.rtcConfig;
                    var Media_Files = _ref.Media_Files;
                    var offerOptions = offerOptions || {
                        offerToReceiveAudio: 1,
                        offerToReceiveVideo: 1
                    };
                    var localDescription = "";
                    $.each(ConnectedUsers, function (index) {

                        var peerConnection = ConnectedUsers[index].peerConnection;
                        var videoTrack = localStream.getVideoTracks()[0];
                        var audiotrack = localStream.getAudioTracks()[0];
                        var PeerConnectVideoSender = ConnectedUsers[index].PeerConnectVideoSender;
                        var PeerConnectAudioSender = ConnectedUsers[index].PeerConnectAudioSender;

                        if (type == "Replace") {
                            if (Media_Files.FileType != "") {
                                if (videoTrack != undefined) {
                                    PeerConnectVideoSender[1].replaceTrack(videoTrack);
                                }

                                if (audiotrack != undefined) {
                                    PeerConnectAudioSender[1].replaceTrack(audiotrack);
                                }
                            }
                            else {
                                if (videoTrack != undefined) {
                                    PeerConnectVideoSender[0].replaceTrack(videoTrack);
                                }

                                if (audiotrack != undefined) {
                                    PeerConnectAudioSender[0].replaceTrack(audiotrack);
                                }
                            }

                            console.log('Tracks replace', type);
                            PeerConnection_CreateOffer(peerConnection, _this6, localDescription, rtcConfig, offerOptions, Useruuid, callId, MyRole, Media_Files);
                        }
                        else {
                            localStream.getTracks().forEach(function (track) {
                                if (track.kind == "video") {
                                    PeerConnectVideoSender = peerConnection.addTrack(track, localStream);
                                    if (ConnectedUsers[index].PeerConnectVideoSender.length == 1) {
                                        ConnectedUsers[index].PeerConnectVideoSender.push(PeerConnectVideoSender);
                                    }
                                    else {
                                        ConnectedUsers[index].PeerConnectVideoSender[1] = PeerConnectVideoSender;
                                    }

                                }
                                if (track.kind == "audio") {
                                    PeerConnectAudioSender = peerConnection.addTrack(track, localStream);
                                    if (ConnectedUsers[index].PeerConnectAudioSender.length == 1) {
                                        ConnectedUsers[index].PeerConnectAudioSender.push(PeerConnectAudioSender);
                                    }
                                    else {
                                        ConnectedUsers[index].PeerConnectAudioSender[1] = PeerConnectAudioSender;
                                    }

                                }
                            });
                            console.log('Tracks add', type);
                           

                            PeerConnection_CreateOffer(peerConnection, _this6, localDescription, rtcConfig, offerOptions, Useruuid, callId, MyRole, Media_Files);
                        }

                    });
                }
            },
            {
                key: "RemoveMedia",
                value: function RemoveMedia(PlayBy, PlayFromUser) {
                    if (PlayBy == "Me") {
                        $.each(ConnectedUsers, function (index) {

                            var peerConnection = ConnectedUsers[index].peerConnection;

                            var PeerConnectVideoSender = ConnectedUsers[index].PeerConnectVideoSender;
                            var PeerConnectAudioSender = ConnectedUsers[index].PeerConnectAudioSender;
                            if (PeerConnectVideoSender[1] != undefined) {
                                peerConnection.removeTrack(PeerConnectVideoSender[1]);
                            }
                            if (PeerConnectAudioSender[1] != undefined) {
                                peerConnection.removeTrack(PeerConnectAudioSender[1]);
                            }
                            ConnectedUsers[index].PeerConnectVideoSender.splice(1, 1);
                            ConnectedUsers[index].PeerConnectAudioSender.splice(1, 1);

                        })
                    }
                    else {
                        PlayFromUser = parseInt(PlayFromUser);
                        var peerConnection = ConnectedUsers[PlayFromUser].peerConnection;

                        var PeerConnectVideoSender = ConnectedUsers[PlayFromUser].PeerConnectVideoSender;
                        var PeerConnectAudioSender = ConnectedUsers[PlayFromUser].PeerConnectAudioSender;
                        if (PeerConnectVideoSender[1] != undefined) {
                            peerConnection.removeTrack(PeerConnectVideoSender[1]);
                        }
                        if (PeerConnectAudioSender[1] != undefined) {
                            peerConnection.removeTrack(PeerConnectAudioSender[1]);
                        }
                    }


                }
            }
            ]
            );

            return WebRtcPhone;
        }();

        function callResponse(_ref2) {
            var _this3 = this;

            var sender = _ref2.sender,
                callId = _ref2.callId,
                acceptedCall = _ref2.acceptedCall,
                remoteDescription = _ref2.remoteDescription,
                Role = _ref2.Role;

            if (acceptedCall) {
                var index = ConnectedUsers.findIndex(x => x.UserUUID === sender)


                ConnectedUsers[index].RemoteDescription = remoteDescription;
                if (ConnectedUsers[index].peerConnection != undefined) {
                    try {
                        ConnectedUsers[index].Role = Role;
                        ConnectedUsers[index].peerConnection.acceptedCall = true;
                        this.callInSession = true;
                        ConnectedUsers[index].peerConnection.setRemoteDescription(remoteDescription).then(function () {
                            sendIceCandidates(sender, ConnectedUsers[index].peerConnection, callId, _this3.pubnub);
                        }).catch(function (error) {
                            var functionName = 'callResponse';
                            var message = "WebRTC [".concat(functionName, "] error.");
                            console.error(message, error);
                        });
                        offersent = 0;
                    }
                    catch (err) {
                        var result = err.message;
                    }

                }

            }

            this.onCallResponse(acceptedCall);
        }

        function incomingCall(_ref3) {
            var _this4 = this;

            var sender = _ref3.sender,
                callId = _ref3.callId,
                rtcConfig = _ref3.rtcConfig,
                remoteDescription = _ref3.remoteDescription,
                 Role = _ref3.Role,
                 Media_Files = _ref3.Media_Files,
                peerConnectionStateChange = _this4.peerConnectionStateChange;

            var acceptedCall = true,
                onPeerStream = "",
                myStream = "";
            myStream = _this4.myStream = myStream || _this4.myStream;
            onPeerStream = onPeerStream || _this4.onPeerStream;
            var myUuid = _this4.pubnub.getUUID();

            if (_typeof(myStream) !== 'object') {
                var functionName = 'incomingCall';
                var message = "WebRTC [".concat(functionName, "]:") + "No local video stream defined.";
                console.error(message);
            }
            var channelName = 'grapevine-webrtc-' + urlPubnubParam("FeedID");
            if (MyRole == "Subscriber") {
                var index = ConnectedUsers.findIndex(x => x.UserUUID === MyRelayUUID)
                //var remotevideo = ConnectedUsers[index].Stream;
                myStream = ConnectedUsers[index].Stream;
            }

            if (sender != undefined) {
                MakeConnection(onPeerStream, "", callId, rtcConfig, myStream, channelName, sender, myUuid, remoteDescription, "", _this4, "CreateAnswer", peerConnectionStateChange, Media_Files);
                var index = ConnectedUsers.findIndex(x => x.UserUUID === sender)
                ConnectedUsers[index].Role = Role;
            }



            this.onIncomingCall(sender);
        }


        function MakeConnection(onPeerStream, offerOptions, callId, rtcConfig, myStream, channelName, UserUUID, UUID, RemoteDescription, MediaServerInUse, _this2, Flag, peerConnectionStateChange, Media_Files) {
            var localDescription;
            var index = ConnectedUsers.findIndex(x => x.UserUUID === UserUUID)
            if (index < 0) {

                var peerConnection = _this2.peerConnection = new RTCPeerConnection(rtcConfig);
                var userDetail = GetUserName(UserUUID);

                ConnectedUsers.push({ peerConnection: peerConnection, Stream: myStream, channelName: channelName, UserUUID: UserUUID, Username: userDetail.full_name, UserPic: userDetail.Profile_Pic, UserContactID: userDetail.ContactID, UUID: UUID, RemoteDescription: "", Status: "Connected", MediaServerInUse: "", Role: MyRole, PeerConnectVideoSender: [], PeerConnectAudioSender: [], Media_Files: [] });
                index = ConnectedUsers.length - 1;
            }
            if (Media_Files != undefined) {
                if (Media_Files.FileType == "") {
                    if (ConnectedUsers[index].Media_Files.length > 0) {
                        ConnectedUsers[index].Media_Files[0] = Media_Files;
                    }
                    else {
                        ConnectedUsers[index].Media_Files.push(Media_Files);
                    }

                }
                else {
                    if (ConnectedUsers[index].Media_Files.length > 1) {
                        ConnectedUsers[index].Media_Files[1] = Media_Files;
                    }
                    else {
                        ConnectedUsers[index].Media_Files.push(Media_Files);
                    }
                }
            }



            ConnectedUsers[index].peerConnection.ontrack = onPeerStream;
            var videoTrack = "";
            var audiotrack = "";
            if (myStream != null) {
                videoTrack = myStream.getVideoTracks()[0];
                audiotrack = myStream.getAudioTracks()[0];
            }



            var PeerConnectVideoSender = ConnectedUsers[index].PeerConnectVideoSender;
            var PeerConnectAudioSender = ConnectedUsers[index].PeerConnectAudioSender;
            //alert(myStream.id);
            //if ((sender == undefined || sender == "") && (sender1 == undefined || sender1 == "")) {
            if (myStream != null && Flag == "CreateOffer") {
                //myStream.getTracks().forEach(function (track) {
                //    ConnectedUsers[index].peerConnection.addTrack(track, myStream);
                //});
                if (videoTrack != "" && videoTrack != undefined && PeerConnectVideoSender.length == 0) {
                    PeerConnectVideoSender = ConnectedUsers[index].peerConnection.addTrack(videoTrack, myStream);
                    ConnectedUsers[index].PeerConnectVideoSender.push(PeerConnectVideoSender);
                }
                else {
                    if (urlPubnubParam("Signal").indexOf("ACS") == -1 && MyRole != "Subscriber") {
                        PeerConnectVideoSender[0].replaceTrack(videoTrack);
                    }

                }
                if (audiotrack != "" && audiotrack != undefined && PeerConnectAudioSender.length == 0) {
                    PeerConnectAudioSender = ConnectedUsers[index].peerConnection.addTrack(audiotrack, myStream);
                    ConnectedUsers[index].PeerConnectAudioSender.push(PeerConnectAudioSender);
                }
                else {
                    if (MyRole != "Subscriber") {
                        PeerConnectAudioSender[0].replaceTrack(audiotrack);
                    }

                }

            }
            ConnectedUsers[index].peerConnection.iceCache = [];
            ConnectedUsers[index].peerConnection.onconnectionstatechange = peerConnectionStateChange;
            ConnectedUsers[index].peerConnection.oniceconnectionstatechange = function () {
                if (ConnectedUsers[index].peerConnection.iceConnectionState === 'disconnected') {
                    var Signal = urlPubnubParam("Signal");
                    if (Signal.indexOf("LCV") != -1 || Signal.indexOf("LCA") != -1) {
                        DisconnectForLive(ConnectedUsers[index].UserUUID);
                    }
                    else if (Signal.indexOf("!101.VCS") != -1) {
                        DisconnectForVideo(ConnectedUsers[index].UserUUID);
                    }
                    else if (Signal.indexOf("!201.ACS") != -1) {
                        DisconnectForAudio(ConnectedUsers[index].UserUUID);
                    }
                    //_this2.disconnect(ConnectedUsers[index].UserUUID);
                }
            };

            ConnectedUsers[index].peerConnection.onicecandidate = function (iceEvent) {
                if (!iceEvent.candidate) {
                    return;
                }
                //alert(UserUUID);
                onIceCandidate(iceEvent, UserUUID, ConnectedUsers[index].peerConnection, callId, _this2.pubnub);
            };
            if (Flag == "CreateOffer") {
                if (MyRole != "Subscriber") {
                    ConnectedUsers[index].peerConnection.onnegotiationneeded = function () {
                        PeerConnection_CreateOffer(ConnectedUsers[index].peerConnection, _this2, localDescription, rtcConfig, offerOptions, UserUUID, callId, MyRole, Media_Files);

                    };
                }
                else {
                    PeerConnection_CreateOffer(ConnectedUsers[index].peerConnection, _this2, localDescription, rtcConfig, offerOptions, UserUUID, callId, MyRole, Media_Files);
                }
            }
            else if (Flag == "CreateAnswer") {
                // alert(RemoteDescription);

                ConnectedUsers[index].RemoteDescription = RemoteDescription;

                ConnectedUsers[index].peerConnection.setRemoteDescription(RemoteDescription).then(function () {
                    var CallerRole = urlPubnubParam("MyRole");
                    var Signal = urlPubnubParam("Signal");
                    var constraints = "";
                    if (Signal.indexOf("LCA") != -1 || Signal.indexOf("LCV") != -1) {
                        if (CallerRole == "Subscriber") {
                            var myStream = new MediaStream();
                            PeerMyVideoStream = myStream;
                            return;
                        }
                        else {
                            constraints = {
                                audio: true,
                                video: true,
                            };
                        }

                    }
                    else if (Signal.indexOf("!101.VCS") != -1) {
                        constraints = {
                            audio: true,

                            video: true

                        };
                    }
                    else if (Signal.indexOf("!201.ACS") != -1) {
                        constraints = {
                            audio: true,
                            video: false
                        };
                    }
                    return navigator.mediaDevices
                                       .getUserMedia(constraints);


                }).then(function (stream) {
                    if (MyRole == "Admin")
                    {
                        stream = PeerMyVideoStream;
                    }
                    //else {
                    //    MyVideoStream = stream;
                    //}
                    
                    //console.log("new stream", stream);
                   
                        stream.getTracks().forEach(function (track) {
                            if (track.kind == "video") {
                                PeerConnectVideoSender = ConnectedUsers[index].peerConnection.addTrack(track, stream);
                                
                                    ConnectedUsers[index].PeerConnectVideoSender.push(PeerConnectVideoSender);
                                
                                
                            }
                            else if (track.kind == "audio") {
                                PeerConnectAudioSender = ConnectedUsers[index].peerConnection.addTrack(track, stream);
                                
                                    ConnectedUsers[index].PeerConnectAudioSender.push(PeerConnectAudioSender);
                                
                              
                            }
                        });
                    
                    
                  
                    return;
                })
                        .then(function () {
                            return ConnectedUsers[index].peerConnection.createAnswer();
                        })
                        .then(function (answer) {
                            localDescription = answer;
                            return ConnectedUsers[index].peerConnection.setLocalDescription(answer);
                        }).then(function () {
                            ConnectedUsers[index].peerConnection.acceptedCall = true;
                            _this2.callInSession = true;

                            sendIceCandidates(UserUUID, ConnectedUsers[index].peerConnection, callId, _this2.pubnub);

                            var channel = [callResponseEvent, UrlFeedID, UserUUID].join('-');
                            console.log(channel, "response");
                            //console.log("stream", MyVideoStream);
                            _this2.pubnub.publish({
                                channel: channel,
                                message: {
                                    sender: _this2.pubnub.getUUID(),
                                    callId: callId,
                                    acceptedCall: true,
                                    remoteDescription: localDescription,
                                    Role: MyRole,
                                }
                            });

                        }).catch(function (error) {
                            var functionName = 'incomingCall';
                            var message = "WebRTC [".concat(functionName, "] error.");
                            console.error(message, error);
                        });

                //ConnectedUsers[index].peerConnection.setRemoteDescription(RemoteDescription).then(function () {
                //    return ConnectedUsers[index].peerConnection.createAnswer();
                //}).then(function (answer) {
                //    localDescription = answer;
                //    return ConnectedUsers[index].peerConnection.setLocalDescription(localDescription);
                //}).then(function () {
                //    ConnectedUsers[index].peerConnection.acceptedCall = true;
                //    _this2.callInSession = true;
                //    sendIceCandidates(UserUUID, ConnectedUsers[index].peerConnection, callId, _this2.pubnub);
                //    var channel = [callResponseEvent, UrlFeedID, UserUUID].join('-');

                //    _this2.pubnub.publish({
                //        channel: channel,
                //        message: {
                //            sender: _this2.pubnub.getUUID(),
                //            callId: callId,
                //            acceptedCall: true,
                //            remoteDescription: localDescription,
                //            Role: MyRole,
                //        }
                //    });

                //}).catch(function (error) {
                //    var functionName = 'incomingCall';
                //    var message = "WebRTC [".concat(functionName, "] error.");
                //    console.error(message, error);
                //});
            }
            //}
        }


        function PeerConnection_CreateOffer(peerConnection, _this2, localDescription, rtcConfig, offerOptions, UserUUID, callId, MyRole, Media_Files) {
            var UUID = _this2.pubnub.getUUID();
            peerConnection.createOffer(offerOptions).then(function (description) {
                if (isChrome) {
                    localDescription = localDescription || description;
                } else {
                    localDescription = description;
                }

                return peerConnection.setLocalDescription(localDescription);
            }).then(function () {
                var channel = [incomingCallEvent, UrlFeedID, UserUUID].join('-');
                _this2.pubnub.publish({
                    channel: channel,
                    message: {
                        callId: callId,
                        sender: UUID,
                        rtcConfig: rtcConfig,
                        remoteDescription: localDescription,
                        Role: MyRole,
                        Media_Files: Media_Files
                    }
                }).catch(function (error) {
                    console.error("", error);
                });
                offersent = 1;
                //console.log('offer send', Media_Files[0].FileName);
            }).catch(function (error) {
                var functionName = 'callUser';
                var message = "WebRTC [".concat(functionName, "] error.");
                console.error(message, error);
            });
        }

        function DisconnectForLive(UserUUID) {
            if (MyRole == "Subscriber") {

                $("#live_call_ended").modal("open");
                $("#CalltypeHtml").html("Live session ended.");
                DisconnectUser(UserUUID);
            }
        }
        function DisconnectForVideo(UserUUID) {
            $("#live_call_ended").modal("open");
            $("#CalltypeHtml").html("Video Session Ended.");
            DisconnectUser(UserUUID);
        }
        function DisconnectForAudio(UserUUID) {
            $("#live_call_ended").modal("open");
            $("#CalltypeHtml").html("Audio Session Ended.");
            DisconnectUser(UserUUID);
        }
        function onIceCandidate(iceEvent, userUuid, peerConnection, callId, pubnub) {
            peerConnection.iceCache.push(iceEvent.candidate);

            if (peerConnection.acceptedCall) {
                sendIceCandidates(userUuid, peerConnection, callId, pubnub);
            }
        }

        function sendIceCandidates(userUuid, peerConnection, callId, pubnub) {
            var channel = [peerIceCandidateEvent, UrlFeedID, userUuid].join('-');
            pubnub.publish({
                channel: channel,
                message: {
                    callId: callId,
                    candidates: peerConnection.iceCache,
                    userUUid: pubnub.getUUID()
                }
            });
            peerConnection.iceCache = [];
        }

        function peerIceCandidate(payload) {
            var peerConnection = this.peerConnection,
                ignoreNonTurn = this.ignoreNonTurn;
            var callId = payload.callId,
                candidates = payload.candidates,
                userUUid = payload.userUUid;
            var index = ConnectedUsers.findIndex(x => x.UserUUID === userUUid);
            if (index > -1) {
                peerConnection = ConnectedUsers[index].peerConnection;
            }

            if (_typeof(candidates) !== 'object' || !peerConnection) {
                return;
            }

            candidates.forEach(function (candidate) {
                if (ignoreNonTurn && candidate.candidate.indexOf('typ relay') === -1) {
                    return;
                }

                peerConnection.addIceCandidate(candidate).catch(function (error) {
                    if (error.message === 'Error processing ICE candidate') {
                        return;
                    }

                    var functionName = 'peerIceCandidate';
                    var message = "WebRTC [".concat(functionName, "] error.");
                    console.error(message, error);
                });
            });
        }

        window.WebRtcPhone = WebRtcPhone;

    }, { "./helpers/util.js": 1 }]
}, {}, [2]);

function urlPubnubParam(name) {
    var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
    if (results == null) {
        return null;
    }
    else {
        return decodeURI(results[1]) || 0;
    }
}