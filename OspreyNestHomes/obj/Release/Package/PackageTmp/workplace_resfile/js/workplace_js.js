//////if ('serviceworker' in navigator) {
//////    console.log("service worker supported");
//////    window.addeventlistener('load', () => {
//////        navigator.serviceworker
//////        .register('../service_worker_pages.js')
//////        .then(reg=> console.log('service worker : registered'))
//////        .catch(reg => console.log('service worker: error:${err}'));
//////    })



//// }   
$(window).scroll(function () {
    var j = checkScrollSpeed()
    Stickout()
    onscroll_headerchange();
    //$(".testingvalue").text("speed" + j + ",scrollvalue" + $(window).scrollTop());
    if (j < -250 && $("body").hasClass("go-up") && j < 0) {
        //window.scrollTo(0, 0);
        if ($(".goto_top").length < 1) {
            $("body").append("<a href='#' class='goto_top waves-effect'><i class='material-icons'>expand_less</i></a>")
            setTimeout(function () {
                $(".goto_top").remove();
            }, 5000)
        }

        $("body").removeClass("go-up")

    }
    else if (j > 0) {
        $("body").addClass("go-up")


    }
    var scroll = $(window).scrollTop();

    if (scroll == 0) {
        j == 0;

    }

    if (scroll > 200) {
        $(".group-scrll-area").not(".ws_stop").addClass("after-group-scroll-header ")
        $(".group-scrll-area").not(".ws_stop").next().css("margin-top", "240px");
    }
    else {
        $(".group-scrll-area").not(".ws_stop").removeClass("after-group-scroll-header ")
        $(".group-scrll-area").not(".ws_stop").next().css("margin-top", "");
    }
    if (scroll > 10) {
        $("[tenscrollclass]").each(function () { $("[tenscrollclass]").addClass($(this).attr("tenscrollclass")) });
    }
    else {
        $("[tenscrollclass]").each(function () { $("[tenscrollclass]").removeClass($(this).attr("tenscrollclass")) });
    }

    $(".like-feedback-btn").removeClass("showemoji");

    $("body").removeClass("feedaudioplaying ")
});

function NotInView(thisele, targetPoint) {
    if (thisele.attr("targetPoint") != undefined) {
        if ($(targetPoint).attr("targetPointremovetg") != undefined) {
            $(targetPoint).addClass($(targetPoint).attr("targetPointremovetg"))
        }
        if ($(targetPoint).attr("targetPointaddtg") != undefined) {
            $(targetPoint).removeClass($(targetPoint).attr("targetPointaddtg"))
        }
        $(targetPoint).find("[targetPointremovetg]").each(function () {
            $(this).addClass($(this).attr("targetPointremovetg"))
        });
        $(targetPoint).find("[targetPointaddtg]").each(function () {
            $(this).removeClass($(this).attr("targetPointaddtg"))
        });
    } else {
        thisele.next().removeClass("stickyOuted");
        $("body").css("margin-bottom", "")
    }
}
function Stickout(Stickout_ele) {
    if (Stickout_ele != undefined) {
        Stickout_ele = Stickout_ele.find(".StickyOutLocator")
    }
    else {
        Stickout_ele = $(".StickyOutLocator");
    }
    if (Stickout_ele.length > 0) {
        Stickout_ele.each(function () {
            let targetPoint = $(this).attr("targetPoint");
            let topoffset = $(this).attr("locator-top-offset");
            topoffset = (topoffset == undefined) ? 0 : topoffset
            var grpvbounding = $(this)[0].getBoundingClientRect();

            if (grpvbounding.top < topoffset) {

                if (!$(this).hasClass("inview")) {
                    $(this).addClass("inview")
                    if (targetPoint != undefined) {
                        if ($(targetPoint).attr("targetPointremovetg") != undefined) {
                            $(targetPoint).removeClass($(targetPoint).attr("targetPointremovetg"))
                        }
                        if ($(targetPoint).attr("targetPointaddtg") != undefined) {
                            $(targetPoint).addClass($(targetPoint).attr("targetPointaddtg"))
                        }
                        $(targetPoint).find("[targetPointremovetg]").each(function () {
                            $(this).removeClass($(this).attr("targetPointremovetg"))
                        });
                        $(targetPoint).find("[targetPointaddtg]").each(function () {
                            $(this).addClass($(this).attr("targetPointaddtg"))
                        });

                        if ($(targetPoint).hasClass("scrollIntoView")) {
                            $(targetPoint)[0].scrollIntoView({ block: "center", behavior: "smooth" });
                        }
                    }
                    else {
                        $(this).next().addClass("stickyOuted");
                        $("body").css("margin-bottom", $(this).next().height() + 20 + "px")
                    }
                } else if ($(this).hasClass("inViewActive") && (grpvbounding.bottom - topoffset) < 0) {
                    NotInView($(this), targetPoint)
                } else { $(this).removeClass("inview"); }

            }
            else if (grpvbounding.top >= topoffset) {

                $(this).removeClass("inview");
                NotInView($(this), targetPoint)
            }
        });
    }
}

function GrpvScrollEleAction(ele) {
    let prentELe = (ele == "window") ? $("body") : ele
    ele = (ele == "window") ? $(window) : ele;


    if (prentELe.hasClass("GrpvScrollEleActionTrigger") || prentELe.find(".GrpvScrollEleActionTrigger").length > 0) {

        let GrpvScrollEleActionLastScroll = 0


        ele.scroll(function () {
            var elescroll = ele.scrollTop();
            if (elescroll == 0) {
                prentELe.find(".GrpvScrollEleActionTrigger").each(function () {
                    $(this).removeClass($(this).attr("scrollzeroremoveclass"));
                    $(this).addClass($(this).attr("scrollzeroaddclass"));
                });


            } else {

                let x = (elescroll > GrpvScrollEleActionLastScroll == true) ? "d" : "u"


                if (!prentELe.hasClass("scrollDwnActive") && x == "d") {
                    prentELe.addClass("scrollDwnActive").removeClass('scrolldUpActive')
                    prentELe.find(".GrpvScrollEleActionTrigger").each(function () {
                        $(this).addClass($(this).attr("scrolldwnaddclass"));
                        $(this).removeClass($(this).attr("scrolldwnremoveclass"));
                    });
                }
                else if (!prentELe.hasClass("scrolldUpActive") && x == "u") {

                    prentELe.addClass("scrolldUpActive").removeClass('scrollDwnActive')
                    prentELe.find(".GrpvScrollEleActionTrigger").each(function () {
                        $(this).removeClass($(this).attr("scrollupremoveclass"));
                        $(this).addClass($(this).attr("scrollupaddclass"));
                    });
                }
                GrpvScrollEleActionLastScroll = elescroll;
            }
        });
    }

}
function scrollinview(parentele) {
    parentele.find(".scrollInview").get(0).scrollIntoView();
}
$(".onscrollfunction").scroll(function () {
    $(".like-feedback-btn ").removeClass("showemoji");

});
var BasicModalTimerInterval;
var basicModal = function (mymodal, trigger) {
    if (mymodal == undefined) {
        mymodal = $(".modal:not(.own-modal)")
    }
    if (mymodal.length == 0) {
        return false;
    }

    mymodal.modal({
        onOpenStart: function (modal, trigger) {
            $(modal).attr("opened", "yes");
            if ($("#" + this.id).attr("ops_callback") != "" && $("#" + this.id).attr("ops_callback") != undefined) {
                setTimeout(fncmodal, 100);
                if ($("#" + this.id).attr("ops_callback").indexOf("(") == -1 && $("#" + this.id).attr("ops_callback").indexOf(")") == -1) {
                    var fncmodal = $("#" + this.id).attr("ops_callback") + "()"
                } else {
                    var fncmodal = $("#" + this.id).attr("ops_callback");
                }
                setTimeout(fncmodal, 100);
            }

            if ($("#" + this.id).find(".SetcurrentTime").length != 0) {
                // $(".SetcurrentTime").removeClass("readed")
                DomsetTime()
            }
            if ($("#" + this.id).find(".SetcurrentDate").length != 0) {
                DomsetDate($("#" + this.id).find(".SetcurrentDate"));


            }

            if (this.id == "gravine_browser" && $(window).width() > 769) {

                $("body").css({ "height": "100vh", "position": "fixed" })
                $(window).scrollTop(0);
            }

            if ($("#" + this.id).find(".carousel:not(.modal-default-off)").length > 0) {
                matcarousel($("#" + this.id).find(".carousel:not(.modal-default-off)"));
            }
            if ($("#" + this.id).find(".screenbox:not(.modal-default-off)").length > 0) {
                screenlavel($("#" + this.id).find(".screenbox:not(.modal-default-off)"));
            }
            if ($("#" + this.id).find(".tabs:not(.modal-default-off)").length > 0) {
                basicTabs($("#" + this.id).find(".tabs:not(.modal-default-off)"))

            }
            if ($("#" + this.id).hasClass("openFullscreen")) {
                openFullscreen($("body")[0]);
            }
            $("#" + this.id + ":not(.video_reciever_self-auto-off),.onscrollfeedvideo").scroll(function () {
                view_videoSelfplay();
            });
            if ($("#" + this.id).find(".GrpvScrollEleActionTrigger").length > 0) {
                GrpvScrollEleAction($("#" + this.id));
            }


        },
        onOpenEnd: function (modal, trigger) {
            //  tabsindicators($("#" + this.id));
            if ($("#" + this.id).find(".mope_update").length > 0) {

                $("#" + this.id).find(".mope_update").each(function () {

                    $(this)[0].dispatchEvent(new Event('change'))
                });

            }
            if ($("#" + this.id).find(".scrollInview").length != 0) {
                scrollinview($("#" + this.id))
            }
            if ($("#" + this.id).find(".mop_texteditble").length != 0) {
                $("#" + this.id).find(".mop_texteditble").attr("contenteditable", "true");
            }
            if ($("#" + this.id).find(".mop_onfocus").length != 0) {
                $("#" + this.id).find(".mop_onfocus").focus();
            }
            seemoretext()
            createresizer();
            drp_toggle_parentnext_ready()
            treeul_ready()
            onvalue_range()
            dom_pxvalue();
            //$('.tabs').tabs();
            $("[modalright]").css({ "right": "4%", "top": "3%" });
            $("[modalleft]").css({ "left": "4%", "top": "3%" });

            if ($("#" + this.id).attr("ope_callback") != "" && $("#" + this.id).attr("ope_callback") != undefined) {
                if ($("#" + this.id).attr("ope_callback").indexOf("(") == -1 && $("#" + this.id).attr("ope_callback").indexOf(")") == -1) {
                    var fncmodal = $("#" + this.id).attr("ope_callback") + "()"
                } else {
                    var fncmodal = $("#" + this.id).attr("ope_callback");
                }

                setTimeout(fncmodal, 100);
            }

            var overlayval = this.el.attributes["modal-overlay"]
            var overlaydismiss = this.el.attributes["backdrop-overlay"]
            var bodyscrollmodal = this.el.attributes["bodyscrollmodal"]
            if (overlayval == undefined) { }
            else {

                var overlayval_node = this.el.attributes["modal-overlay"].nodeValue
                if (overlayval_node == "false") {
                    this.$overlay.remove();
                }
            }
            if (overlaydismiss == undefined) { }
            else {

                var overlaydismiss_node = this.el.attributes["backdrop-overlay"].nodeValue
                if (overlaydismiss_node == "false") {
                    this.options.dismissible = false;
                }
            }
            // this.options.dismissible = false;
            if (bodyscrollmodal == undefined) { }
            else {
                var bodyscrollmodal_node = this.el.attributes["bodyscrollmodal"].nodeValue
                if (bodyscrollmodal_node == "true") {
                    $("body").css("overflow", "")
                }
            }

            fSelect($("#" + this.id).find("select"));
            if ($("#" + this.id).attr("opetimerinpid") != undefined) {
                let time = ($("#" + this.id).attr("opetimer") == undefined) ? 60 : $("#" + this.id).attr("opetimer")
                $thisDisid = $($("#" + this.id).attr("opetimerinpid"))
                if ($thisDisid.length > 0) {
                    BasicModalTimerInterval = setInterval(function () {

                        $thisDisid[0].dispatchEvent(new Event('change'))
                    }, time * 100)
                }






            }

        },
        onCloseStart: function (modal, trigger) {
            if (BasicModalTimerInterval != undefined) {
                clearInterval(BasicModalTimerInterval)
            }

            if ($("#" + this.id).find(".mc_htmlblank").length != 0) {
                $("#" + this.id).find(".mc_htmlblank").html("");
            }
            if ($("#" + this.id).find(".mc_remove").length != 0) {
                $("#" + this.id).find(".mc_remove").remove()
            }
            if ($("#" + this.id).attr("sclose_callback") != "" && $("#" + this.id).attr("sclose_callback") != undefined) {
                if ($("#" + this.id).attr("sclose_callback").indexOf("(") == -1 && $("#" + this.id).attr("sclose_callback").indexOf(")") == -1) {
                    var fncmodal = $("#" + this.id).attr("sclose_callback") + "()"
                } else {
                    var fncmodal = $("#" + this.id).attr("sclose_callback");
                }
                setTimeout(fncmodal, 100);
            }

            if (this.id == "gravine_browser" && $(window).width() > 769) {
                $("body").css({ "height": "", "position": "" })
            }
            if ($("#" + this.id).find(".carouselActiveState").length > 0) {
                let instance = M.Carousel.getInstance($("#" + this.id).find(".carouselActiveState")[0])
                instance.destroy();
                $("#" + this.id).find(".carouselActiveState").removeClass("carouselActiveState")
            }
            if ($("#" + this.id).find(".screenboxActiveState.autoscreenslide").length > 0) {
                ScreenBoxDestroy();
                $("#" + this.id).find(".screenboxActiveState.autoscreenslide").removeClass("screenboxActiveState")
            }
            stopSelfaudio()
            $(modal).attr("opened", "no");
            if (!$("#gravine_browser>header").hasClass("hide")) {
                $("#gravine_browser>header").addClass("hide")
            }
            $(".thermal_window").removeClass("thermal_window")
            $(".thermal_window").attr("thermal_window_name", "")
            if (document.fullscreenElement) {
                closeFullscreen()
            }
        },
        onCloseEnd: function (modal, trigger) {
            if ($("#" + this.id).find("[textchangealt]").length > 0) {
                $("#" + this.id).find("[textchangealt]").each(function () {
                    $(this).text($(this).attr("textchangealt"))
                });
            }
            if ($("#" + this.id).attr("sclose_callback") != "" && $("#" + this.id).attr("sclose_callback") != undefined) {
                if ($("#" + this.id).attr("sclose_callback").indexOf("(") == -1 && $("#" + this.id).attr("sclose_callback").indexOf(")") == -1) {
                    var fncmodal = $("#" + this.id).attr("sclose_callback") + "()"
                } else {
                    var fncmodal = $("#" + this.id).attr("sclose_callback");
                }
                setTimeout(fncmodal, 100);
            }
            fieldsreset($("#" + this.id));
            M.updateTextFields();


        }
    });

    if (trigger != undefined) {
        mymodal.modal(trigger)
    }

}
var basicTabs = function (ele, obj) {
    obj = (obj == undefined) ? {} : obj
    if (ele == undefined) {
        ele = $(".tabs:not(.own-tabs)")
    }
    let selectid = (ele.find(".default-active").length > 0) ? ele.find(".default-active").attr("href").replace("#", "") : (obj.SelectTabId == undefined) ? (ele.find(".active").length > 0) ? ele.find(".active").attr("href").replace("#", "") : null : obj.SelectTabId;
    if (ele.length > 0) {
        ele.tabs();
        setTimeout(function () {
            ele.tabs('updateTabIndicator');
            if (ele.find(".default-active").length > 0 || obj.SelectTabId != undefined) {
                ele.tabs('select', selectid);
            }

        }, 10);



    }
}

var grpvsidenav = function (ele, obj) {
    if (ele == undefined) {
        ele = $('.sidenav')
    }
    if (ele.length > 0) {
        let obj = {}
        ele.each(function () {
            if (ele.hasClass("sidenav-left")) {
                obj.edge = 'left';
            } else {
                obj.edge = 'right';
            }
            $(this).sidenav(obj);
        })
    }
}

var ObjectPriview = function (obj) {
    $("#ObjectPriview").modal("open");
    $("#ObjectPriviewEle").attr("src", obj.url);
    $("#ObjectPriviewEleTitle").text(obj.title);
}

function imgLoadAsyn(url) { //oooo
    return new Promise((resolve, reject) => {
        let img = new Image()
        img.crossOrigin = "Anonymous";
        img.src = url;
        img.onload = () => resolve(img);
        img.error = reject;
    })
}
var GrpvImgSizeCompress = async function (obj) {
    if (obj != undefined) {
        obj.size = (obj.size == undefined) ? 1 : obj.size  // 0 to 1
        if ($("body").find("#imgSizeCompress").length == 0) {
            $("body").append('<canvas id="imgSizeCompress" class="hide"></canvas>')
        }
        let GrpvImgSizeCompressCanvas = $("#imgSizeCompress")[0];
        let GrpvImgSizeCompressCTX = GrpvImgSizeCompressCanvas.getContext("2d");
        let img = await imgLoadAsyn(obj.url)
        GrpvImgSizeCompressCanvas.width = img.width;
        GrpvImgSizeCompressCanvas.height = img.height;
        GrpvImgSizeCompressCTX.drawImage(img, 0, 0);
        return GrpvImgSizeCompressCanvas.toDataURL('image/jpeg', obj.size);
    }
}





function modalscroll() {
    $(".onscroll_headerchange").scroll(function () {
        onscroll_headerchange()
    });

    $(".Stickout_scroll").scroll(function () {
        Stickout();

    });


    $(".modal_scroll").scroll(function () {
        var md_scroll = $(this).scrollTop();
        if (md_scroll > 50) {
            $("[modal_coverscrollclass]").each(function () { $("[modal_coverscrollclass]").addClass($(this).attr("modal_coverscrollclass")) });

        }
        else {
            $("[modal_coverscrollclass]").each(function () { $("[modal_coverscrollclass]").removeClass($(this).attr("modal_coverscrollclass")) });
        }
    });
}
//$("#teammessages").scroll(function () {
//    $(".chatmessage .comp_msg:first-of-type").addClass("done");
//    $(".chatmessage .comp_msg:nth-last-of-type(1)").addClass("done");


//});
var mob, dsk;
if ($(window).width() > 769) {
    dsk = true
    mob = false
} else {
    dsk = false
    mob = true
}
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
function mscrollzero() { $(".modal").scrollTop(0); }
function sayhello(helloclass) {
    var mydate = new Date();
    var myhour = mydate.getHours();
    $(helloclass).css("height", $(document).height() - $("body").height());
    if (myhour < 12) {
        $(helloclass).find(".helloimg").attr("src", "../workplace_resfile/images/goodmorning.png")
    }
    else if (myhour < 17 && myhour > 11) {
        $(helloclass).find(".helloimg").attr("src", "../workplace_resfile/images/goodafternoon.png")
    }
    else if (myhour < 24 && myhour > 16) {
        $(helloclass).find(".helloimg").attr("src", "../workplace_resfile/images/goodevening.png")
    }

}

var fSelect = function (selectID) {
    if (selectID == undefined) {
        selectID = $('select')
    }
    if (selectID.length == 1) {
        selectID.formSelect();
    } else if (selectID.length > 1) {
        selectID.each(function () {
            $(this).formSelect()

        })
    }

    if (typeof formSelect != 'undefined' && $.isFunction(formSelect)) {

    }

}
let SelectInEle, htmldataEle;
var SelectInWrap = function (ele, obj) {
    obj = (obj == undefined) ? {} : obj
    if (ele != undefined) {
        if (obj.action == "pagination") {
            if (obj.pagination == false) {
                ele.addClass("paginationDisabled");
                $(".SelectinWrapPaginationLoader").remove();
            }
            if (obj.pagecount != undefined) {

                ele.attr("pagecount", obj.pagecount)


            }
            if (obj.stopprogress == true || obj.pagination == true) {
                ele.removeClass("paginationDisabled");
                $(".SelectinWrapPaginationLoader").remove();
            }





        } else if (obj.action == 'refresh') {
            let html = " "
            for (var i = 0; i < 5; i++) {
                html = html + '<div class="box50px w100-im animation_shining grey lighten-2 mb10px overflow_hidden"></div>'
            }

            $(".selectboxHTML").html(html)
        } else {
            ele.each(function () {
                ele = $(this)
                SelectInEle = ele;


                if (obj.selectedOption != undefined) {
                    ele.find("[selected]").removeAttr("selected");
                    for (var i = 0; i < obj.selectedOption.length; i++) {
                        SelectInEle.find("option[value='" + obj.selectedOption[i] + "']").attr("selected", "selected");
                    }

                }
                if (obj.htmldataEle != undefined) {
                    htmldataEle = obj.htmldataEle
                }



                if (ele != undefined) {
                    let option = '', checked, disable, multiple, closetrigger, themecolor, headerhtml, searchonclick, searchonkeyup, classList;
                    searchonclick = ele.attr("searchonclick");
                    searchonclear = ele.attr("searchonclear");
                    if (searchonclick != undefined) {
                        searchonclick = "selectBoxSearchButtonAction('" + ele.attr('id') + "')";
                    }
                    if (searchonclear != undefined) {
                        searchonclear = "selectBoxSearchClearButtonAction('" + ele.attr('id') + "')";
                    }


                    searchonkeyup = (ele.attr("searchonkeyup") == undefined) ? "GrpvInlineSearch({searchToggleEle:$('#SelectInBox').find('.searchToggleEle'),searchStringInp:$(this).val(),stringele:'.searchStringEle'});SelectboxOnchangeAction()" : ele.attr("searchonkeyup");

                    multiple = (ele.attr("multiple") == undefined) ? "radio" : 'checkbox';
                    closetrigger = (multiple == 'radio') ? 'SelectInBoxEle' : ''
                    themecolor = (ele.attr("themecolor") == undefined) ? "#2196f3" : ele.attr("themecolor");
                    headerhtml = ($(ele.attr("header-html-data-id")).html() == undefined) ? false : $(ele.attr("header-html-data-id")).html()
                    boundOptionData = ($(ele.attr("bound-option-data-id")).html() == undefined) ? false : $(ele.attr("bound-option-data-id")).html()
                    ele.find("option").each(function (index) {
                        let val = '', text = '';
                        val = $(this).attr("value");
                        text = ($(this).attr("html-data") == undefined) ? $(this).text() : $(this).attr("html-data");
                        text = (text == undefined) ? text : text;
                        val = (val == undefined) ? text : val;
                        val = (ele.attr("html-data") == undefined) ? val : $(this).attr("value");;
                        checked = ($(this).attr("selected") != undefined) ? "checked" : ''
                        disable = ($(this).attr("disabled") != undefined) ? true : false
                        classList = ($(this).attr("class") != undefined) ? $(this).attr("class") : ''


                        if ($(this).hasClass("SelectInOptiontitle")) {
                            if (text.replace(/\s/g, "").length > 0) {
                                option = option + "<div class='bold   padding10px'>" + text + "</div>"
                            }

                        } else {
                            disable = (disable == true) ? "disabled-content" : " "
                            classList = classList + " " + disable
                            option = option + '<div class="searchToggleEle"   ><div class="cr_toggle relative mb5px padding5px overflow_hidden brds5px  d-flex alignv ' + classList + '"> ' +
                                '<input type="' + multiple + '" name="SelectInBoxEle" class="cr_input ' + closetrigger + '"' + checked + ' value="' + val + '">' +
                                '<div class="cr_active wh100 absolute   topleft0px lighten-3 zindex_minus" style="color:' + themecolor + '">' +
                                '<div class="absolute topleft0px wh100 opacity_3" style="background:' + themecolor + ';"></div>' +
                                '<i class="fa fa-check  right-align just_fend fc_inherit flex_end absolute topright0px d-flex alignv   fa-5x wh100 right-align" aria-hidden="true"></i>' +
                                '</div>' +
                                '<div class="d-flex w100 text_ellipse1lines z-depth-1 bold4  borderbottom1pxed alignv padding10px5px bg_tran_white data searchStringEle">' + text + '</div> </div></div>'

                        }

                    });
                    if (multiple == "checkbox") {
                        option = option + '<div class="row mb0-im white z-depth-1 stickybottom padding10px"><button   class="btn-large w100 d-block waves-effect SelectInBox-trigger"  style="background:' + themecolor + '!important;">Done</button></div >'
                    }

                    let title = (obj.title == undefined) ? (ele.attr("title") == undefined) ? '' : ele.attr("title") : obj.title;
                    option = (option == undefined) ? ' ' : option;
                    if (boundOptionData != false) {
                        option = boundOptionData + option
                    }
                    if ($("#SelectInBox.open").length == 0) {
                        option = '<div class=" mh50vh"><div class="selectboxHTML">' + option + '</div>' +
                            '<div class="SelectboxOnchangeActionResult relative upwardeffect d-none wh100">' +
                            '<img src="../workplace_resfile/images/human_searchpic.png" class="wh100 containsize  opacity_3">' +
                            '<div class="  centerlize bold  brds5px center-align z-depth-1 bg_tran_white padding10px SelectboxOnchangeSearchMsg"></div>' +
                            '</div >'
                        if (headerhtml != false) {
                            option = '<div class="headerselectboxhtml">' + headerhtml + '</div> ' + option
                        }
                        let popup = GetEleHtml({ type: "DisplayBottomModal", html: option, title: title, themecolor: themecolor, modalid: "SelectInBox", searchInpId: "SelectInBoxSearchInp", searchButtonId: "SelectInBoxSearchButton", onclicksearchfn: searchonclick, onclearsearchfn : searchonclear, onkeyupsearchfn: searchonkeyup })
                        $("#SelectInBox").remove();
                        if ($("#SelectInBox").length == 0) {
                            $("body").append(popup);
                            $("#SelectInBox").modal();
                        }
                        if (!obj.listUpdate) {
                            $("#SelectInBox").modal("open");
                        }
                       


                    } else {

                        $("#SelectInBox").find(".selectboxHTML").html(option)
                        SelectboxOnchangeAction();
                    }
                }
            });

            let elePOint = ele
            if (ele.attr("pagination") != undefined) {

                $("#SelectInBox")[0].onscroll = function () {


                    let pos = $("#SelectInBox").find(".selectboxHTML").children().last()[0].getBoundingClientRect().bottom;

                    if (pos <= $(window).height() && !$(elePOint).hasClass("paginationDisabled") && !$(".SelectboxOnchangeActionResult").is(':visible') && $("#SelectInBox").scrollTop() != 0 && obj.action != 'refresh') {
                        console.log($("#SelectInBox").scrollTop())
                        elePOint.addClass("paginationDisabled");
                        let fn = elePOint.attr("pagination");
                        if (elePOint.attr("pagecount") == undefined) {
                            elePOint.attr("pagecount", 0)
                        }
                        elePOint.attr("pagecount", parseInt(elePOint.attr("pagecount")) + 1);
                        let html = (elePOint.attr("paginationonloadhtml") == undefined) ? '<div class="center-align padding10px  SelectinWrapPaginationLoader"><i class="material-icons grey-text text-darken-2 fa-spin">refresh</i></div>' : elePOint.attr("paginationonloadhtml");
                        $("#SelectInBox").find(".selectboxHTML").after(html)
                        selectBoxCallBack(elePOint, fn)
                        
                         
                    }
                }

            }
        }
    }



}
function selectBoxCallBack(ele, fnExp) {
    if (ele.attr("ng")) {

        let scope = angular.element(ele).scope();
        setTimeout(function () {
            scope.$apply(function () {
                scope.$eval(fnExp);
            });
        }, 1);
    } else {
        setTimeout(fnExp, 1)
    }
}
function selectBoxSearchClearButtonAction(eleId) {
    let ele = $("#" + eleId)
    let fnExp = ele.attr("searchonclear");
    ele.attr("pagecount", "1");
    selectBoxCallBack(ele, fnExp)
  
}
function selectBoxSearchButtonAction(eleId) {
    let ele = $("#" + eleId)
    let fnExp = ele.attr("searchonclick");
    ele.attr("pagecount", "1");
   
    selectBoxCallBack(ele, fnExp)
}
var selectInBoxSet = function (select) {

     
    $select = select
   $($select).find("option").each(function (index) {
        if ($(this).attr("selected") != undefined) {
             
            $($select).closest(".select-in-box").find(".select-in-data").html($(this).text());

        }

    })

}

$(document).on("click", ".SelectInBox-trigger", function () {
    let ele = $(this).closest(".selectboxHTML").find('[name="SelectInBoxEle"][checked]');
    let disStr = []
    if (ele.length > 0) {
        let x = [];
        for (var i = 0; i < ele.length; i++) {
            x.push(ele[i].value);
            disStr.push($(ele[i]).closest(".cr_toggle").find(".data").html())
        }
        SelectInEle.val(x);
    } else {
        SelectInEle.val(null);
    }
    var ap = (htmldataEle == undefined) ? SelectInEle : htmldataEle
    ap.closest(".select-in-box").find(".select-in-data").html(disStr.toString());
    htmldataEle = undefined
    $("#SelectInBox").modal("close");
    SelectInEle[0].dispatchEvent(new Event("change"));
    //  SelectInEle.trigger("change")

});
function SelectboxOnchangeAction() {
    if ($("#SelectInBox").find(".searchToggleEle").length != 0) {
        if ($('#SelectInBox').find('.searchToggleEle:visible').length == 0) {
            $('#SelectInBox').find(".SelectboxOnchangeActionResult").show();
            let msg = ($('#SelectInBox').find("#SelectInBoxSearchButton").is(":visible")) ? "Click on  <i class='material-icons vam'>search</i> Button For Advance Search" : "We are not found any result"
            $('#SelectInBox').find(".SelectboxOnchangeSearchMsg").html(msg)
            $('#SelectInBox').find("#SelectInBoxSearchButton").addClass("pulse blue")
        } else {
            $('#SelectInBox').find(".SelectboxOnchangeActionResult").hide();
            $('#SelectInBox').find("#SelectInBoxSearchButton").removeClass("pulse blue")
        }
    } else {
        $('#SelectInBox').find(".SelectboxOnchangeSearchMsg").html("No record found")
        $('#SelectInBox').find(".SelectboxOnchangeActionResult").show();
        $('#SelectInBox').find("#SelectInBoxSearchButton").removeClass("pulse blue")
    }


}
$(document).on("click", ".SelectInBoxEle[checked]", function (e) {

    $("#SelectInBox").modal("close");

});
$(document).on("change", ".SelectInBoxEle", function (e) {
    SelectInEle.val($(this).val());
    if (SelectInEle.closest(".select-in-box").find(".select-inp-event").length != 0) {
        SelectInEle.closest(".select-in-box").find(".select-inp-event").attr("value", $(this).val());
    }
    SelectInEle.find("[selected]").removeAttr("selected");
    SelectInEle.find("option[value='" + $(this).val() + "']").attr("selected", "selected");
    var ap = (htmldataEle == undefined) ? SelectInEle : htmldataEle
    if ($(this).closest(".cr_toggle").find(".data-in").length > 0) {
        ap.closest(".select-in-box").find(".select-in-data").html($(this).closest(".cr_toggle").find(".data-in").html());
    }
    else {
        ap.closest(".select-in-box").find(".select-in-data").html($(this).closest(".cr_toggle").find(".data").html());
    }


    htmldataEle = undefined
    $("#SelectInBox").modal("close");
    SelectInEle[0].dispatchEvent(new Event("change"));
    // SelectInEle.trigger("change")
    e.preventDefault();

});

$(document).on("click", ".select-in-trigger,[selectbox]", function () {
    $SelectBoxSelect = ($(this).hasClass("select-in-trigger")) ? $(this).closest(".select-in-box").find("select") : $($(this).attr("selectbox"));
    let Selections = ($(this).attr("selectbox_selected") != undefined) ? SplitIntoArray($(this).attr("selectbox_selected")) : (typeof $SelectBoxSelect.val() == "Array") ? $SelectBoxSelect.val() : SplitIntoArray($SelectBoxSelect.val());
    SelectInWrap($SelectBoxSelect, { selectedOption: Selections, htmldataEle: $(this) });
});


$(document).ready(function () {
    DomFn();

});
function DomFn() {
    GrpvScrollEleAction("window")
    //copy();
    basicModal();
    basicTabs($(".tabs:not(.modal .tabs)"));
    grpvsidenav();
    sayhello(".welcome_hello");


    progressbarLoad();
    view_videoSelfplay();
    Gcutter();
    if ($(".collapsible").length > 0) { $('.collapsible').collapsible(); }
    fSelect()

    seemoretext()

    modalscroll()
    mscrollzero()

    if ($(".on").length > 0) {
        $(".on").modal("open");
    }

    onvalue_range()
    if ($("#grpv_livetvnews").length > 0) {
        $("#grpv_livetvnews").modal({
            onCloseStart: function (modal, trigger) {
                $("iframe[name='newslivetv']").removeAttr("src");
                $("#newslivetvplayer video").remove();

            }
        });
    }

    $("#shortvideos").modal({

        onOpenEnd: function (modal, trigger) {  //shortvideoplay();
        },
        onCloseEnd: function (mdoal, trigger) {
            shortvideoclose($("#shortvideos"));

            window.location.href = "intent://SetFullScreen&do=false#Intent;scheme=http;";
        }
    });
    $("#shortvideos_single").modal({
        onOpenEnd: function (modal, trigger) {
        },
        onCloseEnd: function (mdoal, trigger) {
            shortvideoclose($("#shortvideos_single"));

            window.location.href = "intent://SetFullScreen&do=false#Intent;scheme=http;";
        }
    });

    $("#selectaudio_duration").modal({
        onOpenEnd: function (modal, trigger) {
            $("body").addClass("duartionpalyer_active");

            $(".audioclipdone").addClass($(".audioclipdone").attr("actioncallbtnclass"))
            $("#selectaudio_duration").attr({ "audiofistclippoint": "", "audiocliptrack": "", "audioclipcover": "", "audioclipname": "" });


            audiocutterstart(0);
        },
        onCloseStart: function (mdoal, trigger) {
            audiocutterclose();
        }
    });

    $("#cropimg_editimgboard").modal({
        onOpenEnd: function (modal, trigger) {
            cropimgmodal()
        },
        onCloseStart: function (modal, trigger) { }

    });
    $('input.textcounter, textarea.textcounter').characterCounter();
    DomsetDate();
    DomsetTime();

    $(".maxmin_width").each(function () {
        max_min_width_ele($(this))
    })

    $(".scrollfunction").scroll(function () {
        // $('.tabs').tabs();
        var scroll = $(this).scrollTop();

        if (scroll > 200) {
            $(".group-scrll-area").addClass("after-group-scroll-header ")
            $(".group-scrll-area").next().css("margin-top", "240px");
        }
        else {
            $(".group-scrll-area").removeClass("after-group-scroll-header ")
            $(".group-scrll-area").next().css("margin-top", "");
        }



    });


    $(".coverstyle_header_scroll").scroll(function () {
        var coverstyle_coverimg = $(this).find(".coverstyle_header .coverstyle_coverimg")[0].style.height;

        var scrollcp = $(this).scrollTop();
        var actualhe = $(this).find(".coverstyle_header .coverstyle_coverimg").attr("height")
        var height_virtual = $(this).find(".coverstyle_header .coverstyle_coverimg").attr("height-virtual")
        var traheig = actualhe - scrollcp
        if (coverstyle_coverimg != "0px") {
            $(this).find(".coverstyle_header .coverstyle_coverimg").css("height", traheig + "px");
            $(this).find(".coverstyle_header + .coverstyle_backcover").css("height", scrollcp + "px");

            $(this).find(".coverstyle_header").removeClass("collapse_mode_coverstyle");
            $(this).find(".hideofmin").attr("style", "display:")
        }

        else if (scrollcp <= height_virtual) {
            $(this).find(".coverstyle_header .coverstyle_coverimg").css("height", traheig + "px");
            $(this).find(".coverstyle_header + .coverstyle_backcover").css("height", scrollcp + "px");
        }
        if (coverstyle_coverimg == "0px") {
            $(this).find(".coverstyle_header").addClass("collapse_mode_coverstyle");
            $(this).find(".hideofmin").attr("style", "display:none!important")
        }

    });
    /*$('.mysmartdrp-trigger').dropdown(
        {
            inDuration: 300,
            outDuration: 225,
            constrainWidth: false,
            hover: false,

            belowOrigin: true,
            alignment: 'left'
        }
    );*/
    var devicewidth = $(window).width();
    //dom_pxvalue();
    background_img();
    $("[tgclass]").each(function () {
        if ($(this).hasClass("fixtg")) {
            var toggleClass = $(this).attr("tgclass");
            $(this).addClass(toggleClass)
        }

    });





    $(".right_pagination").scroll(function () {
        var right_pagination = $(this).attr("id")

        scroll_rightload(right_pagination);
    });


}

function Calender(ele, obj) {
    var ret;
    var instance = M.Datepicker.getInstance(ele);
    let setDefaultDate = false
    if (instance != undefined) {
        instance.destroy();
        setDefaultDate = false;
    }
    ele.datepicker({
        changeMonth: true,
        changeYear: true,
        setDefaultDate: setDefaultDate,
        //format: "dd mmm, yyyy",
        //disableDayFn: function (date) {
        //    if (date == 1) // getDay() returns a value from 0 to 6, 1 represents Monday
        //        return false;
        //    else
        //        return true;
        //}
        onOpen: function (datepicker, trigger) {
            if (this.$el[0].className.indexOf("CurrentDate") != -1) {
                today = true;
            } else { today = false; }
            if (ele.closest(".pickerbox").length != 0) {
                var x = ele.closest(".pickerbox").find(".datepicker-modal").css("z-index");
                ele.closest(".pickerbox").css("z-index", x)
            }

        },
        onClose: function (datepicker, trigger) {
            if (ele.closest(".pickerbox").length != 0) {
                setTimeout(function () { ele.closest(".pickerbox").css("z-index", "") }, 200)
            }
            ele.removeClass("readed")
        },
        disableDayFn: ((callbackDay) => {
            if (today == true) {
                let today = new Date();
                today = Date.now();
                let day = new Date();
                if (callbackDay < today && (day.getDay() != 1 || day.getDay() != 4)) {
                    return true;
                } else {
                    return false;
                }
            }
        })
    });
    if (typeof obj == 'object') {
        if (obj.open == true) {

            var instance = M.Datepicker.getInstance(ele);
            obj.rettypeof = (obj.rettypeof == undefined) ? null : obj.rettypeof;
            if (obj.rettypeof == null) {
                $("body").addClass("mycalenderscroll");
            }
            if (obj.setDate != undefined) {
                instance.setDate(obj.setDate)
            }

            ret = instance.open({ oncon: obj.rettypeof });

        }
    }
    if (ret != undefined) {
        return ret;
    }

}
function clock(ele) {
    if (ele.hasClass("readed")) {

        ele.removeClass("readed")
        ele.timepicker({
            onOpenStart: function (timepicker, trigger) {
                if (ele.closest(".pickerbox").length != 0) {
                    var x = ele.closest(".pickerbox").find(".timepicker-modal").css("z-index");
                    ele.closest(".pickerbox").css("z-index", x)
                }

            },
            onCloseStart: function (timepicker, trigger) {
                if (ele.closest(".pickerbox").length != 0) {
                    ele.closest(".pickerbox").css("z-index", "")
                }
                ele.removeClass("readed")
            },
            onCloseEnd: function (timepicker, trigger) {
                var d = timepicker
            },
        });
    }
}
function SetDateOnDatePicker(ele, date) {
    if (date == undefined) {
        date = new Date()
    } else {
        date = new Date();
        date.setDate(new Date().getDate() + 1);
    }
    ele.addClass("readed");

    Calender(ele);
    var instance = M.Datepicker.getInstance(ele);
    instance.setDate(date);
    return instance.toString();
}
function DomsetDate(ele) {
    if (ele == undefined) {
        ele = $(".SetcurrentDate")
    }
    ele.each(function () {
        if ($(this).attr("nextdategap") != undefined) {
            var dategap = $(this).attr("nextdategap");
            var x = SetDateOnDatePicker($(this), dategap);
            $(this).val(x)
        } else {
            var x = SetDateOnDatePicker($(this));
            $(this).val(x)
        }

    });
}
function DateTOGo(ele) {

    Calender(ele, { open: true });


}
$(document).on("click", ".datepicker", function () {
    DateTOGo($(this))
})
$(document).on("click", "[ondatepicker]", function () {
    DateTOGo($($(this).attr("ondatepicker")));
})

function SetTimeOnTimePicker() {
    var mydate = new Date();
    return mydate.toLocaleTimeString([], { timeStyle: 'short' });

}
function DomsetTime() {
    $(".SetcurrentTime").each(function () {
        var x = SetTimeOnTimePicker($(this));

        $(this).val(x)
    });
}
$(document).on("click", ".timepicker:not(.readed)", function () {
    $(this).addClass("readed")
    clock($(this))
    var instance = M.Timepicker.getInstance($(this));
    instance.open()
})


var GrpvWebCameraStrem, cameraRateDrawInterval, GrpvWebCameraresolvefn, GrpvWebCameraRejectedfn;
var GrpvWebCamera = async function (canvasboxobj) {
    canvasboxobj = (canvasboxobj == undefined) ? {} : canvasboxobj
    let canvasbox;
    if (canvasboxobj.id == undefined) {

        if (canvasboxobj.camstand == undefined || canvasboxobj.camstand == "Default") {
            if ($("#GrpvCamera").length == 0) {
                $("body").append(GetEleHtml({ type: 'DefaultCamera' }));
                basicModal($("#GrpvCamera"));
            }

        } else if (canvasboxobj.camstand == 'PopUpCamera') {

            if ($("#PopUpCamera").length == 0) {

                $("body").append(GetEleHtml(Object.assign(canvasboxobj, { type: 'PopUpCamera' })));
                basicModal($("#PopUpCamera"));
            }
        }
        canvasbox = $("#mainGrpvWebCamerabox")


    }
    else {
        canvasbox = canvasboxobj.id
    }
    if ($(".GrpvWebCameraVideo").length == 0) {
        canvasbox.append('<video class="GrpvWebCameraVideo   hide" webkit-playsinline="webkit - playsinline" playsinline="playsinline"></video>')
    }

    var cameratype = (canvasboxobj.cameratype == undefined) ? 'environment' : canvasboxobj.cameratype; //environment / user

    if (!canvasbox.closest(".modal").hasClass("open")) {
        canvasbox.closest(".modal").modal("open")
    }

    let videoEle = canvasbox.find(".GrpvWebCameraVideo")[0];
    let CanvasEle = canvasbox.find(".GrpvWebCameraCanvas")[0];
    let CanvasEleCtx = CanvasEle.getContext('2d');
    if (cameratype == "user") {
        canvasbox.find(".GrpvWebCameraCanvas").addClass("rot_nY180")
    }

    if (typeof canvasboxobj == "object" && ["close", "done"].includes(canvasboxobj.caction)) {
        if (canvasboxobj.caction == "close") {
            if ($("#GrpvCamera").length > 0) {
                $("#GrpvCamera").remove();
            }
            CloseGrpvWebCamera(canvasbox)
        } else if (canvasboxobj.caction == "done") {
            let imgdata = CanvasEle.toDataURL('image/jpeg')

            if (GrpvWebCameraresolvefn != undefined) {
                GrpvWebCameraresolvefn({ sts: true, url: imgdata });
            }
            GrpvWebCameraresolvefn = undefined

        }
    } else {
        canvasbox.find("[cameraOnloadedingClass]").addClass(canvasbox.find("[cameraOnloadedingClass]").attr("cameraOnloadedingClass"))
        return new Promise((resolve, reject) => {
            GrpvWebCameraresolvefn = resolve
            GrpvWebCameraRejectedfn = reject

            var GrpvWebCameraconstraints = { audio: false, video: { facingMode: cameratype, } }; //width: $(window).width(), height: $(window).height()
            if (navigator.mediaDevices === undefined) {
                navigator.mediaDevices = {};
            }
            if (navigator.mediaDevices.getUserMedia === undefined) {
                navigator.mediaDevices.getUserMedia = function (GrpvWebCameraconstraints) {
                    var getUserMedia = navigator.webkitGetUserMedia || navigator.mozGetUserMedia;
                    if (!getUserMedia) {
                        return Promise.reject(new Error('getUserMedia is not implemented in this browser'));
                    }
                    return new Promise(function (resolve, reject) {
                        getUserMedia.call(navigator, GrpvWebCameraconstraints, resolve, reject);
                    });
                }
            }
            navigator.mediaDevices.getUserMedia(GrpvWebCameraconstraints)
                .then(function (stream) {
                    GrpvWebCameraStrem = stream;
                    if ("srcObject" in videoEle) {
                        videoEle.srcObject = GrpvWebCameraStrem;
                    } else {
                        videoEle.src = window.URL.createObjectURL(GrpvWebCameraStrem);
                    }
                    videoEle.onloadedmetadata = function (e) {
                        videoEle.setAttribute('webkit-playsinline', 'webkit-playsinline');
                        videoEle.setAttribute('playsinline', 'playsinline');
                        videoEle.play();
                        videoEle.muted = true;
                        canvasbox.find("[cameraOnloadedingClass]").removeClass(canvasbox.find("[cameraOnloadedingClass]").attr("cameraOnloadedingClass"))
                    };
                })
                .catch(function (err) {

                    let msgerr;
                    if (err.name == "NotFoundError" || err.name == "DevicesNotFoundError") {
                        msgerr = "Required track is missing  "
                    } else if (err.name == "NotReadableError" || err.name == "TrackStartError") {
                        msgerr = "webcam or mic are already in use"
                    } else if (err.name == "OverconstrainedError" || err.name == "ConstraintNotSatisfiedError") {

                        msgerr = "constraints can not be satisfied by avb. devices"
                    } else if (err.name == "NotAllowedError" || err.name == "PermissionDeniedError") {
                        //permission denied in browser 
                        msgerr = "Please Give the permission of camera"
                    } else if (err.name == "TypeError" || err.name == "TypeError") {
                        //empty constraints object 
                        msgerr = "Empty constraints object"
                    } else {
                        msgerr = err.name
                    }
                    CloseGrpvWebCamera(canvasbox)
                    GrpvWebCameraresolvefn({ sts: "failed", error: err.name, errormsg: msgerr });
                });
            videoEle.addEventListener('loadedmetadata', function () {
                CanvasEle.width = videoEle.videoWidth;
                CanvasEle.height = videoEle.videoHeight;
                canvasbox.find("[cameraOnloadedingClass]").removeClass(canvasbox.find("[cameraOnloadedingClass]").attr("cameraOnloadedingClass"))
            });

            cameraRateDrawInterval = setInterval(function () {
                // CanvasEleCtx.translate(CanvasEle.width, 0);
                // CanvasEleCtx.scale(-1, 1);

                CanvasEleCtx.drawImage(videoEle, 0, 0)

                CanvasEleCtx.setTransform(1, 0, 0, 1, 0, 0);
                // console.log(0)

            }, 1)

        })

    }


}
function CloseGrpvWebCamera(canvasbox) {

    clearInterval(cameraRateDrawInterval)
    if (GrpvWebCameraStrem != undefined && GrpvWebCameraStrem.getTracks().length > 0) {
        GrpvWebCameraStrem.getTracks().forEach(function (track) {
            track.stop();
            if (GrpvWebCameraresolvefn != undefined) {
                GrpvWebCameraresolvefn({ sts: false });
            }

            GrpvWebCameraresolvefn = undefined
        });
    }
    if (canvasbox.closest(".modal").hasClass("open")) {
        canvasbox.closest(".modal").modal("close")
    }
}
$(document).on("click", ".GrpvCaptureDone", function () {
    GrpvWebCamera({ caction: 'done' })
})
$(document).on("click", ".GrpvCameraClose", function () {
    GrpvWebCamera({ caction: 'close' })
})

function progressbar(canvasid, max100per, linewidth, overlineColor, underlinecolor, textcolor) {
    if (overlineColor == undefined) {
        overlineColor = "#64dd17"
    }
    if (textcolor == undefined) {
        textcolor = overlineColor
    }
    if (underlinecolor == undefined) {
        underlinecolor = "#eeeeee"
    }
    if (linewidth == undefined) {
        linewidth = 2
    }
    var pgcanvas = canvasid.get(0);
    var pgcontext = pgcanvas.getContext("2d");
    var al = max100per;
    var start = 4.72;
    var cw = pgcanvas.width / 2;
    var ch = pgcanvas.height / 2;
    var diff;
    diff = al / 100 * Math.PI * 2;
    pgcontext.clearRect(0, 0, pgcanvas.width, pgcanvas.height);
    pgcontext.fillStyle = "#ededed";

    pgcontext.textAlign = "center";
    pgcontext.lineWidth = linewidth;

    pgcontext.beginPath();
    pgcontext.arc(cw, ch, (pgcanvas.width / 2) - 5, 0, 2 * Math.PI, false);
    pgcontext.strokeStyle = underlinecolor;
    pgcontext.stroke();
    // the pink arc
    pgcontext.beginPath();
    pgcontext.arc(cw, ch, (pgcanvas.width / 2) - 5, start, diff + start, false);
    pgcontext.strokeStyle = overlineColor;
    pgcontext.stroke();

    pgcontext.font = pgcanvas.width / 6 + "px  Verdana";
    // aligning the text around the given point
    pgcontext.textAlign = "center";
    pgcontext.textBaseline = "middle";
    pgcontext.fillStyle = textcolor;
    pgcontext.fillText(al + "%", cw, ch);
    var img = new Image();
    img.onload = function () {
        context.beginPath();
        context.arc(cw, ch, (pgcanvas.width / 2) - 5, 0, 2 * Math.PI, false);
        context.clip();
        context.closePath();
        context.globalCompositeOperation = 'destination-over';
        context.drawImage(img, 0, 0);

        context.fillText(al + "%", cw / 2, ch - 20);
        requestAnimationFrame(animate);
    };


}
function progressbarLoad(selector) {
    if (selector == undefined) {
        selector = $("[progressbar]")
    }

    selector.each(function () {
        var canvalues = $(this).attr("progressbar");
        var ary = canvalues.split(",");
        progressbar($(this), ary[0], ary[1], ary[2], ary[3]);
    });

}

function background_img() {
    $("[background-img]").each(function () {
        var address_img = $(this).attr("background-img");
        if (address_img != undefined && address_img != "" && address_img != " " && typeof address_img == "string") {
            $(this).css("background", "url('" + address_img + "')")
        }

    })
}
function fieldsreset(boxid) {
    if (boxid.find(".mce_inpclear").length != 0) {
        boxid.find(".mce_inpclear").each(function () {
            $(this).val(null);
            $(this)[0].dispatchEvent(new Event("change"));
        })

    }
    if (boxid.find(".mce_inpclearAttr").length != 0) { boxid.find(".mce_inpclearAttr").attr("value", null) }
    if (boxid.find(".mce_clearstyle").length != 0) { boxid.find(".mce_clearstyle").attr("style", null) }
    if (boxid.find(".mce_cruncheck").length != 0) {

        boxid.find(".mce_cruncheck").prop("checked", false);

    }
    if (boxid.find(".mce_cruncheckattr").length != 0) {
        boxid.find(".mce_cruncheckattr").removeAttr("checked");
    }
    if (boxid.find(".mce_altimgclear").length != 0) {
        boxid.find(".mce_altimgclear").each(function () {
            boxid.find(".mce_altimgclear").attr("src", $(this).attr("altimg"));
        });
    }
    if (boxid.find(".mce_imgclear").length != 0) {
        boxid.find(".mce_imgclear").attr("src", null);
    }
    if (boxid.attr("mce_removeattr") != undefined && boxid.attr("mce_removeattr") != '') {
        boxid.removeAttr(boxid.attr("mce_removeattr"))
    } else if (boxid.find("[mce_removeattr]").length != 0) {
        boxid.find(".mce_removeattr").removeAttr(boxid.find("[mce_removeattr]").attr("mce_removeattr"))
    }
    if (boxid.find("[mce_removeclass]").length != 0) {
        boxid.find("[mce_removeclass]").each(function () {
            $(this).removeClass($(this).attr("mce_removeclass"))

        });
    }
    if (boxid.find(".mce_removehtml").length != 0) {
        boxid.find(".mce_removehtml").each(function () {
            $(this).html("")

        });
    }
}
var dom_pxvalue = function (dompxele) {
    var window_width = $(window).width();

    if (window_width > 425) {
        window_width = 425
    }
    else if (window_width > 1024) {
        window_width = 1024
    }
    if (dompxele == undefined) {
        dompxele = $("[dompx_prop]");
    }

    dompxele.each(function () {
        var domcssprop = $(this).attr("dompx_prop");
        var domcssvalue = $(this).attr("dompx_value");
        if (domcssprop != undefined && domcssvalue != undefined) {


            window_width = $(window).width();

            if (window_width > 425) {
                window_width = 425
            }
            else if (window_width > 1024) {
                window_width = 1024
            }
            if ($(this).closest(".dompx").length != 0) {
                window_width = $(this).closest(".dompx").width();
            }


            var domindexprop = domcssprop.split(",");
            var domindexvalue = domcssvalue.split(",");
            var dompxcssstring = "";
            for (var i = 0; i < domindexprop.length; i++) {
                dompxcssstring = dompxcssstring + domindexprop[i] + ":" + window_width / domindexvalue[i] + "px;";
            }
            $(this).attr("style", dompxcssstring)
            $(this).find(".dompx_loader").hide();
        }
    });
    $("[dompx_calc_prop]").each(function () {
        var domheicssprop_calc = $(this).attr("dompx_calc_prop")
        var domindexprop_calc = domheicssprop_calc.split(",");
        var domcssvalue_calc = $(this).attr("dompx_calc_value")
        var domindexvalue_calc = domcssvalue_calc.split(",");
        var dompxcssstring_calc = "";
        for (var i = 0; i < domindexprop_calc.length; i++) {
            dompxcssstring_calc = dompxcssstring_calc + domindexprop_calc[i] + ":" + "calc(100vh - " + window_width / domindexvalue_calc[i] + "px );";
        }
        $(this).attr("style", dompxcssstring_calc)
    });

}
function dom_value(windowpxvalue) {
    var pxvalue = $(window).width() / windowpxvalue
    return pxvalue;
}
var GrpvSvg = function (ele) {
    if (ele != undefined) {
        ele.each(function () {



            let activepoint = $(this).attr("activepoint")
            let totalpoint = $(this).attr("totalpoint") - 1
            if (totalpoint != undefined && activepoint != undefined) {
                let heightofSvg = $(this).height();
                let widthofSvg = $(this).width();
                $(this).attr("viewBox", "0 0 110 110");
                let totallength = widthofSvg + 110 / totalpoint - 10
                let dashArryString = [];
                for (var i = 0; i < totalpoint; i++) {

                    dashArryString.push(totallength + " " + 10)




                }

                $(this).find(".default").attr("stroke-dashoffset", "362.5")
                $(this).find(".default").attr("stroke-dasharray", dashArryString.toString());
                if (activepoint > 0) {
                    if (!$(this).find(".active").is(":visible")) { $(this).find(".active").show(); }

                }

            }
        });
    } else {
        console.warn("In GrpvSvg fn ele not defined")

    }

}


function msg4s() {

    setTimeout(function () { $(".msg4s").fadeOut() }, 4000);
}
var videoheight, shortvideoreadystate_interval;
function shortvideoState() {
    shortvideoreadystate_interval = setInterval(function () {
        if ($("body").hasClass("FirstInteractionDone")) {
            var readystaeofshortvideo = $(".shortvideo_active").find("video").get(0).readyState;
            if (readystaeofshortvideo < 3) {
                $("#shortvideos").addClass("sv_loadingmode")
            } else {
                if ($("#shortvideos").hasClass("sv_loadingmode")) { $("#shortvideos").removeClass("sv_loadingmode") }
            }
        } else {
            clearInterval(shortvideoreadystate_interval)
        }
    }, 100)


}
function closeshoetvideoInterval() {
    clearInterval(shortvideoreadystate_interval)
}
function shortvideoPlayerCreate(getundermasterid) {
    //ssssssss
    $getundermasterid = getundermasterid
    //alert($getundermasterid.attr("id"));
    var srcshortvideo = $getundermasterid.find(".shortvideo_active").find(".Shortvideoplayer");
    var prevsrcvideo = $getundermasterid.find(".shortvideo_active").prev().find(".Shortvideoplayer");
    var nextsrcvideo = $getundermasterid.find(".shortvideo_active").next().find(".Shortvideoplayer");
    if (prevsrcvideo.find("video").length == 0) {
        if (prevsrcvideo != undefined && prevsrcvideo.length != 0) {
            //  videoSelfplay(prevsrcvideo, 0);
            // prevsrcvideo.find("video").attr("mute", "true");
        }
    }
    if (srcshortvideo.find("video").length == 0) {
        if (srcshortvideo != undefined && srcshortvideo.length != 0) {
            // videoSelfplay(srcshortvideo, 0);
            // srcshortvideo.find("video").attr("mute", "true");

        }

    }
    if (nextsrcvideo.find("video").length == 0) {
        if (nextsrcvideo != undefined && nextsrcvideo.length != 0) {
            // videoSelfplay(nextsrcvideo, 0);
            // nextsrcvideo.find("video").attr("mute", "true");

        }

    }
    srcshortvideo.find("video").removeClass("prevnextvideo");
    prevsrcvideo.find("video").addClass("prevnextvideo");
    nextsrcvideo.find("video").addClass("prevnextvideo");
    if ($getundermasterid.find(".shortvideo_active").prev().find(".Shortvideoplayer video").length > 0) {
        $getundermasterid.find(".shortvideo_active").prev().prev().find(".Shortvideoplayer video").attr("src", "");
        $getundermasterid.find(".shortvideo_active").prev().prev().find(".Shortvideoplayer video").remove();
    }
    if ($getundermasterid.find(".shortvideo_active").next().find(".Shortvideoplayer video").length > 0) {
        $getundermasterid.find(".shortvideo_active").next().next().find(".Shortvideoplayer video").attr("src", "");
        $getundermasterid.find(".shortvideo_active").next().next().find(".Shortvideoplayer video").remove();
    }
    if ($getundermasterid.find(".prevnextvideo").length > 0) {
        $getundermasterid.find(".prevnextvideo").each(function () {
            try {
                if ($(this).get(0).paused == false) {
                    $(this).get(0).pause();
                }
            }
            catch (err) { alert(err) }
        });
    }
    if (srcshortvideo.length != 0) {
        videoSelfplay(srcshortvideo, 0, "on");
        srcshortvideo.find("video").get(0).onended = function () {
            if ($getundermasterid.hasClass("autoscroll")) {
                videoswipeUpDown(getundermasterid.attr("id"), "u")
            } else {
                srcshortvideo.find("video").get(0).play()
                // srcshortvideo.find("video").get(0).loop = true;
            }
        }

    }
    else {
        alert("Video Not found")
    }
    if ($getundermasterid.find(".prevnextvideo").length > 0) {
        $getundermasterid.find(".prevnextvideo").each(function () {
            try {
                if ($(this).get(0).paused == false) {
                    $(this).get(0).pause();
                }
            }
            catch (err) { alert(err) }
        });
    }
}
function shortvideoplay(masterid) {
    $masterid = $("#" + masterid);
    if (!$masterid.hasClass("DomFirstInteractionDone")) {
        detectswipe(masterid, videoswipeUpDown);
        $masterid.addClass("DomFirstInteractionDone")
    }
    if (!$masterid.hasClass("FirstInteractionDone")) {
        $masterid.addClass("FirstInteractionDone")
        $masterid.find(".shortvideo_container").scrollTop(0)
        videoheight = $masterid.height();
        //$masterid.find(".shortvideo_videotimeline").first().addClass("shortvideo_active");
        $masterid.find(".shortvideo_videotimeline:first-child").addClass("shortvideo_active");
        shortvideoPlayerCreate($masterid);
        resetshotvideoControl($masterid);
        // videoSelfplay($masterid.find(".shortvideo_active").find(".Shortvideoplayer"),0,"on");

        //  shortvideoState()
    }
    $masterid.removeClass("newvideinproceess bottomloader")

}

function detectswipe(el, func) {
    swipe_det = new Object();
    swipe_det.sX = 0;
    swipe_det.sY = 0;
    swipe_det.eX = 0;
    swipe_det.eY = 0;
    var min_x = 20;  //min x swipe for horizontal swipe
    var max_x = 80;  //max x difference for vertical swipe
    var min_y = 80;  //min y swipe for vertical swipe
    var max_y = 50;  //max y difference for horizontal swipe
    var direc = "";
    ele = document.getElementById(el);
    ele.addEventListener('touchstart', function (e) {
        var t = e.touches[0];
        swipe_det.sX = t.screenX;
        swipe_det.sY = t.screenY;
    }, false);
    ele.addEventListener('touchmove', function (e) {

        e.preventDefault();
        var t = e.touches[0];
        swipe_det.eX = t.screenX;
        swipe_det.eY = t.screenY;
    }, false);
    ele.addEventListener('touchend', function (e) {
        //horizontal detection
        if ((((swipe_det.eX - min_x > swipe_det.sX) || (swipe_det.eX + min_x < swipe_det.sX)) && ((swipe_det.eY < swipe_det.sY + max_y) && (swipe_det.sY > swipe_det.eY - max_y)))) {
            if (swipe_det.eX > swipe_det.sX) direc = "r";
            else direc = "l";
        }
        //vertical detection
        if ((((swipe_det.eY - min_y > swipe_det.sY) || (swipe_det.eY + min_y < swipe_det.sY)) && ((swipe_det.eX < swipe_det.sX + max_x) && (swipe_det.sX > swipe_det.eX - max_x)))) {
            if (swipe_det.eY > swipe_det.sY) direc = "d";
            else if (swipe_det.eY != 0) direc = "u";
        }
        if (direc != "") {
            if (typeof func == 'function') func(el, direc);
        }
        direc = "";
        swipe_det.eY = 0;
    }, false);

}

function videoswipeUpDown(el, d) {
    var dswipeid = $("#" + el);
    if (d == "d") {
        goupvideo(dswipeid)
    }
    else if (d == "u") {
        godownvideo(dswipeid)
    }
}
var countview = 0;
function godownvideo(swipeundermasterid) {
    $downswipeundermasterid = swipeundermasterid;
    if ($downswipeundermasterid.find(".shortvideo_active").next().length != 0) {
        $downswipeundermasterid.find(".shortvideo_active").find("video").get(0).pause();
        $downswipeundermasterid.find(".shortvideo_active").find("video").get(0).currentTime = 0;
        var FeedID = $downswipeundermasterid.find('.shortvideo_active').attr("FeedID");
        var videocurrenttime = $downswipeundermasterid.find('.shortvideo_active').find(".onpathloaded").attr("videocurrenttime");
        if (videocurrenttime == undefined) {
            videocurrenttime = 0;
        }
        videocurrenttime = parseInt(videocurrenttime);
        var FeedChannelID = $("#user_FeedChannelID").val();
        //countview=countview+1;
        //alert(FeedID);
        crm_Insert_Feed_Views(FeedID, FeedChannelID, videocurrenttime);
        //  user_FeedChannelID($downswipeundermasterid.find(".shortvideo_active")).next().addClass("shortvideo_active");
        $downswipeundermasterid.find(".shortvideo_active").next().addClass("shortvideo_active");
        $downswipeundermasterid.find(".shortvideo_active").prev().removeClass("shortvideo_active");
        shortvideoPlayerCreate($downswipeundermasterid);
        resetshotvideoControl($downswipeundermasterid)
        $downswipeundermasterid.find(".shortvideo_active").find("video").get(0).play();

    }
    else {
        $downswipeundermasterid.addClass("bottomloader");

    }
    if ($downswipeundermasterid.find(".shortvideo_active").nextAll().length < 3 && !$downswipeundermasterid.hasClass("newvideinproceess")) {
        var FeedChannelID = "0";
        var ObjectTypeID = "0";
        var ContactID = "";
        var FeedbyFeedChannelFlag = "0";
        var FeedType = "Main";
        var btntype = $("#shortvideos").attr("btntype");
        var FeedObjectTypeID = "50";
        $downswipeundermasterid.addClass("newvideinproceess");
        if ($downswipeundermasterid.attr("id") == "SpinVideos_single" || $downswipeundermasterid.attr("id") == "shortvideos_single") {

            FeedChannelID = $("#shortvideos_single").attr("FeedChannelID");
            ObjectTypeID = $("#shortvideos_single").attr("ObjectTypeID");
            ContactID = $("#shortvideos_single").attr("ContactID");
            FeedbyFeedChannelFlag = "1";
            FeedType = "";
            btntype = $("#shortvideos_single").attr("btntype");
        }
        else if ($downswipeundermasterid.attr("id") == "feedpostwithphoto") {
            FeedObjectTypeID = "6";

        }

        var PageNo = $downswipeundermasterid.find(".shortvideo_videotimeline").last().attr("PageNo");
        PageNo = parseInt(PageNo);

        var SearchID = $downswipeundermasterid.find(".shortvideo_videotimeline").last().attr("SearchID");
        var prevPageno = PageNo - 1;
        var DonotIncludeFeed = "0";
        var itemLen = $downswipeundermasterid.find(".shortvideo_videotimeline[PageNo='" + prevPageno + "']").length;
        if (itemLen > 0) {
            $downswipeundermasterid.find(".shortvideo_videotimeline[PageNo='" + prevPageno + "']").remove();
        }

        PageNo = PageNo + 1;
        if ($downswipeundermasterid.attr("id") == "feedpostwithphoto") {
            PageNo = PageNo - 1;
            if (PageNo == 0) {
                PageNo = 1;
            }
            if (PageNo == 1) {
                SearchID = "0";
            }
            DonotIncludeFeed = $downswipeundermasterid.attr("FeedID");
        }



        var LatestFlag = $("#shortvideos").attr("LatestFlag");
        var PopularFlag = $("#shortvideos").attr("PopularFlag");
        var SuggestedFlag = $("#shortvideos").attr("SuggestedFlag");
        var Following = $("#shortvideos").attr("Following");
        var TrendTypeID = "2";
        var TrendingParameterID = "50";

        //if($downswipeundermasterid.attr("id")=="shortvideos_single"){

        //     GetAllSpinVideos(FeedChannelID,PageNo,SearchID,"","0","",ContactID,"Append");
        //}
        //else{
        if (btntype != "Country" && btntype != "State" && btntype != "City" && btntype != "Locality" && btntype != "HashTag" && btntype != "HashTagCategory") {
            if ($downswipeundermasterid.attr("id") == "SpinVideos_single" || $downswipeundermasterid.attr("id") == "shortvideos_single") {
                LatestFlag = "0";
                PopularFlag = "0";
                SuggestedFlag = "0";
                Following = "0";
            }
            M.toast({ html: "loading new" }, 1000);
            setTimeout(function () {
                $("#toast-container").remove();
            }, 2000)
            //crm_get_Feed_media(FeedObjectTypeID, LatestFlag, PopularFlag, SuggestedFlag, SuggestedFeedChannelID, PageNo, SearchID,FollowingFlag, FeedByFeedChannelID, FeedByFeedChannelFlag,appendtype,type,FeedID)
            // alert(FeedObjectTypeID+" "+$downswipeundermasterid.attr("id"));
            crm_get_Feed_media(FeedObjectTypeID, LatestFlag, PopularFlag, SuggestedFlag, "0", PageNo, SearchID, Following, FeedChannelID, FeedbyFeedChannelFlag, "Append", FeedType, "0", "", DonotIncludeFeed);
        }
        else {
            var CurrentCountry = "0";
            var CurrentState = "0";
            var CurrentCity = "0";
            var CurrentLocality = "0";


            if (btntype == undefined) {
                btntype = "Latest";
            }
            var value = $("#shortvideos").attr("value");
            if (value == undefined) {
                value = "";
            }

            if (btntype == "Country") {
                CurrentCountry = value;
            }
            else if (btntype == "State") {
                CurrentState = value;
            }
            else if (btntype == "City") {
                CurrentCity = value;
            }
            else if (btntype == "Locality") {
                CurrentLocality = value;
            }
            else if (btntype == "HashTagCategory") {
                TrendTypeID = $("#shortvideos").attr("TrendTypeID");
                TrendingParameterID = $("#shortvideos").attr("TrendingParameterID");
                CurrentCountry = 0;
                CurrentState = 0;
                CurrentCity = 0;
                CurrentLocality = 0;
            }
            else {
                CurrentCountry = 0;
                CurrentState = 0;
                CurrentCity = 0;
                CurrentLocality = 0;
            }
            var SelectedLanguages = $("#shortvideos").attr("SelectedLanguages");
            if ($downswipeundermasterid.attr("id") == "SpinVideos_single" || $downswipeundermasterid.attr("id") == "shortvideos_single") {
                TrendTypeID = $("#shortvideos_single").attr("TrendTypeID");
                TrendingParameterID = $("#shortvideos_single").attr("TrendingParameterID");
                SelectedLanguages = $("#shortvideos_single").attr("SelectedLanguages");
                SearchID = $("#shortvideos_single").attr("SearchID");
            }

            //shortvideoclose();
            M.toast({ html: "loading new" }, 1000);
            setTimeout(function () {
                $("#toast-container").remove();
            }, 2000)
            crm_get_Feed_Trend_Spin_feeds(TrendTypeID, TrendingParameterID, "0", CurrentCountry, CurrentState, CurrentCity, CurrentLocality,
                "5000", "1", PageNo, SearchID, "50", SelectedLanguages, "Append", FeedType, "0");

        }
        //}



    }

}
function goupvideo(upswipeundermasterid) {
    $upswipeundermasterid = upswipeundermasterid;
    if ($upswipeundermasterid.find(".shortvideo_active").prev().length != 0) {
        $upswipeundermasterid.find(".shortvideo_active").find("video").get(0).pause();
        $upswipeundermasterid.find(".shortvideo_active").find("video").get(0).currentTime = 0;
        $upswipeundermasterid.find(".shortvideo_active").prev().addClass("shortvideo_active");
        $upswipeundermasterid.find(".shortvideo_active").next().removeClass("shortvideo_active");
        shortvideoPlayerCreate($upswipeundermasterid);
        resetshotvideoControl($upswipeundermasterid)
        $upswipeundermasterid.find(".shortvideo_active").find("video").get(0).play();
    } else {// $("#shortvideos").addClass("refreshloader") 
    }

    if ($upswipeundermasterid.find(".shortvideo_active").prevAll().length < 3 && !$upswipeundermasterid.hasClass("newvideinproceess")) {

        var FeedChannelID = "0";
        var ObjectTypeID = "0";
        var ContactID = "";
        var FeedbyFeedChannelFlag = "0";
        var FeedType = "Main";
        var FeedObjectTypeID = "50";
        var btntype = $("#shortvideos").attr("btntype");
        var DonotIncludeFeed = "0";
        $upswipeundermasterid.addClass("newvideinproceess");
        if ($upswipeundermasterid.attr("id") == "SpinVideos_single" || $upswipeundermasterid.attr("id") == "shortvideos_single") {

            FeedChannelID = $("#shortvideos_single").attr("FeedChannelID");
            ObjectTypeID = $("#shortvideos_single").attr("ObjectTypeID");
            ContactID = $("#shortvideos_single").attr("ContactID");
            FeedbyFeedChannelFlag = "1";
            FeedType = "";
            btntype = $("#shortvideos_single").attr("btntype");
        }
        else if ($downswipeundermasterid.attr("id") == "feedpostwithphoto") {
            FeedObjectTypeID = "6";
            DonotIncludeFeed = $downswipeundermasterid.attr("FeedID");
        }

        var PageNo = $upswipeundermasterid.find(".shortvideo_videotimeline").first().attr("PageNo");
        PageNo = parseInt(PageNo);
        var SearchID = $upswipeundermasterid.find(".shortvideo_videotimeline").first().attr("SearchID");
        var prevPageno = PageNo + 1;
        var itemLen = $upswipeundermasterid.find(".shortvideo_videotimeline[PageNo='" + prevPageno + "']").length;

        if (PageNo - 1 != 0) {
            if (itemLen > 0) {
                $upswipeundermasterid.find(".shortvideo_videotimeline[PageNo='" + prevPageno + "']").remove();
            }
            PageNo = PageNo - 1;


            var LatestFlag = $("#shortvideos").attr("LatestFlag");
            var PopularFlag = $("#shortvideos").attr("PopularFlag");
            var SuggestedFlag = $("#shortvideos").attr("SuggestedFlag");
            var Following = $("#shortvideos").attr("Following");
            var TrendTypeID = "2";
            var TrendingParameterID = "50";


            //if($downswipeundermasterid.attr("id")=="shortvideos_single"){

            //    GetAllSpinVideos(FeedChannelID,PageNo,SearchID,"","0","",ContactID,"PreAppend");
            //}
            //else{
            if (btntype != "Country" && btntype != "State" && btntype != "City" && btntype != "Locality" && btntype != "HashTag" && btntype != "HashTagCategory") {
                if ($upswipeundermasterid.attr("id") == "SpinVideos_single" || $upswipeundermasterid.attr("id") == "shortvideos_single") {
                    LatestFlag = "0";
                    PopularFlag = "0";
                    SuggestedFlag = "0";
                    Following = "0";
                    FeedType = "";
                }
                M.toast({ html: "loading new" }, 1000);
                setTimeout(function () {
                    $("#toast-container").remove();
                }, 2000)
                crm_get_Feed_media(FeedObjectTypeID, LatestFlag, PopularFlag, SuggestedFlag, "0", PageNo, SearchID, Following, FeedChannelID, FeedbyFeedChannelFlag, "Append", FeedType, "0", "", DonotIncludeFeed);
            }
            else {
                var CurrentCountry = "0";
                var CurrentState = "0";
                var CurrentCity = "0";
                var CurrentLocality = "0";


                if (btntype == undefined) {
                    btntype = "Latest";
                }
                var value = $("#shortvideos").attr("value");
                if (value == undefined) {
                    value = "";
                }

                if (btntype == "Country") {
                    CurrentCountry = value;
                }
                else if (btntype == "State") {
                    CurrentState = value;
                }
                else if (btntype == "City") {
                    CurrentCity = value;
                }
                else if (btntype == "Locality") {
                    CurrentLocality = value;
                }
                else if (btntype == "HashTagCategory") {
                    TrendTypeID = $("#shortvideos").attr("TrendTypeID");
                    TrendingParameterID = $("#shortvideos").attr("TrendingParameterID");
                    CurrentCountry = 0;
                    CurrentState = 0;
                    CurrentCity = 0;
                    CurrentLocality = 0;
                }
                else {
                    CurrentCountry = 0;
                    CurrentState = 0;
                    CurrentCity = 0;
                    CurrentLocality = 0;
                }
                var SelectedLanguages = $("#shortvideos").attr("SelectedLanguages");
                if ($upswipeundermasterid.attr("id") == "SpinVideos_single" || $upswipeundermasterid.attr("id") == "shortvideos_single") {
                    TrendTypeID = $("#shortvideos_single").attr("TrendTypeID");
                    TrendingParameterID = $("#shortvideos_single").attr("TrendingParameterID");
                    SelectedLanguages = $("#shortvideos_single").attr("SelectedLanguages");
                    SearchID = $("#shortvideos_single").attr("SearchID");
                }
                //shortvideoclose();
                M.toast({ html: "loading new" }, 1000);
                setTimeout(function () {
                    $("#toast-container").remove();
                }, 2000)
                crm_get_Feed_Trend_Spin_feeds(TrendTypeID, TrendingParameterID, "0", CurrentCountry, CurrentState, CurrentCity, CurrentLocality, "5000", "1", PageNo, SearchID, "50", SelectedLanguages, "Append", FeedType, "0");

            }
        }
        //}

    }

}
function crm_Insert_Feed_Views(FeedID, FeedChannelID, DurationInSeconds) {
    if (DurationInSeconds == undefined || DurationInSeconds == null) {
        DurationInSeconds = "0";
    }
    $.ajax({
        type: "GET",
        url: "https://www.grapevine.work/workplace/crm_Insert_Feed_Views",
        data: { FeedID: FeedID, FeedChannelID: FeedChannelID, DurationInSeconds: DurationInSeconds },
        //async:false,
        success: function (response) {

        }
    })
}


function GetAllSpinVideos(FeedChannelID, PageNo, SearchID, SearchString, FeedID, type, ContactID, appendtype, FeedObjectTypeID) {
    $.ajax({
        type: "GET",
        url: "/workplace/GetAllSpinVideos",
        data: {
            FeedChannelID: FeedChannelID, PageNo: PageNo, SearchID: SearchID,
            SearchString: SearchString, FeedID: FeedID, ContactID: ContactID, FeedObjectTypeID: FeedObjectTypeID
        },
        async: true,
        success: function (response) {
            if (type == "Main") {
                //response = $compile(response)($scope)

                if (PageNo == "1") {
                    if (FeedObjectTypeID == "50") {

                        $("#SpinVideos").html(response);
                        //$("#SpinVideos").find(".shortvideo_videotimeline").first().addClass("shortvideo_active");
                    }
                    else {
                        $("#AllPhotos").html(response);
                    }



                }
                else {
                    if (FeedObjectTypeID == "50") {
                        $("#SpinVideos").append(response);
                        //$("#SpinVideos").find(".shortvideo_videotimeline").first().addClass("shortvideo_active");
                    }
                    else {
                        $("#AllPhotos").append(response);
                    }

                }
                if (FeedObjectTypeID == "50") {
                    setTimeout(function () {
                        shortvideoplay("shortvideos");
                        seemoretext();
                    }, 500)

                }
                //else{
                //    shortvideoclose($("#feedpostwithphoto"));
                //    shortvideoplay("feedpostwithphoto");
                //}

            }
            else {
                //response = $compile(response)($scope)
                if (PageNo == "1") {
                    $("#SpinVideos_single").html(response);
                }
                else {
                    if (appendtype == "Append") {
                        $("#SpinVideos_single").append(response);
                    }
                    else {
                        $("#SpinVideos_single").prepend(response);
                    }

                }
                shortvideoclose($("#shortvideos_single"));
                shortvideoplay("shortvideos_single");
                seemoretext();
            }

        }
    });


}

function crm_get_Feed_Trend_Spin_feeds(TrendTypeID, TrendingParameterID, TrendFeedChannelID, CurrentCountry, CurrentState, CurrentCity, CurrentLocality, LookbackHours, Isposted, PageNo, SearchID, FeedObjectTypeID, LanguageIDList, appendtype, type, FeedID) {
    $.ajax({
        type: "GET",
        url: "/workplace/crm_get_Feed_Trend_Spin_feeds",
        data: {
            TrendTypeID: TrendTypeID, TrendingParameterID: TrendingParameterID, TrendFeedChannelID: TrendFeedChannelID,
            CurrentCountry: CurrentCountry, CurrentState: CurrentState, CurrentCity: CurrentCity,
            CurrentLocality: CurrentLocality, LookbackHours: LookbackHours, Isposted: Isposted,
            PageNo: PageNo, SearchID: SearchID, FeedObjectTypeID: FeedObjectTypeID,
            LanguageIDList: LanguageIDList
        },
        success: function (response) {
            //M.toast({html:response},1000);
            //setTimeout(function () {
            //    $("#toast-container").remove();
            //}, 2000);
            if (response.trim() == "") {
                if (FeedObjectTypeID == "50") {
                    $("#SpinVideos").removeClass("newvideinproceess bottomloader");
                    $("#SpinVideos_single").removeClass("newvideinproceess bottomloader");
                }
                else {
                    $("#feedpostwithphoto").removeClass("newvideinproceess bottomloader");

                }

                M.toast({ html: "No video found." }, 1000);
                setTimeout(function () {
                    $("#toast-container").remove();
                }, 2000);
                return false;
            }
            if (type == "Main") {
                //if (PageNo == "1") {
                //    $("#SpinVideos").html(response);
                //    $("#SpinVideos").find(".shortvideo_videotimeline").first().addClass("shortvideo_active");
                //}
                //else {
                //    if (appendtype == "Append") {
                //        $("#SpinVideos").append(response);
                //    }
                //    else {
                //        $("#SpinVideos").prepend(response);
                //    }

                //}
                ////shortvideoclose($("#shortvideos"));
                //shortvideoplay("shortvideos");
                if (PageNo == "1") {
                    if (FeedObjectTypeID == "50") {
                        $("#SpinVideos").html(response);
                        $("#SpinVideos").find(".shortvideo_videotimeline").first().addClass("shortvideo_active");
                    }
                    else {
                        $("#AllPhotos").html(response);
                        $("#AllPhotos").find(".shortvideo_videotimeline").first().addClass("shortvideo_active");

                    }

                }
                else {
                    if (FeedObjectTypeID == "50") {
                        if (appendtype == "Append") {
                            $("#SpinVideos").append(response);
                        }
                        else {
                            $("#SpinVideos").prepend(response);
                        }
                    }
                    else if (FeedObjectTypeID == "6") {
                        if (appendtype == "Append") {
                            $("#AllPhotos").append(response);
                        }
                        else {
                            $("#AllPhotos").prepend(response);
                        }


                    }

                }
                if (FeedObjectTypeID == "50") {
                    shortvideoplay("shortvideos");
                }
                //else if(FeedObjectTypeID=="6"){
                //    shortvideoplay("feedpostwithphoto");
                //}
            }
            else {
                if (PageNo == "1") {
                    $("#SpinVideos_single").html(response);
                    $("#SpinVideos_single").find(".shortvideo_videotimeline").first().addClass("shortvideo_active");
                }
                else {
                    if (appendtype == "Append") {
                        $("#SpinVideos_single").append(response);
                    }
                    else {
                        $("#SpinVideos_single").prepend(response);
                    }

                }
                //shortvideoclose($("#SpinVideos_single"));
                shortvideoplay("SpinVideos_single");

                setTimeout(function () {
                    if (FeedID != null && FeedID != undefined && FeedID != "" && FeedID != "0") {
                        if ($("#shortvideos_single").find(".shortvideo_active").find("video").length > 0) {
                            $("#shortvideos_single").find(".shortvideo_active").find("video").get(0).pause();
                        }

                        $("#shortvideos_single").find(".shortvideo_videotimeline").removeClass("shortvideo_active");
                        $("#shortvideos_single").find(".shortvideo_videotimeline[FeedID='" + FeedID + "']").addClass("shortvideo_active");

                        shortvideoPlayerCreate($("#shortvideos_single"));
                        resetshotvideoControl($("#shortvideos_single"))
                        $("#shortvideos_single").find(".shortvideo_active").find("video").get(0).play();

                    }

                }, 500);
            }

            //shortvideoclose($("#shortvideos"));

        }
    })
}
var CountLoad = 0;
function crm_get_Feed_media(FeedObjectTypeID, LatestFlag, PopularFlag, SuggestedFlag, SuggestedFeedChannelID,
    PageNo, SearchID, FollowingFlag, FeedByFeedChannelID, FeedByFeedChannelFlag, appendtype, type, FeedID, SearchString,
    DonotIncludeFeed) {
    if (SearchString == undefined || SearchString == null) {
        SearchString = "";
    }
    if (DonotIncludeFeed == undefined || DonotIncludeFeed == null) {
        DonotIncludeFeed = "0";
    }
    $.ajax({
        type: "GET",
        url: "/workplace/crm_get_Feed_media",
        data: {
            FeedObjectTypeID: FeedObjectTypeID, LatestFlag: LatestFlag, PopularFlag: PopularFlag,
            SuggestedFlag: SuggestedFlag, SuggestedFeedChannelID: SuggestedFeedChannelID,
            PageNo: PageNo, SearchID: SearchID,
            FollowingFlag: FollowingFlag, FeedByFeedChannelID: FeedByFeedChannelID, FeedByFeedChannelFlag: FeedByFeedChannelFlag,
            SearchString: SearchString, DonotIncludeFeed: DonotIncludeFeed
        },
        success: function (response) {
            CountLoad = 0;
            //M.toast({html:response},1000);
            //setTimeout(function () {
            //    $("#toast-container").remove();
            //}, 2000);
            if (response.trim() == "") {
                //alert("blank "+ FeedObjectTypeID);
                if (FeedObjectTypeID == "50") {
                    $("#SpinVideos").removeClass("newvideinproceess bottomloader");
                    $("#SpinVideos_single").removeClass("newvideinproceess bottomloader");
                }
                else {
                    $("#feedpostwithphoto").removeClass("newvideinproceess bottomloader");
                }
                M.toast({ html: "No video found." }, 1000);
                setTimeout(function () {
                    $("#toast-container").remove();
                }, 2000);
                return false;
            }
            if (type == "Main") {
                //alert(FeedObjectTypeID+" "+response);
                if (PageNo == "1") {
                    if (FeedObjectTypeID == "50") {
                        $("#SpinVideos").html(response);
                        $("#SpinVideos").find(".shortvideo_videotimeline").first().addClass("shortvideo_active");
                    }
                    else {
                        $("#AllPhotos").append(response);
                        $(".photo_feed_back").addClass("hide");
                        $(".post-content[feedobjecttype='Photo']").remove();
                        $(".post_feedback[feedobjecttype='Photo']").remove();
                        view_videoSelfplay();
                        //$("#AllPhotos").find(".shortvideo_videotimeline").first().addClass("shortvideo_active");
                        //setTimeout(function () {
                        //DomFn();
                        var FeedObjectType = $("#feedpostwithphoto").attr("FeedObjectType");
                        if (FeedObjectType == "Video Clip") {
                            $("#AllPhotos").find(".post-content[FeedObjectType='Photo']").remove();
                            $("#AllPhotos").find(".post_feedback[FeedObjectType='Photo']").remove();
                        }
                        //}, 100);
                    }

                }
                else {
                    if (FeedObjectTypeID == "50") {
                        if (appendtype == "Append") {
                            $("#SpinVideos").append(response);
                        }
                        else {
                            $("#SpinVideos").prepend(response);
                        }
                    }
                    else if (FeedObjectTypeID == "6") {
                        if (appendtype == "Append") {
                            $("#AllPhotos").append(response);
                            $(".photo_feed_back").addClass("hide");
                        }
                        else {

                            $("#AllPhotos").prepend(response);
                            view_videoSelfplay()
                            $(".photo_feed_back").addClass("hide");
                        }
                        $(".post-content[feedobjecttype='Photo']").remove();
                        $(".post_feedback[feedobjecttype='Photo']").remove();
                        // setTimeout(function () {
                        //DomFn();
                        var FeedObjectType = $("#feedpostwithphoto").attr("FeedObjectType");
                        if (FeedObjectType == "Video Clip") {
                            $("#AllPhotos").find(".postwithgroup[FeedObjectType='Photo']").remove();
                        }
                        //}, 100);
                    }

                }
                if (FeedObjectTypeID == "50") {
                    shortvideoplay("shortvideos");
                }
                //else if(FeedObjectTypeID=="6"){
                //    shortvideoplay("feedpostwithphoto");
                //}
                //shortvideoclose($("#shortvideos"));

            }
            else {
                //response = $compile(response)($scope)
                if (PageNo == "1") {
                    $("#SpinVideos_single").html(response);
                }
                else {
                    if (appendtype == "Append") {
                        $("#SpinVideos_single").append(response);
                    }
                    else {
                        $("#SpinVideos_single").prepend(response);
                    }

                }
                //shortvideoclose($("#shortvideos"));
                //shortvideoclose($("#shortvideos_single"));
                shortvideoplay("shortvideos_single");
                setTimeout(function () {
                    if (FeedID != null && FeedID != undefined && FeedID != "" && FeedID != "0") {
                        if ($("#shortvideos_single").find(".shortvideo_active").find("video").length > 0) {
                            $("#shortvideos_single").find(".shortvideo_active").find("video").get(0).pause();
                        }
                        $("#shortvideos_single").find(".shortvideo_videotimeline").removeClass("shortvideo_active");
                        $("#shortvideos_single").find(".shortvideo_videotimeline[FeedID='" + FeedID + "']").addClass("shortvideo_active");

                        shortvideoPlayerCreate($("#shortvideos_single"));
                        resetshotvideoControl($("#shortvideos_single"))
                        $("#shortvideos_single").find(".shortvideo_active").find("video").get(0).play();

                    }

                }, 500);
                //if(FeedID!=null && FeedID!=undefined && FeedID!="" && FeedID!="0"){
                //    $("#shortvideos_single").find(".shortvideo_active").find("video").get(0).pause();
                //    $("#shortvideos_single").find(".shortvideo_videotimeline").removeClass("shortvideo_active");
                //    $("#shortvideos_single").find(".shortvideo_videotimeline[FeedID='"+FeedID+"']").addClass("shortvideo_active");

                //    shortvideoPlayerCreate($("#shortvideos_single"));
                //    resetshotvideoControl($("#shortvideos_single"))
                //    $("#shortvideos_single").find(".shortvideo_active").find("video").get(0).play();

                //}
            }
            //shortvideoclose($("#shortvideos"));

        }
    })
}



function shortvideoclose(masteridforclose) {
    $masteridforclose = masteridforclose
    closeshoetvideoInterval()
    $masteridforclose.removeClass("FirstInteractionDone");
    if ($masteridforclose.find(".shortvideo_active").find("video").length > 0) {
        $masteridforclose.find(".shortvideo_active").find("video").get(0).pause();
        $masteridforclose.find(".shortvideo_active").find("video").get(0).currentTime = 0;
    }

    $masteridforclose.find(".SpinVideos_html").html("");
}
function resetshotvideoControl(resetundermasterid) {
    $resetundermasterid = resetundermasterid;
    if ($resetundermasterid.hasClass("sv_pausemode")) {
        $resetundermasterid.removeClass("sv_pausemode")
    }
    if ($resetundermasterid.hasClass("sv_loadingmode")) {
        $resetundermasterid.removeClass("sv_loadingmode")
    }
}
var holdprevscroll = 0;
function getscrollDirection(direcele) {
    $dirthis = direcele
    var getdirectop = $dirthis.scrollTop();
    var mydirection;
    if (getdirectop > holdprevscroll) {
        mydirection = 0; //down
    }
    else {
        mydirection = 1  //up
    }
    holdprevscroll = getdirectop;
    return mydirection;
}
function holdEvent(ele, holdfn, clickfn) {
    var myholdevent;
    $(document).on("touchstart", ele, function (e) {
        $this = ele
        myholdevent = setTimeout(function () {
            var x = holdfn + "()";
            setTimeout(x, 1);
        }, 900);
        e.stopImmediatePropagation();
    });
    $(document).on("touchend", ele, function (e) {
        clearTimeout(myholdevent);
        var y = clickfn + "()"
        setTimeout(y, 1);
        e.stopImmediatePropagation();
    });
}




var mytapped = false
$(document).on("click", ".sv_playpausebtn", function (e) {
    $this = $(this)
    if (!mytapped) { //if tap is not set, set up single tap
        mytapped = setTimeout(function () {
            mytapped = null
            let videele = $this.closest(".modal").find(".shortvideo_active").find("video")
            if (videele.length != 0 && videele[0].paused == true) {
                $this.closest(".modal").removeClass("sv_pausemode");

                videele[0].play();
            }
            else if (videele.length != 0 && videele[0].paused == false) {
                $this.closest(".modal").addClass("sv_pausemode")
                videele[0].pause();
            }
        }, 200);
    } else {
        clearTimeout(mytapped); //stop single tap callback
        mytapped = null
        $this.closest(".modal").addClass("onspinclearview_active")
    }
    e.preventDefault()
});

$(document).on("click", ".onspinclearview_active", function () {
    $(this).removeClass("onspinclearview_active")
});
$(document).on("click", ".sv_pausebtn", function () {
    $("#shortvideos").addClass("sv_pausemode");
    if ($(".shortvideo_active").find("video").length > 0) {
        $(".shortvideo_active").find("video").get(0).pause();
    }

});
$(document).on("click", ".grapevinemusic_modal_btn", function () {
    msg4s();


});
var timeline_bar_self_play;
function audioseftinfo(selfsong, audio_reciever_self) {
    $this = audio_reciever_self;
    var selfsong_readystate = selfsong.readyState;
    var audio_recieverself_track_duration = selfsong.duration.toFixed(0);
    var audio_recieverself_tracktime = selfsong.currentTime.toFixed(0);
    timeline_bar_self_play = (audio_recieverself_tracktime / audio_recieverself_track_duration) * 100;

    if (selfsong_readystate <= 2 && $this.hasClass("play_mode")) {
        $this.addClass("loading_mode")
        $("body").addClass("audiSelfInLoading");

    }
    else {
        $this.removeClass("loading_mode")
        $("body").removeClass("audiSelfInLoading");
        if ($this.hasClass("getaudioselfvalue")) {
            if (!$this.hasClass("firstaudiointerractiondone")) {
                $this.addClass("firstaudiointerractiondone")
                $this.closest(".audioSelf_Valuebox").find(".audioself-duration").text(secondsToHms(audio_recieverself_track_duration))
                $this.closest(".audioSelf_Valuebox").attr("audioselftrackduration", audio_recieverself_track_duration)
            }
            $this.closest(".audioSelf_Valuebox").find(".audioself-currentime").text(secondsToHms(audio_recieverself_tracktime))

            $this.closest(".audioSelf_Valuebox").find(".audioself-range").val(timeline_bar_self_play);
            onvalue_rangeonchange($this.closest(".audioSelf_Valuebox").find(".audioself-range"));
        }
    }
    $thisaudioSelfValuebox = ($this.closest(".audioSelf_Valuebox").length == 0) ? $this : $this.closest(".audioSelf_Valuebox")
    if (!$thisaudioSelfValuebox.find(".timeline_bar_self_play").hasClass("widthStyle")) {
        $thisaudioSelfValuebox.find(".timeline_bar_self_play").css("height", timeline_bar_self_play + "%")
    }
    else {
        $thisaudioSelfValuebox.find(".timeline_bar_self_play").css("width", timeline_bar_self_play + "%")
    }

    if (timeline_bar_self_play == "100" || !$("body").hasClass("audioselfpaly_active")) {
        $(".audio_self_player").get(0).pause();
        timeline_bar_self_play = 0;
        $(".audio_self_player").get(0).currentTime = 0;
        //    $(".audio_self_player").attr("src","");
        $this.removeClass("play_mode");
        //  $this

        if (!$thisaudioSelfValuebox.find(".timeline_bar_self_play").hasClass("widthStyle")) {
            $thisaudioSelfValuebox.find(".timeline_bar_self_play").css("height", "0%");
        }
        else {
            $thisaudioSelfValuebox.find(".timeline_bar_self_play").css("width", "0%");
        }

        clearInterval(inforefresh_self);
        $("body").removeClass("audiSelfInLoading")
        $this.closest(".audioSelf_Valuebox").find(".audioself-currentime").text(secondsToHms(0))
        $this.closest(".audioSelf_Valuebox").find(".audioself-range").val(0);
        onvalue_rangeonchange($this.closest(".audioSelf_Valuebox").find(".audioself-range"));
        $("[audio_reciever_self]").closest(".onselfDiscoaudio").find(".discolight").fadeOut();


    }

}

var inforefresh_self, audioplaycheck;
function playAudiosself(getthuis, audioplaytime) {
    $this = getthuis;

    $(".audio_self_player").removeClass("playbackmusic");
    if (!$("body").hasClass("audioselfpaly_active")) { $("body").addClass("audioselfpaly_active"); }
    if ($(".audio_self_player").length < 1) {
        $("body").append('<audio src="" class="audio_self_player"></audio>')
    }
    var audio_reciever_self_mysong = $this.attr("audio_reciever_self");
    if (audio_reciever_self_mysong != undefined && typeof audio_reciever_self_mysong == "string" && audio_reciever_self_mysong != " " && audio_reciever_self_mysong != "") {
        $this.removeClass("audio_error")
        $(".audio_self_player").attr("src", audio_reciever_self_mysong);
        var myaudiocontrol = $(".audio_self_player").get(0);
        $audiothis = myaudiocontrol;
        $audioelement = $this
        if ($this.hasClass("play_mode")) {
            $("[audio_reciever_self]").removeClass("play_mode");

            myaudiocontrol.pause();
            $this.removeClass("loading_mode")
            stopSelfaudio();
            timeline_bar_self_play = 0;
            if (!$this.find(".timeline_bar_self_play").hasClass("widthStyle")) {
                $this.find(".timeline_bar_self_play").css("height", "0%")
            }
            else {
                $this.find(".timeline_bar_self_play").css("width", "0%")
            }

        }
        else {
            $("[audio_reciever_self]").removeClass("play_mode");
            $this.addClass("play_mode");
            if (audioplaytime != undefined) {
                myaudiocontrol.currentTime = audioplaytime;
            } else {
                myaudiocontrol.currentTime = 0;
            }


            audioplaycheck = myaudiocontrol.play();
            if (audioplaycheck !== undefined) {
                audioplaycheck.then(_ => {
                    myaudiocontrol.pause();
                    myaudiocontrol.play();
                }).catch(error => {
                    if (audioplaytime != undefined) {
                        playAudiosself($this, audioplaytime)
                    } else {
                        playAudiosself($this, 0)
                    }

                });

            }
            inforefresh_self = setInterval(function () { audioseftinfo($audiothis, $audioelement); }, 1000);
            if ($this.hasClass("playbackmusicplayer")) {
                $(".audio_self_player").addClass("playbackmusic")
            }

            if (!$this.find(".timeline_bar_self_play").hasClass("widthStyle")) {
                $this.find(".timeline_bar_self_play").css("height", "0%")
            }
            else {
                $this.find(".timeline_bar_self_play").css("width", + "0%")
            }

            $this.removeClass("loading_mode")
            if ($this.closest(".onselfDiscoaudio").find(".discolight").length > 0) {
                $("[audio_reciever_self]").closest(".onselfDiscoaudio").find(".discolight").fadeOut();
                $this.closest(".onselfDiscoaudio").find(".discolight").fadeIn();
            }
        }
    }
    else {
        $this.addClass("audio_error")
    }
    videoSelfplaystop();
}
function audioselfplaypause(getplaypausethis) {
    if (getplaypausethis.attr("audio_reciever_self") != undefined && typeof getplaypausethis.attr("audio_reciever_self") == "string" && getplaypausethis.attr("audio_reciever_self") != " " && getplaypausethis.attr("audio_reciever_self") != "") {
        getplaypausethis.removeClass("audio_error")
        if ($(".audio_self_player").length == 0 || $(".audio_self_player")[0].currentTime == 0) {
            playAudiosself(getplaypausethis, 0)
        } else {
            if ($(".audio_self_player").get(0).paused == false) {
                $(".audio_self_player").get(0).pause();
                getplaypausethis.removeClass("play_mode")
            } else {
                $(".audio_self_player").get(0).play();
                getplaypausethis.addClass("play_mode")
            }
        }
    }
    else {
        getplaypausethis.addClass("audio_error")
    }

}
$(document).on("click", "[audio_reciever_self]", function () {
    
    if ($(this).attr("exotel") == "true" && !$(this).attr("exotelloaded")) {
        playExotelAudio($(this))
    } else {
        isAudioSelf($(this))
    }
   

});
function isAudioSelf(el) {
    if (!el.hasClass("audioself_playpauseway")) {
        playAudiosself(el, 0)
    } else {
        audioselfplaypause(el)

    }
}
function playExotelAudio(el) {
    let url = el.attr("audio_reciever_self")
    $.ajax({
        url: "/Audio/ExotelAudio",
        method: "GET",
        data: {
            url:url
        },
        xhrFields: {
            responseType: "arraybuffer"  
        },
        success: function (data) {
            var blob = new Blob([data], { type: "audio/mpeg" });
            var audioUrl = URL.createObjectURL(blob);

            el.attr("audio_reciever_self", audioUrl)
            el.attr("exotelloaded","true")
            isAudioSelf(el)
           /* var player = document.getElementById("player");
            player.src = audioUrl;
            player.load();
            player.play();*/
        },
        error: function (err) {
            console.error("Error fetching audio:", err);
        }
    });
}

$(document).on("input", ".audioself-range", function () {
    if ($(this).closest(".audioSelf_Valuebox").find("[audio_reciever_self]").hasClass("play_mode")) {
        var getrangevalue = $(this).val();
        var timechangeforaudio = calc_pv(getrangevalue, $(this).closest(".audioSelf_Valuebox").attr("audioselftrackduration"));
        $(".audio_self_player").get(0).currentTime = timechangeforaudio;
        $(this).closest(".audioSelf_Valuebox").find(".audioself-currentime").text(secondsToHms(timechangeforaudio))
    }
    else {
        $(this).val("0")
    }
});
function inforefresh_self_stop() {
    clearInterval(inforefresh_self);
}
function stopSelfaudio() {
    if (!$(".audio_self_player").hasClass("playbackmusic")) {
        if ($("body").hasClass("audioselfpaly_active")) {
            timeline_bar_self_play = 0;
            $("body").removeClass("audioselfpaly_active");
            $(".onselfDiscoaudio").each(function () {
                $(this).find(".discolight").fadeOut();
            });
        }
    }
}
$(document).on("click", ".audio_reciever_self_stop", function () {
    stopSelfaudio()
});
function view_playAudioself(timeforplay) {
    $("[audio_reciever_self]").each(function () {
        var getlimitsofaudeiself = $(this)[0].getBoundingClientRect();
        if (getlimitsofaudeiself.top > 0 && getlimitsofaudeiself.bottom < $(window).height()) {
            playAudiosself($(this), timeforplay);
        }
    });
}

//.......videoselfplyaer.....
var playPromise;

function selfvideoposter(thisforposter) {
    $thisforposter = thisforposter;
    if ($(".posterselfvideotag").length < 1) {
        var postpathe = $thisforposter.attr("video_reciever_self")
        $("body").append('<video  class="posterselfvideotag vam fixed bottomleft0px visibility_hidden zindex_minus w100" src="' + postpathe + '"muted></video>')
    }
    if ($thisforposter.find(".videoposter").length < 1) {
        $thisforposter.append('<canvas  class="videoposter absolute vam">this media not show pls Update Your Browser</canvas>');


        var mypostercanvas = $thisforposter.find(".videoposter")[0];
        var getposterctx = mypostercanvas.getContext('2d');
        var postervideo = $(".posterselfvideotag")[0];
        mypostercanvas.width = postervideo.clientWidth;
        mypostercanvas.height = postervideo.clientHeight;

        $(".posterselfvideotag").get(0).onloadeddata = function () {

            $(".posterselfvideotag").get(0).currentTime = 2;
            setTimeout(function () {

                getposterctx.drawImage(postervideo, 0, 0, postervideo.clientWidth, postervideo.clientHeight);
            }, 5000);

        };

    }
}

function createvideoele(thiscreatevideo) {
    $thiscreatevideo = thiscreatevideo
    var videoselfcretepath = null;
    videoselfcretepath = $thiscreatevideo.attr("video_reciever_self");
    var extension = videoselfcretepath.replace("#t=0.2", "").split('.').pop().toUpperCase();
    if ("MP4,M4V,MOV,WMV,FLV,AVI,AVCHD,WebM,MKV,M3U8,MPD".indexOf(extension) != -1) {
        if ($thiscreatevideo.find("video").length < 1) {
            var videorecievedposter;
            if ($thiscreatevideo.attr("videoselfposter") != undefined) {
                videorecievedposter = $thiscreatevideo.attr("videoselfposter")
            }
            else {
                videorecievedposter = "../workplace_resfile/images/blackimg.png"
            }
            if ($thiscreatevideo.find(".videoposter").length != 0) {
                $thiscreatevideo.find(".videoposter").attr("src", videorecievedposter);
                $thiscreatevideo.find(".videoposter").before('<video webkit-playsinline playsinline    muted class="officer" poster="' + videorecievedposter + '"   preload="metadata"    controlslist="nodownload"></video>');
            }
            else {
                $thiscreatevideo.append('<video  webkit-playsinline playsinline      muted  class="officer" poster="' + videorecievedposter + '"   preload="metadata"    controlslist="nodownload"></video>');

            }
            if (!$("body").hasClass("videoself_soundon")) {
                $thiscreatevideo.find("video").get(0).muted = true;
            }
        }
        if (!$thiscreatevideo.hasClass("onpathloaded")) {
            $thiscreatevideo.addClass("onpathloaded");
            $thiscreatevideo.find("video").attr("src", videoselfcretepath);
        }
    }
    else {
        if ($thiscreatevideo.find("iframe").length < 1) {
            $thiscreatevideo.append('<iframe  class="wh100  Viframe  vam black    border_none" ></iframe>')
        }
        if (!$thiscreatevideo.hasClass("onpathloaded")) {
            $thiscreatevideo.addClass("onpathloaded");
            $thiscreatevideo.find("iframe").attr("src", videoselfcretepath);
            $thiscreatevideo.find(".videoposter").addClass("hide");
        }
    }
}


//function createvideoele(thiscreatevideo){
//    $thiscreatevideo = thiscreatevideo
//    var videoselfcretepath = null;
//    videoselfcretepath = $thiscreatevideo.attr("video_reciever_self");

//    if (videoselfcretepath.indexOf("https://www.youtube.com/embed") == -1) {
//        if ($thiscreatevideo.find("video").length < 1) {
//        $thiscreatevideo.append('<video class="officer" poster="../workplace_resfile/images/blackimg.png"   preload="metadata"   disablepictureinpicture controlslist="nodownload"></video>');
//        if (!$("body").hasClass("videoself_soundon")) {
//            $thiscreatevideo.find("video").get(0).muted = true;
//        }
//        }
//        if (!$thiscreatevideo.hasClass("onpathloaded")) {
//            $thiscreatevideo.addClass("onpathloaded");
//            $thiscreatevideo.find("video").attr("src", videoselfcretepath);
//        }
//    }
//    else if (videoselfcretepath.indexOf("https://www.youtube.com/embed") != -1) {
//        if ($thiscreatevideo.find("iframe").length < 1) {
//            $thiscreatevideo.append('<iframe  class="wh100 black  coversize border_none" ></iframe>')
//        }
//        if (!$thiscreatevideo.hasClass("onpathloaded")){
//            $thiscreatevideo.addClass("onpathloaded");
//               $thiscreatevideo.find("iframe").attr("src", videoselfcretepath);
//             }
//    }
//}

//$(document).on("click",".videoselfclick_request",function(){
//    var elem=$(this);
//    if (elem.requestFullscreen) {
//        elem.requestFullscreen();
//    } else if (elem.webkitRequestFullscreen) { /* Safari */
//        elem.webkitRequestFullscreen();
//    } else if (elem.msRequestFullscreen) { /* IE11 */
//        elem.msRequestFullscreen();
//    }
//})

function videoendControls(thisappendele) {
    $thisappendele = thisappendele
    if ($thisappendele.find(".afterwatchedControls").length < 1) {
        $thisappendele.append('<div class="afterwatchedControls bg_tran_black wh100 absolute topleft0px">' +
            '<div class="d-flex  point-flex wh100">' +
            '<div class="d-flex">' +
            '<a   class="d-inline padding5px center-align w80px mw100px white-text waves-effect brds5px">' +
            '<i class="material-icons mauto box50px circle border1pxinherit point-flex">ondemand_video</i>' +
            '<div class="f15px">More Videos Watch</div>' +
            '</a>' +
            '<a  class="d-inline videowatchagain padding5px center-align w80px mw100px white-text waves-effect brds5px">' +
            '<i class="material-icons mauto box50px circle point-flex border1pxinherit">replay</i>' +
            '<div class="f15px">Watch again</div>' +
            '</a>' +
            '<a   class="d-inline padding5px center-align w80px mw100px white-text waves-effect brds5px">' +
            '<i class="material-icons mauto box50px circle point-flex border1pxinherit">share</i>' +
            '<div class="f15px">Share</div>' +
            '</a>' +
            '</div>' +
            '</div>' +
            '</div>')
    }
}
var hls, mpdvideoplayer;
function onvideoselfLevelLoaded(qualityvalue, videoselfvideotype) {
    if (videoselfvideotype == "hls") {
        if (qualityvalue == -1) {
            hls.levelController.canload = false;
            hls.levelController.currentLevelIndex = null
            hls.levelController.manualLevelIndex = -1

        }
        else {

            hls.currentLevel = parseInt(qualityvalue);
        }
    }
    else if (videoselfvideotype == "mpd") {
        videoselfqualityset(qualityvalue)
    }


}
function onvideoselfaudiotrackset(audiotrack, videoselfvideotype) {
    if (videoselfvideotype == "hls") {

        hls.audioTrack = audiotrack;

    }
    else if (videoselfvideotype == "mpd") {

    }


}
function videoselfqualityset(qualityvalue) {
    if (qualityvalue == -1) {
        mpdvideoplayer.setQualityFor("video", 0)
        mpdvideoplayer.updateSettings({
            'streaming': {
                'abr': {
                    autoSwitchBitrate: { video: true }
                },
                'fastSwitchEnabled': true
            }

        });
    } else {
        mpdvideoplayer.setQualityFor("video", qualityvalue);
        mpdvideoplayer.updateSettings({
            'streaming': {
                'abr': { autoSwitchBitrate: { video: false } },
                'fastSwitchEnabled': true
            }
        });
    }
}

function videoselfcaption(capvideoplayer, captionappenddiv, videoselfcaption_value) {

    var defcaptiondis = $(captionappenddiv).children().eq(0).find("input[type='radio']").attr("name");
    if (capvideoplayer.textTracks.length != 0 && capvideoplayer.textTracks.length != undefined) {
        var captionhtml = $(captionappenddiv).html();
        $(captionappenddiv).html("");
        $(captionappenddiv).append(captionhtml);
        $(captionappenddiv).children().eq(0).find("input[type='radio']").attr("value", "Off");

        $(captionappenddiv).children().eq(0).find("input[type='radio']").attr("checked", "checked");
        $(captionappenddiv).children().eq(0).find(".videoselfcaptiontext").text("Off");
        $("." + defcaptiondis).text("Off");
        for (var i = 0; i < capvideoplayer.textTracks.length; i++) {
            $(captionappenddiv).append(captionhtml);
            $(captionappenddiv).children().eq(i + 1).find("input[type='radio']").attr("value", i);
            $(captionappenddiv).children().eq(i + 1).find("input[type='radio']").removeAttr("checked");
            $(captionappenddiv).children().eq(i + 1).find(".videoselfcaptiontext").text(capvideoplayer.textTracks[i].label);
            if (videoselfcaption_value != "off" && i == videoselfcaption_value) {
                capvideoplayer.textTracks[videoselfcaption_value].mode = "showing"
            }
            else {
                capvideoplayer.textTracks[i].mode = "disabled"
            }
        }
    }
    else {

        $("." + defcaptiondis).text("Unavailable");
    }
}
function createqulitylevel(videoselflevel_appendelement, videoleveldata, videotype) {
    $(videoselflevel_appendelement).children().eq(0).nextAll().remove();
    var qualityhtml = $(videoselflevel_appendelement).html();
    $(videoselflevel_appendelement).html("");
    $(videoselflevel_appendelement).append(qualityhtml);
    $(videoselflevel_appendelement).attr("videotype", videotype);
    if (videoleveldata == "original") {
        $(videoselflevel_appendelement).children().eq(0).find("input[type='radio']").attr("value", "original");
        $(videoselflevel_appendelement).children().eq(0).find("input[type='radio']").attr("checked", "checked");
        $(videoselflevel_appendelement).children().eq(0).find(".videoselfqualitytext").text("Original");
        var defaultdisplayvalue = $(videoselflevel_appendelement).children().eq(0).find("input[type='radio']").attr("name");
        $("." + defaultdisplayvalue).text("Original")
    }
    else if (videoleveldata != undefined) {
        $(videoselflevel_appendelement).children().eq(0).find("input[type='radio']").attr("value", "-1");
        $(videoselflevel_appendelement).children().eq(0).find("input[type='radio']").attr("checked", "checked");
        $(videoselflevel_appendelement).children().eq(0).find(".videoselfqualitytext").text("Auto");
        var defaultdisplayvalue = $(videoselflevel_appendelement).children().eq(0).find("input[type='radio']").attr("name");
        $("." + defaultdisplayvalue).text("Auto")
        for (var i = 0; i < videoleveldata.length; i++) {
            if (videoleveldata[i].height != undefined) {
                var videoqulityinp = Math.min(videoleveldata[i].height, videoleveldata[i].width)
                //$("."+ hassettings+"_quality").append('<option value="' + i + '"> (' + data.levels[i].width + ' X ' + data.levels[i].height + ')</option>');
                $(videoselflevel_appendelement).append(qualityhtml);
                $(videoselflevel_appendelement).children().eq(i + 1).find("input[type='radio']").attr("value", i);
                $(videoselflevel_appendelement).children().eq(i + 1).find("input[type='radio']").removeAttr("checked");
                $(videoselflevel_appendelement).children().eq(i + 1).find(".videoselfqualitytext").text(videoqulityinp + "p");
            }
        }
    }

}
function createaudiotracks(videoselfaudiotrack_appendelement, videoaudiotarcksdata, videotype) {
    $(videoselfaudiotrack_appendelement).children().eq(0).nextAll().remove();
    var videosettingsoptionhtml = $(videoselfaudiotrack_appendelement).html();
    $(videoselfaudiotrack_appendelement).html("");
    $(videoselfaudiotrack_appendelement).attr("videotype", videotype);
    if (videoaudiotarcksdata == "original") {
        $(videoselfaudiotrack_appendelement).append(videosettingsoptionhtml);
        $(videoselfaudiotrack_appendelement).children().eq(0).find("input[type='radio']").attr("value", "original");
        $(videoselfaudiotrack_appendelement).children().eq(0).find("input[type='radio']").attr("checked", "checked");
        $(videoselfaudiotrack_appendelement).children().eq(0).find(".videoselfsettingoptiontext").text("Default");
        var defaultdisplayvalue = $(videoselfaudiotrack_appendelement).children().eq(0).find("input[type='radio']").attr("name");
        $("." + defaultdisplayvalue).text("Default")
    }
    else if (videoaudiotarcksdata != undefined) {
        for (var i = 0; i < videoaudiotarcksdata.length; i++) {
            if (videoaudiotarcksdata[i].name != undefined) {
                $(videoselfaudiotrack_appendelement).append(videosettingsoptionhtml);
                $(videoselfaudiotrack_appendelement).children().eq(i).find("input[type='radio']").attr("value", i);
                $(videoselfaudiotrack_appendelement).children().eq(i).find("input[type='radio']").removeAttr("checked");
                $(videoselfaudiotrack_appendelement).children().eq(i).find(".videoselfsettingoptiontext").text(videoaudiotarcksdata[i].name);
            }
        }
        $(videoselfaudiotrack_appendelement).children().eq(hls.audioTrack).find("input[type='radio']").attr("checked", "checked");
        $('.' + $(videoselfaudiotrack_appendelement).children().eq(hls.audioTrack).find("input[type='radio']").attr("name")).text($(videoselfaudiotrack_appendelement).children().eq(hls.audioTrack).find(".videoselfsettingoptiontext").text());

    }

}
var config = {
    autoStartLoad: false,
    startLevel: -1
    //debug: false,
    //lowLatencyMode:true,
    //testBandwidth :true,
    //abrEwmaDefaultEstimate : 1000000,
    //startLevel: 2,
    //startPosition:2,
    //levelLoadingTimeOut: 10000,
    //levelLoadingMaxRetry: 400000000,
    //levelLoadingRetryDelay: 1000000,
    //levelLoadingMaxRetryTimeout: 6400000000,
    //fragLoadingTimeOut: 20000000,
    //fragLoadingMaxRetry: 60000,
    //fragLoadingRetryDelay: 1000000,
    //fragLoadingMaxRetryTimeout: 6400000,
    //startFragPrefetch: false,
    //testBandwidth: false,
    //progressive: false,
    //   abrController:AbrController
    // fLoader: customLoader
    //maxBufferLength: 30,
    //maxMaxBufferLength: 600,
    //maxBufferSize: 60 * 1000 * 1000,
    //maxBufferHole: 0.3,
    //minBufferLength: 0,
    //minBufferLengthCapping: 0,
    //maxBufferLength: 0,
    //maxBackBufferLength: 0,
    //xhrSetup: customLoader,
    // fetchSetup:customLoader
}
var hlson = false
function videoplayer(videoplayelement, videourl, hassettings, videoplaytime, videoplaycallfunc, videoplaycheck) {
    //vvvvv
    $(".videoplayer_activevideo").each(function () {
        $(this).removeClass("videoplayer_activevideo")
    })
    videoplayelement.classList.add('videoplayer_activevideo');
    if (videoplaycallfunc != undefined) {
        var aftertplaycallfunc = videoplaycallfunc + "()"
    }
    var playertype = "";
    // playertype = videourl.substr((videourl.lastIndexOf('.') + 1))  https://cdn.grapevine.work/grapevine.work/300301/master.m3u8
    if (videoplaytime == undefined) {
        videoplaytime = 0;
    }

    if (hlson == true) {
        hls.destroy()
    }
    if (videourl != undefined) {
        if (videourl.indexOf("m3u8") != -1) {


            if (Hls.isSupported()) {


                var m3u8video = videoplayelement;
                //   hls = new Hls({ autoStartLoad: false });
                hls = new Hls(config);


                hls.attachMedia(m3u8video);

                hls.on(Hls.Events.MANIFEST_PARSED, function () {

                    hls.startLoad(parseInt(videoplaytime));
                    // hls.autoLevelCapping = 1
                    hlson = true
                });
                hls.on(Hls.Events.BUFFER_FLUSHING, function (event, data) {
                    var ds = data.startOffset
                    var de = data.endOffset
                    data.startOffset = 4
                    data.endOffset = 10
                    var le = hls.loadLevel;
                    // hls.loadLevel = 1;
                    // levelme
                    hls.nextLoadLevel = le + 1
                });
                hls.on(Hls.Events.BUFFER_FLUSHED, function (event, data) {
                    if (data != undefined) {
                        //var ds = data.startOffset
                        //var de = data.endOffset
                        //var le = hls.nextLoadLevel
                    }

                });
                hls.on(Hls.Events.LEVEL_LOADED, function (event, data) {

                    var dda = data
                });
                hls.on(Hls.Events.BUFFER_APPENDED, function (event, data) {

                    var dda = data
                    //levelme
                });
                hls.on(Hls.Events.BUFFER_APPENDING, function (event, data) {

                    var dda = data
                });
                hls.on(Hls.Events.FRAG_BUFFERED, function (event, data) {

                    var dda = data
                });
                hls.on(Hls.Events.FRAG_CHANGED, function (event, data) {
                    var dda = data
                });
                hls.on(Hls.Events.FRAG_PARSED, function (event, data) {
                    var dda = data
                });
                hls.on(Hls.Events.FRAG_LOADING, function (event, data) {
                    //var dda = data.frag.bitrateTest
                    //data.frag.bitrateTest = true
                    //var dda = data.frag.bitrateTest
                });
                hls.on(Hls.Events.FRAG_LOAD_PROGRESS, function (event, data) {
                    var dda = data
                });
                hls.on(Hls.Events.FRAG_LOAD_EMERGENCY_ABORTED, function (event, data) {
                    var dda = data
                });
                hls.on(Hls.Events.FRAG_DECRYPTED, function (event, data) {
                    var dda = data
                });
                hls.on(Hls.Events.BUFFER_CREATED, function (event, data) {
                    var dda = data

                });
                hls.on(Hls.Events.FRAG_LOADED, function (event, data) {
                    //cccc
                    var dda = data
                    var as = data.payload.byteLength;

                    //   console.info(data1, JSON.stringify({ byteLength: data2.payload.byteLength }))
                    // console.log(event, data.payload, new Uint8Array(data.payload));
                    //data.payload = mydataar
                    //payload
                    //if (data.payload.byteLength == 0) {
                    //    data.payload.byteLength  = 20
                    //}
                    // console.log(event, data.payload, new Uint8Array(data.payload));
                    //if (data.payload.byteLength == 0) {
                    //if (status >= 200 && status < 300) {
                    //    data.stats.tload = Math.max(data.stats.tfirst, performance.now());
                    //    let len;
                    //    if (data.context.responsetype === 'arraybuffer') {
                    //         data is arraybuffer(0) herer
                    //        data = xhr.response;
                    //        len = data.bytelength;
                    //    }
                    //    }
                });
                hls.on(Hls.Events.FRAG_PARSING_INIT_SEGMENT, function (event, data) {
                    var dda = data
                });
                hls.on(Hls.Events.FRAG_PARSING_USERDATA, function (event, data) {
                    var dda = data
                });
                hls.on(Hls.Events.FRAG_PARSING_METADATA, function (event, data) {
                    var dda = data
                });
                hls.on(Hls.Events.FRAG_PARSING_DATA, function (event, data) {
                    var dda = data
                });
                hls.on(Hls.Events.KEY_LOADING, function (event, data) {
                    var dda = data
                });
                hls.on(Hls.Events.KEY_LOADED, function (event, data) {
                    var dda = data
                });
                hls.on(Hls.Events.BUFFER_SEEK_OVER_HOLE, function (event, data) {
                    var dda = data
                });
                hls.on(Hls.Events.BUFFER_NUDGE_ON_STALL, function (event, data) {
                    var dda = data
                });
                hls.on(Hls.ErrorDetails.LEVEL_SWITCH_ERROR, function (event, data) {
                    var dda = data
                });

                hls.on(Hls.Events.MEDIA_ATTACHED, function () {

                    hls.loadSource(videourl);
                    //  hls.loadSource("https://cdn.grapevine.work/grapevine.work/1408897/VID-25012021_16_26_27.m3u8");

                    hls.once(Hls.Events.SUBTITLE_TRACK_LOADED, function (event, data) { videoselfcaption(m3u8video, "." + hassettings + "_caption", "off") });


                    //hls.on(Hls.Events.FRAG_LOADED, function (event, data) {
                    //    data.frag.sn = 46;
                    //    data.frag.start = 46;
                    //    console.log('frag sequence number:' + data.frag.sn);
                    //});
                    //hls.on(Hls.Events.FRAG_CHANGED, function (event, data) {
                    //    console.log('frag sequence number:' + data.frag.sn);
                    //});
                    //hls.on(Hls.Events.BUFFER_APPENDING, (event, data) => {
                    //    console.log(data);
                    //    console.log('segment added to buffer');
                    //});
                    hls.on(Hls.Events.MANIFEST_PARSED, function (event, data) {
                        // hls.loadLevel = 1;

                    })
                    if (hassettings != false && hassettings != undefined) {
                        hls.on(Hls.Events.MANIFEST_LOADED, function (event, data) {

                            createqulitylevel("." + hassettings + "_quality", data.levels, "hls");
                            createaudiotracks("." + hassettings + "_audiotracks", data.audioTracks, "hls");
                            function hlselevel() {
                                $hlslevel = hls.currentLevel;
                                if ($hlslevel == -1) {
                                    $hlsleveltext = "Auto (" + Math.min(data.levels[0].height, data.levels[0].width) + "p)"
                                } else {
                                    $hlsleveltext = "Auto (" + Math.min(data.levels[$hlslevel].height, data.levels[$hlslevel].width) + "p)"
                                }
                                $("." + $("." + hassettings + "_quality").find("input").attr("name")).text($hlsleveltext)

                            }


                            hls.on(Hls.Events.LEVEL_SWITCHED, function (event, data) { hlselevel() });
                            hls.on(Hls.Events.LEVEL_UPDATED, function (event, data) { hlselevel() });
                            hls.on(Hls.Events.LEVEL_UPDATED, function (event, data) { hlselevel() });



                        });

                        //hls.on(Hls.Events.LEVEL_SWITCHED, function (event, data) { $("." + $("." + hassettings + "_quality").find("input").attr("name")).text(hls.currentLevel + "," + hls.nextLoadLevel) });
                        //hls.on(Hls.Events.LEVEL_SWITCHING, function (event, data) { $("." + $("." + hassettings + "_quality").find("input").attr("name")).text(hls.currentLevel + "," + hls.nextLoadLevel) });
                        //hls.on(Hls.Events.LEVEL_UPDATED, function (event, data) { $("." + $("." + hassettings + "_quality").find("input").attr("name")).text(hls.currentLevel + "," + hls.nextLoadLevel) });

                    }

                    onvideoselfLevelLoaded(-1, "hls");
                    //hls.loadLevel = 1;
                    // hls.currentLevel = 1
                    m3u8video.addEventListener('loadedmetadata', function () {
                        //  m3u8video.currentTime = "13";
                        if (videoplaycheck == undefined || videoplaycheck == "play") {
                            playPromise = m3u8video.play();
                            //videoplayelement.onplay = function () {
                            //    videoselfbuffer(videoplayelement, videourl, "3")
                            //}


                        }
                        else if (videoplaycheck == "pause" && m3u8video.paused == false) {
                            playPromise = m3u8video.pause();
                        }
                        else if (videoplaycheck == "pauseplay_action") {
                            playPromise = m3u8video.play();
                            playPromise = m3u8video.pause();
                        }
                        if (videoplaycallfunc != undefined) {
                            setTimeout(aftertplaycallfunc, 100);
                        }

                    });


                });
            }
            else if (videoplayelement.canPlayType('application/vnd.apple.mpegurl')) {
                videoplayelement.src = videourl;
                videoplayelement.muted = true;
                videoplayelement.play();
                //   $(".yuiyui").remove();
                //  $("body").append('<buttom class="fixed yuiyui  topleft0px black white-text"  style="z-index:909090">13-12312334234 autoplay:/' + videoplayelement.autoplay + '/Muted:' + videoplayelement.muted+'</button')

            }
            else {
                alert("Hls Connection failed")
            }
        }
        else if (videourl.indexOf("mpd") != -1) {
            hlson = false
            mpdvideoplayer = dashjs.MediaPlayer().create();
            mpdvideoplayer.initialize(videoplayelement, videourl, false);

            mpdvideoplayer.on(dashjs.MediaPlayer.events.STREAM_INITIALIZED, function (event, data) {
                videoselfqualityset(-1, "mpd");
                if (hassettings != false && hassettings != undefined) {
                    createqulitylevel("." + hassettings + "_quality", mpdvideoplayer.getBitrateInfoListFor("video"), "mpd");
                    videoselfcaption(videoplayelement, "." + hassettings + "_caption", "off");

                }
            });




            // videoplayelement.currentTime = videoplaytime
            // PLAYBACK_METADATA_LOADED



            //   mpdvideoplayer.on(dashjs.MediaPlayer.events.PLAYBACK_METADATA_LOADED, function (event, data) {
            videoplayelement.addEventListener('loadedmetadata', function () {
                ///  alert("d")
                if (videoplaycheck == undefined || videoplaycheck == "play") {
                    playPromise = videoplayelement.play();
                }
                else if (videoplaycheck == "pause" && mpdvideoplayer.paused == false) {
                    playPromise = mpdvideoplayer.pause();
                }
                else if (videoplaycheck == "pauseplay_action") {
                    playPromise = mpdvideoplayer.play();
                    playPromise = mpdvideoplayer.pause();
                }

                videoplayelement.onplay = function () {

                    if (videoplaycallfunc != undefined) {
                        setTimeout(aftertplaycallfunc, 100);
                    }
                }


            });
        }
        else {
            hlson = false
            $(videoplayelement).attr("src", videourl)
            if (videoplayelement.localName != "iframe") {
                videoplayelement.currentTime = videoplaytime
                videoplayelement.addEventListener('loadedmetadata', function () {

                    if (videoplaycheck == undefined || videoplaycheck == "play") {
                        playPromise = videoplayelement.play();
                    }
                    else if (videoplaycheck == "pause" && videoplayelement.paused == false) {

                        playPromise = videoplayelement.pause();
                    }
                    else if (videoplaycheck == "pauseplay_action") {
                        playPromise = videoplayelement.play();
                        playPromise = videoplayelement.pause();
                    }
                    if (videoplaycallfunc != undefined) {
                        setTimeout(aftertplaycallfunc, 100);
                    }
                    if (hassettings != false && hassettings != undefined) {
                        createqulitylevel("." + hassettings + "_quality", "original");
                        createaudiotracks("." + hassettings + "_audiotracks", "original");


                    }

                });
            }

        }
        //if (hassettings != false && hassettings != undefined) {
        //    videoselfcaption(videoplayelement, "." + hassettings + "_caption", "off") 
        //}
    } else {
        hlson = false
        M.toast({ html: 'Path is not define' });
    }

}
//function videoselftimeupdate(videoselfer) {
//    $videotimeele = videotimeele
//    $videotimeele.find("video").get(0).addEventListener('timeupdate', function () {
//        var videselfcurrenttime = $videotimeele.find("video").get(0).currentTime;
//        if ($videotimeele.find(".videoself_currenttime").length > 0) {
//            $videotimeele.find(".videoself_currenttime").text(secondsToHms(videselfcurrenttime));
//        }
//        if ($videotimeele.find(".videoself-range").length > 0) {
//            onvalue_rangeonchange($videotimeele.find(".videoself-range"));
//            var durationofselfvideoupdate = $videotimeele.attr("videoduration")
//            $videotimeele.find(".videoself-range").val(calc_p(videselfcurrenttime, durationofselfvideoupdate));

//        }
//        $videotimeele.attr("videocurrenttime", videselfcurrenttime)
//    }, false);

//}
function videoself_rotationsupport(getthisforrot) {
    $getthisforrot = getthisforrot
    if ($getthisforrot.hasClass("orientation_support")) {
        if ($("body").hasClass("orientationchange") && !$getthisforrot.hasClass("autoscrfullon") && !$getthisforrot.hasClass("fullscreenmode")) {

            openFullscreen($getthisforrot[0]);

            setTimeout(function () {
                openFullscreen($getthisforrot[0]);

                setTimeout(function () {
                    if ($getthisforrot.find("video").get(0).paused == true) {
                        $getthisforrot.find("video").get(0).play();
                    }

                }, 1000);
            }, 2000);
            $getthisforrot.addClass("autoscrfullon")


        }
        else if ($getthisforrot.hasClass("autoscrfullon") && !$getthisforrot.hasClass("fullscreenmode") && !$("body").hasClass("orientationchange")) {
            //alert("else");
            $getthisforrot.removeClass("autoscrfullon");
            setTimeout(function () {
                if (document.fullscreenElement) {
                    closeFullscreen();
                }
                setTimeout(function () {
                    if ($getthisforrot.find("video").get(0).paused == true) {
                        $getthisforrot.find("video").get(0).play();
                    }

                }, 1000);
            }, 2000);


        }


    }
}


var videoSelfplay = function (thisvideo, obj, sound, video_play_pause) {
    //mmmmmm
    var videotime;
    if (typeof obj == 'object') {
        videotime = obj.time;
    } else {
        videotime = obj
    }

    $thisvideo = thisvideo;
    var videoselfpath = $thisvideo.attr("video_reciever_self");
    //   var videoselfpath = "http://d2zihajmogu5jn.cloudfront.net/bipbop-advanced/bipbop_16x9_variant.m3u8"//$thisvideo.attr("video_reciever_self");
    // var videoselfpath = "https://cdn.grapevine.work/grapevine.work/300301/master.m3u8"//$thisvideo.attr("video_reciever_self");
    // var videoselfpath = "https://dash.akamaized.net/dash264/TestCases/4b/qualcomm/1/ED_OnDemand_5SecSeg_Subtitles.mpd" 
    //var videoselfpath = "https://dash.akamaized.net/akamai/bbb_30fps/bbb_30fps.mpd" 
    //var videoselfpath = "https://cdn.grapevine.work/grapevine.work/300301/test.mpd" 
    // var videoselfpath = "https://www.youtube.com/embed/ZsvQ_Bi2Fq0?autoplay=1"
    //var videoselfpath = "http://techslides.com/demos/sample-videos/small.mp4"
    //var videoselfpath = "https://bitmovin-a.akamaihd.net/content/sintel/hls/playlist.m3u8"
    if (videoselfpath != undefined && $thisvideo != undefined && (videoselfpath.indexOf("https://www.youtube.com/embed") == -1)) {
        if (sound != undefined && sound == "on") {
            $("body").addClass("videoself_soundon");
        }
        var settingrequrement = false;
        createvideoele($thisvideo);


        if (videotime != undefined) {
            $thisvideo.find("video").get(0).currentTime = videotime;
        }
        else {
            $thisvideo.find("video").get(0).currentTime = 0;
        }
        if (typeof obj == 'object') {
            if (obj.loop != undefined) {
                $thisvideo.find("video")[0].loop = obj.loop
            }
        }
        if ($thisvideo.find("[videoselfsettings]").length != 0) {
            settingrequrement = $thisvideo.find("[videoselfsettings]").attr("videoselfsettings");

        }

        videoplayer($thisvideo.find("video").get(0), videoselfpath, settingrequrement, videotime, "videoselfcall", video_play_pause);

        try {
            if ($("body").hasClass("videoself_soundon")) {
                $thisvideo.find("video").get(0).muted = false;
                $thisvideo.find(".videoself_mutecontrol").attr("checked", "checked");
            }
            else {
                $thisvideo.find("video").get(0).muted = true;
                $thisvideo.find(".videoself_mutecontrol").removeAttr("checked");
            }


            if ($thisvideo.find(".videpself_playcontrol").length > 0) {
                $thisvideo.find(".videpself_playcontrol").attr("checked", "checked");

            }

        }
        catch (erer) { }



        $thisvideo.find("video").get(0).onpause = function () {
            videoself_rotationsupport($thisvideo);
            $(".videoself_controlsbox ").hide();
        };
        $thisvideo.find("video").get(0).onwaiting = function () {
            videoself_rotationsupport($thisvideo);
            $(".videoselfloader").each(function () {
                $(this).hide()
            })
            $thisvideo.find(".videoselfloader").show();

        };

        $thisvideo.find("video").get(0).addEventListener('timeupdate', function () {
            if ($thisvideo.find("video").length != 0) {
                var videselfcurrenttime = $thisvideo.find("video").get(0).currentTime;
                if ($thisvideo.find(".videoself_currenttime").length > 0) {
                    $thisvideo.find(".videoself_currenttime").text(secondsToHms(videselfcurrenttime));
                }
                if ($thisvideo.find(".videoself-range").length > 0) {
                    onvalue_rangeonchange($thisvideo.find(".videoself-range"));
                    var durationofselfvideoupdate;
                    if ($thisvideo.attr("videoduration") != undefined) { durationofselfvideoupdate = $thisvideo.attr("videoduration"); }
                    else {
                        durationofselfvideoupdate = $thisvideo.find("video").get(0).duration
                    }


                    $thisvideo.find(".videoself-range").val(calc_p(videselfcurrenttime, durationofselfvideoupdate));


                }
                $thisvideo.attr("videocurrenttime", videselfcurrenttime);
            }
            $thisvideo.attr("videocurrenttime", videselfcurrenttime);
        });
        $thisvideo.find("video").get(0).onplaying = function () {

            $thisvideo.find(".videoselfloader").hide();
            $thisvideo.find("video").show();
            $thisvideo.find(".videoposter").addClass("absolute-im topleft0px wh100 actualsize ");

            setTimeout(function () {
                $thisvideo.find(".videoposter").removeClass("absolute-im topleft0px wh100 actualsize ");
                $thisvideo.find(".videoposter").hide()
            }, 400)

        };
        $thisvideo.find("video").get(0).onloadstart = function () {

            //if ($(".viewportPlay:not(.waiting)").eq(1).length > 0) {
            //  //  $(".viewportPlay:not(.waiting)").eq(0).css("border","10px solid blue")
            //    //$(".viewportPlay:not(.waiting)").eq(1).css("border","10px solid green")
            //    if ($(".viewportPlay:not(.waiting)").eq(1).find("video").get(0).paused == false) {
            //        $(".viewportPlay:not(.waiting)").eq(1).find("video").get(0).pause()
            //    }
            //}


            $("body").removeClass("videoselfreadysetup");
            $(".videoselfloader").each(function () {
                $(this).hide()
            })
            $thisvideo.find(".videoselfloader").show();
            $thisvideo.find(".videoposter").show();

            if ($thisvideo.find(".afterwatchedControls").length > 0) {
                $thisvideo.find(".afterwatchedControls").hide();
            }

        }
        $thisvideo.find("video").get(0).onloadeddata = function () {

            if ($thisvideo.find(".videoself_durationtime").length > 0) {
                $thisvideo.attr("videoduration", $thisvideo.find("video").get(0).duration)
                var durationofselfvideo = $thisvideo.attr("videoduration")
                $thisvideo.find(".videoself_durationtime").text(secondsToHms(durationofselfvideo));
            }
        }
        $thisvideo.find("video").get(0).onloadedmetadata = function () {


            $thisvideo.find(".videoselfloader").hide();
        }
        $thisvideo.find("video").get(0).oncanplay = function () {


            if ($thisvideo.find(".videoselfloader").length > 0) {
                $thisvideo.find(".videoselfloader").hide();
            }


        }
        $thisvideo.find("video").get(0).onplay = function () {

            if ($thisvideo.find(".afterwatchedControls").length > 0) {
                $thisvideo.find(".afterwatchedControls").hide();
            }

            if ($thisvideo.find(".videoselfloader").length > 0) {
                $thisvideo.find(".videoselfloader").hide();
            }



        }
        $thisvideo.find("video").get(0).onended = function () {
            $thisvideo.find(".afterwatchedControls").show();
            $thisvideo.attr("videocurrenttime", "0");
            if ($thisvideo.find(".videoself-range").length > 0) {
                $thisvideo.find(".videoself-range").val("0");
                onvalue_rangeonchange($thisvideo.find(".videoself-range"));
            }
            if ($thisvideo.find(".videoself_currenttime").length > 0) {
                $thisvideo.find(".videoself_currenttime").text("00:00")
            }
            if ($thisvideo.find(".videpself_playcontrol").length > 0) {
                $thisvideo.find(".videpself_playcontrol").removeAttr("checked")
            }
            if ($thisvideo.closest(".videoselfBox").hasClass("AutoScroll")) {

                if ($thisvideo.closest(".videoselfBox").next().hasClass("videoselfBox")) {

                    $thisvideo.closest(".videoselfBox").next().find("[video_reciever_self]")[0].scrollIntoView({ block: "center", behavior: "smooth" })

                }
            }


        };
    }
    else if (videoselfpath != undefined && $thisvideo != undefined && videoselfpath.indexOf("https://www.youtube.com/embed") != -1) {
        createvideoele($thisvideo);


    }
    else { M.toast({ html: 'path issue' }) }

    stopSelfaudio()



}
var videoSelfplaystop = function (videoselector) {
    videoselector = (videoselector == undefined) ? $(".videoplayer_activevideo") : videoselector
    if (videoselector.length != 0) {
        if (videoselector.get(0).paused == false) {
            videoselector.get(0).pause();
            //  $(".videoplayer_activevideo").remove();
            videoselector.closest("[video_reciever_self]").removeClass("onpathloaded");
        }
    }
}
//$(document).on("click", "[video_reciever_self]", function () {
//    videoSelfplay($(this).closest("[video_reciever_self]"), 0);

//});
function videoselfcall() {
    //$thisvideo = $(".videoplayer_activevideo").closest("[video_reciever_self]");
    //alert($thisvideo.length)
    //if (playPromise !== undefined) {
    //    playPromise.then(_ => {

    //        $thisvideo.find("video").get(0).addEventListener('timeupdate', function () {
    //             videoself_rotationsupport($thisvideo);

    //            if ($thisvideo.find("video").length != 0) {
    //                var videselfcurrenttime = $thisvideo.find("video").get(0).currentTime;
    //                if ($thisvideo.find(".videoself_currenttime").length > 0) {
    //                    $thisvideo.find(".videoself_currenttime").text(secondsToHms(videselfcurrenttime));
    //                }
    //                if ($thisvideo.find(".videoself-range").length > 0) {
    //                    onvalue_rangeonchange($thisvideo.find(".videoself-range"));
    //                    var durationofselfvideoupdate;
    //                    if ($thisvideo.attr("videoduration") != undefined) { durationofselfvideoupdate = $thisvideo.attr("videoduration"); }
    //                    else {
    //                        durationofselfvideoupdate = $thisvideo.find("video").get(0).duration
    //                    }


    //                    $thisvideo.find(".videoself-range").val(calc_p(videselfcurrenttime, durationofselfvideoupdate));


    //                }
    //                $thisvideo.attr("videocurrenttime", videselfcurrenttime);
    //            }
    //        }, false);

    //    }).catch(error => {

    //    });
    //}

}
$(document).on("click", ".videoselfplayerplay", function () {
    if (!$(this).hasClass("mute")) {
        $("body").addClass("videoself_soundon");
    }
    videoSelfplay($(this).closest("[video_reciever_self]"), 0);

});
$(document).on("click", "[replaySelfvideo]", function () {
    $replaytime = $(this).attr("replaySelfvideo");
    if ($replaytime == "") {
        var curtim = $(this).closest("[video_reciever_self]").find("video")[0].currentTime
        if ($(this).hasClass("forward")) {
            $(this).closest("[video_reciever_self]").find("video")[0].currentTime = curtim + 10
        } else if ($(this).hasClass("backward")) {
            $(this).closest("[video_reciever_self]").find("video")[0].currentTime = curtim - 10
        }

    }
});

$(document).on("click", ".videpself_rotatecontrol", function () {
    // landscapescreen()
});
var timeoutforvideoconrols;
$(document).on("click", ".videoselfclick_request", function (e) {
    if (!mytapped) {
        mytapped = setTimeout(function () {
            mytapped = null

        }, 200);
    } else {
        clearTimeout(mytapped);
        mytapped = null

        if ($(this).closest("[video_reciever_self]").hasClass("fullscreenmode")) {
            closeFullscreen();
            //    $(this).closest("[video_reciever_self]").find(".videpself_rotatecontrol").hide();
            $(this).closest("[video_reciever_self]").removeClass("fullscreenmode");
            setTimeout(function () {

                if ($(this).closest("[video_reciever_self]").find("video").get(0).paused == true) {
                    $(this).closest("[video_reciever_self]").find("video").get(0).play();
                }


            }, 2000)

        }
        else {

            if ($(this).closest("[video_reciever_self]").find(".videoRecieverFullscreenBox").length == 1) {
                openFullscreen($(this).closest("[video_reciever_self]").find(".videoRecieverFullscreenBox")[0]);
            } else {
                openFullscreen($(this).closest("[video_reciever_self]")[0]);
            }


            $(this).closest("[video_reciever_self]").addClass("fullscreenmode");
            setTimeout(function () {
                if ($(this).closest("[video_reciever_self]").find("video").get(0).paused == true) {
                    $(this).closest("[video_reciever_self]").find("video").get(0).play();
                }
            }, 2000)
            // $(this).closest("[video_reciever_self]").find(".videpself_rotatecontrol").show();

        }


    }
    e.preventDefault()
});
jQuery(document).keyup(function (e) {
    if (e.keyCode == 27) {
        // alert('not allowed !!!');
        // or any other code
        return false;
    }
});
$(document).on("change", "[tgfullscreenClass]", function (e) {
    tgfullscreenClass($(this).attr("tgfullscreenClass"))
});
var tgfullscreenClass = function (tgfullscreenclass) {

    //var tgfullscreenclass = tgfullscreenclass
    if ($("." + tgfullscreenclass).hasClass("fullscreenmode")) {
        $("." + tgfullscreenclass).removeClass("fullscreenmode");
        closeFullscreen();
    }
    else {
        $("." + tgfullscreenclass).addClass("fullscreenmode");
        if ($("." + tgfullscreenclass).hasClass("fullscreenmode")) {
            if ($(this).hasClass("closest")) {
                openFullscreen($(this).closest("." + tgfullscreenclass)[0]);
            } else {
                openFullscreen($("." + tgfullscreenclass)[0]);
            }
        }

    }
};
function togglePictureInPicture(video) {
    if (document.pictureInPictureElement) {
        document.exitPictureInPicture();
    } else {
        if (document.pictureInPictureEnabled) {

            video.requestPictureInPicture();
        }
    }
    window.location.href = "intent://EnablePIPMode#Intent;scheme=http;";
}
$(document).on("change", "[piptrigger]", function (e) {
    var ele;
    if ($(this).attr("piptrigger") == "self") {
        ele = $(this).closest("[video_reciever_self]").find("video")
    } else {
        ele = $($(this).attr("piptrigger"))
    }
    togglePictureInPicture(ele.get(0))

});


$(document).on("touchstart", ".videoselfclick_request", function () {
    if ($thisvideo.find(".videoself_controlsbox ").length > 0) {
        clearTimeout(timeoutforvideoconrols)
        $thisvideo.find(".videoself_controlsbox ").fadeIn();
    }
});
$(document).on("touchend", ".videoselfclick_request", function () {
    if ($thisvideo.find(".videoself_controlsbox ").length > 0) {
        timeoutforvideoconrols = setTimeout(function () {
            $thisvideo.find(".videoself_controlsbox ").fadeOut();
        }, 3000)
    }
});
$(document).on("click", ".videowatchagain", function () {

    videoSelfplay($(this).closest("[video_reciever_self]"), 0)
});
$(document).on("change", ".videoself_mutecontrol", function () {
    if ($(this).attr("checked") == "checked") {
        $("body").removeClass("videoself_soundon");
        $(this).closest("[video_reciever_self]").find("video").get(0).muted = true
    }
    else {
        $("body").addClass("videoself_soundon");
        $(this).closest("[video_reciever_self]").find("video").get(0).muted = false
    }
});
$(document).on("change", ".videpself_playcontrol", function () {
    let ele = $(this).closest("[video_reciever_self]").find("video")
    if (ele.length > 0 && ele[0].paused == false) {
        ele[0].pause()
    }
    else {
        if (ele.length == 0) {
            videoSelfplay($(this).closest("[video_reciever_self]"), 0);
        } else {

            ele[0].play()
        }


    }
});
$(document).on("click", ".instantvideoplayers", function () {

    instantAllvideoplayer($(this).attr("SelectedVideoUrl"))
});
function instantAllvideoplayer(videourl) {
    $("#instantvideoplayer").modal("open");
    $("#instantvideoplayer").find("[video_reciever_self]").attr("video_reciever_self", videourl);
    videoSelfplay($("#instantvideoplayer").find("[video_reciever_self]"), 0)
}
$(document).on("input", ".videoself-range", function () {
    if (!$(this).closest("[video_reciever_self]").find("video").hasClass("dff")) {
        var getrangevalue = $(this).val();
        var timechangeforvideo = calc_pv(getrangevalue, $(this).closest("[video_reciever_self]").attr("videoduration"));
        $(this).closest("[video_reciever_self]").find("video").get(0).currentTime = timechangeforvideo;
        if ($(this).closest("[video_reciever_self]").find(".videoself_currenttime").length > 0) {
            $(this).closest("[video_reciever_self]").find(".videoself_currenttime").text(secondsToHms(timechangeforvideo));
        }
    }
    else {
        $(this).val("0")
    }
});
$(document).on("click", "[videoselfsettings]", function () {
    $thisvideosetting = $(this);
    var videosettinghandle = $(this).attr("videoselfsettings");

    $(document).on("change", "[name = '" + videosettinghandle + '_playbackspeed' + "']", function () {
        var playbackspedd = $(this).val();
        $thisvideosetting.closest("[video_reciever_self]").find("video").get(0).playbackRate = playbackspedd
    });
    $(document).on("change", "." + videosettinghandle + "_quality input[type='radio']", function () {
        var qualitylevel = $(this).val();
        if (qualitylevel != "original") {
            onvideoselfLevelLoaded(qualitylevel, $(this).closest("[videotype]").attr("videotype"));
        }

    });
    $(document).on("change", "." + videosettinghandle + "_audiotracks input[type='radio']", function () {

        var audiotrackvalue = $(this).val();
        if (audiotrackvalue != "original") {
            onvideoselfaudiotrackset(audiotrackvalue, $(this).closest("[videotype]").attr("videotype"));
        }
    });
    $(document).on("change", "." + videosettinghandle + "_caption input[type='radio']", function () {
        videoselfcaption($thisvideosetting.closest("[video_reciever_self]").find("video").get(0), $(this), $(this).val())
    });

});
function videoselfcloseprocess(findervideodivele) {
    $(findervideodivele).find("[video_reciever_self]").each(function () {
        if ($(this).find("video").length != 0) {
            $(this).find("video").get(0).pause();
        } else if ($(this).find("iframe").length != 0) {
            $(this).find("iframe").remove();
        }
    });

}
function videoselfmarkbox(parentelement, childelement, thiselement) {
    if (thiselement != undefined) {
        thiselement.closest(parentelement).find(childelement).each(function () {
            var idforvbox = $(this).attr("href");
            videoselfcloseprocess(idforvbox)
        });

        if ($(thiselement.attr("href")).find("[video_reciever_self]").length != 0) {
            view_videoSelfplay();

        }
    }
}
$(document).on("click", ".videoself_markbox .videoself_markpoint", function () {
    videoselfmarkbox(".videoself_markbox", ".videoself_markpoint", $(this));

});
$(document).on("click", "[videoselfclose]", function () {
    var mid = $(this).attr("videoselfclose");
    videoselfcloseprocess(mid)
});

function readyforselfvideoplay(getthisforreadyplay) {
    $getthisforreadyplay = getthisforreadyplay;

    $getthisforreadyplay.find("video").get(0).play();

    $getthisforreadyplay.find("video").get(0).pause();
}
var PrevFeedID = 0;
function view_videoSelfplay(videoboxele) {
    videoboxele = (videoboxele == undefined) ? $("[video_reciever_self]:not(.waiting)") : videoboxele.find("[video_reciever_self]:not(.waiting)")
    videoboxele.each(function () {

        var getlimitsovideoself = $(this)[0].getBoundingClientRect();
        let FrameOffsetVideo = ($(this).height() / 100) * 50;

        if (getlimitsovideoself.top > 0 && getlimitsovideoself.bottom - FrameOffsetVideo < $(window).height()) {
            $(this).addClass("viewportPlay");

            $thisplaybox = $(".viewportPlay:not(.waiting)").first();
            var vtimeforplay = $(this).attr("videocurrenttime");
            if (!$(this).hasClass("onpathloaded")) {
                $("[video_reciever_self]").find("video").each(function () {

                    $(this)[0].currentTime = 0;
                    $(this)[0].pause();
                    $(this).attr("src", "")
                    $(this).remove()

                })
                if (vtimeforplay == undefined) {
                    videoSelfplay($thisplaybox, 0);
                } else {
                    videoSelfplay($thisplaybox, vtimeforplay);
                }
            }
            if ($(this).find("iframe").length != 0) {
                $(this).find("iframe").attr("src", $(this).attr("video_reciever_self"))
            }
        } else {

            $("[video_reciever_self]:not(.onpathloaded)").find("video").each(function () {

                $(this)[0].currentTime = 0;
                $(this)[0].pause();
                $(this).attr("src", "")
                $(this).remove()

            })
            $(this).removeClass("viewportPlay onpathloaded");
        }

        try {
            if ($("body").hasClass("videoself_soundon")) {
                $(this).find("video").get(0).muted = false;
            } else {
                $(this).find("video").get(0).muted = true;
            }
        }
        catch (err) { }
    });
}


$(document).on("click", "[previewurlvideoclass]", function () { //  don't changes or any modification here 

    var previewurlvideoclass_value = $(this).attr("previewurlvideoclass");
    var previewvideourl = $("." + previewurlvideoclass_value + "_url").val();
    //  var urlvalidate = previewvideourl.substr((previewvideourl.lastIndexOf('.') + 1))
    if (previewvideourl != undefined && previewvideourl != "" && previewvideourl.indexOf("m3u8") != -1 || previewvideourl.indexOf("m3u8") != -1 || previewvideourl.indexOf("https") != -1) {

        if (!$("." + previewurlvideoclass_value + "_video").hasClass("hide")) {
            $("." + previewurlvideoclass_value + "_video").removeAttr("video_reciever_self");
            $("." + previewurlvideoclass_value + "_video").find("video").remove();
            $("." + previewurlvideoclass_value + "_video").find("iframe").remove();
            $("." + previewurlvideoclass_value + "_video").addClass("hide");
            $(this).text($(this).attr("previewshowtext"));

        }
        else {
            if (previewvideourl.indexOf("m3u8") != -1) {
                $("." + previewurlvideoclass_value + "_video").attr("video_reciever_self", previewvideourl);

                videoSelfplay($("." + previewurlvideoclass_value + "_video"), 0, "on");

            }
            else {
                $("." + previewurlvideoclass_value + "_video").append('<iframe class="black z1 wh100" src="' + previewvideourl + '?autoplay=1"><iframe>')
            }
            $("." + previewurlvideoclass_value + "_video").removeClass("hide");
            $(this).text($(this).attr("previeclosetext"))
        }
    }
    else {
        $("." + previewurlvideoclass_value + "_video").removeAttr("video_reciever_self");
        $("." + previewurlvideoclass_value + "_video").find("video").remove();
        $("." + previewurlvideoclass_value + "_video").addClass("hide");
        $(this).text($(this).attr("previewshowtext"));
        M.Toast.dismissAll()
        M.toast({ html: 'We can specify a file also to upload. (.m3u8 or .mpd). We can do previews after uploading it.)' })

    }
});


$(document).on("mouseover click", ".tooltipped", function () {
    $(this).tooltip();
    var instance = M.Tooltip.getInstance($(this));
    instance.open();

    if ($(this).attr("data-tooltip") == "html") {
        var htmlid = $(this).attr("tooltip-target");
        tooltiphtml = $(htmlid).html();
        $(".tooltip-content").html(tooltiphtml)
    }


});
//$(document).on("click", ".mytesting", function () {
//    //  tost();
//    M.toast({ html: $(window).width() + "-" + $(window).height() })
//});
$(document).on("click", ".chatimgpop", function () {
    var localName = this.localName;

    var FeedByName = $(this).attr("FeedByName");
    var TimeOfPost = $(this).attr("TimeOfPost");
    var FeedID = $(this).attr("FeedID");
    $("#chat_image_show").modal("open");
    $(".FeedByName").html(FeedByName);
    $(".FeedPostTime").html(TimeOfPost);
    $(".forwardto").attr("FeedID", FeedID);
    $(".StarredMessageFromPop").attr("FeedID", FeedID);
    $(".DeleteMessage").attr("FeedID", FeedID);
    if (localName == "img") {
        var src = $(this).attr("src");
        $("#chat_image_show").find("img").attr("src", src);
        $(".videomedia").hide();
        $(".imgmedia").show();
        $(".FileDownload").attr("href", "intent://downloadfile&" + src + "#Intent;scheme=http;");
        $(".FileDownload").attr("target", "noaction");
    }
    else {
        var src = $(this).find("source").attr("src");
        $("#chat_image_show").find("video source").attr("src", src);
        $(".videomedia").show();
        $(".imgmedia").hide();
    }



});
$(document).on("click", ".linkboardcollapsemode", function () {
    $(this).toggleClass("linkboardcollapsemode")

});
$(document).on("click", ".like-feedback-btn", function () {
    $(this).toggleClass("Like");

    if ($(this).hasClass("useemojirection")) {
        $(this).removeClass("Like Love Haha Wow Sad Angry useemojirection");
        $(this).find("[setres]").text("Like");


    }
    $(this).removeClass("showemoji");
})
function frameheightwidth() {
    $(".frameheightwidth_geting").each(function () {
        var frameheightwidth_height = $(this).closest(".frameheightwidth").height();
        var frameheightwidth_width = $(this).closest(".frameheightwidth").width();
        $(this).css({ "width": frameheightwidth_width, "height": frameheightwidth_height });

    })

}
//function calculateRatio(num_1, num_2) {
//    for (num = num_2; num > 1; num--) {
//        if ((num_1 % num) == 0 && (num_2 % num) == 0) {
//            num_1 = num_1 / num;
//            num_2 = num_2 / num;
//        }
//    }
//    var calculateratio = num_1 +":"+ num_2;
//    return calculateratio;
//}
function videopreviewpalyer() {
    var previewvideo = $(".previewscreen_video").get(0);
    if (!$(".previewscreen_video").hasClass("FirstLoadInteractionDone")) {
        previewvideo.currentTime = 10000;
        $(".previewscreen_video").addClass("FirstLoadInteractionDone");
    }
    var findduariton = setInterval(function () {
        if (previewvideo.duration > 0 && previewvideo.duration != Infinity) {
            $("#videorangeset .videocut_endpoint").text(secondsToHms(previewvideo.duration));
            $("#videorangeset .rangetimecontrols").attr("rangeend", calc_p(30, previewvideo.duration));

            $(".previewscreen_video").attr({ "croppreviewvideoendpoint": previewvideo.duration, "croppreviewvideosduration": previewvideo.duration });
            clearInterval(findduariton)
            previewonconditionplay()
        }
    }, 200);

}
$(document).on("change", ".previewscreen_video_Mute", function () {
    if ($(this).is(":checked")) {
        $(".previewscreen_video").get(0).muted = true;
    } else {
        $(".previewscreen_video").get(0).muted = false;
    }


});
var previewonconditionInterval;
function previewonconditionplay() {
    previewonconditionInterval = setInterval(function () {

        var previewpoint = $(".previewscreen_video").get(0)
        var getlimintpoint = $(".previewscreen_video").attr("croppreviewvideoendpoint")
        var getlimintStartpoint = $(".previewscreen_video").attr("croppreviewvideostartpoint")
        //   var getlimintStartpoint = $(".previewscreen_video").attr("croppreviewvideostartpoint");
        //  var limitpoint = parseFloat(startpoint) + $(".previewscreen_video").attr("croppreviewvideosduration");
        var videowithaudiopoint = parseFloat(startpoint) + parseFloat(getlimintStartpoint);
        if ($("body").hasClass("audioselfpaly_active")) {

            if (previewpoint.muted == true) {
                if ($(".audio_self_player").get(0).readyState < 3) {
                    $("body").removeClass("previewvideoAudio_play")
                    if (!$("body").hasClass("previewvideoAudio_pause")) {
                        $("body").addClass("previewvideoAudio_pause")
                        previewpoint.pause();
                        $(".previewloader").show();
                    }
                }
                else if ($(".audio_self_player").get(0).readyState >= 3) {
                    $("body").removeClass("previewvideoAudio_pause")
                    if (!$("body").hasClass("previewvideoAudio_play")) {
                        $("body").addClass("previewvideoAudio_play")
                        previewpoint.play();
                        $(".previewloader").hide();
                    }

                }

            }

        }

        if (previewpoint.currentTime >= getlimintpoint) {
            previewpoint.currentTime = getlimintStartpoint;
            if (previewpoint.muted == true) {
                $(".audio_self_player").get(0).currentTime = videowithaudiopoint;
            }
        }

        var videodurayion = getlimintpoint - getlimintStartpoint
        var prevideotimer = previewpoint.currentTime - getlimintStartpoint
        $("#videorangeset .rangeperoidline").css("left", calc_p(prevideotimer, videodurayion) + "%")
        $("#videorangeset .rangegaptwopointmsg").text(secondsToHms(videodurayion))
    }, 10)

}

var startpoint;
function goingtopreviewscreen() {

    var songname = $("#selectaudio_duration").attr("audiocliptrack");
    //  var songname = "https://cdn.grapevine.work/grapevine.work/330833/Badshah_-_DJ_Waley_Babu___feat_Aastha_Gill___Party_Anthem_Of_2015___DJ_Wale_Babu.mp3";
    //   var songname = "https://aac.saavncdn.com/503/94c09b03c7b402492b85310032e292d3_320.mp4";
    startpoint = $("#selectaudio_duration").attr("audiofistclippoint")

    $(".videoaddmusic").attr({ "audio_reciever_self": songname, "startpointofaudio": startpoint });
    //   $("#selectaudio_duration").attr({ "audiofistclippoint": "", "audiocliptrack": "", "audioclipcover": "", "audioclipname": "" });
    $(".Previewaddmusicname").text($("#selectaudio_duration").attr("audioclipname"));
    $(".Previewaddmusiccover").attr("src", $("#selectaudio_duration").attr("audioclipcover"));
    $(".previewaddmusic_controls [href='#addMusic']").addClass("hide");
    $(".previewaddmusic_controls [href='#changeshortvideoMusic']").removeClass("hide");
    $(".previewscreen_video").get(0).muted = true;
    $(".previewscreen_video").get(0).currentTime = 0;
    $(".previewscreen_video").get(0).pause();
    $(".previewloader").show();
    playAudiosself($(".videoaddmusic"), startpoint);

    $(".audio_self_player").get(0).loop = true;

}
function priviewmodal(videoeditoractionbtn, videofile) {
    if ($("body").find("#previewscreen").length == 0) {
        $("body").append('<div class="modal  right-sheet white" id="previewscreen">' +
            '<div class="d-flex h100vh flex_col w100">' +
            '<div tg_on_off>' +
            '<div class="absolute z4 top off_switch topleft0px wh100 d-flex flex_col"><div class="d-flex bg_trns_t_b_exlight aligntop   w100 padding5px">' +
            '<a href = "#!" class= "f15px waves-effect waves-light   point-flex brds5px padding5px shadow_text_black white-text hadow_text_black_dark bold tg_on_off"> Cancel</a>' +
            '<div class="fg1"></div>' +
            '<a href="#!" class="f15px waves-effect waves-light point-flex brds5px padding5px shadow_text_black white-text hadow_text_black_dark bold tg_on_off">Done</a>' +
            '</div>' +
            ' <div class="fg1 videocutcontrols red-text"></div>' +
            '<div class="d-flex alignv white-text padding10px  bg_trns_b_t_exlight  w100 padding5px">' +
            '<span class="videocut_startpoint mr10px">00:00</span>' +
            '<div class="twopoint_rangeslider fg1" id="videorangeset">' +
            '<div class="timelinecover"></div>' +
            '<div class="rangetimecontrols" rangestart="0" rangeEnd="100">' +
            '<a href="#!" class="Rangepoint_Start twopointrange_change fa fa-caret-right"></a>' +
            '<div class="rangepoints_timestatus"><div class="rangeperoidline"></div><div class="rangegaptwopointmsg"></div></div>' +
            '<a href="#!" class="Rangepoint_End twopointrange_change fa fa-caret-left"> </a>' +
            '</div></div>' +
            '<span class="videocut_endpoint ml10px">00:00</span></div>' +
            ' </div> ' +
            '<div class="absolute z4 top on_switch topleft0px wh100 d-flex flex_col">' +
            '<div class="d-flex  bg_trns_t_b_exlight   w100 padding5px">' +
            '<a href="#!" class="box50px  mw50px waves-effect waves-light modal-close point-flex circle shadow_text_black white-text material-icons shadow_text_black_dark f30px"> arrow_back</a>' +
            '<div class="fg1"></div>' +
            '<div class="">' +
            '<div class="ml5px mb5px d-block previewaddmusic_controls   white-text">' +
            '<a href="#addMusic" class="d-flex modal-trigger white-text alignv organicmodal GetAllAudioFeeds" durationcutterreturnfunction="goingtopreviewscreen">' +
            '<span class="addmusicname mlr5px">Add music</span>' +
            '<i class="material-icons f20px box30px point-flex  text_ellipse1lines   mw30px  waves-light shadow_text_black  waves-effect  circle"> music_note </i>' +

            '</a>' +

            '<a href="#changeshortvideoMusic" class="d-flex organicmodal white-text modal-trigger alignv hide">' +
            '<span class="Previewaddmusicname mlr5px  fg1 text_ellipse1lines">Loading</span>' +

            '<img src="../workplace_resfile/images/audio_player_img.jpg" class="box40px   border2px_fff point-flex   mw40px  waves-light Previewaddmusiccover coversize   waves-effect  circle">' +
            '</a>' +
            '</a>' +
            '</div>' +
            '<a href="#!" class="ml5px mb5px d-block show_onmvr  white-text modal-trigger tg_on_off">' +
            '<div class="d-flex alignv just_fend">' +
            '<span class="mlr5px ">Trim</span>' +
            '<i class="material-icons f20px box30px point-flex  text_ellipse1lines  mw30px  waves-light shadow_text_black  waves-effect  circle "> content_cut </i>' +
            '</div>' +
            '</a>' +
            '</div>' +
            '</div>' +

            '<div class="fg1"></div>' +
            '<div class="d-flex alignv  bg_trns_b_t_exlight  w100 padding5px">' +
            '<a href="#!" class="box50px  mw50px waves-effect waves-light modal-close point-flex flex_col circle shadow_text_black white-text shadow_text_black_dark f30px"><i class="material-icons">save_alt</i><div class="f15px">Save</div></a>' +
            '<div class="fg1"></div>' +
            //'<a href="#!" class="padding5px10px white black-text  mw80px brds30px box40px  btn_smt waves-effect border_none   modal-close point-flex  bold previewsendbtn">Next</a>' +
            '<a href="#!" class="padding5px10px white black-text  mw80px brds30px box40px  btn_smt border_none  point-flex modal-close bold previewsendbtn UploadTrimmedVideo">Next</a>' +
            '</div>' +
            '</div>' +
            '</div>' +
            '<div class="fg1"> <i class="fa fa-spinner fa-spin centerlize fa-2x white-text previewloader d-none"></i>' +
            '<video src="" class="previewscreen_video black wh100" onloadedmetadata="videopreviewpalyer()" croppreviewvideosduration="0" croppreviewvideostartpoint="0" croppreviewvideoendpoint="0" autoplay loop></video>' +
            '<div class="videoaddmusic absolute topleft0px"></div>' +
            '</div>' +
            '</div></div>')


        $("#previewscreen").modal({
            onOpenEnd: function (modal, trigger) {
                if (videoeditoractionbtn != undefined) {
                    $("#previewscreen .previewsendbtn").addClass(videoeditoractionbtn);
                }
                else {
                    //var addclasspreview = $("#previewscreen ").attr("previewactionclass")
                    //$("#previewscreen .previewsendbtn").addClass(addclasspreview);
                    alert("Action Button is Undefined")
                }
                if (videofile != undefined) {
                    $(".previewscreen_video").attr("src", videofile);

                } else {
                    alert("Video Url is Undefined")
                }
            },
            onCloseEnd: function (modal, trigger) {
                $(".previewscreen_video").attr("src", "");
                $("body").removeClass("audioselfpaly_active")
                clearInterval(previewonconditionInterval)

            }
        });
    }
}
//function priviewmodal(videoeditoractionbtn , videofile) {
//      $("#previewscreen").modal({
//            onOpenEnd: function (modal, trigger) {
//                if (videoeditoractionbtn != undefined) {
//                    $("#previewscreen .previewsendbtn").addClass(videoeditoractionbtn);
//                   }
//                 else {
//                    //var addclasspreview = $("#previewscreen ").attr("previewactionclass")
//                    //$("#previewscreen .previewsendbtn").addClass(addclasspreview);
//                    alert("Action Button is Undefined")
//                }
//                if (videofile != undefined) {
//                    $(".previewscreen_video").attr("src", videofile);
//                } else {
//                    alert("Video Url is Undefined")
//                   }
//                  },
//            onCloseEnd: function (modal, trigger) {
//                $(".previewscreen_video").attr("src", "");
//                $("body").removeClass("audioselfpaly_active")
//                clearInterval(previewonconditionInterval)

//            }
//        });

//}

$(document).on("touchend", "#videorangeset .twopointrange_change", function (eb) {
    previewonconditionplay();
});
$(document).on("touchmove", "#videorangeset .twopointrange_change", function (eb) {
    clearInterval(previewonconditionInterval)
    $("#videorangeset .rangeperoidline").css("left", "0%")
    var rangestart = $(this).closest(".rangetimecontrols").attr("rangestart");
    var rangeend = $(this).closest(".rangetimecontrols").attr("rangeend");
    var rangevndovervalidation = $(this).closest(".rangetimecontrols").attr("rangevndovervalidation");
    var previewvideo = $(".previewscreen_video").get(0);
    var durationofvideo = calc_pv(previewvideo.duration, rangeend) - calc_pv(previewvideo.duration, rangestart);
    var durationofvideolinitchecker = calc_pv(previewvideo.duration, rangevndovervalidation) - calc_pv(previewvideo.duration, rangestart);

    if (durationofvideo > 30) {
        $("#videorangeset .Rangepoint_End ").addClass("rangelimitover");

    }
    if (durationofvideolinitchecker <= 30) {
        $("#videorangeset .Rangepoint_End ").removeClass("rangelimitover");
    }
    previewvideo.currentTime = calc_pv(previewvideo.duration, rangestart);
    if (previewvideo.muted == true) {
        $(".audio_self_player").get(0).currentTime = parseFloat(startpoint) + calc_pv(previewvideo.duration, rangestart);
    }

    $(".videocut_startpoint").text(secondsToHms(calc_pv(previewvideo.duration, rangestart)))
    $(".videocut_endpoint ").text(secondsToHms(calc_pv(previewvideo.duration, rangeend)))
    $(".previewscreen_video").attr({ "croppreviewvideostartpoint": calc_pv(previewvideo.duration, rangestart), "croppreviewvideoendpoint": calc_pv(previewvideo.duration, rangeend), "croppreviewvideosduration": calc_pv(previewvideo.duration, rangeend) - calc_pv(previewvideo.duration, rangestart) })
    $("#videorangeset .rangegaptwopointmsg").text(secondsToHms(calc_pv(previewvideo.duration, rangeend) - calc_pv(previewvideo.duration, rangestart)))

});

function filtermdoal() {
    if ($("body").find("#filtermodal").length == 0) {
        var demoimgfilter = "../workplace_resfile/images/filterdefineimg.png"
        filterChooser()
        $("body").append('<div id="filtermodal" class="modal bg_tran_black_light  bottom-sheet mxhight90">' +
            '<div class= "slideritem" tgclass_linksingle="blue">' +
            '<a href="#!" class="mw100px blue white-text modal-close padding5px relative waves-effect" insert_filtername="" zms> <img src="' + demoimgfilter + '" height="100" class="w100 coversize" style="filter:' + filterChooser() + '"><div class="bold d-none center-align">None</div></a>' +
            '<a href="#!" class="mw100px white-text modal-close padding5px relative waves-effect" insert_filtername="0" zms>     <img src="' + demoimgfilter + '" height="100" class="w100 coversize" style="filter:' + filterChooser(0) + '"><div class="bold d-none center-align">B&W</div></a>' +
            '<a href="#!" class="mw100px white-text modal-close padding5px relative waves-effect" insert_filtername="1" zms>     <img src="' + demoimgfilter + '" height="100" class="w100 coversize" style="filter:' + filterChooser(1) + '"><div class="bold d-none center-align">Invert</div></a>' +
            '<a href="#!" class="mw100px   white-text modal-close padding5px relative waves-effect" insert_filtername="3" zms> <img src="' + demoimgfilter + '" height="100" class="w100 coversize" style="filter:' + filterChooser(3) + '"><div class="bold d-none  center-align">None</div></a>' +
            '<a href="#!" class="mw100px white-text modal-close padding5px relative waves-effect" insert_filtername="4" zms>     <img src="' + demoimgfilter + '" height="100" class="w100 coversize" style="filter:' + filterChooser(4) + '"><div class="bold  d-none  center-align">B&W</div></a>' +
            '<a href="#!" class="mw100px white-text modal-close padding5px relative waves-effect" insert_filtername="5" zms>     <img src="' + demoimgfilter + '" height="100" class="w100 coversize" style="filter:' + filterChooser(5) + '"><div class="bold  d-none center-align">Invert</div></a>' +
            '<a href="#!" class="mw100px   white-text modal-close padding5px relative waves-effect" insert_filtername="6" zms> <img src="' + demoimgfilter + '" height="100" class="w100 coversize" style="filter:' + filterChooser(6) + '"><div class="bold d-none  center-align">None</div></a>' +
            '<a href="#!" class="mw100px white-text modal-close padding5px relative waves-effect" insert_filtername="7" zms>     <img src="' + demoimgfilter + '" height="100" class="w100 coversize" style="filter:' + filterChooser(7) + '"><div class="bold  d-none center-align">B&W</div></a>' +
            '</div></div>')
        $("#filtermodal").modal();
    }

}
function camerahtml() {

    if (!$("#grapevine_camera").hasClass('camaerloded')) {
        filtermdoal()
        $("#grapevine_camera").addClass('camaerloded');
        $("#grapevine_camera").append('<div class="d-flex alignv absolute topleft0px w100 padding5px">' +
            '<a href = "#!" class= "box50px cameracontrolbtn mw50px waves-effect waves-light modal-close point-flex circle shadow_text_black white-text material-icons shadow_text_black_dark f30px"> arrow_back</a>' +
            '<div class="fg1"></div>' +
            '<div class="box50px ml5px cameracontrolbtn  mw50px waves-effect waves-light point-flex circle shadow_text_black white-text cr_toggle">' +
            '<input type="checkbox" class="cr_input camera_inputsvalue" value="camera_flash">' +
            '<div class="cr_default"> <i class="material-icons vam f30px"> flash_off</i></div>' +
            '<div class="cr_active"> <i class="material-icons vam f30px"> flash_on</i></div>' +
            '</div>' +
            '<a href = "#filtermodal" class= "box50px ml5px cameracontrolbtn modal-trigger  mw50px waves-effect waves-light camera_filterbtn point-flex circle shadow_text_black white-text material-icons shadow_text_black_dark f30px" > filter</a >' +
            '<a href="#addMusic" class="cameracontrolbtn ml5px show_onmvr addMusicForVideo d-none   white-text modal-trigger">' +
            '<div class="d-flex alignv"><span class="addmusicname mlr5px GetAllAudioFeeds">Add music</span>' +
            '<i class="material-icons f30px box50px point-flex  text_ellipse1lines mw50px  waves-light shadow_text_black  waves-effect  circle"> music_note </i>' +
            '<img src="../workplace_resfile/images/audio_player_img.jpg" class="box40px hide border2px_fff point-flex   mw40px  waves-light    waves-effect  circle"/> ' +
            '</div>' +
            '</a>' +
            '</div>' +

            '<div id="camcanvasbox" class="black">' +
            '<canvas id="camera_imgcanvas" class="black wh100 black"></canvas>' +
            '<canvas id="camera_imgcanvas_frontcamra" class="black wh100 black d-none"></canvas>' +
            '</div > ' +
            '<video id="gravinecamera_display" poster="../workplace_resfile/images/loadergif.gif" class="black vam w100" muted></video>' +
            '<div class="d-flex alignv absolute bottomright0px w100" dompx_value="17,17" dompx_prop="padding-left,padding-right">' +
            '<div class="box50px   cameracontrolbtn  mw50px waves-effect waves-light cr_toggle   point-flex circle shadow_text_black white-text">' +
            '<input type="checkbox" class="cr_input camera_inputsvalue" value="camera_rearon">' +
            '<div class="cr_default"> <i class="material-icons f30px"> flip_camera_ios</i></div>' +
            '<div class="cr_active rot_nY180"> <i class="material-icons f30px"> flip_camera_ios</i></div>' +
            '</div > ' +

            '<div class="fg1 center-align fa-5x ">' +
            '<a href="#!" class="circle shadow_text_black white-text vam material-icons fz_inherit camera_trigger">camera</a>' +
            '<div class="shadow_text_black f14px white-text mb8px camera_suggestion">Tab for photo</div>' +
            '</div > ' +
            '<div class="box50px cameracontrolbtn cameraSwitch mw50px hide_onmvr waves-effect waves-light point-flex circle shadow_text_black white-text cr_toggle">' +
            '<input type="checkbox" class="cr_input camera_inputsvalue" value="camera_vp">' +
            '<div class="cr_default"> <i class="material-icons f30px"> videocam</i></div>' +
            '<div class="cr_active"> <i class="material-icons f30px"> camera_alt </i></div>' +
            '</div>' +
            '<div class="cameracontrolbtn fileuploadbtn show_onmvr  d-none   white-text modal-trigger">' +
            '<input type="file" accept="video/*" id="UploadSpinVideo"><i class="material-icons f30px box50px point-flex mw50px  waves-light shadow_text_black  waves-effect  circle"> add_photo_alternate </i>' +
            '</div>' +
            '</div>');

        dom_pxvalue();

    }
}
var camstraeminterval, camera_selection = "environment", c_height, c_width, camera_imgcanvas, cam_context, camera_img_address, flash_status, insert_filtername, camera_accessclass, VideoRecorder, videotime_interval;
function loadgrpv_camera() {
    $("#grapevine_camera").attr("capture_data", "")

    $("#grapevine_camera").addClass("overflow_hidden")
    c_height = $("#grapevine_camera").height();
    c_width = $("#grapevine_camera").width();
    $("#grapevine_camera .camera_trigger").addClass(camera_accessclass)
    $("#grapevine_camera .camera_trigger").removeClass("capture_camera recorded_camera");
    $("#camcanvasbox").css({ width: c_width + "px", height: c_height + "px" })
    //  $("#gravinecamera_display").attr({ width: c_width, height: c_height })

    getmediaofcam()

}

//$(document).on("click", ".camera_filterbtn", function () {

//});
$(document).on("click", "[insert_filtername]", function () {
    var insertfilter_val = parseInt($(this).attr("insert_filtername"))

    insert_filtername = filterChooser(insertfilter_val);

});
function getmediaofcam() {

    $(".camera_trigger").addClass("fa-spin");
    //   alert("functionstart select type :" + camera_selection)
    var hasEchoCancellation = "hasEchoCancellation"
    var constraints = {
        audio: {
            echoCancellation: { exact: hasEchoCancellation }
        },
        video: {
            //  width: c_width,
            // height: c_height, 
            //    mediaSource: 'screen', height: c_height,
            //  aspectRatio: c_height / c_width,
            facingMode: camera_selection
        }
    }
    var gravinecamera_display = document.getElementById('gravinecamera_display');
    gravinecamera_display.setAttribute('autoplay', '')
    gravinecamera_display.setAttribute('playsinline', '')

    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices.getUserMedia(constraints).then(function (stream) {

            stream.getTracks()[0].getSettings()
            // alert(JSON.stringify(stream.getTracks()[0].getSettings()));
            gravinecamera_display.srcObject = stream;


            gravinecamera_display.onloadedmetadata = function (e) {
                //M.toast({html:"playing"},1000)
                gravinecamera_display.play();
                $("#camcanvasbox").html('<canvas id="camera_imgcanvas" class="black wh100 black"></canvas>')
                $("#camera_imgcanvas").attr({ width: c_width, height: c_height })
                camera_imgcanvas = document.getElementById('camera_imgcanvas');
                cam_context = camera_imgcanvas.getContext('2d');
                recordingvideo();
                //     gravinecamera_display.videoHeight = c_height
                //    gravinecamera_display.videoWidth = c_width
                var gravinecamera_display_width = $("#gravinecamera_display").width()
                var gravinecamera_display_height = $("#gravinecamera_display").height()
                if (camera_selection == "user") {
                    $(".camera_inputsvalue[value='camera_flash']").parent().addClass("visibility_hidden")
                    var cam_scaleH = -2, cam_scaleV = 2, camimg_posX, camimg_posY;
                    cam_context.scale(cam_scaleH, cam_scaleV);
                    camimg_posX = ((cam_context.canvas.width / 2 - gravinecamera_display_width) / 2) + (c_width / 2) * -1;
                    camimg_posY = (cam_context.canvas.height / 2 - gravinecamera_display_height) / 2;
                }
                else {
                    $(".camera_inputsvalue[value='camera_flash']").parent().removeClass("visibility_hidden")
                    var camimg_posX, camimg_posY;
                    //   cam_context.scale(2, 2);
                    cam_context.scale(2, 2);
                    camimg_posX = (cam_context.canvas.width / 2 - gravinecamera_display_width) / 2;
                    camimg_posY = (cam_context.canvas.height / 2 - gravinecamera_display_height) / 2;
                }
                $(".camera_trigger").removeClass("fa-spin");
                camstraeminterval = setInterval(function () {
                    //   cam_context.drawImage(gravinecamera_display, xOffset, 0, renderSize.width, renderSize.height);
                    cam_context.drawImage(gravinecamera_display, camimg_posX, camimg_posY, gravinecamera_display_width, gravinecamera_display_height);
                    cam_context.filter = insert_filtername;

                    //cam_context.filter = "invert(100%)";
                    //var cam_filter = cam_context.getImageData(0, 0, camera_imgcanvas.width, camera_imgcanvas.height);
                    //var mycamfilter = cam_filter.data;
                    //for (var i = 0; i < mycamfilter.length; i += 4) {
                    //    var mycamfilter_r = mycamfilter[i];
                    //    var mycamfilter_g = mycamfilter[i + 1];
                    //    var mycamfilter_b = mycamfilter[i + 2];
                    //    // CIE luminance for the RGB
                    //    var mycamfilter_RGB = 0.2126 * mycamfilter_r + 0.7152 * mycamfilter_g + 0.0722 * mycamfilter_b;
                    //    mycamfilter[i] = mycamfilter[i + 1] = mycamfilter[i + 2] = mycamfilter_RGB
                    //}
                    //cam_context.putImageData(cam_filter, 0, 0, 0, 0, camera_imgcanvas.width, camera_imgcanvas.height);

                    if ($("#grapevine_camera").hasClass("cameraflash_mode")) {
                        if (flash_status == "true") {
                            $("#grapevine_camera").removeClass("cameraflash_mode")
                            gravinecamera_display.srcObject.getTracks().forEach((track) => {
                                track.applyConstraints({
                                    advanced: [{ torch: true }]
                                })
                            });
                        }
                        else {
                            $("#grapevine_camera").removeClass("cameraflash_mode")
                            gravinecamera_display.srcObject.getTracks().forEach((track) => {
                                track.stop();
                            });
                            getmediaofcam()
                        }
                    }
                }, 20);

            }
        }).catch(function (err) {


            if (err == "NotAllowedError: Permission denied") {
                M.Toast.dismissAll()
                M.toast({ html: 'Please allow your Camera permission.)' })
                //   $("#grapevine_camera").modal("close");

            }
            else {
                M.toast({ html: 'Not playing.' + err })
                gravinecamera_display.srcObject.getTracks().forEach((track) => {
                    track.stop();
                });
                getmediaofcam()
            }


        });
    }
}
var VideoRecordingBlobFile;
function recordingvideo() {
    var videorecordingStream = gravinecamera_display.captureStream(30);
    VideoRecorder = new MediaRecorder(videorecordingStream);

    var videoframestore = [];
    VideoRecorder.ondataavailable = function (e) {
        videoframestore.push(e.data);
    };

    VideoRecorder.onstop = function (e) {
        var blob = new Blob(videoframestore, { 'type': 'video/mp4' });
        VideoRecordingBlobFile = blob;
        chunks = [];
        var recordedvideoURL = URL.createObjectURL(blob);
        // video.src = videoURL;

        var From = $(".cameraMode_video").attr("From");
        setTimeout(function () {
            $(".commentphotocamera").attr("From", From);
            $(".commentphotocamera").attr("FileType", "Video");
            $(".postphoto").attr("FileType", "Video");
        }, 1000)

        $("#grapevine_camera").attr("capture_data", recordedvideoURL);
        priviewmodal(camera_accessclass, recordedvideoURL);
        //$("#previewscreen").attr("previewactionclass", camera_accessclass + " recorded_camera");
        //  $(".previewscreen_video").attr('src', recordedvideoURL)
        $("#previewscreen").modal('open');
        $("#grapevine_camera").modal('close');
        $('.camera_inputsvalue[value="camera_vp"]').prop("checked", false)
        $(".camera_trigger").text("camera");
        $(".camera_trigger").addClass("white-text");
        $(".camera_trigger").removeClass("red-text stopvideorecording " + camera_accessclass);
        $(".camera_suggestion").text("Tab for photo");
        $(".cameracontrolbtn").removeClass("visibility_hidden")
        clearInterval(videotime_interval);

    };

}
function timeforvideorecording() {
    var timeLeft = 0;
    videotime_interval = setInterval(videotime, 1000);

    function videotime() {
        //if (timeLeft == 0) {
        //    clearTimeout(videotime_interval);
        //    VideoRecorder.stop();

        //} else {
        $(".camera_suggestion").text(secondsToHms(timeLeft));
        timeLeft++;
    }
}


function filterChooser(graphic_filtername) {
    //wewewe  


    switch (graphic_filtername) {
        case 0:
            graphic_filtername = "grayscale(100%)"
            break;
        case 1:
            graphic_filtername = "sepia(100%)"
            break;
        case 3:
            graphic_filtername = "saturate(8)"
            break;
        case 4:
            graphic_filtername = "hue-rotate(90deg)"  //mosic
            break;
        case 5:
            graphic_filtername = "invert(100%)"
            break;
        case 6:
            graphic_filtername = "filter:contrast(160%);" //highlights
            break;
        case 7:
            graphic_filtername = "saturate(8) sepia(100%) hue-rotate(90deg)"
            break;
        default:
            graphic_filtername = "none";
    }
    return graphic_filtername;

}
function calculateSize(srcSize, dstSize) {
    var srcRatio = srcSize.width / srcSize.height;
    var dstRatio = dstSize.width / dstSize.height;
    if (dstRatio > srcRatio) {
        return {
            width: dstSize.height * srcRatio,
            height: dstSize.height
        };
    } else {
        return {
            width: dstSize.width,
            height: dstSize.width / srcRatio
        };
    }
}

$(document).on("touchstart", ".camera_trigger", function () {

    $(this).addClass("red-text");
    $(this).removeClass("white-text")
    $(this).css("transform", "scale(1.2)")
});
$(document).on("touchend", ".camera_trigger", function () {
    $(this).removeClass("red-text")
    $(this).addClass("white-text");
    $(this).css("transform", "")
});
$(document).on("click", ".camera_trigger", function () {
    var UploadTo = $(this).attr("UploadTo");
    if ($(this).hasClass("recorded_camera")) {
        if ($(".recorded_camera").hasClass("stopvideorecording")) {
            VideoRecorder.stop();

            $("#previewscreen").attr("UploadTo", UploadTo);
        }
        else {
            $(".camera_trigger").text("stop");
            $(".camera_trigger").addClass("red-text stopvideorecording");
            $(".camera_trigger").removeClass("white-text");

            $(".cameracontrolbtn").addClass("visibility_hidden")
            timeforvideorecording();
            VideoRecorder.start();

        }

    }
    else {
        $(this).addClass("capture_camera");
        $(this).removeClass("recorded_camera");
        camera_img_address = camera_imgcanvas.toDataURL();
        $("#grapevine_camera").attr("capture_data", camera_img_address);

        $("#grapevine_camera").modal("close")
        $("#camera_imgcanvas").show();
        $("#grapevine_camera").attr("UploadTo", UploadTo);

    }


});
function camerause_as(camer_ele) {
    $this = camer_ele
    if ($this.is(":checked")) {

        $(".camera_trigger").text("fiber_manual_record");
        $(".camera_trigger").addClass("recorded_camera");
        $(".camera_trigger").removeClass("capture_camera " + camera_accessclass);
        $(".camera_suggestion").text("Tap for video");
    }
    else {
        $(".camera_trigger").text("camera");
        $(".camera_trigger").addClass("capture_camera" + camera_accessclass);
        $(".camera_trigger").removeClass("recorded_camera");
        $(".camera_suggestion").text("Tab for photo");
    }
}
$(document).on("change", ".camera_inputsvalue", function () {
    if ($(this).val() == "camera_rearon") {

        clearInterval(camstraeminterval)
        if (camera_selection == "environment") {
            camera_selection = "user";
            getmediaofcam()
        }
        else {
            camera_selection = "environment"
            getmediaofcam()
        }
    }
    else if ($(this).val() == "camera_flash") {

        $("#grapevine_camera").addClass("cameraflash_mode")
        if ($(this).is(":checked")) {
            flash_status = "true"
        } else { flash_status = "false" }
    }
    else if ($(this).val() == "camera_vp") {
        camerause_as($(this))
    }

});
function camerreading() {
    $("#grapevine_camera").modal({
        onOpenEnd: function (modal, trigger) {
            camerahtml();
            frameheightwidth()
            loadgrpv_camera();

            if ($("#grapevine_camera").hasClass("musicVideoReacording")) {
                $("[value='camera_vp']").prop("checked", true);
                camerause_as($("[value='camera_vp']"))
            }
        },
        onCloseStart: function (modal, trigger) {
            $("#grapevine_camera .camera_trigger").removeClass(camera_accessclass);
            clearInterval(camstraeminterval);
            try {
                gravinecamera_display.srcObject.getTracks().forEach((track) => {
                    track.stop();
                });
                cam_context.clearRect(0, 0, camera_imgcanvas.width, camera_imgcanvas.height);
            }
            catch (ex) {

            }

        }
    });
}

function grapevinepollstoryopen() {
    var acbtn = $("#grapevine_poll_story").find("[grpevinepoll_action]").attr("grpevinepoll_action")
    $("#grapevine_poll_story").find("[grpevinepoll_action]").addClass(acbtn)
}
function grapevinepollstoryclose() {
    var acbtn = $("#grapevine_poll_story").find("[grpevinepoll_action]").attr("grpevinepoll_action")
    $("#grapevine_poll_story").find("[grpevinepoll_action]").removeClass(acbtn);
    $("#grapevine_poll_story").find("[grpevinepoll_action]").attr("grpevinepoll_action", "")
}
function pollacccess(actionclass) {
    $("#grapevine_poll_story").find("[grpevinepoll_action]").attr("grpevinepoll_action", actionclass);
    $("#grapevine_poll_story").modal("open")
}
$(document).on("click", "[poll_access]", function () {
    var polac = $(this).attr("poll_access")
    if (polac != undefined && polac != "" && polac != " ") {
        pollacccess(polac);
    } else {
        alert("Please define poll action")
    }

});
$(document).on("click", "[camera_access]", function () {
    var camera_access_ele = $(this).attr("camera_access");
    var facingmode = $(this).attr("facingmode");
    if (facingmode != undefined && facingmode != null && facingmode != "") {
        camera_selection = facingmode;
    }
    else {
        camera_selection = "environment";
    }
    var UploadTo = $(this).attr("UploadTo");
    camera_accessclass = camera_access_ele
    //   $("#grapevine_camera").attr("camera_access_verify", camera_access_ele);

    var From = $(this).attr("From");
    var musicVideoReacording = $(this).hasClass("musicVideoReacording");
    OpenCameraPopup(camera_access_ele, From, UploadTo, musicVideoReacording);

});
function OpenCameraPopup(camera_access_ele, From, UploadTo, musicVideoReacording) {
    setTimeout(function () {
        $(".commentphotocamera").attr("From", From);
        $(".commentphotocamera").attr("FileType", "Image");
        if (camera_access_ele == "postphoto") {
            $(".postphoto").attr("FileType", "Image");
        }
        $("#UploadSpinVideo").attr("UploadTo", UploadTo);
        $(".camera_trigger").attr("UploadTo", UploadTo);
    }, 1000);



    if ($("body").find("#grapevine_camera").length == 0) {
        $("body").append('<div class="modal right-sheet" id="grapevine_camera"></div>');
        $("#grapevine_camera").modal();
        camerreading()
    }
    if (musicVideoReacording) {
        $("#grapevine_camera").addClass("musicVideoReacording");
    }
    $("#grapevine_camera").modal('open');
}

$(document).on("click", "[modalclose]", function () {
    var ids = $(this).attr("modalclose");
    $(ids).modal('close');



});
$(document).on("input", "[changevalueshowhide]", function () {
    var idbox = $(this).attr("changevalueshowhide");
    $("#" + idbox).find("[changevalueshowhide_ele]").hide();
    $("#" + idbox).find("[changevalueshowhide_ele='" + $(this).val() + "']").show();
});

function onvalue_range() {
    $(".onvalue_range").each(function () {
        onvalue_rangeonchange($(this).find("input"))
    });
}

function onvalue_rangeonchange(mythis) {
    $mythis = mythis;


    if ($mythis.closest(".onvalue_range").hasClass("pairing")) {
        var getpercentageofrange_max = calc_p($mythis.closest(".onvalue_range").find(".max-rangeinput").val() - $mythis.attr("min"), parseInt($mythis.attr("max")) - parseInt($mythis.attr("min")));
        var getpercentageofrange_min = calc_p($mythis.closest(".onvalue_range").find(".min-rangeinput").val() - $mythis.attr("min"), parseInt($mythis.attr("max")) - parseInt($mythis.attr("min")));
        //  $mythis.closest(".onvalue_range").find(".min-rangeinput").attr("max", $mythis.closest(".onvalue_range").find(".max-rangeinput").val())
        if (getpercentageofrange_min < getpercentageofrange_max) {
            $mythis.attr("value", $mythis.val());
            $mythis.closest(".onvalue_range").find(".range_timeline").css({ "left": "calc(" + getpercentageofrange_min + "% - 5px)", "right": "calc(" + (100 - getpercentageofrange_max) + "% - 5px)" });
        } else {
            if ($mythis.hasClass("max-rangeinput")) {
                $mythis.closest(".onvalue_range").find(".max-rangeinput").attr("value", parseFloat($mythis.closest(".onvalue_range").find(".min-rangeinput").val()) + parseInt(1));
                $mythis.closest(".onvalue_range").find(".max-rangeinput").val(parseFloat($mythis.closest(".onvalue_range").find(".min-rangeinput").val()) + parseInt(1));
            } else if ($mythis.hasClass("min-rangeinput")) {
                $mythis.closest(".onvalue_range").find(".min-rangeinput").attr("value", $mythis.closest(".onvalue_range").find(".max-rangeinput").val() - 1);
                $mythis.closest(".onvalue_range").find(".min-rangeinput").val($mythis.closest(".onvalue_range").find(".max-rangeinput").val() - 1);
            }

        }
    } else {
        $mythis.attr("value", $mythis.val());
        var getpercentageofrange = calc_p($mythis.val() - $mythis.attr("min"), parseInt($mythis.attr("max")) - parseInt($mythis.attr("min")));
        if ($mythis.closest(".onvalue_range").hasClass("vertical")) {
            $mythis.closest(".onvalue_range").find(".range_timeline").css("height", getpercentageofrange + "%");
        } else {
            $mythis.closest(".onvalue_range").find(".range_timeline").css("width", getpercentageofrange + "%");
        }

    }
    if ($mythis.hasClass("onset")) {
        var setclass = $mythis.attr("onsetclass");
        $("." + setclass).text($mythis.val())
    }
}

$(document).on("input", ".onvalue_range input", function () {

    onvalue_rangeonchange($(this))
});
function max_min_width_ele(element_widther_class) {
    $this = element_widther_class;
    var max_width = $this.attr("max-width")
    var min_width = $this.attr("min-width")
    $this.css({ "max-width": max_width, "min-width": min_width, "width": min_width })
}

$(document).on("keyup", ".input_width_run", function () {
    var lenghtof_ch = $(this).val().length;
    var value_width = lenghtof_ch * 11;

    $(this).css("width", value_width + "px")


})
$(document).on("click", "#lok", function () {

    document.documentElement.webkitRequestFullscreen;
    screen.orientation.unlock("portrait-primary");
    screen.orientation.lock("landscape-primary");

    alert(screen.orientation.type)
});
$(document).on("click", "[slider_nextcontrol]", function () {
    var getidcarousel = $(this).attr("slider_nextcontrol");
    $('#' + getidcarousel).carousel('next');

});
$(document).on("click", "[slider_prevcontrol]", function () {
    var getidcarousel = $(this).attr("slider_prevcontrol");
    $('#' + getidcarousel).carousel('prev');

});

function matcarousel(matid, obj) { //lllll
    obj = (obj == undefined) ? {} : obj
    obj = (obj.carouselSlider == undefined) ? true : obj.carouselSlider;
    matid.each(function () {
        indicaro = $(this)

        let fullwidth = (indicaro.hasClass("carousel-slider") == true || obj.carouselSlider == true) ? true : false;
        let indicator = (indicaro.hasClass("indicator-none") || indicaro.find(".ci-container").length > 0) ? false : true;
        let padding = parseFloat((indicaro.attr("itempadding") != undefined) ? indicaro.attr("itempadding") : 0)
        if (indicaro.find(".inner-carousel .carousel-item").length > 0) {
            indicaro.find(".inner-carousel").find(".carousel-item").addClass("inner-carousel-item").removeClass("carousel-item")
        }

        var carouselObj = {
            fullWidth: fullwidth,
            indicator: indicator,
            padding: padding,
        }
        if (indicaro.find(".ci-container").length > 0) {
            Object.assign(carouselObj, {
                onCycleTo: function (data) {

                    ciindicators(indicaro);
                    if (indicaro.attr("carouselcycletofn") != undefined) {
                        setTimeout(indicaro.attr("carouselcycletofn"), 1)
                    }
                }
            })
        }
        else if (indicaro.attr("carouselcycletofn") != undefined) {
            Object.assign(carouselObj, {
                onCycleTo: function (data) {
                    if (indicaro.attr("carouselcycletofn") != undefined) {
                        setTimeout(indicaro.attr("carouselcycletofn"), 1)
                    }

                }
            })
        }
        indicaro.addClass("carouselActiveState");
        indicaro.carousel(carouselObj);
        if (indicaro.find(".inner-carousel").length > 0) {
            indicaro.find(".inner-carousel").find(".inner-carousel-item").addClass("carousel-item").removeClass("inner-carousel-item")
            matcarousel($(indicaro.find(".inner-carousel")))
        }
        if (indicaro.hasClass("autoslide")) {
            autoslidecarousel(indicaro)
        }
        var instance = M.Carousel.getInstance(indicaro[0]);
        if (obj.slideno != undefined) {
            instance.set(obj.slideno)
        } else {
            instance.set(0)
        }
    })
}

function ciindicators(ciindicators_ele) {
    ciindicators_ele.each(function () {

        let Carouselitem = $(this).children(".carousel-item").length;
        let CarouselitemPrevELe = $(this).children(".carousel-item.active").prevAll().length;
        let CarouselitemAllChild = $(this).children().length;
        let CarouselitemExtraEle = CarouselitemAllChild - Carouselitem;
        let CurrentActiveINdex = (CarouselitemPrevELe - CarouselitemExtraEle) + 2;
        var indipoint = CurrentActiveINdex;
        if ($(this).children().not(".carousel-item").find(".ci-container").hasClass("count")) {
            $(this).children().not(".carousel-item").find(".ci-container").find(".activeCount").text(indipoint)
            $(this).children().not(".carousel-item").find(".ci-container").find(".TotalCount").text($(this).children(".carousel-item").length)
        } else {
            $(this).children().not(".carousel-item").find(".ci-container").find(".ci-indicators").removeClass("onoff_switch");
            $(this).children().not(".carousel-item").find(".ci-container").find(".ci-indicators").eq(indipoint).addClass("onoff_switch");
        }
    })
}
function autoslidecarousel(caroname) {
    if (caroname.hasClass("autoslide")) {
        carouselautoslide(caroname, caroname.attr("carousel-slidetime"));
    }
}
function carouselautoslide(carouselname, slidetime) {
    if (slidetime == undefined) {
        slidetime = 10
    }
    setInterval(function () {
        carouselname.carousel('next');
    }, slidetime * 1000);
    //  clear_autoslidscreenlevel()
}

$(document).on("click", ".goto_top", function () {
    $(".goto_top").remove();
});
$(document).on("click", "[onetimetriggred]", function () {
});
$(document).on("click", "[onetimetriggred]", function () {
    var onetimetriggred_id = $(this).attr("onetimetriggred")
    $('.carousel.default:not(.stoptriggerd)').carousel({
        indicators: true,
    });

    $("." + onetimetriggred_id).addClass("stoptriggerd")
});
function goto_bottom(getidforgoto) {
    $this = getidforgoto;
    var containerheight = $("#" + $this).height();
    var scrolled_top = $("#" + $this).scrollTop();
    var scrolled_height = document.getElementById($this).scrollHeight;
    var transfer_scroll = containerheight + scrolled_top
    if (scrolled_height >= transfer_scroll) {
        $("#" + $this).animate({ scrollTop: scrolled_height });
    }

}
var totalwidthele;

function scroll_rightload(loadbyid_right_pagination) {
    $this = loadbyid_right_pagination; //id of slider
    var containerwidth = $("#" + $this).width();
    var scrolled_left = $("#" + $this).scrollLeft();
    var scrolled_width = document.getElementById($this).scrollWidth;
    var comparevalue = containerwidth + scrolled_left;


    if (comparevalue == scrolled_width) {
        $(".addfriendloader").show();

    }
}

function getRandomColor() {
    var letters = '0123456789ABCDEF';
    var color = '#';
    for (var i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}
$(document).on("input", "[invertColor]", function () {
    var invcolortarget = $(this).attr("invertColor");

    $("." + invcolortarget).css("color", invertColor($(this).val(), true))

});
function invertColor(hex, bw) {
    if (hex.indexOf('#') === 0) {
        hex = hex.slice(1);
    }
    // convert 3-digit hex to 6-digits.
    if (hex.length === 3) {
        hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
    }
    if (hex.length !== 6) {
        throw new Error('Invalid HEX color.');
    }
    var r = parseInt(hex.slice(0, 2), 16),
        g = parseInt(hex.slice(2, 4), 16),
        b = parseInt(hex.slice(4, 6), 16);
    if (bw) {
        return (r * 0.299 + g * 0.587 + b * 0.114) > 186
            ? '#000000'
            : '#FFFFFF';
    }
    // invert color components
    r = (255 - r).toString(16);
    g = (255 - g).toString(16);
    b = (255 - b).toString(16);
    // pad each with zeros and return
    return "#" + padZero(r) + padZero(g) + padZero(b);
}
var ConvertHexToRgbA = function (hex, alpha) {
    alpha = (alpha == undefined) ? 1 : alpha
    var c;
    if (/^#([A-Fa-f0-9]{3}){1,2}$/.test(hex)) {
        c = hex.substring(1).split('');
        if (c.length == 3) {
            c = [c[0], c[0], c[1], c[1], c[2], c[2]];
        }
        c = '0x' + c.join('');
        return 'rgba(' + [(c >> 16) & 255, (c >> 8) & 255, c & 255].join(',') + ',' + alpha + ')';
    }

}

var ScrollPaginationfn = function (ele) {
    ele = (ele == undefined) ? $("[ScrollPagination]") : ele
    ele.on('scroll', function () {
        let Containerele = $(this).find(".ScrollPagination-content").children().last();
        if (Containerele.length != 0) {
            if (Containerele[0].getBoundingClientRect().bottom <= $(this)[0].getBoundingClientRect().bottom) {
                if (!$(this).hasClass("ScrollPaginationStop")) {
                    $(this).addClass("ScrollPaginationStop");
                    if ($(this).attr("spcount") == undefined) {
                        $(this).attr("spcount", 1)
                    }
                    let count = $(this).attr("spcount");

                    $thisele = $(this)
                    setTimeout($thisele.attr("ScrollPagination"), 10);
                    $thisele.attr("spcount", parseInt(count) + 1);
                }
            }
        } else {
            console.log("Define ScrollPagination-content class")
        }

    });
}
ScrollPaginationfn()

var ScrollPagination = function (ele, obj) {
    if (obj.action == 'release') {
        ele.removeClass("ScrollPaginationStop")
    } else if (obj.action == 'reset') {
        ele.attr("spcount", 1)
        ele.removeClass("ScrollPaginationStop")
        ele[0].scrollTop = 0;

    }


}

var scrollToElement = function (ele) {
    if (ele != undefined && ele.length > 0) {
        ele.last().get(0).scrollIntoView();
    }

}



function GrpvSwipeDownRef(ele) {
    ele[0].scroll(function () {

        alert("ele")

    });
}

$(document).on("click", ".modal-trigger-inside", function () {
    var insidemodaladdress = $(this).attr("href");
    $(insidemodaladdress).slideDown();
});
$(document).on("click", ".modal-close-inside", function () {
    $(this).closest(".modal").fadeOut();
});

$(document).on("click", ".create-modal-trigger", function () {
    if ($(this).attr("href").length != 0 && $(this).attr("href").length != "#!" && $(this).attr("href").length != "" && $(this).attr("href").length != " ") {
        var modalsetclass = "modal right-sheet";
        $($(this).attr("href")).addClass(modalsetclass);
        $($(this).attr("href")).modal({
            //onCloseStart: function (modal, trigger) {
            //    if ($("#" + this.id).attr("sclose_callback") != "" && $("#" + this.id).attr("sclose_callback") != undefined) {
            //        var fncmodal = $("#" + this.id).attr("sclose_callback") + "()"
            //        setTimeout(fncmodal, 100);
            //    }
            //},
            onCloseEnd: function (modal, trigger) {
                $("#" + this.id).removeAttr("style");
                var modalremoveclass = "modal right-sheet";
                $("#" + this.id).removeClass(modalremoveclass);
                if ($("#" + this.id).attr("eclose_callback") != "" && $("#" + this.id).attr("eclose_callback") != undefined) {
                    var fncmodal = $("#" + this.id).attr("eclose_callback") + "()"
                    setTimeout(fncmodal, 100);
                }
            }
        });
        $($(this).attr("href")).modal("open");
    }
});


$(document).on("click", ".tab_load > li>a", function () {
    if (!$(this).closest(".tab_load").hasClass(".tabs")) {
        $(this).closest(".tab_load").addClass(".tabs")
    }
    $('.tabs').tabs();
});
function seemoretext(ele) {
    if (ele == undefined) {
        ele = $(".seemore_container")
    }
    ele.each(function () {
        if ($(this).find(".seemore_text") && $(this).find(".seemore_btn").css("display") == "none") {

            let seemore_maxheight_value = $(this).find(".seemore_text").attr("seemore_maxheight")
            let seemore_dotpoint_value = $(this).find(".seemore_text").attr("seemore_dotpoint")
            $(this).find(".seemore_text").css({ "-webkit-line-clamp": seemore_dotpoint_value, "max-height": seemore_maxheight_value + "px" })
            let lintext = $(this).find(".seemore_text").css("line-height").replace("px", "")
            let linecount = (parseInt($(this).find(".seemore_text").innerHeight()) / parseInt(lintext)).toFixed()
            if (parseInt(linecount) >= parseInt(seemore_dotpoint_value)) {
                $(this).find(".seemore_btn").css("display", "inline-block");
            }

        }

    })
}
$(document).on("click", ".seemore_btn", function () {

    if (!$(this).closest(".seemore_container").hasClass("see_more_active")) {
        $(this).closest(".seemore_container").addClass("see_more_active");
    }
    else {
        $(this).closest(".seemore_container").removeClass("see_more_active");
    }

});
$(document).on("click", ".dmn", function () {
    var InnerHeight = parseInt($(this).innerHeight());

    seemoretext()
    alert("InnerHeight :" + InnerHeight);


})
$(document).on("click", "[toggle-text]", function () {
    var toggle_text_value = $(this).attr("toggle-text")
    var toggle_text_defaultvalue = $(this).html();
    $(this).attr("toggle-text", toggle_text_defaultvalue)
    $(this).html(toggle_text_value);


});
$(document).on("click", ".get_mylabelcolor_random", function () {

    $(".mylabelcolor_random").attr("labelcolor", getRandomColor());
    var hexacode = $(".mylabelcolor_random").attr("labelcolor");
    $(".mylabelcolor_random").css("color", hexacode);

});
$(document).on("click", "[getleftpostion]", function () {
    var takeleftvaluez = $(this).position().left
    var mywithhetleft = $(this).width();
    var takeleftvalue = takeleftvaluez + parseInt(mywithhetleft);
    $("#" + $(this).attr("href").replace("#", "")).attr("leftnestedpositon", takeleftvalue)
});
function MatDropdown(thisele, instanceopt) {
    $this = thisele
    if (instanceopt == 'destroy') {
        var instance = M.Dropdown.getInstance($this);
        instance.destroy();
    }
    else if (instanceopt == 'open') {
        var instance = M.Dropdown.getInstance($this);
        instance.open();
    }
    else {
        let alignment = 'left';
        if ($this.hasClass("alignment-right")) {

            alignment = 'right';
        }
        $this.dropdown({
            //coverTrigger: false,
            // closeOnClick: false,
            //  hover:false,
            alignment: alignment,
            onOpenEnd: function (Dropdown, trigger) {
                var drptop = $("#" + this.id)[0].getBoundingClientRect();
                if (drptop.left + drptop.width > $(window).width()) {
                    var k = (drptop.left + drptop.width) - $(window).width() + 10;
                    $("#" + this.id).css({ "left": parseFloat($("#" + this.id).css("left").replace("px", "")) - k })
                }
                //} else if (drptop.right + drptop.width > $(window).width()) {
                //    var k = (drptop.right + drptop.width) - $(window).width() + 10;
                //    $("#" + this.id).css({ "left": parseFloat($("#" + this.id).css("left").replace("px", "")) - k })

                //}

                if ($this.closest(".modal").length != 0) {

                    var mtop = $this.closest(".modal")[0].getBoundingClientRect();
                    if (drptop.top < mtop.top) {
                        var x = $this.closest(".modal").height();

                        var topoffset = parseFloat($("#" + this.id).css("top").replace("px", "")) + parseFloat(x / 2)
                        $("#" + this.id).css({ "height": x / 2, "top": topoffset + "px" });
                    }
                    if ($("#" + this.id).find(".selected").length != 0) {
                        $("#" + this.id).find(".selected").get(0).scrollIntoView();
                    }
                }
            },
            onCloseEnd: function (Dropdown, trigger) {
                if (instanceopt == 'closedestroy') {
                    MatDropdown($this, "destroy");
                }
            }
        })
        var instance = M.Dropdown.getInstance($this);
        instance.recalculateDimensions();
        instance.open();

    }



}
$(document).on("click", ".dropdown-trigger", function () {
    MatDropdown($(this));

});
//$(document).on("click", ".sidenav-trigger", function () {
//    $($(this).attr("href")).sidenav();
//    var instance = M.Sidenav.getInstance($(this));
//    instance.open();
//});
function materialboxPop() {
    $(".materialboxed").materialbox({
        onOpenStart: function (materialbox, trigger) {

            if (this.$el.closest(".pickerbox").length != 0) {
                this.$el.closest(".pickerbox").css({ "position": "relative", "z-index": "1001" })
            }

        },
        onCloseEnd: function (materialbox, trigger) {
            if (this.$el.closest(".pickerbox").length != 0) {
                this.$el.closest(".pickerbox").css({ "position": "", "z-index": "" })
            }
        }
    });


    var instance = M.Materialbox.getInstance($(".materialboxed"));
    instance.open();
}
$(document).on("click", ".materialboxed", function () {
    if (!$(this).hasClass("active")) {
        materialboxPop()
    }
});
function fixedActionBTN(ele) {
    //$('.fixed-action-btn.toolbar').floatingActionButton({
    //    toolbarEnabled: true,
    //    hoverEnabled: false
    //});
    $('.fixed-action-btn').each(function () {
        let obj = { hoverEnabled: false, toolbarEnabled: false };
        if ($(this).hasClass("direction-top") == true) {
            obj.direction = "top"
        }
        obj.hoverEnabled = ($(this).hasClass("hover-enable") == true) ? true : false;
        obj.toolbarEnabled = ($(this).hasClass("toolbar-enable") == true) ? true : false;

        if ($(this).find(".forFixActionInput-trigger").length > 0) {
            let eleInp = $(this).find(".forFixActionInput")
            if (eleInp.length == 0) {
                $(this).append('<input class="forFixActionInput"/>');
            }
        }

        $(this).floatingActionButton(obj);

    })
}
$(document).on("click", ".forFixActionInput-trigger", function () {
    $(this).closest(".fixed-action-btn").find(".forFixActionInput").focus()
})
$(document).on("focusout", ".forFixActionInput", function () {
    $(this).closest(".fixed-action-btn").floatingActionButton('close')
})
var SplitIntoArray = function (str, splitcharacter) {
    var x;
    if (str != undefined) {
        if (splitcharacter == undefined) {
            splitcharacter = ","
        }

        if (str.indexOf(splitcharacter) != -1) {
            x = str.split(splitcharacter)
        } else {

            x = [str]
        }
    } else {
        x = null
    }
    return x;
}
var CommaStringCreater = function (thisele, typestring, item, seprator) {
    var str = null;
    if (seprator == undefined) {
        seprator = ","
    }
    if (typestring == "count") {
        for (var i = 0; i < thisele; i++) {
            if (str == undefined) {
                str = i
            } else {
                str = str + seprator + i
            }
        }
    }
    else if (typestring == "copy") {
        for (var i = 0; i < thisele; i++) {
            if (str == undefined) {
                str = item
            } else {
                str = str + seprator + item
            }
        }
    }
    else {
        thisele.each(function () {
            if ($(this).is(":checked")) {
                if (str == undefined) {
                    str = 1
                } else {
                    str = str + seprator + "1"
                }
            } else {
                if (str == undefined) {
                    str = 0
                } else {
                    str = str + seprator + "0"
                }
            }
        });
    }
    return str;
}

$(document).on("click", "[clickon]", function () {
    var x = $(this).attr('clickon');
    setTimeout(x, 1)
});
$(document).on("click", "[changeon]", function () {

    if ($(this).hasClass("ChangeOnElement")) {
        $(this).addClass("activeChangeOnEle")
    }
    var x = $(this).attr('changeon');
    setTimeout(x, 1)
});
var eventoncall = function (ele) {
    if (ele.length > 0) {
        setTimeout(function () {
            var fn = ele.attr('eventoncall');
            setTimeout(fn, 1)
        }, 1)
    }
}
$(document).on("input", "[maxcount]", function () {
    var x = $(this).attr('maxcount');
    var countdisclass = $(this).attr("maxcountDisplay");
    $("." + countdisclass).text($(this).val().length)
    if (x < $(this).val().length) {
        var j = $(this).val().slice(0, x);
        $(this).val(j)
        $("." + countdisclass).text($(this).val().length)
        $this = $(this)
        setTimeout(function () {
            if ($this.attr("maxcountinvalidmsg") != undefined) {
                warningtoast($this.attr("maxcountinvalidmsg"))

            } else {
                warningtoast($this.attr("invalidmsg"))
            }

        }, 10)
    }
});
$(document).on("input", ".minmaxHandle", function () {
    var x;
    if ($(this).attr('maxcounthandle') == undefined) {
        x = $(this).attr('mincounthandle');
    } else {
        x = $(this).attr('maxcounthandle');
    }
    var y = $("[mincounthandle='" + x + "']").val();
    var z = $("[maxcounthandle='" + x + "']").val();
    //  if (z.length < y.length) {
    if (z < y) {
        $this = $(this)
        var j = $(this).val().slice(0, $(this).val().length - 1);

        $(this).val(j)
        setTimeout(function () { warningtoast($this.attr("handlealert")) }, 10)
    }

});

$(document).on("click", ".dropdown-trigger-nested", function () {
    var parepositon = $(this).parent().parent().attr("style")
    var takeattrleft = $(this).parent().parent().attr("leftnestedpositon")
    var widththisdiv = $("#" + $(this).attr("href").replace("#", "")).width();
    var parepositonleftacord = takeattrleft - parseInt(widththisdiv);
    $("#" + $(this).attr("href").replace("#", "")).attr("style", parepositon);
    $("#" + $(this).attr("href").replace("#", "")).css({ "height": "auto", "left": parepositonleftacord + "px" });
    $("#" + $(this).attr("href").replace("#", "")).after("<a href='#!' class='offnested'></div>");

});
$(document).on("click", ".nested>li>a ", function () {
    $(this).parent().parent().attr("style", "")
    $(".offnested").remove();
});
$(document).on("touchstart", ".offnested", function () {
    $(this).prev().attr("style", "")
    $(this).remove();
});
//..................gallery chat send 
$(document).on("click", ".clickInputfocus", function () {

    $(this).closest("[chat_gallery_msg]").children().not(".galleryinputsendmsgbtn, .galleryinputbox").addClass("hide")
    $(this).closest("[chat_gallery_msg]").find(".galleryinputbox").css("display", "flex");
    $(this).closest("[chat_gallery_msg]").find(".mygallerymsginput").focus();
    $(this).closest("[chat_gallery_msg]").append('<div   class="custombackdrop"></span>');
});
$(document).on("click", "[chat_gallery_msg] .custombackdrop", function () {
    var storemsh = $(this).closest("[chat_gallery_msg]").find(".mygallerymsginput").html();
    $("[chat_gallery_msg]  .clickInputfocus").html("")

    $("[chat_gallery_msg]  .clickInputfocus").html(storemsh)
    $(this).closest("[chat_gallery_msg]").children().not(".galleryinputsendmsgbtn, .galleryinputbox").removeClass("hide")
    $(this).closest("[chat_gallery_msg]").find(".galleryinputbox").css("display", "");
    $(this).remove();

})
//$(document).on("click", ".showon_galleryimgscreen>img", function () {
//    $(".galleryimgscreen").attr("src", $(this).attr("src"));

//})

function SlideupHandlePos(event, ele) {
    var poshandle = ele.get(0).getBoundingClientRect()
    var yp = event.touches[0].clientY;
    var topvalue = $(window).height() - yp - ele.height()
    ele.addClass("pauseanimation");
    if (topvalue > 90) {
        ele.addClass("orange activedailer");
    } else if (ele.hasClass("activedailer")) { ele.removeClass("orange activedailer"); }
    if (topvalue < 95 && topvalue > 0) {
        ele.css("top", -topvalue + "px");
    }

}
$(document).on("touchstart ", ".handlertrigger", function (e) {
    SlideupHandlePos(e, $(this).closest(".handlerarea").find(".handlerdailer"))

})
$(document).on("touchmove", ".handlertrigger", function (e) {
    SlideupHandlePos(e, $(this).closest(".handlerarea").find(".handlerdailer"))
})
$(document).on("touchend", ".handlertrigger", function () {
    $(this).closest(".handlerarea").find(".handlerdailer").css("top", "");
    if ($(this).closest(".handlerarea").find(".handlerdailer").hasClass("activedailer")) {
        $(this).closest(".handlerarea").find(".handler_input").attr("checked", "checked");
        $(this).closest(".handlerarea").find(".handler_input").trigger("change")
    }

    $(this).closest(".handlerarea").find(".handlerdailer").removeClass("pauseanimation orange activedailer");
})
//..................gallery chat end 


$(document).on("click", ".search_on_icon_click", function () {

    if ($(this).parent().hasClass("search_on_icon")) {
        $(this).closest(".search_on_icon").toggleClass("right0")
    }
    else {
        $(this).next().toggleClass("right0")
    }

});
function screenlavel(myscreenbox_ele, myscreenbox_cback_finish, foreach) { //uiuiui // myscreenbox_cback_finish : All slide finish

    if (foreach == undefined) {
        if (myscreenbox_ele == undefined) {
            myscreenbox_ele = $(".screenbox:not(.autoscreenslide)")
        } else {
            myscreenbox_ele.find(".screen_indicators").remove();
        }
        myscreenbox_ele.addClass("screenboxActiveState");
        reset_sq_screenbox(myscreenbox_ele)
        myscreenbox_ele.each(function () {
            var lenthitems = $(this).find(".screen-items>.screen-level").length;
            if ($(this).find(".screen_indicators").length < 1) {
                $(this).append("<div class='screen_indicators'></div>")
                for (i = 0; i < lenthitems; i++) {
                    $(this).find(".screen_indicators").append("<span></span>")
                }
            }
            var trnwidth = 100 / lenthitems;
            var finwidth = trnwidth;
            $(this).find(".screen_indicators>span").css({ "width": "calc(" + trnwidth + "% - 10px)" })
            var indicator_trns_temp = $(this).find(".screen-items>.screenbox-active").prevAll().length;
            var indicator_trns = indicator_trns_temp + 1;
            //  $(this).find(".screen_indicators>span:nth-child(" + indicator_trns + ")").addClass("indicator-active");
            UpdateScreenBoxIndicator(myscreenbox_ele);
        });
    }
    if (myscreenbox_ele != undefined) {
        if (myscreenbox_ele.hasClass("autoscreenslide")) {
            autoslidscreenlevel(myscreenbox_ele, myscreenbox_cback_finish)
        }
        screenlevelchange(myscreenbox_ele)
    }
}
function UpdateScreenBoxIndicator(screnboxele) {
    var allchild = screnboxele.find(".screen-items").children().length;
    var validchild = screnboxele.find(".screen-items").find(".screen-level").length;
    var activechild = screnboxele.find(".screen-items").find(".screenbox-active").prevAll().length;
    var validindex = activechild - (allchild - validchild)
    screnboxele.find(".screen_indicators>span").removeClass("indicator-active");
    if (screnboxele.hasClass("pointscreen")) {
        screnboxele.find(".screen_indicators>span").eq(validindex).addClass("indicator-active")
    } else {
        screnboxele.find(".screen_indicators>span").eq(validindex).addClass("indicator-active").prevAll().addClass("indicator-active");
    }
    if (screnboxele.attr("themecolor") != undefined) {
        //secondary color use comma
        screnboxele.find(".screen_indicators>.indicator-active").each(function () {
            screnboxele.find(".screen_indicators>span:not(.indicator-active)").css("background", '');
            $(this).css("background", screnboxele.attr("themecolor"));

        });
    }


}
function CheckScreenBoxExitance(ele, obj) {
    obj = (obj == undefined) ? {} : obj
    clearIntervalScreenLevel()
    if (ele.find(".screen-items  .screen-level").last().hasClass("screenbox-active")) {
        if (ele.closest(".carousel").length > 0) {
            if (!ele.closest(".carousel").find(".carousel-item").last().hasClass("active")) {
                if (obj.action == "prev") {
                    if (ele.find(".screen-items  .screen-level.screenbox-active").prev().length > 0) {
                        openSlideScreenbox(ele, obj.action)
                    } else {
                        ele.closest(".carousel").carousel('prev');
                    }

                } else {
                    ele.closest(".carousel").carousel('next');
                }
            } else {
                if (ele.find(".screen-items  .screen-level.screenbox-active").prev().length > 0 && obj.action == 'prev') {
                    openSlideScreenbox(ele, obj.action)
                } else {
                    let x = ele.closest(".carousel").attr("onscreenboxslidefinish")
                    setTimeout(x, 10);
                    ele.closest(".carousel").find(".carousel-item.active").attr("style", " ");
                }
            }
        }
        else {
            openSlideScreenbox(ele, obj.action)

        }
    }
    else {
        openSlideScreenbox(ele, obj.action)
    }
}
function ScreenBoxDestroy() {
    clearIntervalScreenLevel();
}
var modheight, modwidth, modirectx, modirecty, timeountformdoalic;
function modulebox(getspecficelement) {
    if (getspecficelement == undefined) {
        $(".modulebox").each(function () {
            if ($(this).find(".modulebox_item").length != 0) {
                var lenthofitem = $(this).find(".modulebox_item").length
                $(this).find(".modulebox_item").each(function () {
                    if ($(this).prev().length == 0) {
                        $(this).css("z-index", parseInt(lenthofitem) + 100);
                    }
                    else if ($(this).prev().length > 0) {
                        var getprevnewzindex = $(this).prev().css("z-index");
                        $(this).css("z-index", parseInt(getprevnewzindex) - 1);
                    }

                });
            }
            getactivemodule($(this));
        });

    }
}
function getactivemodule(modulebox_ele) {
    modulebox_ele.children().eq(0).addClass("modulebox_active");
}
$(document).on("touchstart", ".modulebox_item", function () {
    clearTimeout(timeountformdoalic)
    modheight = $(this).height() / 2;
    modwidth = $(this).width() / 2;
});
$(document).on("touchmove", ".modulebox_item", function () {

    var mod_x = event.touches[0].clientX;
    var mod_y = event.touches[0].clientY;
    var modatrnsx = mod_x - modwidth;
    var modatrnsy = mod_y - modheight;
    var modatrnsrot = mod_x / 10;

    $(this).css({ "transform": "translate(" + modatrnsx + "px," + modatrnsy + "px) rotate(" + 0 + "deg)" });
    var maxvalue = Math.max(modirectx, modirecty)
    var minvalue = Math.min(modirectx, modirecty)
    if (modirectx < mod_x) { //right
        if (maxvalue == modirectx) {//right
            $(this).find(".rightmoduleicon").fadeIn();
            $(this).find(".leftmoduleicon , .upmoduleicon").hide();
        }
        if (maxvalue == modirecty) { //up
            $(this).find(".upmoduleicon").fadeIn();
            $(this).find(".rightmoduleicon , .leftmoduleicon").hide();
        }

    }
    else if (modirectx > mod_x) {
        if (minvalue == modirectx) {//left
            $(this).find(".leftmoduleicon").fadeIn();
            $(this).find(".rightmoduleicon , .upmoduleicon").hide();
        }
        if (minvalue == modirecty) { //up
            $(this).find(".upmoduleicon").fadeIn();
            $(this).find(".rightmoduleicon , .leftmoduleicon").hide();
        }

    }

    //else if (modirecty > mod_y) {
    //    $(this).find(".upmoduleicon").fadeIn();
    //    $(this).find(".rightmoduleicon , .leftmoduleicon").hide();
    //}


    modirectx = mod_x;
    modirecty = mod_y;

});


$(document).on("touchend", ".modulebox_item", function () {
    $this = $(this)

    $this.find(".rightmoduleicon , .leftmoduleicon , .upmoduleicon").hide();

    timeountformdoalic = setTimeout(function () {
        $this.find(".rightmoduleicon , .leftmoduleicon , .upmoduleicon").hide();

    }, 1000);

    var idmodulebox = $(this).closest(".modulebox ").attr("id");


    if ($(this).position().left < -modwidth / 2) {

        var callbackfunc = idmodulebox + "_callback('left')"
        setTimeout(callbackfunc, 1)

    }
    if ($(this).position().left + modwidth > modwidth * 1.5) {

        var callbackfunc = idmodulebox + "_callback('right')"
        setTimeout(callbackfunc, 1)

    }
    if ($(this).position().top < -modheight / 2) {
        var callbackfunc = idmodulebox + "_callback('up')"
        setTimeout(callbackfunc, 1)
        //   alert("Super like")

    }
    if ($(this).position().top + modheight > modheight * 2) {
        // alert("down")
    }

    $this.css({ "transform": "" })


});
function modulebox_action(modulebox_ele, modulebox_action_type) {

    if (modulebox_action_type == "left") {
        modulebox_ele.find(".leftmoduleicon").show();
    } else if (modulebox_action_type == "right") {
        modulebox_ele.find(".rightmoduleicon").show();

    }
    else if (modulebox_action_type == "up") {
        modulebox_ele.find(".upmoduleicon").show();

    }
    setTimeout(function () {
        modulebox_ele.find(".leftmoduleicon .upmoduleicon .leftmoduleicon").hide();

    }, 500)

}

function shake(getshakediv) {
    $getshakediv = getshakediv
    $getshakediv.addClass("shake");
    var shaketimeout;
    if (shaketimeout != undefined) {
        clearTimeout(shaketimeout);
    }
    shaketimeout = setTimeout(function () { $getshakediv.removeClass("shake"); }, 500);
}
function playaudiovideo(mymediabox) {

    videoSelfplaystop();
    stopSelfaudio()
    if (mymediabox.find("[audio_reciever_self]").length != 0) {
        playAudiosself(mymediabox.find("[audio_reciever_self]"), 0)

    }
    else if (mymediabox.find("[video_reciever_self]").length != 0) {
        videoSelfplay(mymediabox.find("[video_reciever_self]"), 0);
    }
}

var screenfinishholdfunction;

function screenlevelchange(getthisscreenbox_ele) {
    if (getthisscreenbox_ele.closest("[screenlevelchange]").length != 0 && getthisscreenbox_ele.closest("[screenlevelchange]").attr("screenlevelchange") != undefined && typeof getthisscreenbox_ele.closest("[screenlevelchange]").attr("screenlevelchange") == "string") {
        var funccallback = getthisscreenbox_ele.closest("[screenlevelchange]").attr("screenlevelchange") + "()";
        setTimeout(funccallback, 100)
    }
}

function leftrightscreencontrol(lrconscreen) {
    lrconscreen.find(".screen_indicators .indicator-active").last().prev().find(".screenleveltimer").css("width", "100%");
    lrconscreen.find(".screen_indicators .indicator-active").last().next().find(".screenleveltimer").css("width", "0%");
    autoslidscreenlevel(lrconscreen, screenfinishholdfunction)
}

function clearIntervalScreenLevel() {
    screenlevelInterval = false;
    screenlevelIntervalLoopcount = 0
    screenlevelIntervalTimelineprogress = 0
}
var screenlevelInterval, screenlevelIntervalLoopcount = 0, screenlevelIntervalTimelineprogress = 0, teipoity = [];

function autoslidscreenlevel(autoslidscreenlevel_ele, screenboxcallback) {
    screenlevelInterval = true
    screenfinishholdfunction = screenboxcallback;
    if (autoslidscreenlevel_ele.hasClass("autoscreenslide")) {
        var slidetime = undefined;
        if (autoslidscreenlevel_ele.find(".screen_indicators .indicator-active").last().find(".screenleveltimer").length < 1) {
            autoslidscreenlevel_ele.find(".screen_indicators .indicator-active").append('<span class="screenleveltimer"></span>')
        };
        slidetime = autoslidscreenlevel_ele.find(".screen-level.screenbox-active").attr("slide-time");
        if (slidetime == undefined) {
            slidetime = 10;
        }

        screenlevelIntervalTimelineprogress = 0;

        let refForSlidetime = 1000 * slidetime / 100;
        for (var i = 0; i < teipoity.length; i++) {
            clearTimeout(teipoity[i]);
        }
        teipoity = []
        function SlideTimeLoop() {
            teipoity.push(setTimeout(function () {
                screenlevelIntervalLoopcount++;
                if (screenlevelIntervalLoopcount <= 100 && screenlevelInterval == true) {
                    screenlevelIntervalTimelineprogress++
                    autoslidscreenlevel_ele.find(".screen_indicators .indicator-active").last().find(".screenleveltimer").css("width", screenlevelIntervalTimelineprogress + "%")
                    SlideTimeLoop();
                    // console.log(screenlevelIntervalTimelineprogress)
                    if (screenlevelIntervalLoopcount == 100) {
                        clearIntervalScreenLevel()
                        CheckScreenBoxExitance(autoslidscreenlevel_ele, { action: 'next' });
                    }
                }
                //console.log(teipoity.length)
            }, refForSlidetime));


        }
        SlideTimeLoop();
    }
}

$(document).on("click", ".goback_screen", function () {
    //  sceenlevelgoback($(this).closest(".screenbox"));
    CheckScreenBoxExitance($(this).closest(".screenbox"), { action: 'prev' });
});
$(document).on("click", ".gonext_screen", function () {

    CheckScreenBoxExitance($(this).closest(".screenbox"), { action: 'next' })
});
function openSlideScreenbox(ele, action) {
    action = (action == undefined) ? 'id' : action;

    if (["next", "prev"].includes(action)) {
        if (action == 'next') {
            ele.find(".screen-items>.screenbox-active").next().addClass("screenbox-active")
            ele.find(".screen-items>.screenbox-active").prev().removeClass("screenbox-active")

            if (ele.find(".screen-items>.screenbox-active").next().length == 0 && ele.hasClass("shakeon")) {
                shake(ele)
            }
        } else if (action == 'prev') {
            ele.find(".screen-items>.screenbox-active").prev().addClass("screenbox-active")
            ele.find(".screen-items>.screenbox-active").next().removeClass("screenbox-active")
            if (ele.find(".screen-items>.screenbox-active").prev().length == 0 && ele.hasClass("shakeon")) {
                shake(ele)
            }
        }
    } else if (action == 'id') {
        ele.closest(".screen-items").find(".screenbox-active").removeClass("screenbox-active");
        ele.addClass("screenbox-active");
    }
    let sele = (ele.hasClass(".screenbox")) ? ele : ele.closest(".screenbox")
    UpdateScreenBoxIndicator(sele);
    screenlevelchange(ele);
    if (ele.hasClass("autoscreenslide")) {
        leftrightscreencontrol(ele)
    }

}


function reset_sq_screenbox(screnthis) {
    screnthis.find(".screen-level").removeClass("screenbox-active")
    screnthis.find(".screen-level:first-child").addClass("screenbox-active")
    screnthis.find(".screen_indicators>span").removeClass("indicator-active");
    screnthis.find(".screen_indicators>span").each(function () {
        $(this).find("span").remove();
    })
    screnthis.find(".screen_indicators>span:first-child").addClass("indicator-active")

}

$(document).on("change", ".screen_sq_reset", function () {
    reset_sq_screenbox($(this).closest(".screenbox"))
});

$(document).on("click", ".tg_splash_screen", function () {
    $(this).closest(".screenbox").toggleClass("off_splash_screen");

});
$(document).on("click", ".linkboardtabs>.linkboard >a", function () {
    if ($(this).hasClass("selected")) {

        //$(".linkboardtabs>.linkboard >a").removeClass("selected")
        //$(".linkboardtabs>div[id]").css("display", "none");

    }
    else {
        var linlboardhref = $(this).attr("href").replace("#!", "");
        $(".linkboardtabs>.linkboard >a").removeClass("selected")
        $(this).addClass("selected");

        $(this).closest(".linkboardtabs").find("div[id]").each(function () {
            if ($(this).attr("id") == linlboardhref) {
                $(".linkboardtabs>div[id]").css({ "display": "none", "overflow-y": "", "height": "" });
                $(this).css({ "display": "block", "overflow-y": "scroll", "height": "calc(100vh - 219px)" });
                if ($(window).width() > 768) {
                    $(this).css({ "display": "block", "overflow-y": "scroll", "height": "calc(100vh - 176px)" });
                } $("body").addClass("overflow-hidden");
            }


        });
    }
    if ($(this).closest(".linkboardtabs").hasClass("with_another")) {

        $(".show_not_with_another").hide()
        $("a[href='#home']").removeClass("active");
    }


    $("a[href='#teammessageslist'][btnType!='plus_btn']").css({ "display": "block" });
    offlinkboardmsgbtnclick();

});
function offlinkboardmsgbtnclick() {
    $(".broadcast_on_linkboardmsgbtn").hide();
    $(".search_on_linkboardmsgbtn").show();
    $(".broadcast_on_linkboardmsgbtn .searchbtn").find(".fa").removeClass("crosssign")
}

$(document).on("click", ".linkboardmsgbtn", function () {
    $(".broadcast_on_linkboardmsgbtn").show();
    $(".search_on_linkboardmsgbtn").hide();
});
$(document).on("click", ".broadcast_on_linkboardmsgbtn   .searchbtn ", function () {
    $(".search_on_linkboardmsgbtn").slideToggle();
    $(this).find(".fa").toggleClass("crosssign")
});
$(document).on("click", ".close_search_on_linkboardmsgbtn", function () {
    $(".search_on_linkboardmsgbtn").slideUp();
});
function gravine_browserOpen() {
    WaitingForcomebackplay()

}
function gravine_browserClose() {
    WaitingForcomebackplay()

}
function WaitingForcomebackplay(obj) {
    obj = (obj == undefined) ? {} : obj
    if ($(".videoplayer_activevideo").length != 0 && $(".WaitingForcomebackplay").length == 0) {
        if ($(".videoplayer_activevideo")[0].paused != true) {
            $(".videoplayer_activevideo")[0].pause();
        }
        $(".videoplayer_activevideo").closest("[video_reciever_self]").addClass("WaitingForcomebackplay").find(".videoplayer_activevideo").removeClass("videoplayer_activevideo");

    }
    else if ($(".WaitingForcomebackplay").length != 0) {
        if ($(".WaitingForcomebackplay").find("video").length != 0) {

            if ($(".WaitingForcomebackplay").find("video")[0].paused == true) {
                $(".videoplayer_activevideo")[0].play();
            }
            $(".WaitingForcomebackplay").find("video").addClass("videoplayer_activevideo")

        } else {
            let time = ($(".videoplayer_activevideo").closest("[videocurrenttime]").attr("videocurrenttime") == undefined) ? 0 : $(".videoplayer_activevideo").closest("[videocurrenttime]").attr("videocurrenttime")
            videoSelfplay($(".WaitingForcomebackplay"), { time: time, loop: obj.loop });

        }
        $(".WaitingForcomebackplay").removeClass("WaitingForcomebackplay");
    }

}
$(document).on("click", ".ComebackplayTrigger", function () {
    WaitingForcomebackplay()
});

function GrapevineBrowser(val) {
    if (val == "close") {
        if ($("#gravine_browser").hasClass("open")) {
            $("#gravine_browser_iframe").html("");
            $('#gravine_browser').modal("close");
            $("iframe[name=gravine_browser]").attr("src", "")
        }
    }
}
$(document).on("click", "a[href='#home'], .hometabs a ", function () {
    $(this).addClass("active");
    $(".show_not_with_another").show()
    $(".with_another a").removeClass("selected")
    $(".with_another.linkboardtabs>div[id]").css({ "display": "none", "overflow-y": "", "height": "" });
    $("body").removeClass("overflow-hidden");
    $("a[href='#teammessageslist'][btnType!='plus_btn']").hide();
    $("#GetGroupBusinessCount .linkboard").removeClass("linkboardcollapsemode");
    $(window).scrollTop(0);
    GrapevineBrowser("close");
});
$(document).on("click", "[mat_modal-close]", function () {
    var valmd = $(this).attr("mat_modal-close");

    $(this).closest(".modal").modal("close");
    $("#" + valmd).modal("close");

})
$(document).on("click", ".modal-close-is", function () {
    $(this).closest(".modal").modal("close");
})



$(document).on("click", "[href='#teammessages'] ", function () {
    var scdivhehight = $(".scrolllast").height();
    var chinpval = $(".msgchatcontentbox ").height();
    var scrolltopval = $(".scrolllast").scrollTop();
    var sendscroll = scdivhehight + chinpval + scrolltopval
    $(".scrolllast").scrollTop(sendscroll);
});

$(document).on("click", ".selfgenrate[imgpop2place]", function () {
    var storeimh = $(this).attr("imgpop2place");
    $("[imgpop2placebtn='" + storeimh + "']").attr("imgpop2place_holdvalue", storeimh)
    $("[imgpop2placebtn='" + storeimh + "']").addClass("imgholdattr")
    $("[imgpop2placebtn='" + storeimh + "']").attr("imgpop2placebtn", "1")
    $(this).attr("imgpop2place", "1");


});

$(document).on("click", "[imgpop2placebtn]", function () {
    var storeid = $(this).attr("imgpop2placebtn");
    if ($("[imgpop2place='" + storeid + "']").hasClass("modal-trigger")) {
        $("[imgpop2place='" + storeid + "']").addClass("imgaspop2");
        $("[imgpop2place='" + storeid + "']").removeClass("modal-trigger");
        $("[imgpop2place='" + storeid + "']").addClass("havemodal")
    }

    else {
        $("[imgpop2place='" + storeid + "']").addClass("imgaspop2");
    }
    if ($("[imgpop2placebtn]").hasClass("imgholdattr")) {
        var holdvalueimg = $(this).attr("imgpop2place_holdvalue");
        $("[imgpop2place='1']").attr("imgpop2place_self", holdvalueimg);
        $("[imgpop2place_self]").removeAttr("imgpop2place")

    }


});
$(document).on("click", ".imgaspop2", function () {

    if ($(this).hasClass("havemodal")) {
        $(this).addClass("modal-trigger");
        $(this).removeClass("havemodal");
        $(this).removeClass("imgaspop2")
    }

    else {
        $(this).removeClass("imgaspop2");
    }
    if ($(this).hasClass("selfgenrate")) {
        var sd = $(this).attr("imgpop2place_self");
        $("[imgpop2place_self]").attr("imgpop2place", sd)
        $(this).removeAttr("[imgpop2place_self]");
    }


});

$(document).on("click", ".scrolllastbtn", function () {
    var ins = $(".scrolllastinput").val();
    var temp = Math.random();
    //$(".chatmessage ").append('<div temid="' + temp + '" class="sender  msg" msgtime="11:27 pm" msgstatus="seen">' +


    //            +'</div>')
    //$('[temid="' + temp + '"]').text(ins);


    var scdivhehight = $(".scrolllast").height();
    var chinpval = $(".msgchatcontentbox ").height();
    var scrolltopval = $(".scrolllast").scrollTop();
    var sendscroll = scdivhehight + chinpval + scrolltopval
    $(".scrolllast").scrollTop(sendscroll);
    //$(".scrolllastinput").val("");
    $(".scrolllastinput").css("height", "");
    $(".scrolllastinput").focus();
    $(".enablechangeme ").removeClass("switchchangeme")

})

$(document).on("keyup", ".scrolllastinput", function () {

    var scdivhehight = $(".scrolllast").height();
    var chinpval = $(".msgchatcontentbox ").height();
    var scrolltopval = $(".scrolllast").scrollTop();
    var sendscroll = scdivhehight + chinpval + scrolltopval
    $(".scrolllast").scrollTop(sendscroll);
});
$(document).on("touchstart", ".chatmessage .msg", function () {
    if ($(this).hasClass("msgselected")) {
        $(this).removeClass("msgtouch");
        $(this).find(".msgtouchshadow").remove();
    }
    else {
        $(this).addClass("msgtouch");
        $(this).append("<div class='msgtouchshadow'></div>")
    }
    //if ($(this).find(".videoplayer").hasClass("myvideo")) {
    //    var videoaddress = $(this).find("video").attr("src");
    //    $("#videoplayer_play").modal('open')
    //    $("#videoplayer_play").addClass('open')
    //    $("#videoplayer_play").find("video").attr("src", videoaddress);

    //}

});

// canvas chat

function coloringdata_create(colordata_ele) {
    $mycolorcrete = colordata_ele
    if (!$mycolorcrete.hasClass("coloringdata")) {
        $mycolorcrete.find(".colorline").append('<span class="red color_picker"></span>' +
            '<span href="#!" class="green color_picker"></span>' +
            '<span href="#!" class="blue color_picker"></span>' +
            '<span href="#!" class="pink color_picker"> </span>' +
            '<span href="#!" class="purple color_picker"></span>' +
            '<span href="#!" class="indigo color_picker"></span>' +
            '<span href="#!" class="grey color_picker"></span>' +
            '<span href="#!" class="yellow color_picker"></span>' +
            '<span href="#!" class="orange color_picker"></span>');
    }
    $mycolorcrete.addClass("coloringdata");

}

$(document).on("change", ".picked_color>input", function () {
    var colorvalue = $(this).val();
    $(this).closest(".picked_color").css("background", colorvalue)
    if (colorvalue == "#000" || colorvalue == "#000000") {
        $(this).closest(".picked_color").addClass("white-text")
        $(this).closest(".picked_color").removeClass("black-text")
    }
    else {
        $(this).closest(".picked_color").addClass("black-text")
        $(this).closest(".picked_color").removeClass("white-text")
    }
});
$(document).on("click", ".colorpickerline", function () {
    coloringdata_create($(this))

});
$(document).on("click", ".fontfamily_toggle", function () {
    if ($(this).css("font-family") == "Roboto") { $(this).attr("style", "font-family:fantasy!important"); }
    else if ($(this).css("font-family") == "fantasy") { $(this).attr("style", "font-family:cursive!important"); }
    else if ($(this).css("font-family") == "cursive") { $(this).attr("style", "font-family:Roboto!important"); }

});

$(document).on("click", ".colorline>.color_picker", function () {
    var textcolor_line = $(this).css("color")
    var bgcolor_line = $(this).css("background-color")

    var typeofcolor = $(this).closest(".colorpickerline").find(".color_line_display").attr("typeofcolor")
    if (typeofcolor == "bg") {
        $(this).closest(".colorpickerline").find(".color_line_display").attr("style", "background-color :" + bgcolor_line + "!important")
    } else {
        $(this).closest(".colorpickerline").find(".color_line_display").attr("style", "color :" + textcolor_line + "!important")
    }
});
$(document).on("touchmove", ".colorline", function () {

    var textcolor_line = $(this).find(".color_picker").css("color")
    var bgcolor_line = $(this).find(".color_picker").css("background-color")

    var typeofcolor = $(this).closest(".colorpickerline").find(".color_line_display").attr("typeofcolor")
    if (typeofcolor == "bg") {
        $(this).closest(".colorpickerline").find(".color_line_display").attr("style", "background :" + bgcolor_line + "!important")
    } else {
        $(this).closest(".colorpickerline").find(".color_line_display").attr("style", "color :" + textcolor_line + "!important")
    }
});

$(window).scroll(function () {
    Increase_Feed_Views();
    view_videoSelfplay();
});


function Increase_Feed_Views() {
    $(".postwithgroup>.post-content").each(function () {

        fnInsertFeedView($(this), $(window))

    });
}

function fnInsertFeedView(el, win) {
    var viewed = el.attr("viewed");
    var FeedID = el.parent().attr("FeedID");
    var top_of_element = el.offset().top;
    var bottom_of_element = el.offset().top + el.outerHeight();
    var bottom_of_screen = win.scrollTop() + win.innerHeight();
    var top_of_screen = win.scrollTop();

    if ((bottom_of_screen > top_of_element) && (top_of_screen < bottom_of_element)) {
        if (viewed != "yes") {
            PrevFeedID = FeedID;
            // alert(FeedID);
            el.attr("viewed", "yes");

        }
        else {
            PrevFeedID = FeedID;
            var FeedChannelID = $("#user_FeedChannelID").val();
            var closest = el.closest("#feedpostwithphoto");

            var videocurrenttime = el.parent().find(".onpathloaded").attr("videocurrenttime");
            if (closest.length > 0) {
                videocurrenttime = el.parent().find(".orientation_support").attr("videocurrenttime");
            }
            if (videocurrenttime == undefined) {
                videocurrenttime = "0";
            }
            //alert(videocurrenttime)
            videocurrenttime = parseInt(videocurrenttime);
            //countview=countview+1;
            //alert(FeedID);
            crm_Insert_Feed_Views(FeedID, FeedChannelID, videocurrenttime);
            return false;
        }
    } else {
        // the element is not visible, do something else
    }
}
var openFullscreen = function (elelvide) {
    $this = elelvide
    try {
        $this.requestFullscreen().then(function () {
        }).catch(function (error) { });

    }
    catch (ers) {
        if ($this.mozRequestFullScreen) { /* Firefox */
            $this.mozRequestFullScreen().then(function () {
            }).catch(function (error) { });
        } else if ($this.webkitRequestFullscreen) { /* Chrome, Safari & Opera */
            $this.webkitRequestFullscreen().then(function () { }).catch(function (error) { });
        } else if ($this.msRequestFullscreen) { /* IE/Edge */
            $this.msRequestFullscreen().then(function () { }).catch(function (error) { });
        }
    }
    if (isAndroid) {
        window.location.href = "intent://SetFullScreen&do=true#Intent;scheme=http;";
    }

}

function closeFullscreen() {
    if (document.fullscreenElement)
        try {
            document.exitFullscreen();
            window.location.href = "intent://SetFullScreen&do=false#Intent;scheme=http;";
        }
        catch (extv) {
            if (document.mozCancelFullScreen) { /* Firefox */
                document.mozCancelFullScreen();
            } else if (document.webkitExitFullscreen) { /* Chrome, Safari and Opera */
                document.webkitExitFullscreen();
            } else if (document.msExitFullscreen) { /* IE/Edge */
                document.msExitFullscreen();
            }
            document.exitFullscreen();
            window.location.href = "intent://SetFullScreen&do=false#Intent;scheme=http;";
        }

}

window.addEventListener('orientationchange', function () {
    var screentype = screen.orientation.type
    if (screentype == "landscape-primary") {
        $("body").addClass("orientationchange");
    } else {
        $("body").removeClass("orientationchange");
    }


});
function landscapescreen() {
    if ("orientation" in screen) {
        screen.orientation.lock("landscape-primary").then(function () {
            alert('Locked');
        }).catch(function (error) {
            alert("landscapescreen::" + error);
        });
        alert("landscapescreen>:" + screen.orientation.type);
    }
    else {
        alert("Not supported  rotation");
    }

}
function Portraitscreen() {
    alert("Portraitscreen>:" + screen.orientation.type);
    try {
        screen.orientation.unlock()
    }
    catch (error) {
        alert("Portraitscreen:UNLOCK:" + error);
    }



}





var starttime = 0;
var myvideoduration;
var getduration_loop
var cuurenttimerolling;


function firstframevideo() {
    $(".gchat_videoplayer").find("video").get(0).currentTime = 2;
}
function durationof_gpvideo() {
    $(".gchat_videoplayer").each(function () {
        var vid = $(this).find("video").get(0);
        firstframevideo();

        myvideoduration = vid.duration;

        $(this).find(".gpchat_videoduration").text(secondsToHms(myvideoduration))
        $(this).attr("gpchat_videoduration", myvideoduration)
        $(this).removeClass("video_onloading")
    })
}

function gp_videoasset(assetele) {
    $this = assetele;
    $($this).closest(".gchat_videoplayer").toggleClass("drop_video_asset")
}
function AppendGVideoControl(mygchatpalyer) {
    var Name = $(".MessageBoxUserProfileName").html().trim();
    $this = mygchatpalyer;
    $this.closest(".gchat_videoplayer").append('<div class="gchat_videomodal">' +
        '<div class="d-flex flex_col alignv h100vh w100">' +
        '<header class="pageheader paddingtb10px bg_tran_black_light white-text"></header>' +
        '<a href="#!" class="fg1 w100   gv_handler"></a>' +
        '<div class="w100 white-text gv_controlsbox flex_col d-flex align_end bg_trns_b_t  padding10px">' +
        '<a href="#!" class="text_ellipse3lines f15px mb20px  w100 white-text chat_text_withvideo" tgclass="text_ellipse3lines"></a>' +
        '<div class="d-flex alignv w100">' +
        '<div class="mw60px bold f15px gpvideomodal_current_time center-align"> 00:00 </div>' +
        '<div class="paddinglr10px fg1">' +
        '<div class="rangeslider"><div class="range_timeline"></div><input type="range" class="range_striker" min="0" max="100" value="0"></div>' +
        '</div>' +
        '<div class="mw60px bold f15px gpvideomodal_duration_time center-align">00:00 </div>' +
        '</div>' +
        '</div>' +
        '</div>' +
        '</div>')
    if ($this.closest(".gchat_videoplayer").hasClass("post_feed")) {
        $this.closest(".gchat_videoplayer").find("header").append('<a  class="goback offplayer_btn white-text "><i class="fa fa-arrow-left"></i></a>' +
            '<div class="flexgrow1 ml10px">' +
            '<div class="f15px">' + Name + '</div>' +
            '<div class="f13px bold3"></div>' +
            '</div>');
    } else {
        $this.closest(".gchat_videoplayer").find("header").append('<a href="#!" class="goback offplayer_btn white-text "><i class="fa fa-arrow-left"></i></a>' +
            '<div class="flexgrow1 ml10px">' +
            '<div class="f15px">' + Name + '</div>' +
            '<div class="f13px bold3"></div>' +
            '</div>' +
            '<a href="#!" class="white-text box30px mw30px mr12px waves-effect circle  point-flex cr_toggle"><input type="checkbox" class="cr_input"><div class="cr_default"><i class="material-icons">star_border</i></div><div class="cr_active"><i class="material-icons">star</i></div></a>' +
            '<a href="#!" class="white-text box30px mw30px mr12px waves-effect circle  point-flex"><i class="material-icons rot_nY180">reply</i></a>' +
            '<a href="#gvchat_option" class="dropdown-trigger  white-text box30px mw30px mr12px waves-effect circle  point-flex"><i class="material-icons rot_nY180">more_vert</i></a>' +
            '<ul class="dropdown-content grey darken-1 wfc " id="gvchat_option">' +
            '<li><a href="#!" class="white-text">All Media</a> </li>' +
            '<li><a href="#!" class="white-text">Show in Chat</a> </li>' +
            '<li><a href="#!" class="white-text">Share</a> </li>' +
            '<li><a href="#!" class="white-text">Delete</a> </li>' +
            '</ul>');
    }


}
var calc_p = function (value, total_value) {
    var obtaining_value = value;
    var totalvalue = total_value;

    var percentagevalue = obtaining_value * 100 / totalvalue
    return (percentagevalue);
}
function calc_pv(per_value, total_value_value) {
    var percentage_value = per_value;
    var totalvalueof_per = total_value_value;

    var percentagevalue_value = totalvalueof_per * percentage_value / 100
    return (percentagevalue_value);
}

function timeline_play(timeline_value, timeline_play_ele) {
    $this = timeline_play_ele;
    $time_line = timeline_value;
    var current_videoduartion = $($this).closest(".gchat_videoplayer").attr("gpchat_videoduration");

    $($this).closest(".gchat_videoplayer").find(".range_timeline").css("width", calc_p($time_line, current_videoduartion) + "%");
    $($this).closest(".gchat_videoplayer").find(".range_striker").attr("value", calc_p($time_line, current_videoduartion));
    $($this).closest(".gchat_videoplayer").find(".range_striker").val(calc_p($time_line, current_videoduartion));

}
function videorangeclear(viderange_clear) {
    $this = viderange_clear;
    $($this).closest(".gchat_videoplayer").find(".range_timeline").css("width", "0%");
    $($this).closest(".gchat_videoplayer").find(".range_striker").attr("value", "0");
    $($this).closest(".gchat_videoplayer").find(".range_striker").val("0");
    $($this).closest(".gchat_videoplayer").removeClass("drop_video_asset");

    $($this).closest(".gchat_videoplayer").find("video").get(0).currentTime = 2;
    clearInterval(cuurenttimerolling)
}
function bufferinggpvideo(onelbuffer) {
    $this = onelbuffer;
    var readystate = $($this).closest(".gchat_videoplayer").find("video").get(0).readyState
    if (readystate < 3) {
        $($this).addClass("buffergpvideo")
    }
    else {
        $($this).removeClass("buffergpvideo")
    }
}
function curenttime_rolling(curenttime_rolling_ele) {

    $this = curenttime_rolling_ele
    cuurenttimerolling = setInterval(function () {
        mycurrenttime = $($this).closest(".gchat_videoplayer").find("video").get(0).currentTime
        $($this).closest(".gchat_videoplayer").find(".gpvideomodal_current_time").text(secondsToHms(mycurrenttime))
        timeline_play(mycurrenttime, $this)
        bufferinggpvideo($this)
        if ($($this).closest(".gchat_videoplayer").find(".range_striker").attr("value") == 100) {

            clearInterval(cuurenttimerolling);
            $($this).closest(".gchat_videoplayer").find("video").get(0).pause();
            $($this).closest(".gchat_videoplayer").find(".gchat_videoplayer_play_pause").removeClass("play_state")
            videorangeclear($($this))
        }
    }, 1000);


}

$(document).on("click", ".gchat_videoplayer_play_pause", function () {

    if ($(this).closest(".gchat_videoplayer").find(".gchat_videomodal").length < 1) {
        AppendGVideoControl($(this));
    }
    if (!$(this).closest(".gchat_videoplayer").hasClass("onplayer")) {
        $(this).closest(".gchat_videoplayer").addClass("onplayer")
        var du_time = $(this).closest(".gchat_videoplayer").attr("gpchat_videoduration")
        $(this).closest(".gchat_videoplayer").find(".gpvideomodal_duration_time").text(secondsToHms(du_time));
        var msgvideochat = $(this).closest(".msg").find(".chat_mymsg").text();
        var feedposttext = $(this).closest(".post-content").find(".post-text").text();

        $(this).closest(".gchat_videoplayer").find(".chat_text_withvideo").text(msgvideochat)
        $(this).closest(".gchat_videoplayer").find(".chat_text_withvideo").text(feedposttext)

    }
    $video = $(this).closest(".gchat_videoplayer").find("video").get(0)
    if ($(this).hasClass("play_state")) {
        starttime = $video.currentTime
        $video.pause()
        $(this).removeClass("play_state")
        clearInterval(cuurenttimerolling);
    } else {
        $video.currentTime = starttime;
        $video.play()
        curenttime_rolling($(this));
        $(this).addClass("play_state")
        gp_videoasset($(this))
    }

});

$(document).on("click", ".offplayer_btn", function () {
    $(this).closest(".gchat_videoplayer").find("video").get(0).currentTime = 2;
    $(this).closest(".gchat_videoplayer").find("video").get(0).pause();
    $(this).closest(".gchat_videoplayer").find(".gchat_videoplayer_play_pause").removeClass("play_state")

    $(this).closest(".gchat_videoplayer").removeClass("onplayer")
    clearInterval(cuurenttimerolling);

});
$(document).on("touchend", ".gv_handler", function () {
    gp_videoasset($(this))
});

// range_slider

$(document).on("input", ".gchat_videoplayer .range_striker", function (event) {
    clearInterval(cuurenttimerolling);
    var current_videoduartion = $(this).closest(".gchat_videoplayer").attr("gpchat_videoduration");
    var range_stickervalue = $(this).val();
    $(this).attr("value", range_stickervalue)
    $(this).val(range_stickervalue)
    $(this).closest(".rangeslider").find(".range_timeline").attr("style", "width:calc(" + range_stickervalue + "% );")
    var secondvalueofvideo = calc_pv(range_stickervalue, current_videoduartion);
    $(this).closest(".gchat_videoplayer").find(".gpvideomodal_current_time").text(secondsToHms(secondvalueofvideo))
    $(this).closest(".gchat_videoplayer").find("video").get(0).currentTime = secondvalueofvideo
})
$(document).on("change", ".gchat_videoplayer .range_striker", function (event) {
    curenttime_rolling($(this))
})
$(document).on("touchend", ".chatmessage .msg", function () {
    $(this).removeClass("msgtouch");
    $(this).find(".msgtouchshadow").remove();

});

$(function () {
    $(".chatmessage .msg").bind("taphold", tapholdHandler);

    function tapholdHandler(event) {
        $(this).removeClass("msgtouch");
        $(this).find(".msgtouchshadow").remove();
        var FeedObjectType = $(this).attr("FeedObjectType");
        if (FeedObjectType == "Live Location") {
            return false;
        }
        $(this).addClass("msgselected")
        if ($(this).find(".msgselectshadow").length < 1) {
            $(this).append("<div class='msgselectshadow'></div>")
        }

        var lengthselectedmsg = $(this).parent().find(".msgselected").length;
        if (lengthselectedmsg > 0) {
            $("chatheader").css("display", "none");
            $(".msgeditheader").css("display", "flex");
            $(".msgselectcount").text(lengthselectedmsg);

        }
        else if (lengthselectedmsg < 1) {


            $(".userchatheader").css("display", "flex");
            $(".msgeditheader").css("display", "none");
        }

        if (lengthselectedmsg > 1) {
            $(".msgdotoptionbtn ,.msgreplybtn").hide()
            $(".msgcopybtn").show();
        }
        else if (lengthselectedmsg < 2) {
            $(".msgdotoptionbtn ,.msgreplybtn").show()
            $(".msgcopybtn").hide();
        }

    }
});
$(document).on("touchstart", ".chatmessage .msgselected.msg", function () {


});
$(document).on("click", ".chatmessage .msg", function () {
    //$(this).removeClass("msgselected");
    //$(this).find(".msgselectshadow").remove();
    var FeedObjectType = $(this).attr("FeedObjectType");
    if (FeedObjectType == "Live Location") {
        return false;
    }

    if ($(this).closest(".chatmessage").hasClass("msg_selected_state")) {
        if ($(this).hasClass("msgselected")) {
            $(this).removeClass("msgselected");
            $(this).find(".msgselectshadow").remove();
        }
        else {
            $(this).addClass("msgselected");
            $(this).append("<div class='msgselectshadow'></div>")

        }
    };
    var lengthselectedmsg = $(this).closest(".chatmessage").find(".msgselected").length;
    $(".msgselectcount").text(lengthselectedmsg)
    if (lengthselectedmsg > 0) {
        $(".userchatheader").css("display", "none");
        $(".msgeditheader").css("display", "flex");


    }
    else if (lengthselectedmsg < 1) {


        $(".userchatheader").css("display", "flex");
        $(".msgeditheader").css("display", "none");
        $(this).closest(".chatmessage").removeClass("msg_selected_state")
    }
    if (lengthselectedmsg > 1) {
        $(".msgdotoptionbtn ,.msgreplybtn").hide()
        $(".msgcopybtn").show();
    }
    else if (lengthselectedmsg < 2) {
        $(".msgdotoptionbtn ,.msgreplybtn").show()
        $(".msgcopybtn").hide();
    }

});
//$(document).on("click", ".addstar_on_msg_click", function () {
//    $(this).parent().parent().find(".chatmessage .msgselected").attr("starmsg", "")


//});
$(document).on("click", ".unselectmsgbtn", function () {
    $(".chatmessage").removeClass("msg_selected_state");
    var lengthselectedmsg = $(this).parent().parent().find(".msgselected").length;
    $(".chatmessage .msg").removeClass("msgselected");
    $(".chatmessage .msg").find(".msgselectshadow").remove();
    $(".userchatheader").css("display", "flex");
    $(".msgeditheader").css("display", "none");
    if (lengthselectedmsg > 1) {
        $(".msgdotoptionbtn ,.msgreplybtn").hide()
        $(".msgcopybtn").show();
    }
    else if (lengthselectedmsg < 2) {
        $(".msgdotoptionbtn ,.msgreplybtn").show()
        $(".msgcopybtn").hide();
    }


});


$(document).on("click", "focusbtn", function () {

    var foucsid = $(this).attr("focusid");
    $("[" + foucsid + "]").focus();


});



$(function () {
    $(".like-feedback-btn").bind("taphold", tapholdHandler);

    function tapholdHandler(event) {
        $(this).addClass("showemoji")
        $(".fixbackdrop").show();
    }


});

$(document).on("click", "[target]", function () {
    if ($(this).attr("target") == "gravine_browser") {
        $('.gravine_browser').show();
        $(".gravine_browser .load_address").text($(this).attr("href"))
        $("body").css("overflow", "hidden")
    }


});
$(document).on("click", ".infoframebtn", function () {
    $("#infoframe").modal("open")
    $("iframe[name='infoframe']").attr("src", $(this).attr("infoframeaddress"));
    $(".downloadiframdoc").attr("href", "intent://downloadfile&" + $(this).attr("infoframeaddress") + "#Intent;scheme=http;");

});
$(document).on("click", ".closebrowser", function () {
    $(this).closest(".gravine_browser").hide();
    $("body").css("overflow", "");
    $(".pageloader").removeClass("showloader");
});

$(document).on("click", ".fixbackdrop", function () {
    $(this).hide();
});
$(document).on("swiperight", ".chatmessage .comp_msg", function (event) {
    var listitem = $(this),

        dir = event.type === "swipeleft" ? "left" : "right",

        transition = $.support.cssTransform3d ? dir : false;
    //confirmAndDelete(listitem, transition);
    if ($(".inputaction>.s_r_replybox").length < 1) {

        $(".inputaction").prepend('<div class="s_r_replybox" removeme>' +
            '<div class="s_r_boxinfo">' +
            '<div class="s_r_name">You</div>' +
            '<div class="s_r_msgbox">chekcing</div>' +
            '</div>' +
            '<div class="docfile_box_pre"><a href="#!" class="s_r_replybox-close" remove><i class="material-icons">close</i></a></div>' +
            '</div>')

    }
    $(".inputaction .s_r_msgbox").html("")
    var x = $(this).find(".msg .chat_mymsg").text();
    var FeedID = $(this).find(".msg .chat_mymsg").attr("FeedID");

    var docfiles = $(this).find(".docfilemsg").html();
    $(".inputaction .s_r_msgbox").text(x);
    $(".inputaction .s_r_msgbox").attr("FeedID", FeedID);
    $(".docfile_box_pre").html(docfiles);
    $(".docfile_box_pre").append('<a href="#!" class="s_r_replybox-close" remove><i class="material-icons">close</i></a>');
    //$(this).scroll(function () {
    //    var k = $(this).scrollLeft();


    //    if (k == 0) {


    //    }
    //});

    $(this).addClass("slidepositon_msg");
    if ($(this).find(".right_slide_action_icon").length < 1) {
        $(this).prepend("<div class='right_slide_action_icon'><i class='material-icons  mlr8px-im vas'>reply</i></div>")

    }


});

$(document).on("click", ".msgreplybtn", function () {
    var x = "";
    var FeedID = "";
    if ($(".msgselectshadow").parent().find(".s_r_replybox").length > 0) {
        x = $(".msgselectshadow").parent().find(".s_r_replybox").next().text();
        x = x.replace("See More", "");
        FeedID = $(".msgselectshadow").prev().attr("FeedID");
    }
    else {
        x = $(".msgselectshadow").prev().find(".chat_mymsg").text();
        x = x.replace("See More", "");
        FeedID = $(".msgselectshadow").prev().attr("FeedID");
    }


    var docfiles = $(".msgselectshadow").parent().find(".docfilemsg").html();
    if ($(".inputaction>.s_r_replybox").length < 1) {

        $(".inputaction").prepend('<div class="s_r_replybox" removeme>' +
            '<div class="s_r_boxinfo">' +
            '<div class="s_r_name">You</div>' +
            '<div class="s_r_msgbox">chekcing</div>' +
            '</div>' +
            '<div class="docfile_box_pre"><a href="#!" class="s_r_replybox-close" remove><i class="material-icons">close</i></a></div>' +
            '</div>')

    }
    $(".inputaction .s_r_msgbox").html("");
    $(".inputaction .s_r_msgbox").text(x);
    $(".inputaction .s_r_msgbox").attr("FeedID", FeedID);
    $(".docfile_box_pre").html(docfiles);
    $(".docfile_box_pre").append('<a href="#!" class="s_r_replybox-close" remove><i class="material-icons">close</i></a>');
})

$(document).on("click", ".s_r_replybox", function () { });



$(document).on("touchend", ".slidepositon_msg", function () {

    $(this).animate({ scrollLeft: '+=50' }, 200);
    $(this).find(".right_slide_action_icon").remove();
    $(this).removeClass("slidepositon_msg")

});





$(".like-feedback-btn").click(function () {

    $(this).toggleClass("liked")
    //showfeedback($(this));

});

//.........ready

$(document).on("click", ".selectwith_img_link.multiple>a", function () {
    if ($(this).hasClass("select_img_link")) {
        $(this).removeClass("select_img_link");
    }
    else {
        $(this).addClass("select_img_link");
    }


});


$(document).on("click", "[tgclass]", function () {
    var toggleClass = $(this).attr("tgclass");
    if ($(this).parent().closest("[tgparent]").hasClass('onlyonetg')) {
        $(this).closest(".onlyonetg").find("[tgclass]").removeClass(toggleClass);
        $(this).addClass(toggleClass);
    }
    else if ($(this).attr("uploadimgcount")) {

        $(this).closest(".onlyonetg").find("[tgclass]").removeClass(toggleClass);
    }
    else if ($(this).closest(".chatmessage").hasClass("msg_selected_state")) {

        $(this).removeClass(toggleClass);

    }
    //else if ($(this).attr("tgbyid").length > 0) {
    //    $("." + $(this).attr("tgbyid")).toggleClass($(this).attr("tgbyid"));
    //}
    else if ($(this).attr("tgclass") == "neartarget") {
        if ($(this).hasClass("singlewindow")) {
            $(this).closest(".windowbox").find(".mywindow").each(function () {
                $(this).removeClass("mywindow");
                $(this).find("[tgneartarget_item]").each(function () {
                    $(this).toggleClass($(this).attr("tgneartarget_item"));
                });
                $(this).find(".tgneartargetbox").find("[tgneartarget_item]").each(function () {
                    $(this).toggleClass($(this).attr("tgneartarget_item"));
                });

            })
            $(this).closest(".tgneartargetbox").addClass("mywindow");
        }

        $(this).closest(".tgneartargetbox").find("[tgneartarget_item]").each(function () {
            $(this).toggleClass($(this).attr("tgneartarget_item"));
        });
        $(this).closest(".tgneartargetbox").find(".tgneartargetbox").find("[tgneartarget_item]").each(function () {
            $(this).toggleClass($(this).attr("tgneartarget_item"));
        });
        if ($(this).closest(".tgneartargetbox").attr("tgneartarget_item") != undefined) {
            $(this).closest(".tgneartargetbox").toggleClass($(this).closest(".tgneartargetbox").attr("tgneartarget_item"));
        }

    }
    else {
        $(this).toggleClass(toggleClass);
    }
    if ($(".tgneartargetbox ").find("[dompx_prop]").length > 0) {
        dom_pxvalue($(".tgneartargetbox ").find("[dompx_prop]"))
    }

});
$(document).on("click", ".multiclick", function () {
    $(this).addClass("dbclick");
    $this = $(this)
    setTimeout(function () { $this.removeClass("dbclick") }, 200)
});

//$(document).on("keyup", ".onfontsize-adj", function () {

//});

function reset_back_style() {
    $(".timline_background_style").removeClass("backgound_ui_active");
    $(".timline_background_style").css({ "background": "", "color": "" })
}
function unwrap_text(txtele) {
    $this = txtele;
    var textpost = $this.text();
    //$this.attr("post_text", textpost)
    //$this.html().replace("");
    //$this.text($this.attr("post_text"))
    //$this.attr("post_text", "");
}
function textui(teui) {
    $this = teui;
    if ($(".text_ui_box").hasClass("backstyle_expand")) {
        $(".text_ui_box").removeClass("backstyle_expand");
    }

    var keycsschange = "";
    var min_height;
    var pos_height = $this.text().length;

    if (pos_height < 75) {
        keycsschange = "font-size:30px;"

    }
    else if (pos_height > 75 && pos_height < 175) {
        keycsschange = "font-size:25px;"
    }
    else if (pos_height > 175 && pos_height < 275) {
        keycsschange = "font-size:20px;"
    }
    else if (pos_height > 275) {
        keycsschange = "font-size:17px;"
    }

    $this.attr("style", $this.attr("styleholdvalues") + ";" + keycsschange);
}
(function ($) {
    $.fn.setCursorToTextEnd = function () {
        var $initialVal = this.val();
        this.val($initialVal);
    };
})(jQuery);


$(document).on("blur", ".timline_background_style", function () {
    unwrap_text($(this));
    textui($(this));
    $('#Post_Comment').setCursorToTextEnd();
});
$(document).on("touchend", ".timline_background_style", function () {
    unwrap_text($(this));
    $('#Post_Comment').setCursorToTextEnd();
});
$(document).on("focus", ".timline_background_style", function () {
    unwrap_text($(this));
    $('#Post_Comment').setCursorToTextEnd();
    $(this).attr("styleholdvalues", $(this).attr("style"))
    if ($(".text_ui_box").hasClass("text_ui_box_collapse")) {
        $(".text_ui_box").removeClass("hide");
        setTimeout(function () {
            $(".text_ui_box").removeClass("text_ui_box_collapse");
        }, 100)


    }
    $(".text_ui_box").removeClass("backstyle_expand");
});

$(document).on("keyup", ".timline_background_style", function () {
    textui($(this));
});

$(document).on("touchend", ".text_ui_toggle", function () {
    $(this).parent().toggleClass("text_ui_box_collapse");

});
$(document).on("touchend", ".container_trigger", function () {
    $(this).closest(".text_ui_box").toggleClass("backstyle_expand");

});

$(document).on("touchend", ".background_ui_design>a", function () {

    $(".background_ui_design>a").removeClass("back_active");
    $(this).addClass("back_active");
    if ($(this).hasClass("default_backstyle")) {
        reset_back_style()
    }
    else {
        $(".timline_background_style").attr("style", "color :" + $(this).attr('font-color') + "!important;background:url(" + $(this).attr('background_style') + ");")
        $(".timline_background_style").addClass("backgound_ui_active");
    }
    $(".timline_background_style").attr("styleholdvalues", $(".timline_background_style").attr("style"))
    if (!$(this).closest(".text_ui_box").hasClass("backstyle_expand")) {
        $(".timline_background_style").focus();
    }


});

$(document).on("click", "[tgclass_linksingle]>a", function () {

    var toggleClass = $(this).parent().attr("tgclass_linksingle");

    $("[tgclass_linksingle]>a").removeClass(toggleClass)
    $(this).addClass(toggleClass);


});

$(document).on("click", ".organicmodal", function () {
    var getindexmdoal = $(this).attr("href");
    var getmodalzindex = $(getindexmdoal).css("z-index");
    $(getindexmdoal).css("z-index", getmodalzindex + 1);
})
$(document).on("click", ".tg_on_off", function (e) {

    if ($(this).hasClass("singleonoff")) {
        if ($(this).closest("[tg_on_off]").hasClass("onoff_switch")) {
            $(this).closest("[tg_on_off]").removeClass("onoff_switch")
        } else {
            $(this).closest("[singleonoff]").find("[tg_on_off]").removeClass("onoff_switch")
            $(this).closest("[tg_on_off]").addClass("onoff_switch");
        }

    }
    else {
        $(this).closest("[tg_on_off]").toggleClass("onoff_switch")
    }
    e.preventDefault()
});
$(document).on("click", ".grpv_dropdown_btn", function () {
    $(this).parent().next().slideToggle();
    $(this).find(".grpvdrp_arrow").toggleClass("fa-rotate-180");
});
$(document).on("click", ".lengthpostion", function () {
    var lengthpostion_value = $(this).closest("[lengthpostionbox]").find(".lengthpostion").index(this);
    $($(this).closest("[lengthpostionbox]").attr("lengthpostionbox")).attr("getlengthpostion", lengthpostion_value);
    var FeedID = $(this).attr("FeedID");
    var FeedChannelID = $("#user_FeedChannelID").val();
    crm_Insert_Feed_Views(FeedID, FeedChannelID);
});

$(document).on("click", "[remove]", function () {
    $this = $(this)
    if ($(this).hasClass("slideup")) {
        $(this).closest("[removeme]").slideUp(500);

        setTimeout(function () { $this.closest("[removeme]").remove() }, 1000)


    } else {
        $(this).closest("[removeme]").remove();
    }



});
$(document).on("click", "[removeself]", function () {
    $(this).remove();


});
$(document).on("click", ".imgwithremovebtn .postdoc", function () {
    $(this).parent().remove();
    $(this).next().addClass("hide");
    $(".comment_inputbox").removeClass("active");


});
$(document).on("click", ".c_msgfile .postdoc", function () {
    $(this).parent().remove();
});
function secondsToHms(seconds) {
    seconds = Number(seconds);
    var h = Math.floor(seconds / 3600);
    var m = Math.floor(seconds % 3600 / 60);
    var s = Math.floor(seconds % 3600 % 60);
    if (h == "0") {
        return ('0' + m).slice(-2) + ":" + ('0' + s).slice(-2);
    }
    else {
        return ('0' + h).slice(-2) + ":" + ('0' + m).slice(-2) + ":" + ('0' + s).slice(-2);

    }

}
function randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min) + min);
}

$(document).on("touchstart", ".msgslideoff", function () {
    $(this).closest(".comp_msg").addClass("tabslideholdoff")
    $(this).closest(".comp_msg").removeClass("comp_msg")
});
$(document).on("touchend", ".msgslideoff", function () {
    $(this).closest(".tabslideholdoff").addClass("comp_msg")
    $(this).closest(".comp_msg").removeClass("tabslideholdoff")
});
$(document).on("click", ".sendmsgbtn", function () {

    var file = $(".beforesendfile").html()
    $(".c_msgfile").append(file)
    $(".beforesendfile .postdoc").remove()
    $(this).closest(".comment_inputbox").removeClass("active")



});



$(document).on("click", ".likecounttg", function () {
    $(this).toggleClass("sblinkshowhide");


});

$(document).on("click", "[tiktoktab]", function () {
    var tiktoktab = $(this).attr("tiktoktab");
    $("[tiktokid]").each(function () {
        var tiktokid = $(this).attr("tiktokid");
        if (tiktokid == tiktoktab) {
            $("[tiktokid]").hide();
            $(this).slideDown();
        }
    });
});
$(document).on("click", ".comment_input,.comment_inputbox .fileuploadbtn", function () {
    $("[tiktokid]").hide();

});



$(document).on("touchstart", "[zm]", function () {
    var toggleClass = $(this).attr("zm");
    $(this).closest("." + toggleClass).css("transition", "all .3s linear")
    $(this).closest("." + toggleClass).addClass("zoom");

});
$(document).on("touchend", "[zm]", function () {
    var toggleClass = $(this).attr("zm");
    $(this).closest("." + toggleClass).css("transition", "")
    $(this).closest("." + toggleClass).removeClass("zoom");

});
$(document).on("touchstart", "[zms]", function () {

    $(this).css("transition", "all .3s linear")
    $(this).addClass("zoom");

});
$(document).on("touchend", "[zms]", function () {

    $(this).css("transition", "")
    $(this).removeClass("zoom");

});
$(document).on("keyup", ".enable-valid", function () {
    if ($(this).val().length > 0) {
        $(".enable-valid-me").addClass("enable-valid-enable");
    }
    else {
        $(".enable-valid-me").removeClass("enable-valid-enable");
    }


});


$(document).on("keyup", ".enablechange", function () {
    if ($(this).val().length > 0) {
        $(".enablechangeme").addClass("switchchangeme");
    }
    else {
        $(".enablechangeme").removeClass("switchchangeme");
    }


});


$(document).on("change", ".fileuploadbtn input[type='file']:not(.default)", function () {
    var path = [];
    var name = [];
    var insertimg = $(this).attr("uploadimgid");
    if ($(this).attr("id") != "getPicTabImagefile") {
        for (var i = 0; i < $(this).get(0).files.length; ++i) {
            name.push($(this).get(0).files[i].name);
            path.push(URL.createObjectURL(event.target.files[i]));

            var extension = name[i].substr((name[i].lastIndexOf('.') + 1));
            switch (extension) {
                case 'jpg':
                case 'png':
                case 'gif':
                case 'GIF':

                    $("[insert-img='" + insertimg + "']").append("<a class='postdoc'><img src='" + path[i] + "'></a>");
                    break;
                case 'wmv':
                case 'WMV':
                case 'mkv':
                case 'MKV':
                case 'WEBM':
                case 'webm':
                case 'FLV':
                case 'flv':
                case 'avi':
                case 'AVI':
                case 'mp4':
                case 'MP4':
                    $("[insert-img='" + insertimg + "']").append("<span class='postdoc'>" +
                        '<video width="100%"  controls>' +
                        '<source src="' + path[i] + '">'
                        + '</video></span>');
                    break;


            }


        }

        $(".imgwithremovebtn .postdoc").append("<span class='removemeimg'><i class='fa fa-times'></i></span>");
        $(".imgaspopseries .postdoc").attr("tgclass", "imgaspop");


        $(".beforesendfile").next().addClass("active")

        $("[insert-img='" + insertimg + "']").closest(".fileupload-switch").addClass("hasfile");

        var lengthimg = $("[insert-img='" + insertimg + "']>.postdoc").length;

        $(".enable-valid-me").addClass("enable-valid-enable");
    }
});


$(document).on("click", "[textchange]", function () {
    var target = $(this).attr("textchangetarget");
    var targetText = $(this).attr("textchange");
    $("." + target).text(targetText)
});
$(document).on("change", "[oncheckedshow]", function () {
    var cbalue = $(this).attr("oncheckedshow");
    if ($(this).is(":checked")) {

        $("." + cbalue).slideDown();
    }
    else {

        $("." + cbalue).slideUp();
    }
});
function TgCrInput(tgthis) {
    if (tgthis.hasClass("tgcr_targetself")) {
        tgthis.closest(".tgcr_box").find("[tgcr_target]").each(function () {
            $(this).toggleClass($(this).attr("tgcr_target"));

        })
    }
    else if (tgthis.hasClass("onid_target")) {
        var trgid = tgthis.attr("id");
        $("." + trgid).each(function () {
            $(this).toggleClass($(this).attr("tgcr_target"));
        });
    }
    else if (tgthis.attr("tgcr_input") != undefined && tgthis.attr("tgcr_input") != "") {
        tgthis.closest(".tgcr_box").find(".tgcr_target").toggleClass(tgthis.attr("tgcr_input"));
    }
    if (tgthis.attr("tgcr_input_selector") != undefined) {
        var x = tgthis.attr("tgcr_input_selector");
        var y = tgthis.attr("tgcr_input_selectorstyle");
        $(x).each(function () {
            $(this).toggleClass(y)
        })

    }
}

$(document).on("click", "[emoji]", function () {
    emoji($(this).attr("emoji"), $(this).attr("emojiset"))
});
function emoji(ele, setele) {
    var emojicode = ['&#128512', '&#128525', '&#128151']
    if ($("#" + ele).length != 0) {
        var emojiele = $("#" + ele).find(".emoji-element").eq(0).get(0).outerHTML;
        $("#" + ele).find(".emoji-element").remove();

        for (var i = 0; i < emojicode.length; i++) {
            $("#" + ele).find(".emojibox").append(emojiele);
            $("#" + ele).find(".emojibox .emoji-element").eq(i).find(".emojiIcon").html(emojicode[i])
        }
    } else {
        alert("Emoji  ID Not Found")
    }
    $(document).on("click", ".emojiAction", function () {
        if ($(this).hasClass("emojiIcon")) {
            $("." + setele).html($(this).html())
        } else {
            $("." + setele).attr("value", $(this).find(".emojiIcon").html())
        }

    });
}
function showonblankfn(elethis) {
    $this = elethis
    var eleclass = $("." + $this.attr("showonblank"))
    if ($this.val().length != 0) {
        eleclass.hide();
    } else {
        eleclass.show();
    }
}
$(document).on("focusin", "[showonblank]", function () {
    showonblankfn($(this))
});
$(document).on("input", "[showonblank]", function () {
    showonblankfn($(this))
});
$(document).on("focusout", "[showonblank]", function () {
    $this = $(this)
    setTimeout(function () {
        showonblankfn($this)
    }, 500)

});

$(document).on("change", "[tgcr_input]", function () {
    TgCrInput($(this))
});
function crinputOnset(oncr_inputthis) {
    oncr_inputthis.is(":checked").each(function () {
        crinput_set($(this));
    });
}
function crinput_set(cr_inputthis) {
    if (cr_inputthis.closest(".cr_toggle").find(".cr_text").length != 0) {
        var crtext = cr_inputthis.closest(".cr_toggle").find(".cr_text").text();


        if ($("." + cr_inputthis.attr("name")).attr("type") == "text") {
            $("." + cr_inputthis.attr("name")).attr("value", crtext);
        }
        else { $("." + cr_inputthis.attr("name")).text(crtext); }
    }
}
function cr_toggle(getthiscr_toggle) {
    if (getthiscr_toggle.closest("[cr_series]").length == 0) {
        $getthiscr_toggle = getthiscr_toggle
        if ($getthiscr_toggle.attr("checked") == "checked" && $getthiscr_toggle.attr("type") == "checkbox") {

            $getthiscr_toggle.prop("checked", false)
            $getthiscr_toggle.removeAttr("checked");
            if ($getthiscr_toggle.attr("cr_input_addresspoint") != undefined && $getthiscr_toggle.attr("cr_input_addresspoint") != "" && $getthiscr_toggle.attr("cr_input_addresspoint") != " ") {

                $($getthiscr_toggle.attr("cr_input_addresspoint")).hide();

            }
        }
        else if ($getthiscr_toggle.attr("type") == "radio") {
            var namevalue = $getthiscr_toggle.attr("name")
            if (namevalue != undefined && namevalue != "") {
                $("[name='" + namevalue + "']").each(function () {
                    $(this).prop("checked", false)
                    $(this).removeAttr("checked");
                    if ($(this).attr("cr_input_addresspoint") != undefined && $(this).attr("cr_input_addresspoint") != "" && $(this).attr("cr_input_addresspoint") != " ") {
                        if (!$(this).hasClass("cr_input_addresspoint_target")) {
                            $($(this).attr("cr_input_addresspoint")).hide();
                        }

                    }
                });
                $getthiscr_toggle.prop("checked", true)
                $getthiscr_toggle.attr("checked", "checked")

                crinput_set($getthiscr_toggle)
                if (getthiscr_toggle.attr("cr_input_addresspoint") != undefined && getthiscr_toggle.attr("cr_input_addresspoint") != "" && getthiscr_toggle.attr("cr_input_addresspoint") != " ") {
                    if (getthiscr_toggle.hasClass("cr_input_addresspoint_target")) {
                        $(getthiscr_toggle.attr("cr_input_addresspoint"))[0].scrollIntoView();
                    } else {
                        $(getthiscr_toggle.attr("cr_input_addresspoint")).show();
                    }

                }
                if ($(getthiscr_toggle.attr("cr_input_addresspoint")).find(".StickyOutLocator").length != 0) {
                    Stickout($(getthiscr_toggle.attr("cr_input_addresspoint")))

                }
            }

            if (getthiscr_toggle.closest(".cr_toggle").find("[cractiveclass]").length > 0) {
                $("[name='" + namevalue + "']").each(function () {
                    if ($(this).is(":checked") == true) {
                        $(this).closest(".cr_toggle").find("[cractiveclass]").addClass($(this).closest(".cr_toggle").find("[cractiveclass]").attr("cractiveclass"));
                    } else {
                        $(this).closest(".cr_toggle").find("[cractiveclass]").removeClass($(this).closest(".cr_toggle").find("[cractiveclass]").attr("cractiveclass"));
                    }
                });
            }
            if (getthiscr_toggle.closest(".cr_toggle").find("[crdefaultclass]").length > 0) {
                $("[name='" + namevalue + "']").each(function () {
                    if ($(this).is(":checked") == true) {
                        $(this).closest(".cr_toggle").find("[crdefaultclass]").removeClass($(this).closest(".cr_toggle").find("[crdefaultclass]").attr("crdefaultclass"));
                    } else {
                        $(this).closest(".cr_toggle").find("[crdefaultclass]").addClass($(this).closest(".cr_toggle").find("[crdefaultclass]").attr("crdefaultclass"));
                    }
                });
            }
        }
        else {
            $getthiscr_toggle.prop("checked", true)
            $getthiscr_toggle.attr("checked", "checked");
            if (getthiscr_toggle.attr("cr_input_addresspoint") != undefined && getthiscr_toggle.attr("cr_input_addresspoint") != "" && getthiscr_toggle.attr("cr_input_addresspoint") != " ") {

                $(getthiscr_toggle.attr("cr_input_addresspoint")).show();


            }
        }
    }
    else {
        var crinputs = getthiscr_toggle.closest("[cr_series]").find(".cr_input")
        crinputs.removeAttr("checked");
        crinputs.prop("checked", false);
        getthiscr_toggle.addClass("cr_seriespoint");
        if (getthiscr_toggle.closest("[cr_series]").attr("cr_series") != "") {

            var x = getthiscr_toggle.closest("[cr_series]").attr("cr_series")
            var m;
            crinputs.each(function () {
                if (m == undefined) {
                    if ($(this).hasClass("cr_seriespoint")) {
                        m = 1
                    } else {
                        m = 0
                    }
                } else {
                    if ($(this).hasClass("cr_seriespoint")) {
                        m = m + "," + 1
                    } else {
                        m = m + "," + 0
                    }
                }

            }, 10)


            $("." + x).attr("value", m)
        }

        for (var i = 0; i < crinputs.length; i++) {
            crinputs.eq(i).attr("checked", "checked")
            crinputs.eq(i).prop("checked", true);

            if (crinputs.eq(i).hasClass("cr_seriespoint")) {
                crinputs.eq(i).removeClass("cr_seriespoint")
                i = crinputs.length;

            }
        }
    }
    //if (getthiscr_toggle.closest(".cr_toggle").find("[cractiveclass]").length > 0) {
    //    getthiscr_toggle.closest(".cr_toggle").find("[cractiveclass]").each(function () {
    //        $(this).toggleClass($(this).attr("cractiveclass"));
    //    })
    //}

}
$(document).on("change", ".cr_input", function () {

    cr_toggle($(this));
});

$(document).on("click", "[openwithbrowser]", function (e) {
    var browserurl = $(this).attr("openwithbrowser")

    $(".gravine_browser_frame").attr("src", browserurl);
    $("#gravine_browser>header").removeClass("hide");
    $("#gravine_browser>header .browserpagetitle").text(browserurl)
    $("#gravine_browser").modal("open");

    e.preventDefault()
});
//data-list

$(document).on("click", "[data-list] .data-list-item", function () {
    var input_target_value = $(this).parent().attr("data-list")
    $data_list_input = $("[data-list-target='" + input_target_value + "']")
    $data_list_input.val($(this).text())
    $("[data-list='" + input_target_value + "']").slideUp();
});
$(document).on("keyup", "[data-list-target]", function () {
    var data_list_target = $(this).attr("data-list-target")
    $datalist = $("[data-list='" + data_list_target + "']")

    var inputvalue = $(this).val().toLowerCase()
    if (inputvalue.length > 0) {
        $datalist.slideDown();
        $datalist.find(".data-list-item:not(.no-filter)").filter(function () {
            $(this).toggle($(this).text().toLowerCase().indexOf(inputvalue) > -1)
        });
    } else { $datalist.slideUp(); }
    var visiblechildlength = $("[data-list='" + data_list_target + "'] .data-list-item:visible").length
    if (visiblechildlength < 1) {
        $datalist.addClass("no-record-found")
    } else { $datalist.removeClass("no-record-found") }
});

var GrpvInlineSearch = function (obj) {



    obj.searchToggleEle.filter(function () {
        let stringele = (obj.stringele == undefined) ? $(this) : $(this).find(obj.stringele);
        $(this).toggle(stringele.text().toLowerCase().indexOf(obj.searchStringInp.toLowerCase()) > -1)
    });

}
/*.............copypaste method*/




//......selectable..for grouplistitem.
$(document).on("click", ".selectable>.grouplistitem", function () {

    if ($(this).hasClass("selected")) {
        $(this).removeClass("selected");
    }
    else {
        $(this).addClass("selected");
    }



});
$(document).on("click", ".edit_mode_toggle", function () {
    $(this).closest(".mybankcard ").toggleClass("card_edit_state");
    $(this).closest(".mybankcard ").toggleClass("card_saved_state");

});
$(document).on("click", ".mybankcard:not(.notselected)", function () {
    $(".mybankcard").removeClass("cardselected");
    $(this).addClass("cardselected");


});


$(document).on("click", ".datepicker-done ", function () {
    $("body").removeClass("mycalenderscroll");
})
//filter fnction
function filter_list_content() {
    $("#myInput").on("keyup", function () {
        var value = $(this).val().toLowerCase();
        $("#myTable tr").filter(function () {
            $(this).toggle($(this).text().toLowerCase().indexOf(value) > -1)
        });
    });
}

//...................viewportplugin/.....
// Plugin isInViewport
!function (e, n) { "object" == typeof exports && "undefined" != typeof module ? n(require("jquery"), require("window")) : "function" == typeof define && define.amd ? define("isInViewport", ["jquery", "window"], n) : n(e.$, e.window) }(this, function (e, n) {
    "use strict"; function t(n) { var t = this; if (1 === arguments.length && "function" == typeof n && (n = [n]), !(n instanceof Array)) throw new SyntaxError("isInViewport: Argument(s) passed to .do/.run should be a function or an array of functions"); return n.forEach(function (n) { "function" != typeof n ? (console.warn("isInViewport: Argument(s) passed to .do/.run should be a function or an array of functions"), console.warn("isInViewport: Ignoring non-function values in array and moving on")) : [].slice.call(t).forEach(function (t) { return n.call(e(t)) }) }), this } function o(n) { var t = e("<div></div>").css({ width: "100%" }); n.append(t); var o = n.width() - t.width(); return t.remove(), o } function r(t, i) { var a = t.getBoundingClientRect(), u = a.top, c = a.bottom, f = a.left, l = a.right, d = e.extend({ tolerance: 0, viewport: n }, i), s = !1, p = d.viewport.jquery ? d.viewport : e(d.viewport); p.length || (console.warn("isInViewport: The viewport selector you have provided matches no element on page."), console.warn("isInViewport: Defaulting to viewport as window"), p = e(n)); var w = p.height(), h = p.width(), v = p[0].toString(); if (p[0] !== n && "[object Window]" !== v && "[object DOMWindow]" !== v) { var g = p[0].getBoundingClientRect(); u -= g.top, c -= g.top, f -= g.left, l -= g.left, r.scrollBarWidth = r.scrollBarWidth || o(p), h -= r.scrollBarWidth } return d.tolerance = ~~Math.round(parseFloat(d.tolerance)), d.tolerance < 0 && (d.tolerance = w + d.tolerance), l <= 0 || f >= h ? s : s = d.tolerance ? u <= d.tolerance && c >= d.tolerance : c > 0 && u <= w } function i(n) { if (n) { var t = n.split(","); return 1 === t.length && isNaN(t[0]) && (t[1] = t[0], t[0] = void 0), { tolerance: t[0] ? t[0].trim() : void 0, viewport: t[1] ? e(t[1].trim()) : void 0 } } return {} } e = "default" in e ? e.default : e, n = "default" in n ? n.default : n,/**
 * @author  Mudit Ameta
 * @license https://github.com/zeusdeux/isInViewport/blob/master/license.md MIT
 */
        e.extend(e.expr[":"], { "in-viewport": e.expr.createPseudo ? e.expr.createPseudo(function (e) { return function (n) { return r(n, i(e)) } }) : function (e, n, t) { return r(e, i(t[3])) } }), e.fn.isInViewport = function (e) { return this.filter(function (n, t) { return r(t, e) }) }, e.fn.run = t
});
//# isInViewport

// Play Video
$(function () {
    // var $video = $('video');
    var $upwardeffect_viewport = $('.upwardeffect_viewport')

    var $window = $(window);

    $window.scroll(function () {

        //$video.each(function () {
        //    if ($(this).is(":in-viewport")) {

        //        $(this)[0].play();
        //    } else {
        //        $(this)[0].pause();
        //    }
        //});
        $upwardeffect_viewport.each(function () {
            if ($(this).is(":in-viewport")) {

                $(this).addClass("upwardeffect")
            }
        });




    });
});

$(document).on("click", ".poll_call_click", function () {
    $(".timeline_design").hide();
    $(".input-funtion-box .polldesign").show();

    $(".input-funtion-box .polldesign .ques_inp").focus();
    $("#Post_Feed").attr("Poll", "Poll");
});
$(document).on("click", "[design_call]", function () {
    var designadd = $(this).attr("design_call")
    $(".timeline_design").hide();
    $("." + designadd).show();

});
$(document).on("touchstart", ".slideup_gesture_post", function () {


    $(".postactionbox").addClass("slideupmemu_mode");


});
$(document).on("touchend", ".slideup_gesture_post>li", function () {
    if ($(window).scrollTop() > 100) {
        $(".postactionbox").addClass("slideupmemu_mode");
        $(this).parent().prev().addClass("exploresibbling")
    }
    else {
        setTimeout(function () {
            $(".postactionbox").removeClass("slideupmemu_mode");
            $(this).parent().prev().removeClass("exploresibbling")
        }, 300);

    }
});
$(document).on("focusin", ".input_function-post", function () {
    $(".slideup_gesture_post").addClass("onshortstate")
    $(".more_details_section").addClass("d-block")
    $(".more_details_section").removeClass("hide")
    $(".slideup_gesture_post").prev().addClass("withonshortstate")

});
$(document).on("focusin", ".more_details_section", function () {
     $(".slideup_gesture_post").removeClass("onshortstate")
    $(".more_details_section").removeClass("d-block")
    $(".more_details_section").addClass("hide")
     $(".slideup_gesture_post").prev().removeClass("withonshortstate")
});
//$(document).on("focusout", ".input_function-post", function () {
//    $(".slideup_gesture_post").removeClass("onshortstate")
//    $(".slideup_gesture_post").prev().removeClass("withonshortstate")
//});

//#cropimg_editimgboard qwqw
var cropimgpathforcroping, cropimg_canvas, cropimg_ctx, cropdataurl_dataurla;
function cropimgmodal() {


    var cropmodalheight = $("#cropimg_editimgboard").height();
    var cropmodalwidth = $("#cropimg_editimgboard").width();
    cropimgpathforcroping = $("#cropimg_editimgboard").attr("cropimgpath");
    cropimg_canvas = document.getElementById('editboard_cropscreen');
    cropimg_ctx = cropimg_canvas.getContext('2d');

    var cropimg = new Image;
    cropimg.src = cropimgpathforcroping
    cropimg.onload = function () {
        if ($("#cropimg_editimgboard").hasClass("cropforimgedit")) {
            cropimg_canvas.width = $("#grpmsgmediaboard2").width();
            cropimg_canvas.height = $("#grpmsgmediaboard2").height();
            $("#cropimg_editimgboard").find(".resizer").attr({ widthselect: $("#grpmsgmediaboard2").width(), heightselect: $("#grpmsgmediaboard2").height(), x_cord: "0", y_cord: "0" })
        }
        else {
            cropimg_canvas.width = cropimg.width;
            cropimg_canvas.height = cropimg.height;
        }
        var cr_hRatio = cropimg_canvas.width / cropimg.width;
        var cr_vRatio = cropimg_canvas.height / cropimg.height;
        var cr_ratio = Math.min(cr_hRatio, cr_vRatio);
        var cr_centerShift_x = (cropimg_canvas.width - cropimg.width * cr_ratio) / 2;
        var cr_centerShift_y = (cropimg_canvas.height - cropimg.height * cr_ratio) / 2;
        cropimg_ctx.clearRect(0, 0, cropimg_canvas.width, cropimg_canvas.height);
        cropimg_ctx.drawImage(cropimg, 0, 0, cropimg.width, cropimg.height, cr_centerShift_x, cr_centerShift_y, cropimg.width * cr_ratio, cropimg.height * cr_ratio);
    };

}
function cropresult() {
    var crop_x = $("#cropimg_editimgboard .resizer").attr("x_cord");
    var crop_y = $("#cropimg_editimgboard .resizer").attr("y_cord");
    var crop_width = $("#cropimg_editimgboard .resizer").attr("widthselect");
    var crop_height = $("#cropimg_editimgboard .resizer").attr("heightselect");
    var cropimgdata = cropimg_ctx.getImageData(crop_x, crop_y, crop_width, crop_height);
    cropimg_ctx.putImageData(cropimgdata, 0, 0);
    var cropdataurl_dataurl = cropimg_canvas.toDataURL();


    $(".galleryimgscreen.active").attr("src", cropdataurl_dataurl);
    var paermana = $(".galleryimgscreen.active").attr("src");

    var cropimgd = new Image;
    cropimgd.src = paermana
    cropimgd.onload = function () {
        cropimg_canvas.width = crop_width;
        cropimg_canvas.height = crop_height;
        cropimg_ctx.drawImage(cropimgd, 0, 0);
        cropdataurl_dataurla = cropimg_canvas.toDataURL()
        // $(".cropedimg_editboard").attr("src", cropdataurl_dataurla);
        if ($("#cropimg_editimgboard").hasClass("cropforimgedit")) {
            draimgbig(cropdataurl_dataurla)
            $(".galleryimgscreen.active").attr("src", cropdataurl_dataurla)
        }
    };

}

$(document).on("click", ".cropaction", function () {
    if ($(this).hasClass("cropedone")) {
        cropresult()
    }
});

//resizer
function createresizer() {
    $(".resizerbox").each(function () {
        if (!$(this).hasClass("resizer_valued")) {
            $(this).append('<div class="resizer"><a href="#!" class="resizer_handerler resizer_left"></a>' +
                '<a href="#!" class="resizer_handerler resizer_right"></a>' +
                '<a href="#!" class="resizer_handerler resizer_top"></a>' +
                '<a href="#!" class="resizer_handerler resizer_bottom"></a>' +
                '<a href="#!" class="resizer_handerler resizer_topleft"></a>' +
                '<a href="#!" class="resizer_handerler resizer_topright"></a>' +
                '<a href="#!" class="resizer_handerler resizer_bottomleft"></a>' +
                '<a href="#!" class="resizer_handerler resizer_bottomright"></a>' +
                '<div class="resize_grid ">' +
                '<div class="resize_grid_frame  resizer_handerler"> <span></span>  <span></span> <span></span> </div>' +
                '<div class="resize_grid_frame  resizer_handerler"> <span></span>  <span></span> <span></span> </div>' +
                '<div class="resize_grid_frame  resizer_handerler"> <span></span>  <span></span> <span></span> </div>' +
                '</div>' +
                '<div class="resizershadow_top"></div>' +
                '<div class="resizershadow_right"></div>' +
                '<div class="resizershadow_bottom"></div>' +
                '<div class="resizershadow_left"></div>' +
                '</div >');
            $(this).addClass("resizer_valued");
        }

    });
}

var resizer_right_offset, resizer_left_offset, resizer_top_offset, windwidth, resizerwidth, resizerboxwidth, resizerheight, toplimit_resizebox, leftlimit_resizebox, bottomlimit_resizebox, rightlimit_resizebox;
$(document).on("touchstart", ".resizer", function () {
    toplimit_resizebox = $(this).closest(".resizerbox").offset().top;
    leftlimit_resizebox = $(this).closest(".resizerbox").offset().left;
    rightlimit_resizebox = leftlimit_resizebox + $(this).closest(".resizerbox").width()
    bottomlimit_resizebox = toplimit_resizebox + $(this).closest(".resizerbox").height();

    windwidth = $(window).width();
    windheight = $(window).height();
    if (!$(this).closest(".resizerbox").hasClass("pausedvalue")) { $(this).closest(".resizerbox").css("width", windwidth); $(this).closest(".resizerbox").addClass("pausedvalue") }

    resizerboxheight = $(this).closest(".resizerbox").height();

    resizerboxwidth = $(this).closest(".resizerbox").width();
    resizerheight = $(this).height();
    resizerwidth = $(this).width();

    resizer_right_offset = parseInt(windwidth) - parseInt($(this).offset().left + $(this).outerWidth());
    resizer_left_offset = parseInt($(this).offset().left);
    resizer_top_offset = parseInt($(this).offset().top);
    resizer_bottom_offset = parseInt($(this).closest(".resizerbox").offset().top + $(this).closest(".resizerbox").height()) - parseInt($(this).offset().top + $(this).height() + 2);

}
);


$(document).on("touchmove", ".resizer_handerler", function (event) {
    var resizer_x = event.touches[0].clientX;
    var resizer_y = event.touches[0].clientY;
    var toplimit_resize = $(this).closest(".resizer").offset().top;
    var leftlimit_resize = $(this).closest(".resizer").offset().left;
    var rightlimit_resize = leftlimit_resize + $(this).closest(".resizer").width()
    var bottomlimit_resize = toplimit_resize + $(this).closest(".resizer").height();
    if (($(this).closest(".resizer").css("top").replace("px", "") >= 0) && parseInt($(this).closest(".resizer").css("top").replace("px", "")) + parseInt($(this).closest(".resizer").height()) <= $(this).closest(".resizerbox").height() && ($(this).closest(".resizer").css("left").replace("px", "") >= 0) && parseInt($(this).closest(".resizer").css("left").replace("px", "")) + parseInt($(this).closest(".resizer").width()) + 2 <= $(this).closest(".resizerbox").width()) {
        $(this).closest(".resizer").attr({ x_cord: $(this).closest(".resizer").offset().left, y_cord: resizer_y - toplimit_resizebox - (resizerheight / 2), widthselect: $(this).closest(".resizer").css("width").replace("px", ""), heightselect: $(this).closest(".resizer").css("height").replace("px", "") })
        var resizertop_varience = resizer_y - resizer_top_offset;
        if ($(this).hasClass("resizer_right")) {
            $(this).closest(".resizer").css({ "width": resizer_x - resizer_left_offset, "left": resizer_left_offset, "right": "unset" });
        }
        else if ($(this).hasClass("resizer_left")) {
            $(this).closest(".resizer").css({ "width": windwidth - resizer_x - resizer_right_offset, "right": resizer_right_offset, "left": "unset" });
        }
        else if ($(this).hasClass("resizer_bottom")) {
            $(this).closest(".resizer").css({ "height": resizer_y - toplimit_resizebox - (resizer_top_offset - toplimit_resizebox), "bottom": "unset", "top": resizer_top_offset - toplimit_resizebox });
        }
        else if ($(this).hasClass("resizer_top")) {
            $(this).closest(".resizer").css({ "height": resizerboxheight - (resizer_y - toplimit_resizebox + resizer_bottom_offset), "top": "unset", "bottom": resizer_bottom_offset });
        }
        else if ($(this).hasClass("resize_grid_frame")) {
            $(this).closest(".resizer").css({ "top": resizer_y - toplimit_resizebox - (resizerheight / 2), "left": resizer_x - (resizerwidth / 2) });
        }
    }
    else {
        if ($(this).closest(".resizer").css("top").replace("px", "") < 0) {
            $(this).closest(".resizer").css("top", "0px")
        }
        if (parseInt($(this).closest(".resizer").css("top").replace("px", "")) + parseInt($(this).closest(".resizer").height()) > $(this).closest(".resizerbox").height()) {
            var subsvalutop = parseInt($(this).closest(".resizer").css("top").replace("px", "")) + parseInt($(this).closest(".resizer").height()) - $(this).closest(".resizerbox").height()
            $(this).closest(".resizer").css("top", $(this).closest(".resizer").css("top").replace("px", "") - subsvalutop)
        }
        if ($(this).closest(".resizer").css("left").replace("px", "") < 0) {
            $(this).closest(".resizer").css("left", "0px")
        }
        if (parseFloat($(this).closest(".resizer").css("left").replace("px", "")) + parseFloat($(this).closest(".resizer").outerWidth()) > resizerboxwidth) {
            var subsvaluleft = parseInt($(this).closest(".resizer").css("left").replace("px", "")) + parseInt($(this).closest(".resizer").outerWidth()) - resizerboxwidth
            $(this).closest(".resizer").css("left", $(this).closest(".resizer").css("left").replace("px", "") - subsvaluleft)
        }
    }

});
$(document).on("touchend", ".resizer_handerler", function () {
    if ($(this).closest(".resizer").css("top").replace("px", "") < 0) {
        $(this).closest(".resizer").css("top", "0px")
    }
    if (parseInt($(this).closest(".resizer").css("top").replace("px", "")) + parseInt($(this).closest(".resizer").height()) > $(this).closest(".resizerbox").height()) {
        var subsvalutop = parseInt($(this).closest(".resizer").css("top").replace("px", "")) + parseInt($(this).closest(".resizer").height()) - $(this).closest(".resizerbox").height()
        $(this).closest(".resizer").css("top", $(this).closest(".resizer").css("top").replace("px", "") - subsvalutop)
    }
    if ($(this).closest(".resizer").css("left").replace("px", "") < 0) {
        $(this).closest(".resizer").css("left", "0px")
    }
    if (parseFloat($(this).closest(".resizer").css("left").replace("px", "")) + parseFloat($(this).closest(".resizer").outerWidth()) > resizerboxwidth) {
        var subsvaluleft = parseFloat($(this).closest(".resizer").css("left").replace("px", "")) + parseFloat($(this).closest(".resizer").outerWidth()) - resizerboxwidth
        $(this).closest(".resizer").css("left", $(this).closest(".resizer").css("left").replace("px", "") - subsvaluleft)
    }


});


//var playcount = 0;
//var durationact = 0;
//function countdown(number, element) {
//    //durationact = number;
//    $(".audio_sec").html(number);
//    if (number === 0) {
//        d.resolve();
//    } else {
//        number -= 1;
//        playcount += 1;
//        var perc = (playcount / durationact) * 100;
//        $(element).val(parseInt(perc).toFixed(0));
//        window.setTimeout(function () {
//            countdown(number, element);
//        }, 1000);
//    }
//    return d.promise();
//}

//function playSong(src, audioElement) {

//    audioElement.setAttribute('src', src);
//    audioElement.setAttribute('autoplay', 'autoplay');
//    audioElement.play();
//}

//var d = new $.Deferred();

//function audioplayback() {
//    $(".chatmessage .mychataudiobox").each(function () {
//        var audio = $(this).find("audio").get(0);
//        duration = audio.duration.toFixed(0);

//        if (duration >= 3600) {

//        }
//        else if (duration > 60) {


//        }
//        else {


//            $(this).find(".audio_count .audio_sec").text(duration);
//            $(this).find(".audio_count .audio_min").text("00");

//        }


//    });

//}


//function audiocountdown() {
//    $(".chatmessage .mychataudiobox").each(function () {
//        var seconds = $(this).find(".audio_count .audio_sec").text();
//        var minutes = $(this).find(".audio_count .audio_min").text();
//    })
//}


////var timeInSec = "661"; //even it can be string




//function audio_duration_timer() {

//    var audio_feature = $(".onplay").find("audio").get(0);
//    var track_duration = audio_feature.duration.toFixed(0);
//    var tracktime = audio_feature.currentTime.toFixed(0);
//    var currentTime_insec = track_duration - tracktime;


//    var secondsQ = parseInt(track_duration, 10);
//    var hoursQ = Math.floor(secondsQ / 3600);
//    var minutesQ = Math.floor((secondsQ - (hoursQ * 3600)) / 60);
//    secondsQ = secondsQ - (hoursQ * 3600) - (minutesQ * 60);

//    if (hoursQ < 10) { hoursQ = "0" + hoursQ; }
//    if (minutesQ < 10) { minutesQ = "0" + minutesQ; }
//    if (secondsQ < 10) { secondsQ = "0" + secondsQ; }

//    var durationTime = hoursQ + ':' + minutesQ + ':' + secondsQ;
//    var durationTime_min = minutesQ + ':' + secondsQ;

//    var seconds = parseInt(currentTime_insec, 10);
//    var hours = Math.floor(seconds / 3600);
//    var minutes = Math.floor((seconds - (hours * 3600)) / 60);
//    seconds = seconds - (hours * 3600) - (minutes * 60);

//    if (hours < 10) { hours = "0" + hours; }
//    if (minutes < 10) { minutes = "0" + minutes; }
//    if (seconds < 10) { seconds = "0" + seconds; }
//    var currentTime = hours + ':' + minutes + ':' + seconds;
//    var currentTime_min = minutes + ':' + seconds;


//    if (track_duration > 3600) {

//        currentTime_min = currentTime
//        durationTime_min = durationTime
//    }


//    var percente_audio_tarck = (tracktime / track_duration) * 100


//    if (currentTime_insec < 1) {
//        $(".onplay").find(".audio_count").text(durationTime_min)
//        $(".onplay").find(".play_stop_btn").removeClass("play_audio");
//        $(".onplay").find("input[type='range']").val("0");
//    }
//    else {
//        $(".onplay").find(".audio_count").text(currentTime_min)
//        $(".onplay").find("input[type='range']").val(percente_audio_tarck);

//    }



//}


//  });





var scale_xy_time;
function timeoutxy(xy) {
    $this = xy;
    scale_xy_time = setTimeout(function () { $this.closest(".scale_xy").addClass("scale_xy_active") }, 5000)
}

function scale_xy(scale_xy_active) {
    $this = scale_xy_active
    if ($this.closest(".scale_xy").hasClass("scale_xy_active")) {
        $this.closest(".scale_xy").removeClass("scale_xy_active");
        timeoutxy($this)
    }
    else {
        $this.closest(".scale_xy").addClass("scale_xy_active");
    }

}
function translate_xy_time_stop(stopbtn) {
    $this = stopbtn;
    clearTimeout(scale_xy_time);

}

$(document).on("click", ".scale_xy_btn", function () {
    scale_xy($(this))
});
$(document).on("touchstart", ".scale_xy_btn_stop", function () {
    translate_xy_time_stop($(this));
});
$(document).on("click", "[float_target]", function () {
    var floatid = $(this).attr("float_target")
    $("[float_target_id=" + floatid + "]").addClass("floatmodal");
});
$(document).on("click", ".floatmodal_expand", function () {
    $(this).closest(".floatmodal").removeClass("floatmodal")
    if ($(this).hasClass("scale_xy")) {
        translate_xy_time_stop($(this))
    }
});
var collpaseball;

$(document).on("click", ".float_ball>a", function () {
    $this = $(this)
    if ($(this).closest(".float_ball").hasClass("float_ball_collapse")) {
        $(this).closest(".float_ball").removeClass("float_ball_collapse");
        collpaseball = setTimeout(function () {
            if (!$this.closest(".float_ball").hasClass("float_ball_active")) {
                $this.closest(".float_ball").addClass("float_ball_collapse")
            }
        }, 2000)

    } else {
        if ($(this).closest(".float_ball").hasClass("float_ball_active")) {
            $(this).closest(".float_ball").removeClass("float_ball_active");

            $(this).closest(".float_ball").find(".float_ball_tgbtn").find(".material-icons").text("radio_button_unchecked");
            collpaseball = setTimeout(function () { $this.closest(".float_ball").addClass("float_ball_collapse") }, 2000)
        } else {
            $(this).closest(".float_ball").addClass("float_ball_active")
            $(this).closest(".float_ball").find(".float_ball_tgbtn").find(".material-icons").text("close");
        }
    }
});
//$(document).on("touchmove", ".float_ball_collapse", function () {
//   var ball_x = event.touches[0].clientX;
//   var ball_y = event.touches[0].clientY;
//   $(this).css({ "top": +ball_y, "left": +ball_x })
// })
$(document).on("touchstart", ".freemove", function (e) {
    e.preventDefault();

})
$(document).on("touchmove", ".freemove", function (e) {
    e.preventDefault();
    var freemove_x = event.touches[0].clientX;
    var freemove_y = event.touches[0].clientY;

    $(this).css({ "top": +freemove_y - $(this).height() + "px", "left": +freemove_x - $(this).width() + "px" })
})
$(document).on("click", ".elementshowbox_explore", function () {
    $(this).closest("[first_elementshowbox]").addClass("all_showbox");
    $(this).remove();

})

$(document).on("click", ".break_link_off", function () {
    $(this).closest("[break_link]").attr("break_link", "false");
    if ($(this).prev().is(":visible")) {
        $(this).hide();
    }
})

$(document).on("click", "[onclickmodal],[domclickmodal]", function () {
    var onclickmodal = ($(this).attr('domclickmodal') == undefined ? $(this).attr('onclickmodal') : $(this).attr('domclickmodal'))
    if (onclickmodal != undefined) {

        var x;
        if ($(this).closest(".domclickmodalbox").length != 0) {
            x = $(this).closest(".domclickmodalbox").find("#" + onclickmodal)
        } else {
            x = $("#" + onclickmodal)
        }
        basicModal(x);
        x.modal("open")
    } else {
        console.log("Modal not defined")
    }



})

$(document).on("click", "[dbclickmodal]", function (e) {
    $this = $(this)
    if (!mytapped) {
        mytapped = setTimeout(function () {
            mytapped = null
            if ($this.hasClass("cr_toggle")) {
                cr_toggle($this.find(".cr_input"));
            }
        }, 200);
    } else {
        clearTimeout(mytapped);
        mytapped = null
        var ondbclickmodal = $this.attr('dbclickmodal')
        $("#" + ondbclickmodal).modal('open')
    }
    e.preventDefault()
});
function drp_toggle_parentnext_ready() {
    $(".drp_toggle_parentnext").each(function () {
        if ($(this).parent().next().length < 1) {
            $(this).html('<i class="fa  fa-circle f12px"></i>')
            $(this).removeClass("drp_toggle_parentnext")
        }
        // else {  $(this).parent().next().hide();  }
    })
}
function treeul_ready() {
    $(".tree_ul").each(function () {
        if ($(this).children().children().length < 2) {
            $(this).find(".drp_toggle_parentnext").attr("style", "display:block;color:#d0d0d0!important");
            $(this).find(".drp_toggle_parentnext").html('<i class="fa  fa-caret-right f25px"></i>')


        }
    })
}

drp_toggle_parentnext_ready();
treeul_ready()
$(document).on("click", ".drp_toggle_parentnext", function () {
    if ($(this).parent().next().is(":visible")) {

        $(this).parent().parent().find(".drp_toggle_parentnext").each(function () {
            $(this).parent().next().slideUp();
            $(this).css({ "transform": "rotate(0deg)", "margin-top": "0px" })
        });
    }
    else {
        $(this).parent().next().slideDown();
        if (!$(this).parent().next().length < 1) {
            $(this).css({ "transform": "rotate(45deg)", "margin-top": "2px" })
        }
    }
})
$(document).on("click", ".textclear", function () {
    if ($(this).attr("onclear") != undefined && $(this).attr("onclear") != " ") {
        $("." + $(this).attr("onclear")).val(null);
        $("." + $(this).attr("onclear"))[0].dispatchEvent(new Event("keyup"));
        if ("." + $($(this).attr("onclear")).next().hasClass("active")) {
            $("." + $(this).attr("onclear")).next().removeClass("active");
        }


    } else {
        $(this).prev().val(null);
        $(this).prev()[0].dispatchEvent(new Event("keyup"))

    }

});
$(document).on("click", "[contentedit_true]", function () {
    var editnearclass = $(this).attr("contentedit_true")
    $("." + editnearclass).attr("contenteditable", "true");
});
$(document).on("click", "[contentedit_false]", function () {
    var editnearclass_false = $(this).attr("contentedit_false")
    $("." + editnearclass_false).attr("contenteditable", "false");
});
$(document).on("click", "[nearfocus_class]", function () {
    var stroenearclass = $(this).attr("nearfocus_class")
    $("." + stroenearclass).focus();
});


$(document).on("click", ".headersearchoption_on_btn", function () {
    if ($(".Emainheader").hasClass("headersearchoption_off")) {
        $(".Emainheader").removeClass("headersearchoption_off")
        $(".Emainheader").addClass("productsearchsection_on")
        $(".Emainheader").addClass("headersearchclick")
        $("body").addClass("overflow_hidden");
    }
    if ($(".Emainheader").hasClass("scrollchange_allow")) {

        $(".onscroll_headerchange_hide").show();
        $(".onscroll_headerchange_show").hide();
        $(".Emainheader").removeClass("headersearchoption_off")
        $(".onscroll_headerchange_attrhide").attr("style", "")
    }
});
$(document).on("focus", ".serchproduct_input", function () {
    $(this).closest("header").addClass("productsearchsection_on");

    $("body").addClass("overflow_hidden");
});
$(document).on("click", ".productsearchsection a:not(.Eoff_search)", function () {
    if ($(this).closest("header").hasClass("productsearchsection_on") && !$(this).closest("header").hasClass("headersearchclick")) {
        $(this).closest("header").removeClass("productsearchsection_on")
        $("body").removeClass("overflow_hidden");
    }
    else {
        $(this).closest("header").removeClass("headersearchclick")
        $(this).closest("header").addClass("headersearchoption_off")
        $(this).closest("header").removeClass("productsearchsection_on")
        $("body").removeClass("overflow_hidden");
    }

});

function onscroll_headerchange() {
    if ($(".scrollchange_allow").hasClass("scrollchange_allow")) {
        if ($(window).scrollTop() > 40) {

            if (!$(".Emainheader").hasClass("headersearchclick")) {

                $(".onscroll_headerchange_hide").hide();
                $(".onscroll_headerchange_show").show();
                setTimeout(function () { $(".Emainheader").addClass("headersearchoption_off"); }, 300);

                $(".onscroll_headerchange_attrhide").attr("style", "display:none!important")
            }


        }
        else {
            $(".onscroll_headerchange_hide").show();
            $(".onscroll_headerchange_show").hide();
            setTimeout(function () { $(".Emainheader").removeClass("headersearchoption_off"); }, 300);
            $(".onscroll_headerchange_attrhide").attr("style", "")
        }

    }



}



$(document).on("click", ".indecrement_box_btn", function () {
    $(this).hide();
    $(this).closest(".indecrement_box").find(".indecrement_control").fadeIn();

});


$(document).on("click", ".increment_btn", function () {
    var incval = $(this).closest(".indecrement_box").find(".screenment").text();
    if ($(this).attr("data-count") == undefined) {

        $(this).closest(".indecrement_box").find(".screenment").text(parseInt(incval) + 1)
    }
    else {
        var datacount = $(this).attr("data-count")
        if (datacount == incval) {
            $(this).closest(".indecrement_box").find(".screenment").text(parseInt(incval) + 0);
            $(this).removeClass("light-green-text");
            $(this).addClass("grey-text");
        }
        else {
            $(this).closest(".indecrement_box").find(".screenment").text(parseInt(incval) + 1);
            $(this).addClass("light-green-text");
            $(this).removeClass("grey-text");
        }

    }


});
$(document).on("click", ".decrement_btn", function () {
    var incval = $(this).closest(".indecrement_box").find(".screenment").text();
    if (incval > 1) {
        $(this).closest(".indecrement_box").find(".screenment").text(parseInt(incval) - 1)
        $(this).closest(".indecrement_box").find(".increment_btn").addClass("light-green-text");
        $(this).closest(".indecrement_box").find(".increment_btn").removeClass("grey-text");
    }
    else {
        if (!$(this).hasClass("off_moreback_indi")) {
            $(this).closest(".indecrement_box").find(".indecrement_control").hide();

            $(this).closest(".indecrement_box").find(".indecrement_box_btn").fadeIn();
        }
    }

});
//flybox
function flyingimg(flyercontainer, imgaddress) {

    $this = flyercontainer
    $img = imgaddress

    var random_flybox_number = "flybox_" + Math.random();
    var flybottom = Math.floor(Math.random() * 30) + 29
    var flyright = Math.floor(Math.random() * 5) + 4

    $($this).attr("flyerpicker", random_flybox_number)

        .append(' <div class="flybox" idclass="' + random_flybox_number + '" style="bottom:' + flybottom + '%;right:' + flyright + '%">' +
            '<div class="flexcontent">' +
            '<img src="' + $img + '" class="blast_flyboximg">' +
            '</div>');
    var uniboxid = $($this).attr("flyerpicker");
    var inhence_color = $($this).attr("inhence_color");
    setTimeout(function () {
        $('[idclass="' + uniboxid + '"').find(".inhence_color").addClass(inhence_color)
        $('[idclass="' + uniboxid + '"').addClass("blast_active");

    }, 400);
    setTimeout(function () {
        $('[idclass="' + uniboxid + '"').find(".blast_flyboximg").css({ "transform": "rotateY(360deg)" })
        $('[idclass="' + uniboxid + '"').find(".blast_flyboximg").attr("src", imgaddress);
    }, 1000);
    setTimeout(function () {
        $('[idclass="' + uniboxid + '"').addClass("blast_moves")

    }, 1100);
    setTimeout(function () {
        $('[idclass="' + uniboxid + '"').remove();

    }, 5500);


}

$(document).on("click", ".flybox_btn", function () {
    if ($(this).hasClass("withflipimg")) {
        var random_flybox_number = "flybox_" + Math.random();
        var flybottom = Math.floor(Math.random() * 30) + 29
        var flyright = Math.floor(Math.random() * 5) + 4

        $(this).attr("flyerpicker", random_flybox_number)
        $(this).append(' <div class="flybox" idclass="' + random_flybox_number + '" style="bottom:' + flybottom + '%;right:' + flyright + '%">' +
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
        var uniboxid = $(this).attr("flyerpicker");

        var flyflipimg = $(this).closest("[flybox_flipimg]").attr("flybox_flipimg");
        var flyimagsrc = $(this).find(".flyingme").attr("src");
        var inhence_color = $(this).attr("inhence_color");
        $('[idclass="' + uniboxid + '"').find(".blast_flyboximg").attr("src", flyflipimg);
        $this = $(this)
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

})
function GetAllLikeType() {
    var result = "";
    $.ajax({
        type: "GET",
        url: "/workplace/GetAllLikeType",
        async: false,
        success: function (response) {
            result = response;
        }
    });
    return result;
}
//emoji reaction 

function emojicreate(emojiarea) {
    $this = emojiarea
    var val = $this.closest(".MainFeed_Comments");
    console.log(val);
    var CommentFrom = "";
    if (val.length > 0) {
        CommentFrom = "MainFeed";
    }
    else {
        CommentFrom = "Comments";
    }


    if ($this.find(".emoji_rection_container").length < 1) {
        var tagName = $this[0].tagName;
        console.log(tagName);
        if (tagName != "INPUT") {
            $this = $this.find("input.reactioninput");
            tagName = $this[0].tagName;
            console.log(tagName);
        }
        var LikeTypes = GetAllLikeType();
        var CommentID = $this.attr("CommentID");
        var reactfrom = $this.attr("reactfrom");
        console.log(reactfrom);
        console.log(CommentID);
        var FeedID = $this.attr("FeedID");
        var ObjectID = $this.attr("ObjectID");
        if (ObjectID == undefined) {
            ObjectID = "0";
        }
        if (reactfrom == "Messages") {
            reactfrom = "reactfrom='" + reactfrom + "'";
        }
        else {
            reactfrom = "";
        }
        if ($(".G-reaction").length == 0) {
            $("body").append('<div class="G-reaction dropdown-content mwfc higher_zindex"><div class="emoji_rection_container"></div></div>');
        }
        $(".G-reaction").attr("id", "reactiomid" + FeedID);
        let Drpselector = $("#reactiomid" + FeedID + " .emoji_rection_container")
        Drpselector.html("");
        $.each(LikeTypes, function (i) {
            Drpselector.append('<a href="#!" class="emojiele"  icon="' + LikeTypes[i].FeedLikeIcon + '" ObjectID="' + ObjectID + '" FeedID="' + FeedID + '"  CommentID="' + CommentID + '" liketypeid="' + LikeTypes[i].FeedLikeTypeID + '" CommentFrom="' + CommentFrom + '" reaction_name="' + LikeTypes[i].FeedLikeDescription + '"  style="--emoji-order:' + i + '"><label>' + LikeTypes[i].FeedLikeDescription + '</label>  <img loading="lazy" class="reaction_img like_post_img like_live_comments" ' + reactfrom + '  src="' + LikeTypes[i].FeedLikeIcon + '"></a>');
        });

        //$this.append('<div class="emoji_rection_container">' +
        //                  '<span reaction_name="Like"><label>Like</label>  <img class="reaction_img"  src="../workplace_resfile/images/icons/emoji/like.png"></span>' +
        //                  '<span reaction_name="Love"><label>Love</label>  <img class="reaction_img"  src="../workplace_resfile/images/icons/emoji/love.png"></span>' +
        //                  '<span reaction_name="Care"><label>Love</label>  <img class="reaction_img"  src="../workplace_resfile/images/icons/emoji/care.png"></span>' +
        //                  '<span reaction_name="Haha"><label>Haha</label>  <img class="reaction_img"  src="../workplace_resfile/images/icons/emoji/haha.png"></span>' +
        //                  '<span reaction_name="Wow"><label>Wow</label>    <img class="reaction_img"  src="../workplace_resfile/images/icons/emoji/Wow.png"></span>' +
        //                  '<span reaction_name="Sad"><label>Sad</label>    <img class="reaction_img"  src="../workplace_resfile/images/icons/emoji/Sad.png"></span>' +
        //                  '<span reaction_name="Angry"><label>Angry</label><img class="reaction_img"  src="../workplace_resfile/images/icons/emoji/Angry.png"></span>' +
        //             '</div> ')
    }

    $this.closest("[reaction]").attr("href", "#reactiomid" + FeedID)
    MatDropdown($this.closest("[reaction]"));
}

$(document).on("change", ".reactioninput", function (event) {
    if ($(this).is(":checked")) {
        $(this).closest("[reaction]").attr("reaction", "Like");
    }
    else {
        $(this).closest("[reaction]").attr("reaction", "no_reaction");
    }

});

var onholdEmoji = true;

$(document).on("mouseover touchstart", "[reaction] .reactioninput:not('.onclick')", function (event) {
    $this = $(this);
    if (mob == true) {
        onholdEmoji = true;
        setTimeout(function () {
            if (onholdEmoji == true) {
                emojicreate($this);
                onholdEmoji = "active"
            }
        }, 1000)

    } else {
        emojicreate($this);

    }

});
$(document).on("click", "[reaction] .reactioninput.onclick", function (event) {
    emojicreate($(this));
});
$(document).on("mouseout touchend", "[reaction] .reactioninput", function (event) {
    if (mob == true) {
        if (onholdEmoji == "active") {
            setTimeout(function () { emojicreate($this); }, 100)

        } else {
            onholdEmoji = false;
        }
    }
});
$(document).on("mouseover touchstart", ".emoji_rection_container .emojiele", function () {
    $(".emoji_rection_container .emojiele").removeClass("active");
    $(this).addClass("active");
});
$(document).on("click", ".emoji_rection_container .emojiele", function () {
    var rection_name = $(this).attr("reaction_name");
    var recid = $(this).closest(".G-reaction").attr("id");
    $("[href='#" + recid + "']").attr("reaction", rection_name);
    $("[href='#" + recid + "']").find(".reactioninput").prop("checked", true);
    MatDropdown($("[href='#" + recid + "']"), 'destroy');
});

//carousel control transfer to other 
var caroclassname;
var curenttouch;
$(document).on("touchstart", "[carouselslidebtn]", function (event) {
    caroclassname = $(this).attr("carouselslidebtn");
    curenttouch = event.touches[0].clientX;
});
$(document).on("touchstart", ".carousel_childscroll", function (event) {
    $(this).closest(".carousel").addClass("carosuel_childscroll");
});
$(document).on("touchend", ".carousel_childscroll", function (event) {
    $(this).closest(".carousel").removeClass("carosuel_childscroll");
});
function copy() {
    $("[copy]").each(function () {
        oncreatecopy($(this), $(this).attr("copy"))
    });
}
function oncreatecopy(oncreatecopyele, noofcopy) {
    for (var i = 0; i < noofcopy; i++) {
        createcopy(oncreatecopyele)
    }
}
function createcopy(copyelement, pastebox) {
    if (pastebox != undefined) {
        pastebox.append(copyelement[0].outerHTML)
    } else {
        copyelement.after(copyelement[0].outerHTML)
    }
}

$(document).on("click", "[createElecopy]", function (event) {
    var elebyte = $("." + $(this).attr("createElecopy"));
    createcopy(elebyte, elebyte.closest("." + $(this).attr("createElecopy") + "_pastebox"));
});
function removelastchild(pareebtele) {
    pareebtele.children().last().remove();
}
$(document).on("click", "[removelastchild]", function (event) {
    removelastchild($("." + $(this).attr("removelastchild")));
});

$(document).on("touchmove", "[carouselslidebtn]", function (event) {
    var moveycaro = event.touches[0].clientX;
    var direction_find = curenttouch - moveycaro
    if (direction_find > 0) {
        //right
        $("." + caroclassname).carousel('next');
    } else if (direction_find < 0) {
        //left
        $("." + caroclassname).carousel('prev');
    }
});





function slideritem() {
    $(".slideritem.ActiveSlide").scroll(function () {
        let midPoint = parseFloat($(this).closest(".slideritembox").width()) / 2; //parseFloat($(this).closest(".slideritembox")[0].getBoundingClientRect().left) +
        let childern = $(this).children()
        childern.each(function () {
            let pos = $(this)[0].getBoundingClientRect().left
            if (pos < midPoint) {
                childern.removeClass("SliderItemActiveSlide")
                $(this).addClass("SliderItemActiveSlide");
                let slideno = $(this).closest(".slideritembox").find(".SliderItemActiveSlide").prevAll().length + 1
                $(this).closest(".slideritembox").find(".activeCount").text(slideno)
            }

        });


    })
}

var slider = function (sliderId) {
    if ($(window).width() > 768) {
        if (sliderId == undefined) {
            sliderId = $(".slideritem")
        }
        sliderId.each(function () {
            $(this).addClass("slideritem_controllerslider")
            $(this).append("<a  class='forward_slideritem  waves-effect waves-light control_slideritem material-icons'>chevron_right</a><a  class='waves-effect hide waves-light backward_slideritem control_slideritem material-icons'>chevron_left</a>")
        });
    }
}
slider();

var slidergeterwidth;
var slidergeter_tr_final;
var slidergeter_itemer;
var slidergapoer;
var slidergeterchild_length;
var slidergeter_tr_width;
function slidingvalue(slidercont) {
    $this = slidercont
    slidergeterwidth = $this.parent().outerWidth()
    slidergeterchild_length = $this.parent().children().not(".control_slideritem").length

    slidergeter_tr_width = $this.parent().children().outerWidth().toFixed();
    var slidergeter_tr_margin = parseInt($this.parent().children().css("margin-right")) + parseInt($this.parent().children().css("margin-left"))
    slidergeter_itemer = parseInt(slidergeter_tr_width) + parseInt(slidergeter_tr_margin)
    slidergapoer = parseInt(slidergeterwidth) % parseInt(slidergeter_itemer)
    slidergeter_tr_final = parseInt(slidergeter_itemer) + parseInt(slidergapoer)


    $this.parent().attr("setsilidevalue", slidergeter_tr_final);

    $this.parent().attr("setsilidevalue_still", slidergeter_tr_final);

}
function setsilidevalue_still_move(still_change) {
    $this = still_change
    var changervalue = $this.parent().attr("setsilidevalue");
    var totallength_value = parseInt(slidergeterchild_length) * parseInt(slidergeter_tr_width)
    var afterless_addingvalue = parseInt(totallength_value) - parseInt(slidergeter_tr_final) - parseInt(slidergeter_itemer)
    if (slidergeterwidth > changervalue) {
        $this.parent().attr("setsilidevalue_still", slidergeter_tr_final);
        if (changervalue == slidergapoer) {
            $this.parent().attr("setsilidevalue", slidergeter_tr_final)
        }
    }
    else {
        $this.parent().attr("setsilidevalue_still", slidergeter_itemer);

    }

    if (changervalue == 0) {
        $this.parent().find(".backward_slideritem").addClass("hide");
    }
    else {
        $this.parent().find(".backward_slideritem").removeClass("hide");
    }

    if (afterless_addingvalue < changervalue) {
        $this.parent().find(".forward_slideritem").addClass("hide");
    }
    else {
        $this.parent().find(".forward_slideritem").removeClass("hide");
    }
}

var waitforscroll;

$(document).on("mousedown", ".dragscroll:not(.dragStop)", function (event) {
    $this = $(this)
    setTimeout(function () {
        if (event.button == 0) {
            $this.addClass("dragon");
            $this.children().find('img').css("pointer-events", "none")
        }
    }, 10)
});
$(document).on("mouseup", ".dragscroll", function (event) {
    if (event.button == 0) {
        $(this).removeClass("dragon");
        $this.children().find('img').css("pointer-events", "");
    }
});
$(document).on("mousemove", ".dragscroll.dragon", function (event) {
    var x = event.clientX;
    var y = event.clientY;
    var elescr = x - $(this).offset().left;

    $(".dragscroll.dragon").scrollLeft(elescr)
    $(".test").text(x + "," + elescr);
})
$(document).on("mouseover  touchstart", ".dragStopTrigger", function () {
    if ($(this).closest(".dragscroll").length != 0) {
        $(this).closest(".dragscroll").addClass("dragStop")
    }
});
$(document).on("mousedown", ".dragStopTrigger", function () {
    if ($(this).closest(".dragStop").hasClass("dragStop")) {
        $(this).closest(".dragscroll").addClass("ondown")
    }
});
$(document).on("mouseleave   touchend", ".dragStopTrigger", function () {
    if ($(this).closest(".dragscroll").hasClass("dragStop") && !$(this).closest(".dragscroll").hasClass("ondown")) {
        $(this).closest(".dragscroll").removeClass("dragStop")
    }
});
$(document).on("mouseup", ".dragStopTrigger", function () {
    if ($(this).closest(".dragStop").hasClass("ondown")) {
        $(this).closest(".dragscroll").removeClass("ondown");
        $(this).closest(".dragscroll").removeClass("dragStop")
    }
});
$(document).on("click", ".forward_slideritem", function () {
    if (!$(this).hasClass("geted_refvalue")) {
        slidingvalue($(this));
    }
    $(this).addClass("geted_refvalue");

    var slidevalue = parseInt($(this).parent().attr("setsilidevalue")) + parseInt($(this).parent().attr("setsilidevalue_still"))
    $(this).parent().children().not(".control_slideritem").css({ "transform": "translateX(-" + slidevalue + "px)" });
    $(this).parent().attr("setsilidevalue", slidevalue)
    setsilidevalue_still_move($(this))
});
$(document).on("click", ".backward_slideritem", function () {

    var slidevalue = parseInt($(this).parent().attr("setsilidevalue")) - parseInt($(this).parent().attr("setsilidevalue_still"))
    $(this).parent().children().not(".control_slideritem").css({ "transform": "translateX(-" + slidevalue + "px)" });
    $(this).parent().attr("setsilidevalue", slidevalue)
    setsilidevalue_still_move($(this))
});
$(document).on("click", ".thermal_action_minimize", function () {
    $(this).closest(".thermal_window").removeClass("thermal_maximize")
    $(this).closest(".thermal_window").addClass("thermal_minimize")

});
$(document).on("click", ".thermal_minimize", function () {
    $(this).closest(".thermal_window").removeClass("thermal_minimize")
});
$(document).on("click", ".thermal_action_maximize ", function () {
    if ($(this).closest(".thermal_window").hasClass("thermal_maximize")) {
        $(this).closest(".thermal_window").removeClass("thermal_maximize");
        $(this).html('<i class="fa fa-expand"></i>')
    }
    else {
        $(this).closest(".thermal_window").addClass("thermal_maximize");
        $(this).html('<i class="fa fa-compress"></i>');
    }

});
$(document).on("click", "[click_carousel_next]", function () {
    var clickcarouselselect = $(this).attr("click_carousel_next");
    $("." + clickcarouselselect).find(".click_c_active").next().addClass("click_c_active")
    $("." + clickcarouselselect).find(".click_c_active").prev().removeClass("click_c_active")


});
$(document).on("click", "[click_carousel_prev]", function () {
    var clickcarouselselect = $(this).attr("click_carousel_prev");
    $("." + clickcarouselselect).find(".click_c_active").prev().addClass("click_c_active")
    $("." + clickcarouselselect).find(".click_c_active").next().removeClass("click_c_active")

});

var checkScrollSpeed = (function (settings) {
    settings = settings || {};

    var lastPos, newPos, timer, delta,
        delay = settings.delay || 50; // in "ms" (higher means lower fidelity )

    function clear() {
        lastPos = null;
        delta = 0;
    }

    clear();

    return function () {
        newPos = window.scrollY;
        if (lastPos != null) { // && newPos < maxScroll 
            delta = newPos - lastPos;
        }
        lastPos = newPos;
        clearTimeout(timer);
        timer = setTimeout(clear, delay);
        return delta;
    };
})();

// listen to "scroll" event
//var slider = document.getElementById('distance-slider');
//noUiSlider.create(slider, {
//    start: [2, 200],
//    connect: true,
//    step: 1,
//    orientation: 'horizontal', // 'horizontal' or 'vertical'
//    range: {
//        'min': 0,
//        'max': 200
//    },
//    format: wNumb({
//        decimals: 0
//    })
//});
//var slider = document.getElementById('age-slider');
//noUiSlider.create(slider, {
//    start: [18, 100],
//    connect: true,
//    step: 1,
//    orientation: 'horizontal', // 'horizontal' or 'vertical'
//    range: {
//        'min': 0,
//        'max': 100
//    },
//    format: wNumb({
//        decimals: 0
//    })
//});
var canvasself_data = []
var canvasself_ids = [];
function canself_datacollection(datacanvasid, datacan_dataurl, datacan_callback) {

    var canvasid = $("#" + datacanvasid)
    var canvasidobj = {
        id: canvasid,
    };

    canvasself_data.push(datacan_dataurl);
    canvasself_ids.push(canvasidobj)
    if (datacan_callback != undefined && datacan_callback != null) {
        var callbackfun = datacan_callback + "()";
        setTimeout(callbackfun, 100)
    }



}
function canvasselfbox(wheretocreate, canvasid, canvas_img, canvasimg_objectpos, width, height, fillcolor, canvasselfbox_callback, canvas_text, textx, texty, fontsize, textcolor, font_weight) {

    if (canvasid != null && canvasid != undefined) {
        if (wheretocreate != null && wheretocreate != undefined) {
            $(wheretocreate).append('<canvas id="' + canvasid + '" class="canvasselfbox"> </canvas>');
            var canvasselfbox_canvas = document.getElementById(canvasid);
            var canvasselfbox_ctx = canvasselfbox_canvas.getContext('2d');
            if (width == undefined && width == null) {
                width = 100;
            }
            if (height == undefined && height == null) {
                height = 100;
            }
            canvasselfbox_canvas.width = width;
            canvasselfbox_canvas.height = height;

            if (fillcolor != undefined && fillcolor != null) {
                canvasselfbox_ctx.fillStyle = fillcolor;
                canvasselfbox_ctx.fillRect(0, 0, width, height);
                var canvasselfbox_dataurl = canvasselfbox_ctx.getImageData(0, 0, width, height);
                canself_datacollection(canvasid, canvasselfbox_dataurl, canvasselfbox_callback)
            }
            if (canvas_img != undefined && canvas_img != null) {


                var canselfimg = new Image;
                canselfimg.crossOrigin = 'Anonymous';
                //canselfimg.crossOrigin = 'https://cors-anywhere.herokuapp.com/';
                canselfimg.src = canvas_img;

                canselfimg.onload = function () {
                    drawimgoncanvascenter(canvasselfbox_canvas, canvasselfbox_ctx, canselfimg, canvasimg_objectpos);
                    var canvasselfbox_dataurl = canvasselfbox_ctx.getImageData(0, 0, width, height);
                    canself_datacollection(canvasid, canvasselfbox_dataurl, canvasselfbox_callback)
                }
            }
            else if (canvas_text != undefined && canvas_text != null) {

                if (textcolor == undefined || textcolor == null) {
                    canvasselfbox_ctx.fillStyle = "#000";
                } else {
                    canvasselfbox_ctx.fillStyle = textcolor;
                }
                if (font_weight == undefined || font_weight != null) {
                    font_weight = "normal"
                }
                if (fontsize == undefined || fontsize == null) {
                    fontsize = "15"
                }

                canvasselfbox_ctx.font = font_weight + " " + fontsize + "px  Arial";
                if (textx == undefined || textx == null) {
                    textx = 0;
                }
                if (texty == undefined || texty == null) {
                    texty = width / 2;
                }
                canvasselfbox_ctx.fillText(canvas_text, textx, texty);

                var canvasselfbox_dataurl = canvasselfbox_ctx.getImageData(0, 0, width, height);
                canself_datacollection(canvasid, canvasselfbox_dataurl, canvasselfbox_callback)

            }

        }
        else { alert("which place you create imgaltbox please define") }
    }
    else {
        alert("Please set canvas id")
    }


}
function drawimgoncanvascenter(canvas, canvas_ctx, canvas_img, imgobject) {
    if (canvas != undefined && canvas != null) {
        if (canvas_ctx != undefined && canvas_ctx != null) {



            var imghRatio = canvas.width / canvas_img.width;
            var imgvRatio = canvas.height / canvas_img.height;
            var imgratio = Math.min(imghRatio, imgvRatio);
            var imgcenterShift_x = (canvas.width - canvas_img.width * imgratio) / 2;
            var imgcenterShift_y = (canvas.height - canvas_img.height * imgratio) / 2;


            if (imgobject == "fit") {
                canvas_ctx.drawImage(canvas_img, 0, 0, canvas_img.width, canvas_img.height, 0, 0, (canvas_img.width * imgratio) + canvas.width - (canvas_img.width * imgratio), (canvas_img.height * imgratio) + canvas.height - (canvas_img.height * imgratio));
                ///   canvas_ctx.drawImage(canvas_img, 0, 0);

            }
            else {
                canvas_ctx.drawImage(canvas_img, 0, 0, canvas_img.width, canvas_img.height, imgcenterShift_x, imgcenterShift_y, canvas_img.width * imgratio, canvas_img.height * imgratio);
            }
        }
        else {
            alert("canvas ctx  is undefined")
        }
    }
    else {
        alert("canvas Id is undefined")
    }
}
var color_fordraw = "#2196F3", color_typetext = "#2196F3", brushsize_fordraw = 3;
var dataurl, fileaddress, msgmediadraw_canvas, msgmediadraw_canvas, ctx, canvasimgwidth, canvasimgheight, modal_width, modal_height, centerShift_y, myeditimgtext, imgeditboard_screen_elementbox;
var fontfamily_editboardmsg = "Roboto";
var IsImageLoaded = false;

function showon_galleryimgscreenHTML(obj) {
    return '<a  class="waves-effect mr5px mwfc GrpvImgEditingSelect-trigger" caption="' + obj.caption + '"><img src="' + obj.url + '" height="50" width="50"  class="coversize galleryimgscreen vam"></a>'
}
var senddatacollector;
var GrpvImgEditing = async function (canvas_imgaddressArr, obj) {
    return EditImgDonePromise = new Promise(function (resolve, reject) {
        if (Array.isArray(canvas_imgaddressArr) == true) {
            if ($("body").find("#GrpvImgEditing").length == 0) {
                $("body").append(GetEleHtml({ type: 'GrpvImgEditing' }));
                basicModal($(".GrpvImgEditingBox").find(".modal"))

            }
            GrpvImgEditCanva(canvas_imgaddressArr, obj)
            $('#SendImages').on('click', () => {
                $("#GrpvImgEditing").modal('close');

                resolve({ sts: true, img: senddatacollector });
            });
        } else {
            var msg = "GrpvImgEditing : Send Img Array in the function"
            resolve({ sts: false, errormsg: msg })
            console.error(msg)
        }
    });

}
function GrpvImgEditCanva(canvas_imgaddressArr, obj) {
    obj = (obj == undefined) ? {} : obj
    obj.selectedIndex = (obj.selectedIndex == undefined) ? 0 : obj.selectedIndex
    let caption = (canvas_imgaddressArr[obj.selectedIndex].caption == "undefined") ? null : canvas_imgaddressArr[obj.selectedIndex].caption
    if (canvas_imgaddressArr.length > 1) {
        $(".delete_grpvEditImgGalleryimgscreen").removeClass("hide")
    } else {
        $(".delete_grpvEditImgGalleryimgscreen").addClass("hide")
    }
    $("#caption_grpvEditImgGalleryimgscreen").html(caption)
    $("#GrpvImgEditing").find(".showon_galleryimgscreen").html("");
    for (let i in canvas_imgaddressArr) {
        $("#GrpvImgEditing").find(".showon_galleryimgscreen").append(showon_galleryimgscreenHTML({ url: canvas_imgaddressArr[i].imgurl, caption: canvas_imgaddressArr[i].caption }));
    }
    $(".GrpvImgEditingSelect-trigger").eq(obj.selectedIndex).addClass("border3pxinherit GalleryImgActive")
    fileaddress = canvas_imgaddressArr[obj.selectedIndex].imgurl;
    imgeditboard_screen_elementbox = document.getElementsByClassName("imgeditboard_screen_elementbox")[0];
    msgmediadraw_canvas = document.getElementById('grpmsgmediaboard');
    ctx = msgmediadraw_canvas.getContext('2d');
    modal_width = $("#GrpvImgEditing").width();
    modal_height = $("#GrpvImgEditing").height();
    var img = new Image;
    img.src = fileaddress
    img.onload = function () {

        msgmediadraw_canvas.width = modal_width;
        msgmediadraw_canvas.height = modal_height;
        canvasimgwidth = img.width;
        canvasimgheight = img.height;
        var hRatio = msgmediadraw_canvas.width / img.width;
        var vRatio = msgmediadraw_canvas.height / img.height;
        var ratio = Math.min(hRatio, vRatio);
        var centerShift_x = (msgmediadraw_canvas.width - img.width * ratio) / 2;
        centerShift_y = (msgmediadraw_canvas.height - img.height * ratio) / 2;
        ctx.clearRect(0, 0, msgmediadraw_canvas.width, msgmediadraw_canvas.height);
        ctx.drawImage(img, 0, 0, img.width, img.height, centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);
        //var path = new Path2D('M 100,100 h 50 v 50 h 50');
        //ctx.stroke(path);
        IsImageLoaded = true;
        setInterval(function () { dataurl = msgmediadraw_canvas.toDataURL() }, 1000);
        genericimgdimension()

    };
    $("#grpmsgmediaboard").css("touch-action", "none")
    if (!$("#GrpvImgEditing").hasClass("open")) {
        $("#GrpvImgEditing").modal('open')
    }

    $(".hometabs>li>a").removeClass("active")
    senddatacollector = canvas_imgaddressArr

}
$(document).on("change", "#EditorExtraImagesSelection", function () {
    var name = [];
    var path = [];
    resizePhotos(this).then((response) => {
        for (var i = 0; i < $("#EditorExtraImagesSelection").get(0).files.length; ++i) {
            name.push($("#EditorExtraImagesSelection").get(0).files[i].name);
            path.push(URL.createObjectURL($("#EditorExtraImagesSelection").get(0).files[i]));
            $(".showon_galleryimgscreen").append(showon_galleryimgscreenHTML({ url: path[i] }));
        }
    });
});

$(document).on("click", ".GrpvImgEditingSelect-trigger", function () {
    let imgDataArr = []
    $(this).closest(".showon_galleryimgscreen").find(".GrpvImgEditingSelect-trigger").each(function () {
        imgDataArr.push({ imgurl: $(this).find("img").attr("src"), caption: $(this).attr("caption") })

    })
    let index = $(this).prevAll().length
    GrpvImgEditCanva(imgDataArr, { selectedIndex: index })

});
$(document).on("click", ".delete_grpvEditImgGalleryimgscreen", function () {
    let imgDataArr = []

    let prevele = $("#GrpvImgEditing").find(".showon_galleryimgscreen").find(".GrpvImgEditingSelect-trigger.GalleryImgActive").prevAll().length - 1
    let nextele = $("#GrpvImgEditing").find(".showon_galleryimgscreen").find(".GrpvImgEditingSelect-trigger.GalleryImgActive").prevAll().length
    let index = (prevele < 0) ? nextele : prevele
    $("#GrpvImgEditing").find(".showon_galleryimgscreen").find(".GrpvImgEditingSelect-trigger").each(function () {
        if (!$(this).hasClass("GalleryImgActive")) {
            imgDataArr.push({ imgurl: $(this).find("img").attr("src") })
        }
    })
    GrpvImgEditCanva(imgDataArr, { selectedIndex: index })

})
$(document).on("blur", "#caption_grpvEditImgGalleryimgscreen", function () {

    let captionHTMLString = $(this).html()
    let activeEle = $("#GrpvImgEditing").find(".showon_galleryimgscreen").find(".GrpvImgEditingSelect-trigger.GalleryImgActive")
    activeEle.attr("caption", captionHTMLString)
    let Index = activeEle.prevAll().length;
    let imgDataArr = [];
    $("#GrpvImgEditing").find(".showon_galleryimgscreen").find(".GrpvImgEditingSelect-trigger").each(function () {

        imgDataArr.push({ imgurl: $(this).find("img").attr("src"), caption: $(this).attr("caption") })

    })

    GrpvImgEditCanva(imgDataArr, { selectedIndex: Index })

})
function editboarddrawing(checkdraw_action) {
    $checkdraw_action_value = checkdraw_action

    const { x: imgedit_canvasX, y: imgedit_canvasY } = msgmediadraw_canvas.getBoundingClientRect()
    let prevMousePosition
    function addStroke({ pageX, pageY }) {
        const x = pageX - imgedit_canvasX
        const y = pageY - imgedit_canvasY

        draw["boring"](ctx, ...prevMousePosition, x, y)
        prevMousePosition = [x, y]
    }
    const draw = {
        boring(ctx, x0, y0, x1, y1) {
            if ($checkdraw_action_value == "editdraw_off") { drawMode_DISENGAGE() }
            else {
                ctx.strokeStyle = color_fordraw;
                ctx.lineWidth = brushsize_fordraw;
                ctx.beginPath()
                ctx.moveTo(x0, y0)
                ctx.lineTo(x1, y1)
                ctx.stroke()
                $(".reset_gallerysendpick_canvas ").removeClass("hide");
            }

        }
    }

    const [down, up, move, out] = (
        'onpointermove' in document.body ?
            ['pointerdown', 'pointerup', 'pointermove', 'pointerout'] :
            'ontouchmove' in document.body ?
                ['touchstart', 'touchend', 'touchmove', 'touchend'] :
                // else
                ['mousedown', 'mouseup', 'mousemove', 'mouseout']
    )

    imgeditboard_screen_elementbox.addEventListener(down, drawMode_ACTIVATE)
    function drawMode_ACTIVATE({ pageX, pageY }) {
        const x = pageX - imgedit_canvasX
        const y = pageY - imgedit_canvasY

        prevMousePosition = [x, y]

        imgeditboard_screen_elementbox.addEventListener(move, addStroke)

        window.addEventListener(up, drawMode_DISENGAGE)
        window.addEventListener(out, drawMode_DISENGAGE)

        imgeditboard_screen_elementbox.addEventListener(out, stopPropagation)
        document.body.addEventListener(out, stopPropagation)
    }
    function drawMode_DISENGAGE() {
        imgeditboard_screen_elementbox.removeEventListener(move, addStroke)

        document.removeEventListener(up, drawMode_DISENGAGE)
        document.removeEventListener(out, drawMode_DISENGAGE)

        imgeditboard_screen_elementbox.removeEventListener(out, stopPropagation)
        document.body.removeEventListener(out, stopPropagation)
    }
    function stopPropagation(e) {
        e.stopPropagation()
    }



}
function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    if (text != undefined) {
        var words = text.split(' ');
        var line = '';

        for (var n = 0; n < words.length; n++) {
            var testLine = line + words[n] + ' ';
            var metrics = ctx.measureText(testLine);
            var testWidth = metrics.width;
            if (testWidth > maxWidth && n > 0) {
                ctx.fillText(line, x, y);
                line = words[n] + ' ';
                y += lineHeight;
            }
            else {
                line = testLine;
            }
        }
        ctx.fillText(line, x, y);
    }

}
var typetextele_editboard_y, typetextele_editboard_x;
function typeon_msgcanvasborard() {

    ctx.font = "25px " + fontfamily_editboardmsg;
    ctx.fillStyle = color_typetext;
    // context.translate(newx, newy);
    //  ctx.rotate( Math.PI /2);
    ctx.textAlign = "center";
    var textonmsgvcanvasstring = myeditimgtext;
    var textstringwidth = ctx.measureText(textonmsgvcanvasstring).width;
    //  ctx.fillText(textonmsgvcanvasstring, (msgmediadraw_canvas.width / 2) - (textstringwidth / 2), msgmediadraw_canvas.height / 2);
    wrapText(ctx, textonmsgvcanvasstring, typetextele_editboard_x, typetextele_editboard_y, msgmediadraw_canvas.width, 26);
    $(".reset_gallerysendpick_canvas").removeClass("hide");
    $(".imgeditboard_screen_elementbox").html("");

}


//typetext_gallerysendpick_canvas
$(document).on("click", ".typetext_gallerysendpick_canvas .color_line_display", function () {
    fontfamily_editboardmsg = $(this).find(".fontfamily_toggle").css("font-family");
    $(this).attr("font-family", fontfamily_editboardmsg)
    $(".msgtypetext_grpmsgmediaboard").attr("style", "color :" + color_typetext + "!important;font-family:" + fontfamily_editboardmsg + "!important;");
    M.textareaAutoResize($('.msgtypetext_grpmsgmediaboard'));
});
$(document).on("click", ".typetext_gallerysendpick_canvas .colorline>.color_picker", function () {
    color_typetext = $(this).css("background-color");
    $(".typetext_gallerysendpick_canvas").each(function () {
        $(this).find(".color_line_display").attr("style", "background-color :" + color_typetext + "!important");
    })
    $(".msgtypetext_grpmsgmediaboard").attr("style", "color :" + color_typetext + "!important;font-family:" + $('#textofmsgedit_canvas .typetext_gallerysendpick_canvas .color_line_display').attr('font-family') + "!important;");

    M.textareaAutoResize($('.msgtypetext_grpmsgmediaboard'));
});
$(document).on("click", ".typetext_gallerysendpick_canvas input", function () {
    $("#textofmsgedit_canvas").modal("open");
    $(".msgtypetext_grpmsgmediaboard").focus();
    $(".msgtypetext_grpmsgmediaboard").val("");
});
$(document).on("click", ".textofmsgedit_canvas_close", function () {
    myeditimgtext = $(".msgtypetext_grpmsgmediaboard").val();
    $(".imgeditboard_screen_elementbox").append('<span class="editboard_ele typetextele_editboard" style="font-family:' + fontfamily_editboardmsg + ';font-size:25px;color:' + color_typetext + ';">' + myeditimgtext + '</span>')
    $("#textofmsgedit_canvas").modal("close");
})
//function getExtension(filename) {
//    var parts = filename.split('.');
//    return parts[parts.length - 1];
//}
//function isImage(filename) {
//    var ext = getExtension(filename);
//    switch (ext.toLowerCase()) {
//            case 'jpg':
//            case 'gif':
//            case 'bmp':
//            case 'png':
//            //etc
//            return true;
//    }
//    return false;
//}

//function isVideo(filename) {
//    var ext = getExtension(filename);
//    switch (ext.toLowerCase()) {
//        case 'm4v':
//        case 'avi':
//        case 'mpg':
//        case 'mp4':
//            // etc
//            return true;
//    }
//    return false;
//}


//$(document).on("change", "#SendImagesToUser", function (ev) {
//    var imgaddresscanvas = URL.createObjectURL(event.target.files[0]);
//    draimgbig(imgaddresscanvas);


//});
$(document).on("click", "#EditImgBrush", function () {

    color_fordraw = $(".psvalue_color").val();
    brushsize_fordraw = $(".psvalue_size").val();
    $(".grpvmsg_pen .selectedcolor").removeClass("blue")
    $(".grpvmsg_pen .selectedcolor").css("background", $(".psvalue_color").val());
});
$(document).on("change", ".grpvmsg_pen input", function () {
    if ($(this).is(":checked")) {
        editboarddrawing();
    }
    else {
        editboarddrawing("editdraw_off");
    }
});
$(document).on("click", ".reset_gallerysendpick_canvas", function () {
    ctx.clearRect(0, 0, msgmediadraw_canvas.width, msgmediadraw_canvas.height);
    var orgsrc = $(".showon_galleryimgscreen>img.active").attr("org_src")
    draimgbig(orgsrc);
    $(".showon_galleryimgscreen>img.active").attr("src", orgsrc);
    $(".reset_gallerysendpick_canvas").addClass("hide");
});


var imageData, msgmediadraw_canvas_for;
function genericimgdimension() {
    var sufficpoint_forrender = centerShift_y * 2
    var sufficpoint_height = modal_height - sufficpoint_forrender;
    $("#grpmsgmediaboard2").attr({ width: modal_width, height: sufficpoint_height });
    $(".imgeditboard_screen_elementbox").css({ "width": modal_width, "height": sufficpoint_height });
}

function formsg() {
    msgmediadraw_canvas_for = document.getElementById('grpmsgmediaboard2');
    ctx_for = msgmediadraw_canvas_for.getContext('2d');
    ctx_for.putImageData(imageData, 0, 0);
    if (canvasself_data.length != undefined) {
        for (var i = 0; i < canvasself_data.length; i++) {
            var qx = $(canvasself_ids[i].id)[0].getBoundingClientRect().left
            var qy = $(canvasself_ids[i].id)[0].getBoundingClientRect().top
            ctx_for.putImageData(canvasself_data[i], qx, qy);
        }
    }
    dataurl = msgmediadraw_canvas_for.toDataURL()
}
function getimagefromcan() {
    imageData = ctx.getImageData(0, centerShift_y, msgmediadraw_canvas.width, msgmediadraw_canvas.height);

    formsg()

    $(".showon_galleryimgscreen img.active").attr("src", dataurl);

}

$(document).on("touchend", ".imgeditboard_screen_elementbox", function () {
    getimagefromcan()
});
$(document).on("click", ".showon_galleryimgscreen>img", function () {
    $(".showon_galleryimgscreen>img").removeClass("active");
    $(this).addClass("active");
    draimgbig($(this).attr("src"));
});
$(document).on("touchstart", ".editboard_ele", function () {
    $(this).css("width", $(this).width())
    $(this).addClass("editboard_ele_active")
});
$(document).on("touchmove", ".editboard_ele.editboard_ele_active", function (event) {
    var editboard_ele_x = event.touches[0].clientX;
    var editboard_ele_y = event.touches[0].clientY;
    $(this).css({ "top": editboard_ele_y, "left": editboard_ele_x });
});
$(document).on("touchend", ".editboard_ele.editboard_ele_active", function () {
    typetextele_editboard_x = parseInt($(this).css("left").replace("px", "")) + parseInt(($(this).innerWidth() / 2) + 5);
    var flexpoint_ofsmgele = parseInt($(this).outerHeight() / 26) + 0.1
    typetextele_editboard_y = parseInt($(this).css("top").replace("px", "")) + parseInt($(this).outerHeight() / flexpoint_ofsmgele);
    $(this).removeClass("editboard_ele_active")

});
$(document).on("click", "#SendImages", function () {
    typeon_msgcanvasborard();
    getimagefromcan()

});
$(document).on("click", ".chatimgcamera", function () {
    if ($(this).hasClass("capture_camera")) {
        var camera_data = $("#grapevine_camera").attr("capture_data")
        if ($("#grapevine_camera").attr("camera_access_verify") == "chatimgcamera") {
            draimgbig(camera_data);
            $("#gallerysendpick").modal('open');
            $("#gallerysendpick .showon_galleryimgscreen").html("");
            $("#gallerysendpick .showon_galleryimgscreen").append('<img src="' + camera_data + '" org_src="' + camera_data + '" class="galleryimgscreen waves-effect active">')
        }

    }
    else if ($(this).hasClass("recorded_camera")) {
        //alert("video");
    }

});
////cropimg_gallerysendpick_canvas

$(document).on("click", ".cropimg_gallerysendpick_canvas", function () {
    $("#cropimg_editimgboard").attr("cropresult", "");
    $("#cropimg_editimgboard").attr("cropimgpath", $(".galleryimgscreen.active").attr("src"));
    $("#cropimg_editimgboard").addClass("cropforimgedit");
});
function durationcutterreturnfunction(returnfunctionofclicpaudio) {

    if (returnfunctionofclicpaudio == "goingtopreviewscreen") {
        goingtopreviewscreen();
    }

}
$(document).on("click", "[durationcutterreturnfunction]", function () {
    $("#selectaudio_duration").attr("returnfunctionname", $(this).attr("durationcutterreturnfunction"))


});
function Gcutter() {
    $(".g-rangeboxS_action").scroll(function () {

        $(this).find("")
        if ($(this).scrollLeft() > $(this).attr("maxpoint")) {
            $(this).scrollLeft($(this).attr("maxpoint"));
        }
        var addtime = $(this).closest(".grpv_cutter").find(".g_cutter_thumb").attr("sub_after_hold");
        var sc_value = $(this).scrollLeft();
        var secondTine = parseFloat(sc_value) + parseFloat(addtime);
        $(this).closest(".grpv_cutter").find(".g_cutter_thumb").attr("sub_before", secondsToHms(sc_value))
        $(this).closest(".grpv_cutter").find(".g_cutter_thumb").attr("sub_after", secondsToHms(secondTine))
        $(this).attr("rangestartpoint", $(this).scrollLeft());
        $(this).attr("rangegappluspoint", $(this).scrollLeft() + parseFloat($(this).closest(".grpv_cutter").find(".g_cutter_thumb ").attr("sub_after_hold")));
    });
}
function getactivepoints(rangeboxname) {
    $this = rangeboxname
    var lineleftvalue = $this.find(".g_cutter_thumb_timeline").offset().left + $this.find(".g_cutter_thumb_timeline").width();
    $this.find(".g_cutter_range:not(.active)").each(function () {
        if ($(this).offset().left + 1 < lineleftvalue && $(this).offset().left + 1 > $this.find(".g_cutter_thumb_timeline").offset().left) {
            $(this).addClass("cutpoint_active");
        }
    });
}
function getactivepoints_reset(rangeboxname_reset) {
    $this = rangeboxname_reset;
    $this.find(".g_cutter_range.cutpoint_active").each(function () { $(this).removeClass("cutpoint_active"); });
}
function generarteslinepoint(duarationOfsong, mycuuterrangebox) {
    $mycubox = mycuuterrangebox;
    $dura_cutter = duarationOfsong.toFixed() - parseFloat($mycubox.find(".g_cutter_thumb").attr("sub_after_hold"));
    $mycubox.find(".g-rangeboxS_action").attr({ "rangestartpoint": "0", "rangegappluspoint": 0 + parseFloat($mycubox.find('.g_cutter_thumb').attr('sub_after_hold')), "maxpoint": $dura_cutter });

    var cutterscrollid = $mycubox.find(".g-rangeboxS_action").attr("id")
    var appendpointinterval = setInterval(function () {
        var myscrollfullwidth = document.getElementById(cutterscrollid).scrollWidth - $(window).width();
        if (myscrollfullwidth > $dura_cutter) { clearInterval(appendpointinterval) }
        else {
            $mycubox.find(".myrangepoints").append('<div class="g_cutter_range"></div>');

        }
    }, 1);

}
var Cutterprogresspoint;
function lineprogressofcutter(getthidofline, returnfunction) {
    $this = getthidofline;
    var widthofthumb = $this.find(".g_cutter_thumb ").width();
    Cutterprogresspoint = widthofthumb / $this.find("[sub_after_hold]").attr("sub_after_hold");
    var rangerwidth = $this.find(".g_cutter_thumb_timeline").width();
    if (rangerwidth <= widthofthumb) {
        $this.find(".g_cutter_thumb_timeline").css("width", rangerwidth + Cutterprogresspoint + "px");
    }
    else {
        $this.find(".g_cutter_thumb_timeline").css("width", "0px")
        return returnfunction();
    }

}

var audiocuuterInterval;
function audioclip_refreshvalue() {

    if ($("body").hasClass("duartionpalyer_active")) {
        if ($("body").hasClass("audioselfpaly_active")) {
            if (!$("body").hasClass("audiSelfInLoading")) {
                lineprogressofcutter($(".audioselect_clip"), offaudioClip)
                getactivepoints($(".audioselect_clip"));
            }
        }
        else {

            offaudioClip()
            // audiocutterstart(getplaystartpoint);
        }
    }
    else { duarationclipclose(); }

}
function claerAudiocuuterInterval() {
    clearInterval(audiocuuterInterval);
}
function audiocutterstart(myaudioplaytime) {

    var getmiusic = $(".audioselect_clip").find("[audio_reciever_self]");
    playAudiosself(getmiusic, myaudioplaytime);
    var waitforduration = setInterval(function () {
        if ($(".audio_self_player").get(0).duration > 0) {
            clearInterval(waitforduration)
            if (!$(".audioselect_clip").hasClass("FisrtInteractionDone")) {
                $(".audio_self_player").get(0).loop = true;
                generarteslinepoint($(".audio_self_player").get(0).duration, $(".audioselect_clip"));
                $(".audioselect_clip").addClass("FisrtInteractionDone")
            }
            audiocuuterInterval = setInterval(function () { audioclip_refreshvalue() }, 1000);

        }
    }, 200)

}
function duarationclipclose() {

    $(".audioselect_clip").find(".myrangepoints").html("");
    resetaudioclip();
}
function resetaudioclip() {
    claerAudiocuuterInterval();
    $("body").removeClass("audioselfpaly_active");

    getactivepoints_reset($(".audioselect_clip"))
    $(".audioselect_clip").find(".g_cutter_thumb_timeline").css("width", "0px");

}
function offaudioClip() {
    resetaudioclip()
    audiocutterstart($("#selectaudio_duration").attr("rangestartpoint"));

}


$.fn.scrollEnd = function (callback, timeout) {
    $(this).scroll(function () {
        var $this = $(this);
        if ($this.data('scrollTimeout')) {
            clearTimeout($this.data('scrollTimeout'));
        }
        $this.data('scrollTimeout', setTimeout(callback, timeout));
    });
};
$("#getaudoduration").scroll(function (rf) {
    rf.preventDefault();

    if (!$(this).hasClass("waitforplayaudio")) {
        $(this).addClass("waitforplayaudio");
        $("body").removeClass("audioselfpaly_active");
    }

})
$("#getaudoduration").scrollEnd(function () {
    $("#getaudoduration").removeClass("waitforplayaudio");
    audiocutterstart($("#getaudoduration").attr("rangestartpoint"));

}, 1000);

function audiocutterclose() {
    $("#selectaudio_duration").attr({ "audiofistclippoint": $("#getaudoduration").attr("rangestartpoint"), "audiocliptrack": $(".audioselect_clip [audio_reciever_self]").attr('audio_reciever_self'), "audioclipcover": $(".audioselect_clip .selectaudioclipcover").attr('src'), "audioclipname": $(".audioselect_clip .selectaudioclipname").text() });


    $("#selectaudio_duration").attr("fistaudioclippoint",)
    $("body").removeClass("duartionpalyer_active"); $(".audioselect_clip").removeClass("FisrtInteractionDone"); $(".audio_self_player").get(0).loop = false;
    setTimeout(function () {
        claerAudiocuuterInterval();
        var durofunction = $("#selectaudio_duration").attr("returnfunctionname");
        durationcutterreturnfunction(durofunction);
    }, 1000);

}



var domwidthforntwopoint, leftspacepoint;

$(document).on("touchstart", ".Rangepoint_Start , .Rangepoint_End ", function (eb) {


    domwidthforntwopoint = $(this).closest(".twopoint_rangeslider").width();
    leftspacepoint = $(this).closest(".twopoint_rangeslider").offset().left;
    eb.preventDefault();
});


$(document).on("touchmove", ".Rangepoint_Start", function (eb) {
    var xrangepoints = event.touches[0].clientX;
    var getfixSatrtpoint = xrangepoints - leftspacepoint;
    var validSartpoint = calc_p(getfixSatrtpoint, domwidthforntwopoint)
    if (validSartpoint >= 0) {
        $(this).closest(".rangetimecontrols").css("margin-left", validSartpoint + "%")
        $(this).closest(".rangetimecontrols").attr("rangestart", validSartpoint)
    }

    eb.preventDefault();
});

$(document).on("touchmove", ".Rangepoint_End", function (eb) {

    var xrangepoints = event.touches[0].clientX;
    var getfixEndpoint = domwidthforntwopoint + leftspacepoint - xrangepoints;
    var validEndpoint = calc_p(getfixEndpoint, domwidthforntwopoint);
    if (validEndpoint >= 0 && !$(this).hasClass("rangelimitover")) {
        if ($(this).closest(".rangetimecontrols").hasClass("overlimitactive")) {
            $(this).closest(".rangetimecontrols").removeAttr("rangevndovervalidation");
            $(this).closest(".rangetimecontrols").removeClass("overlimitactive")
        }

        $(this).closest(".rangetimecontrols").css("margin-right", validEndpoint + "%")
        $(this).closest(".rangetimecontrols").attr("rangeEnd", 100 - validEndpoint)
    } else {
        $(this).closest(".rangetimecontrols").addClass("overlimitactive")
        $(this).closest(".rangetimecontrols").attr("rangevndovervalidation", 100 - validEndpoint)
    }


    eb.preventDefault();
});

//function section
var intervalforads;
function grapevineadsStop() {
    clearInterval(intervalforads)

}
function grapevineads(adsid, adsclosetime, adsimg) {
    var timeforads = 0;
    timeforads = adsclosetime;
    if (adsid != undefined) {
        $("#" + adsid).find(".adsclosetime").text("");
        $("#" + adsid).fadeIn();
    }
    if (adsimg != undefined) {
        $("#" + adsid).find(".adsposter").attr("src", adsimg);
    }
    if (adsclosetime != undefined) {
        intervalforads = setInterval(function () {
            if (timeforads > 0) {
                timeforads--;
                $("#" + adsid).find(".adsclosetime").text(secondsToHms(timeforads));
            } else {
                $("#" + adsid).fadeOut();
                grapevineadsStop()
            }
        }, 1000);
    }
}


function storyscreencontainer() {
    $("#grapevinestoryslider  .carousel-item").find(".screen-level").find("[video_reciever_self] video").remove();
    stopSelfaudio()
    if ($("#grapevinestoryslider  .carousel-item.active").find(".screen-level.screenbox-active").find("[audio_reciever_self]").length != 0) {

        playAudiosself($("#grapevinestoryslider  .carousel-item.active").find(".screen-level.screenbox-active").find("[audio_reciever_self]"), 0);

    }
    if ($("#grapevinestoryslider  .carousel-item.active").find(".screen-level.screenbox-active").find("[video_reciever_self]").length != 0) {

        videoSelfplay($("#grapevinestoryslider  .carousel-item.active").find(".screen-level.screenbox-active").find("[video_reciever_self]"), 0);
    }

}

function storysongscreen(coverphoto, text, subtext) {
    $(".msggalleryedit_screen").append('<div class="d-flex alignv audiostorysongscreen freemove"><div class="songpicforstory"></div><div class="fg1 relative songforstorybg"><div class="absolute topleft0px  d-flex flex_col songforstorytext"></div></div></div>')

    if (coverphoto == undefined || coverphoto == "" || coverphoto == " " || typeof coverphoto != "string") {
        coverphoto = "../workplace_resfile/images/icons/musicdiskicon.png"
    }
    if (text == "" || text == undefined || text == " ") {
        text = "My Song"
    }
    if (subtext == "" || subtext == undefined || subtext == " ") {
        subtext = "Unknown"
    }
    canvasselfbox(".songpicforstory", "audiophotoscreenforstory", coverphoto, "fit", 40, 40, null, "audioscreenforstory_callback");
    canvasselfbox(".songforstorybg", "audiobgtextscreenforstory", null, null, 160, 40, "#ffffff", "audioscreenforstory_callback");
    canvasselfbox(".songforstorytext", "audiotextscreenforstory", null, null, 150, 25, "#ffffff", "audioscreenforstory_callback", text, 5, 20, 20, "#000", 800);
    canvasselfbox(".songforstorytext", "audiosubtextscreenforstory", null, null, 150, 15, "#ffffff", "audioscreenforstory_callback", subtext, 5, 10, 12, "#7a7676");
}

function ontoplefcenter(topleft_el, ele_position) {
    topleft_el.css({ "position": ele_position, "top": "calc(50% - " + topleft_el.height() / 2 + "px)", "left": "calc(50% - " + topleft_el.width() / 2 + "px)" });
}

function audioscreenforstory_callback() {
    ontoplefcenter($(".audiostorysongscreen"), "absolute")
    $(".audiostorysongscreen .canvasselfbox ").addClass("vam");
}
function storymood(imgaddress, imgtext) {
    $(".msggalleryedit_screen").append('<div class="audiostorymoodscreen relative freemove padding10px"><div class="relative z1"><div class="moodimgforstory"></div><div class="moodtextforstory"></div></div><div class="moodbgstory absolute topleft0px wh100"></div></div>')
    canvasselfbox(".moodbgstory", "moodbgscreenforstory", null, null, $(window).width() / 2 + 20, $(window).width() / 3 + 20 + 30, "#ffffff", "moodforstory_callback");
    canvasselfbox(".moodimgforstory", "moodphotoscreenforstory", imgaddress, "fit", $(window).width() / 2, $(window).width() / 3, null, "moodforstory_callback");

    canvasselfbox(".moodtextforstory", "moodtextcreenforstory", null, null, $(window).width() / 2, 30, "#ffffff", "moodforstory_callback", imgtext, 5, 25, 20, "#000", 800);
}
function moodforstory_callback() {
    ontoplefcenter($(".audiostorymoodscreen"), "absolute")
    $(".audiostorymoodscreen .canvasselfbox ").addClass("vam");
}
//$(document).on("click", ".kl", function () {
//    storymood("../workplace_resfile/images/coverphoto.png","Popular");
//    draimgbig("../workplace_resfile/images/grdbck.png");
//})

$(document).on("click", ".audiostorysongscreen", function () {
    getimagefromcan()
});
$(document).on("click", ".grpevinestorypoll", function () {
    var pollcontainer = $("#pollcontainer").html();
    var path = "../workplace_resfile/images/occlebg.png";
    draimgbig(path);
    $(".showon_galleryimgscreen").html("");
    $(".showon_galleryimgscreen").append("<img src='" + path + "' org_src='" + path + "' class='galleryimgscreen waves-effect'>");
    $(".showon_galleryimgscreen > img:first-child").addClass("active");
    $("#gallerysendpick").modal("open");
    $("#SendImages").attr("UploadTo", "StoryWithPoll");
    if ($(".grpvPollbox").length != 0) {
        $(".grpvPollbox").remove();
    }
    $(".msggalleryedit_screen").append('<div class="grpvStoryPollbox mc_remove freemove"><div class="pointer_none center-align grpvPollContent">' + pollcontainer + '</div></div>');
    $(".grpvStoryPollbox .poll_placeholder").remove();
    $(".grpvStoryPollbox .mop_onfocus").removeClass("mop_onfocus");
    if ($(".grpvStoryPollbox .grpv_polloption2").html() == "") {
        $(".grpvStoryPollbox .grpv_polloption2").text("NO")
    }
    if ($(".grpvStoryPollbox .grpv_polloption1").html() == "") {
        $(".grpvStoryPollbox .grpv_polloption1").text("YES")
    }
    if ($("#pollcontainer").find(".off_switch").is(":visible")) {
        $(".grpvStoryPollbox").find(".off_switch").removeClass("off_switch");
        if ($("grpvStoryPollbox .grpv_polloption3").html() == "") {
            $("grpvStoryPollbox .grpv_polloption3").text("All")
        }
        if ($(".grpvStoryPollbox .grpv_polloption4").html() == "") {
            $(".grpvStoryPollbox .grpv_polloption4").text("NONE")
        }

    } else {
        $(".grpvStoryPollbox").find(".off_switch").remove();
    }
    ontoplefcenter($(".grpvStoryPollbox"), "absolute");
    setTimeout(function () {
        var lrpos = $(".grpvStoryPollbox")[0].getBoundingClientRect()
        $(".grpvStoryPollbox").css({ "top": lrpos.top + "px", "left": lrpos.left + "px" });
    }, 1000);

});
$(document).on("change", ".fileuploadbtn input[type='file']:not(.default)", function () {
    var fileuploadaddress = URL.createObjectURL(event.target.files[0]);

    if ($(this).closest(".fileuploadbtn").find(".fileuploadimg").length != 0) {
        $(this).closest(".fileuploadbtn").find(".fileuploadimg").attr("src", fileuploadaddress)
    }
    debugger
    if ($(this).attr("imgsetonele")) {
        $($(this).attr("imgsetonele")).attr("src", fileuploadaddress)
    }
    if ($(this).closest(".fileuploadbtn").find(".fileuploadaudio").length != 0) {
        $(this).closest(".fileuploadbtn").find(".fileuploadaudio").attr("audio_reciever_self", fileuploadaddress)
    }
    if ($(this).closest(".fileuploadbtn").find(".fileuploadvideo").length != 0) {
        $(this).closest(".fileuploadbtn").find(".fileuploadvideo").attr("SelectedVideoUrl", event.target.value);
    }
    if ($(this).closest(".fileuploadbtn").find(".fileuploadimgName").length != 0) {
        $(this).closest(".fileuploadbtn").find(".fileuploadimgName").text(event.target.files[0].name)
    }
    if ($(this).closest(".fileuploadbtn").find(".fu_active").length != 0) {
        $(this).closest(".fileuploadbtn").find(".fu_active").show();
    }
    if ($(this).closest(".fileuploadbtn").find(".fu_default").length != 0) {
        $(this).closest(".fileuploadbtn").find(".fu_default").hide();
    }

});

$(document).on("click", "[pstools]", function () {
    pstools($(this).attr("pstools"), $(this).attr("pstoolsheader"), $(this).attr("pstoolsname"), $(this).attr("pssizevalue"), $(this).attr("pssizemin"), $(this).attr("pssizemax"))
});

function pstools(pseleaction, psheader, psname, psszievalue, pssizemin, pssziemax) {
    $("#pstools").modal("open");
    $(".pstoolsheader").text(psheader);
    $(".pstoolsname").text(psname);
    $(".psvalue_size").attr({ "value": psszievalue, "min": pssizemin, "max": pssziemax });

    $(".pstoolactionbtn").attr("id", pseleaction);
}

var statustoast = function (msg, msgicon, toasttime) {
    if ($("#loadingtoast").length == 0) {
        let StatusModalodalhtml = '<div class="modal bottom-sheet mxhight100 center-align bgnone z-depth-2  wh100 shadow_none" id="loadingtoast">' +
            '<div class="d-flex-inline flex_col left-align wh100" >' +
            '<div class="fg1"></div>' +
            '<div class="modal-content">' +
            '<div class="white brds10px z-depth-5  upwardeffect padding10px d-flex aligntop">' +
            '<div class="loadingstatusicon mr20px point-flex"></div>' +
            '<div>' +
            '<div class="preloader-wrapper mr20px small active">' +
            '    <div class="spinner-layer spinner-blue">' +
            '        <div class="circle-clipper left">' +
            '            <div class="circle"></div>' +
            '        </div><div class="gap-patch">' +
            '            <div class="circle"></div>' +
            '        </div><div class="circle-clipper right">' +
            '            <div class="circle"></div>' +
            '        </div>' +
            '    </div>' +
            ' <div class="spinner-layer spinner-red">' +
            '        <div class="circle-clipper left">' +
            '            <div class="circle"></div>' +
            '        </div><div class="gap-patch">' +
            '            <div class="circle"></div>' +
            '        </div><div class="circle-clipper right">' +
            '            <div class="circle"></div>' +
            '        </div>' +
            ' </div>' +
            '<div class="spinner-layer spinner-yellow">' +
            '        <div class="circle-clipper left">' +
            '            <div class="circle"></div>' +
            '        </div><div class="gap-patch"> ' +
            '            <div class="circle"></div>' +
            '        </div><div class="circle-clipper right">' +
            '            <div class="circle"></div>' +
            '        </div>' +
            ' </div>' +
            ' <div class="spinner-layer spinner-green">' +
            '        <div class="circle-clipper left">' +
            '            <div class="circle"></div>' +
            '        </div><div class="gap-patch">' +
            '            <div class="circle"></div>' +
            '        </div><div class="circle-clipper right">' +
            '            <div class="circle"></div>' +
            '        </div>' +
            '    </div>' +
            '</div>' +
            ' </div>' +
            '<div class="fg1  loadingmsg bold4 alignv_s">Your Folder  is Creating...</div>' +
            '</div>' +
            '</div>' +
            '</div></div>'

        $("body").append(StatusModalodalhtml);
        basicModal($("#loadingtoast"))
    }
    if (msg == "close") { $("#loadingtoast").modal('close'); }
    else {
        if ($("#loadingtoast").hasClass("open") && toasttime != "infinite") { $("#loadingtoast").modal('close'); }
        $("#loadingtoast").modal('open');
        $("#loadingtoast .loadingmsg").html(msg)
        if (msgicon != undefined) {
            $("#loadingtoast .preloader-wrapper").hide();
            if (msgicon == "none") {
                $("#loadingtoast .loadingstatusicon").addClass("hide")
            } else {
                $("#loadingtoast .loadingstatusicon").removeClass("hide");
                $("#loadingtoast .loadingstatusicon").html(msgicon);
            }

        }
        else {
            $("#loadingtoast .preloader-wrapper").show();
            $("#loadingtoast .loadingstatusicon").html(" ");
        }
        if (toasttime != undefined) {
            if (toasttime != "infinite") {
                setTimeout(function () { statustoast("close") }, toasttime)
            }

        }
    }
}
$(document).on("click", ".statustoastClose", function () {
    statustoast("close")
})
var warningtoast = function (wrnmsg) { statustoast(wrnmsg, '<i class="material-icons scalezero_ani red-text">warning</i>', 1000) }
var donetoast = function (donemsg) { statustoast(donemsg, '<i class="material-icons scalezero_ani green-text">check_circle</i>', 1000) }
var errortoast = function (errormsg) { statustoast(errormsg, '<i class="material-icons scalezero_ani red-text">error</i>', 1000) }
var confirmtoast = async function (confirmtoastmsg, obj) {
    obj = (obj == undefined) ? {} : obj;
    if (obj.dailogType == "delete") {

        obj = { icon: '<i class="material-icons red-text">delete</i>', truebtn: { class: 'red', text: obj.truebtn && obj.truebtn.text ? obj.truebtn.text : 'Delete' }, falsebtn: { text: 'Decline' } }
    } else if (obj.dailogType == "alert") {
        obj.falsebtn = { class:'hide'}
    }
    obj.truebtn = (obj.truebtn == undefined) ? {} : obj.truebtn
    obj.falsebtn = (obj.falsebtn == undefined) ? {} : obj.falsebtn
    obj.truebtn.text = (obj.truebtn.text == undefined) ? 'OK' : obj.truebtn.text
    obj.falsebtn.text = (obj.falsebtn.text == undefined) ? 'NO' : obj.falsebtn.text

    obj.icon = (obj.icon == undefined) ? '<i class="material-icons scalezero_ani orange-text">help_outline</i>' : obj.icon
    let Cbutton
    if (obj.button == false) {
        Cbutton = ''
    } else {
        Cbutton = '<div class="right-align mt10"><a   class="btn-flat waves-effect ' + obj.falsebtn.class + '" id="confirmNo">' + obj.falsebtn.text + '</a><a class="btn  waves-effect ml10px ' + obj.truebtn.class + '" style="background-color:#2196F3" id="confirmYes">' + obj.truebtn.text + '</a></div>'
    }
    confirmtoastmsg = confirmtoastmsg + Cbutton
    statustoast(confirmtoastmsg, obj.icon, "infinite")
    return myPromise = new Promise(function (resolve, reject) {
        $('#confirmYes').on('click', () => { statustoast("close"); resolve(true); });
        $('#confirmNo').on('click', () => { statustoast("close"); resolve(false); });
    });
}

var unexpectedErrorfunction = function (errorname) { errortoast("Unexpected error " + errorname) }
//pinch

var dbchecker;
var tcount = 0;
$(document).on("touchstart", ".Grpvpinchbox.piActive", function (event) {
    $this = $(this)
    ++tcount
    $element = $(this).find(".GrpvpinchEle");

    if (event.targetTouches.length == 1) {
        if (tcount == 2) {
            if (!$this.hasClass("piZoomed")) {

                setTimeout(function () { $this.addClass("piZoomed") }, 300);
                if ($(this).closest(".carousel").length != 0) {
                    $(this).closest(".carousel").addClass("carosuel_childscroll");
                }
                //   $element.css({ "transform": "scale("+x/50+","+y/50+")" })
                $element.css({ "transform": "scale(4)" })
            } else {
                $element.css({ "transform": "", "left": "", "top": "" })
                $this.removeClass("piZoomed");
                if ($this.closest(".carousel.carosuel_childscroll").length != 0) {
                    $this.closest(".carousel").removeClass("carosuel_childscroll");
                }
            }
            tcount = 0
        }
        setTimeout(function () { tcount = 0 }, 500)

    }
    else if (event.targetTouches.length == 1) {
        alert("Pinch Zoom is pending");
    }
});
var holdx = holdx + 10;
$(document).on("touchmove", ".Grpvpinchbox.piActive", function (event) {
    $element = $(this).find(".GrpvpinchEle");

    if ($(this).hasClass("piZoomed")) {

        var posxel = $element.get(0).getBoundingClientRect();

        var x = event.touches[0].clientX;
        var y = event.touches[0].clientY
        $element.css({ "left": holdx + "px", "top": y + "px", "transform": "scale(4)" })
        // $(".cs").text(posxel.top + "," + posxel.right + "," + posxel.bottom + "," + posxel.left)
        holdx = x
    }
});

$(document).on("click", "[ExitApp]", function () {
    // temp
    basicModal($('#gravine_browser'), 'open')
    $("iframe[name=gravine_browser]").attr("src", $(this).attr("ExitApp") + "?backpage=" + window.location.href);

    document.getElementById('gravine_browser_iframe').onload = function () {
        $(".pageloader").removeClass("showloader");
        $("iframe[name=gravine_browser]").contents().find(".AppClose").addClass("AppOnIframe")
        var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".AppClose");

        $(backtohomefromiframe).click(function () {
            if ($(this).hasClass("AppOnIframe")) {
                confirmtoast("Do you want to Exit from this App").then((val) => {
                    if (val) {
                        $(this).removeClass("AppOnIframe");
                        $('#gravine_browser').modal("close");
                        $("#gravine_browser_iframe").html("");

                        $("iframe[name=gravine_browser]").attr("src", "");

                    }

                })

            } else {
                history.back();
            }

        });
    };
});
var agent = navigator.userAgent.toLowerCase();

var isAndroid = agent.indexOf("android webview") > -1 || agent.indexOf("linux x86_64") > -1;
//var isAndroid = agent.indexOf("android ") > -1;
var isIphone = agent.indexOf("applewebkit") > -1 || agent.indexOf("iphone") > -1;
var isApp = (isAndroid == true) ? true : (isIphone == true) ? true : false;


async function GetFileArr(obj) {
    statustoast("your file is process ...");
    let files = []

    let res = fetch(obj.files).then(res => res.blob())
        .then(file => {
            let fileName = obj.filename.replace(/\s/g, '');
            let fileType;
            const lastIndex = fileName.lastIndexOf('.');
            let extension = fileName.slice(lastIndex + 1);
            if ("png,jpg".indexOf(extension) != -1) {
                fileType = "image/" + extension;
            }
            let options = { type: fileType };
            const newFile = new File([file], fileName, options);

            files.push(newFile);
            donetoast("done");
            return files

        })

    return res;
}

async function CopyToClipboard(obj) {
    if (navigator.clipboard) {
        if (obj.fdata != undefined) {
            if (isAndroid) {
                if (obj.fdata) {
                    obj.url = "https://www.grapevine.work/" + obj.fdata.replace('..', '');
                    window.location = "intent://CopyImageToClipboard&" + obj.url + "#Intent;scheme=http;";
                }
            }
            else {
                try {


                    const response = await fetch(obj.fdata);
                    const blob = await response.blob();

                    let fileType;
                    const lastIndex = obj.fdata.lastIndexOf('.');
                    let extension = obj.fdata.slice(lastIndex + 1);
                    if ("png,jpg".lastIndexOf(extension) != -1) {

                        fileType = "image/" + extension;
                    }
                    navigator.clipboard.write([
                        new ClipboardItem({ [fileType]: blob })
                    ]).then(
                        () => {
                            M.Toast.dismissAll();
                            obj.msg = (obj.msg == undefined) ? "Copied" : obj.msg
                            M.toast({ html: obj.msg });
                        },
                        () => {
                            M.Toast.dismissAll();
                            M.toast({ html: "Unexpected Issue 0378" });
                        })

                } catch (err) {
                    console.error(err.name, err.message);
                }

            }
        } else if (obj.text != undefined) {

            navigator.clipboard.writeText(obj.text);
            M.Toast.dismissAll();
            obj.msg = (obj.msg == undefined) ? "<i>" + obj.text + "</i>  - Copied" : obj.msg
            M.toast({ html: obj.msg });

        }
    } else {
        console.log("permission Denied")
    }
};

function ShareToNavigator(obj) {
    if (navigator.canShare && navigator.canShare({ files: obj.files })) {
    } else { obj.files == undefined }

    if (navigator.share) {
        navigator.share(obj).then(() => { }).catch(console.error);
    } else {
        var copylinkhtml = '<div class="d-flex alignv w100 "><div class="word_break fg1"> - </div><button class="btn-flat toast-action waves-effect">Copy</button></div>';
        M.Toast.dismissAll();
        M.toast({ html: copylinkhtml });
    }
}
var GrpvShare = function (obj) {
    //files/title/ url/text === objparam 

    if (isAndroid) {
        if (obj.files) {
            obj.url = "https://www.grapevine.work/" + obj.files.replace('..', '');
            window.location = "intent://ShareFileToOtherApp&" + obj.url + "#Intent;scheme=http;";
        }
        else if (obj.url != undefined && obj.url.length > 0) {
            var url = obj.url.replace(/&/g, '%');
            //var Short_Url = Get_feed_Short_url("Insert", url, "");
            //obj.url = Short_Url;
            //window.location = "intent://ShareToAnother&" + Short_Url + "#Intent;scheme=https";
            window.location = "intent://ShareToAnother&" + url + "#Intent;scheme=https";
        }
    }
    else {
        if (obj.files != undefined) {
            let files = GetFileArr(obj)
            files.then((value) => {
                obj.files = value;
                ShareToNavigator(obj)
            })
        } else {
            ShareToNavigator(obj)
        }

    }


}

function Get_feed_Short_url(ActionType, Url, CodeUrl) {
    var result = "";
    $.ajax({
        type: "GET",
        url: "/workplace/crm_insert_feed_Short_url",
        data: { ActionType: ActionType, Url: Url, CodeUrl: CodeUrl },
        async: false,
        success: function (response) {
            result = response;
        }
    });
    return result;
}

var EditAPhotoDisplayCanvas, EditAPhotoDisplayContext;
var EditAPhotoDisplayImage = new Image();
var isDraggable = false;
var EditAPhotoDisplayCurrentX = 0;
var EditAPhotoDisplayCurrentY = 0;
var ch, cw;

function EditAPhoto() {
    cw = $(".ActivityArea").width();
    ch = $(".ActivityArea").height();
    $("#EditAPhotoDisplay")[0].height = ch;
    $("#EditAPhotoDisplay")[0].width = cw

    EditAPhotoDisplayCanvas = document.getElementById('EditAPhotoDisplay')
    EditAPhotoDisplayContext = EditAPhotoDisplayCanvas.getContext('2d');
    //ctx.fillStyle = "green";
    //ctx.fillRect(0, 0, cw, ch);
    EditAPhotoDisplayImage.src = 'https://upload.wikimedia.org/wikipedia/commons/3/36/Hopetoun_falls.jpg'
    EditAPhotoDisplayCurrentX = cw / 2;
    EditAPhotoDisplayCurrentY = ch / 2;
    EditAPhotoDisplayImage.onload = function () {
        _Go();
    };
    //EditAPhotoDisplayContext.fillStyle = "#00000073";
    //EditAPhotoDisplayContext.fillRect(0, 0, cw, ch);
    //EditAPhotoDisplayContext.translate(cw / 2, ch / 2);


    // EditAPhotoDisplayContext.arc(0, 0, cw/2 - 10 , 0, Math.PI * 2, true);
    // EditAPhotoDisplayContext.clip();
    //ctx.fillStyle = "#FF9900";
    //ctx.fillRect(-cw/2, -ch/2, cw, ch);




}
function _Go() {
    _MouseEvents();
    setInterval(function () {
        _ResetCanvas();
        _DrawImage();
    }, 1000 / 30);
}
function _ResetCanvas() {
    EditAPhotoDisplayContext.fillStyle = '#fff';
    EditAPhotoDisplayContext.fillRect(0, 0, EditAPhotoDisplayCanvas.width, EditAPhotoDisplayCanvas.height);
}
function _MouseEvents() {
    EditAPhotoDisplayCanvas.ontouchstart = function (e) {
        var mouseX = e.touches[0].clientX - this.offsetLeft;
        var mouseY = e.touches[0].clientY - this.offsetTop;
        if (mouseX >= (EditAPhotoDisplayCurrentX - EditAPhotoDisplayImage.width / 2) &&
            mouseX <= (EditAPhotoDisplayCurrentX + EditAPhotoDisplayImage.width / 2) &&
            mouseY >= (EditAPhotoDisplayCurrentY - EditAPhotoDisplayImage.height / 2) &&
            mouseY <= (EditAPhotoDisplayCurrentY + EditAPhotoDisplayImage.height / 2)) {
            isDraggable = true;
        }
    };
    EditAPhotoDisplayCanvas.ontouchmove = function (e) {
        if (isDraggable) {
            EditAPhotoDisplayCurrentX = e.touches[0].clientX - this.offsetLeft;
            EditAPhotoDisplayCurrentY = e.touches[0].clientY - this.offsetTop;
        }
    };
    EditAPhotoDisplayCanvas.ontouchend = function (e) {
        isDraggable = false;
    };
    EditAPhotoDisplayCanvas.ontouchcancel = function (e) {
        isDraggable = false;
    };
}
function _DrawImage() {
    EditAPhotoDisplayContext.drawImage(EditAPhotoDisplayImage, EditAPhotoDisplayCurrentX - (EditAPhotoDisplayImage.width / 2), EditAPhotoDisplayCurrentY - (EditAPhotoDisplayImage.height / 2));
    EditAPhotoDisplayContext.fillStyle = "#0000009c";

    EditAPhotoDisplayContext.beginPath();

    EditAPhotoDisplayContext.beginPath();
    EditAPhotoDisplayContext.arc(cw / 2, ch / 2, cw / 2 - 10, 0, 2 * Math.PI);
    EditAPhotoDisplayContext.rect(cw, 0, -cw, ch);
    EditAPhotoDisplayContext.fill();
}
var zmspannelElem, zmspannelX = 0, ZmsPannelPreserveY = 0, ZmsPannelPreserveX;
$(document).on("click", "[grpvimgpannel]", function (e) {
    GrpvImgPannel({ url: $(this).attr("grpvimgpannel") })
})
var GrpvImgPannel = function (obj) {
    let html = '<div class="scalezero_ani black wh100-im mxhight100 bottom-sheet   modal" id="GrpvImgPannel">' +
        '<div class="padding5px absolute w100 d-flex alignv absolute topleft0px">' +
        '<a  class="material-icons point-flex fullscreen_hide modal-close bg_tran_black white-text box30px mw30px circle waves-effect">close</a>' +
        '<div class="fg1 white-text wewwe"></div>' +
        '</div>' +
        '<div class="zmspannel wh100  overflow_auto point-flex"><img class="vam"></div>' +
        '<div class="absolute bottomleft0px w100 padding10px">' +
        '<div class="d-flex  alignv  w100">' +
        '<div class="d-flex alignv  fg1">' +
        '<a href="#!" zms class="zmspannelZoom  z-depth-1 mlr10px bg_tran_black Out material-icons box40px mw40px point-flex white-text waves-effect circle">zoom_out</a>' +
        '<a href="#!" zms class="zmspannelZoom  z-depth-1 mlr10px bg_tran_black In material-icons box40px mw40px point-flex white-text waves-effect circle">zoom_in</a>' +
        '</div>' +
        '<a href="#!" zms class="zmspannelfitscreen  z-depth-1 mlr10px bg_tran_black   material-icons box40px mw40px point-flex white-text waves-effect circle">fit_screen</a>' +
        '</div > '
    '</div > ' +
        '</div>'
    if ($("#GrpvImgPannel").length == 0) {
        $("body").append(html)
        basicModal($("#GrpvImgPannel"));
    }
    zmspannelElem = $("#GrpvImgPannel .zmspannel img")
    zmspannelElem.css({ width: " ", height: "" })
    $("#GrpvImgPannel").modal("open"),

        zmspannelElem.attr("src", obj.url),
        (zmspannelElem[0].onload = function () {
            let e = EleAspectHightWidth(zmspannelElem, $("#GrpvImgPannel"));
            zmspannelElem.css({ width: e.width + "px", height: e.height + "px" }), zmspannelElem.attr({ zoom: "1" });
        });
};
function EleAspectHightWidth(e, t) {
    let i = t.width(),
        s = t.height(),
        o = 0,
        a = e.width(),
        n = e.height();
    return a > i && ((o = i / a), (n *= o), (a *= o)), n > s && ((o = s / n), (a *= o), (n *= o)), { width: a, height: n };
}

$(document).on("touchstart", "#GrpvImgPannel .zmspannel", function (e) {
    ZmsPannelPreserveX = e.touches[0].clientX;
    ZmsPannelPreserveY = e.touches[0].clientY;

})
$(document).on("touchmove", "#GrpvImgPannel .zmspannel", function (e) {
    let x = e.touches[0].clientX;
    let y = e.touches[0].clientY;
    var tl = e.touches.length;
    x = x - ZmsPannelPreserveX;
    y = y - ZmsPannelPreserveY;

    let bound = zmspannelElem[0].getBoundingClientRect()
    let windowWidth = $(window).width()
    let windowHeight = $(window).height()

    console.log("z-r|" + bound.right)
    console.log("z-l|" + bound.left)
    if (tl == 1) {
        let vx = parseFloat(zmspannelElem.css("width").replace("px", ""));
        let vy = parseFloat(zmspannelElem.css("height").replace("px", ""));
        // $("#GrpvImgPannel .zmspannel img").css({ "top": (y - vy + vy / 2) + "px ", "left":(x - vx + vx / 2) + "px" })
        if (bound.left <= 0 && bound.right >= windowWidth) {
            zmspannelElem.css({ "left": parseFloat(x) + parseFloat(zmspannelElem.css("left").replace("px", "")) + "px" })
        } else {
            if (bound.left > 0) {
                zmspannelElem.css({ "left": zmspannelElem.css("left").replace("px", "") - bound.left + "px" })
                bound.left = 0
            }
            if (bound.right < windowWidth) {
                zmspannelElem.css({ "left": parseFloat(zmspannelElem.css("left").replace("px", "")) + parseFloat((windowWidth - bound.right)) + "px" })
                bound.right = windowWidth

            }

        }
        if (bound.top <= 0 && bound.bottom >= windowWidth) {
            zmspannelElem.css({ "top": parseFloat(y) + parseFloat(zmspannelElem.css("top").replace("px", "")) + "px " })
        } else {
            if (bound.top > 0) {
                zmspannelElem.css({ "top": zmspannelElem.css("top").replace("px", "") - bound.top + "px" })
                bound.top = 0
            }
            if (bound.bottom < windowHeight) {
                zmspannelElem.css({ "top": parseFloat(zmspannelElem.css("top").replace("px", "")) + parseFloat((windowHeight - bound.bottom)) + "px" })
                bound.botom = windowHeight

            }

        }

    } else if (tl == 2) {
        let x2 = e.touches[1].clientX;
        let y2 = e.touches[1].clientY;
        var dis = Math.hypot(x - x2, y - y2) / ($(window).width() / 5);
        //  $(".wewwe").html("x-" + x + " | y-" + y + " | x2-" + x2 + " | y2-" + y2 + " | HyP - " + dis);
        if (dis > 1) {
            zmspannelElem.css({ "transform": "scale(" + dis + ")" });
            zmspannelElem.attr("zoom", dis);
        }
    }

})
function ZoomINOut(ele) {
    let v = parseFloat(zmspannelElem.attr("zoom"));
    if (ele.hasClass("In")) {
        v = ++v
    } else if (ele.hasClass("Out")) {
        if (v > 1) {
            v = --v
            //  $(this).addClass("disabled ")
        } else {
            clearInterval(ZoomInterval);
        }
    }

    zmspannelElem.css({ "transform": "scale(" + v + ")" });
    zmspannelElem.attr("zoom", v);
}
let ZoomInterval
$(document).on("touchstart", ".zmspannelZoom", function () {
    $this = $(this)
    ZoomInterval = setInterval(function () {
        ZoomINOut($this);
    }, 50)
})
$(document).on("touchend", ".zmspannelZoom", function (e) {
    clearInterval(ZoomInterval);
})
$(document).on("touchend", ".zmspannelfitscreen", function (e) {
    zmspannelElem.css({ "transform": "scale(1)", "left": "0px", "top": "0px" });
    zmspannelElem.attr("zoom", 1);
});

function fileListItems(files) {
    var b = new ClipboardEvent('').clipboardData || new DataTransfer()
    for (var i = 0, len = files.length; i < len; i++) b.items.add(new File([files[i]], files[i].name, { type: files[i].type }))
    return b.files
}
var allFiles = [];
//const MAX_WIDTH = 768 ;
//const MAX_HEIGHT = 1024;
const MIME_TYPE = "image/jpeg";
const QUALITY = 0.7;
var scalefactor = 1;
var file_arr = 0;
function resizePhotos(input) {
    return new Promise((resolve) => {
        const files = input.files;
        input.val = '';
        allFiles = [];
        file_arr = 0;
        $.each(files, function (i) {
            if (files[i] && files[i].type.match(/image.*/)) {
                file_arr = file_arr + 1;
            }
        })
        if (file_arr == 0) {
            resolve(true);
            return false;
        }
        for (var i = 0; i < files.length; i++) {

            var file = files[i];
            if (!file || !file.type.match(/image.*/)) {
                allFiles.push(file);
            }
            // $("#tbl").append("<tr><td class='original'><img src='"+URL.createObjectURL(file)+"' /></td><td class='compress'></td></tr>")
            const blobURL = URL.createObjectURL(file);
            const img = new Image();
            img.src = blobURL;

            //URL.revokeObjectURL(this.src);
            //const [newWidth, newHeight] = calculateSize(img, MAX_WIDTH, MAX_HEIGHT);
            timerToResizePhotos(img, file, input);
            setTimeout(function run() {
                if (file_arr == allFiles.length) {
                    file_arr = 0;
                    resolve(true);
                }
                else {
                    setTimeout(run, 100)
                }
            }, 100)

        }
    });
}

function timerToResizePhotos(img, file, input) {

    const canvas = document.createElement("canvas");
    scalefactor = 0.5;
    setTimeout(function run() {

        if (scalefactor <= 5) {
            scalefactor = scalefactor + 0.5;
            console.log("Scale Factor:" + scalefactor);
            var newWidth = img.width / scalefactor;
            var newHeight = img.height / scalefactor;
            canvas.width = newWidth;
            canvas.height = newHeight;
            const ctx = canvas.getContext("2d");
            var blob_name = file.name;
            ctx.drawImage(img, 0, 0, newWidth, newHeight);
            canvas.toBlob(
                (blob) => {
                    if (blob && blob.size < 102400) {

                        blob.name = blob_name;
                        var ind = allFiles.findIndex(x => x.name == blob_name);
                        if (ind == -1) {
                            allFiles.push(blob);
                            var fl = fileListItems(allFiles);
                            input.files = fl;

                        }

                    }
                    else {
                        setTimeout(run, 100)
                    }
                    // Handle the compressed image. es. upload or save in local state

                },
                MIME_TYPE,
                QUALITY
            );
        }

    }, 100)
}


