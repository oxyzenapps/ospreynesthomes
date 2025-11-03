//==============Header js on window scroll
    (function ($) {
        $(document).ready(function () {
            $window = $(window);
            $(window).scroll(function () {
                if ($window.scrollTop() > 100)
                    $(".main-header").addClass("active");
                else
                    $(".main-header").removeClass("active");

                if ($window.scrollTop() > 100)
                    $("#menufix").addClass("active_more");
                else
                    $("#menufix").removeClass("active_more");
            });
        });


    $('.dropdown-menu .dropdown-item').mouseover(function () {
                var myClass = $(this).attr("class");
    var class_count = myClass.split(" ");
    var imgsrc = $("." + class_count[1] + " img").attr('data-src');

    $('.img-menu-banner').attr('src', imgsrc);
            });



        })(jQuery);
//==============Header js on window scroll

// Fancybox Configuration
$('[data-fancybox="gallery"]').fancybox({
    buttons: [
        "slideShow",
        "thumbs",
        "zoom",
        "fullScreen",
        "close"
    ],
    loop: false,
    protect: true
});

// Fancybox Configuration
$('[data-fancybox="gallery1"]').fancybox({
    buttons: [
        "slideShow",
        "thumbs",
        "zoom",
        "fullScreen",
        "close"
    ],
    loop: false,
    protect: true
});
// Fancybox Configuration
$('[data-fancybox="gallery2"]').fancybox({
    buttons: [
        "slideShow",
        "thumbs",
        "zoom",
        "fullScreen",
        "close"
    ],
    loop: false,
    protect: true
});


//-----------Gallery Crousal start------------//
$(function () {
    var owl = $(".gallery-crousal");
    owl.owlCarousel({
        items: 2,
        margin: 10,
        loop: false,
        autoplaySpeed: 1000,
        dots: false,
        nav: true,
        autoplay: true,
        responsive: {
            0: {
                items: 1
            },
            768: {
                items: 2
            }
        }
    });
});
//-----------Gallery Crousal end------------//

//-----------Floor Plans Crousal start------------//
$(function () {
    var owl = $(".floor-plan");
    owl.owlCarousel({
        items: 3,
        margin: 10,
        loop: false,
        autoplaySpeed: 1000,
        dots: false,
        nav: true,
        autoplay: false,
        responsive: {
            0: {
                items: 1
            },
            768: {
                items: 3
            }
        }
    });
});
//-----------Floor Plans Crousal end------------//

//=======Header OnScroll JS Start=============//
(function ($) {
    $(document).ready(function () {
        var $window = $(window);

        $window.scroll(function () {
            if ($window.scrollTop() > 100) {
                $(".header").addClass("active");
            } else {
                $(".header").removeClass("active");
            }
        });
    });
})(jQuery);

document.querySelectorAll('.smooth-scroll').forEach(function (link) {
    link.addEventListener('click', function () {
        const targetId = this.getAttribute('data-scroll');
        const target = document.getElementById(targetId);
        if (target) {
            window.scrollTo({
                top: target.offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

//=======Header OnScroll JS End=============//

//=======Hamburger JS Start=============//

function header_adj() {
    if ($(window).width() < 767) {
        var header_height = $(".header").outerHeight();
        $(".nav-wrap .nav-list").css({ "padding-top": header_height + "px" });
    } else {
        $(".nav-wrap .nav-list").css({ "padding-top": "0" });
    }
}
function submenu_toggle() {
    if ($(window).width() < 767) {
        $(".nav-list li.with-submenu")
            .off()
            .click(function () {
                $(this).toggleClass("is-open");
                $(".submenu").slideToggle("slow");
            });
    }
}
$(document).ready(function () {
    header_adj();
    submenu_toggle();
    if ($(window).width() < 767) {
        $(".hamburger")
            .off()
            .click(function () {
                $(this).toggleClass("is-active");
                $("body").toggleClass("sidebar-open");
                $(".nav-wrap").toggleClass("is-open");
            });

        $(".overlay")
            .off()
            .click(function () {
                $(".hamburger").removeClass("is-active");
                $("body").removeClass("sidebar-open");
                $(".nav-wrap").removeClass("is-open");
            });
    } else {
        $(".hamburger").removeClass("is-active");
        $("body").removeClass("sidebar-open");
        $(".nav-wrap").removeClass("is-open");
    }
});
$(window).on("resize", function () {
    header_adj();
    submenu_toggle();
    if ($(window).width() < 767) {
        $(".hamburger")
            .off()
            .click(function () {
                $(this).toggleClass("is-active");
                $("body").toggleClass("sidebar-open");
                $(".nav-wrap").toggleClass("is-open");
            });

        $(".overlay")
            .off()
            .click(function () {
                $(".hamburger").removeClass("is-active");
                $("body").removeClass("sidebar-open");
                $(".nav-wrap").removeClass("is-open");
            });
    } else {
        $(".hamburger").removeClass("is-active");
        $("body").removeClass("sidebar-open");
        $(".nav-wrap").removeClass("is-open");
    }
});
document.querySelectorAll('.smooth-scroll').forEach(function (link) {
    link.addEventListener('click', function () {
        const targetId = this.getAttribute('data-scroll');
        const target = document.getElementById(targetId);

        if (target) {
            window.scrollTo({
                top: target.offsetTop,
                behavior: 'smooth'
            });
        }

        // Close nav only in mobile view
        if (window.innerWidth < 767) {
            document.querySelector('.hamburger').classList.remove('is-active');
            document.body.classList.remove('sidebar-open');
            document.documentElement.classList.remove('sidebar-open');
            document.querySelector('.nav-wrap').classList.remove('is-open');
        }
    });
});
//=======Header JS End=============//


//=======photo Crousal Js Start=============//
$(function () {
    var owl = $(".photos-carousel");
    owl.owlCarousel({
        items: 4,
        margin: 10,
        loop: false,
        nav: true,
        dots: false,
        autoplay: true,
        autoplaySpeed: 1000,
        smartSpeed: 800,
        responsive: {
            0: {
                items: 1
            },
            768: {
                items: 2
            },
            992: {
                items: 4
            }
        }
    });
});
//========photo Crousal Js End=============//


//=======Video Crousal Js Start=============//
$(function () {
    var owl = $(".video-carousel");
    owl.owlCarousel({
        items: 4,
        margin: 10,
        loop: false,
        nav: false,
        dots: true,
        autoplay: true,
        autoplaySpeed: 1000,
        smartSpeed: 800,
        responsive: {
            0: {
                items: 1
            },
            768: {
                items: 2
            },
            992: {
                items: 4
            }
        }
    });
});
//========Video Crousal Js End=============//
//=======Documents Crousal Js Start=============//
$(function () {
    var owl = $(".Documents-carousel");
    owl.owlCarousel({
        items: 5,
        margin: 10,
        loop: false,
        nav: false,
        dots: true,
        autoplay: true,
        autoplaySpeed: 1000,
        smartSpeed: 800,
        responsive: {
            0: {
                items: 1
            },
            768: {
                items: 2
            },
            992: {
                items: 5
            }
        }
    });
});
//========Documents Crousal Js End=============//