$(document).ready(function(){$(".form-control").keyup(function(){if($(this).val()!=""){$(this).siblings('.lbl').addClass("lfix");}
else{$(this).siblings('.lbl').removeClass("lfix");}})
    $("#mainpopupsection").show(); $(".cnclbtn").click(function () { $("#mainpopupsection").hide(); }); $(".gstbtn").click(function () { $(".inputrowforaddgst").toggle(); });
}); $(document).ready(function () {
    "use strict"; $('.menu > ul > li:has( > ul)').addClass('menu-dropdown-icon'); $('.menu > ul > li > ul:not(:has(ul))').addClass('normal-sub'); $(".menu > ul").before("<a href=\"#\" class=\"menu-mobile\"><i class='fa fa-bars'></i></a>"); $(".menu > ul > li").hover(function (e) { if ($(window).width() > 943) { $(this).children("ul").stop(true, false).fadeToggle(150); e.preventDefault(); } }); $(".menu > ul > li").click(function () { if ($(window).width() <= 943) { $(this).children("ul").fadeToggle(150); } });
    $(".menu-mobile").click(function (e) {
        $(".menu > ul").toggleClass('show-on-mobile');
        e.preventDefault();
    });
    $('.menu-dropdown-icon').click(function () {
        $(this).toggleClass('minus');
    });
}); function inVisible(element) {
    var WindowTop = $(window).scrollTop(); var WindowBottom = WindowTop + $(window).height(); var ElementTop = element.offset().top; var ElementBottom = ElementTop + element.height(); if ((ElementBottom <= WindowBottom) && ElementTop >= WindowTop)
animate(element);}
function animate(element){if(!element.hasClass('ms-animated')){var maxval=element.data('max');var html=element.html();element.addClass("ms-animated");$({countNum:element.html()}).animate({countNum:maxval},{duration:5000,easing:'linear',step:function(){element.html(Math.floor(this.countNum)+html);},complete:function(){element.html(this.countNum+html);}});}}
$(function(){$(window).scroll(function(){$("h2[data-max]").each(function(){inVisible($(this));});})});$(document).ready(function(){$('[data-toggle="tooltip"]').tooltip();});$(document).ready(function(){$('#accordion').find(".panel-collapse").each(function(){if($(this).hasClass("in")){$(this).prev().find("img").attr("src","/images/svg/substract.svg");}});$('.panel-heading').click(function(){$('.panel-heading').find('img').attr('src','/images/svg/add.svg');if($(this).next('.panel-collapse').hasClass('in')){$(this).find('img').attr('src','/images/svg/add.svg');}
else{$(this).find('img').attr('src','/images/svg/substract.svg');}});});