//=======Header JS button toggle Start=============//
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
				$("body,html").toggleClass("sidebar-open");
				$(".nav-wrap").toggleClass("is-open");
			});

		$(".overlay")
			.off()
			.click(function () {
				$(".hamburger").removeClass("is-active");
				$("body,html").removeClass("sidebar-open");
				$(".nav-wrap").removeClass("is-open");
			});
	} else {
		$(".hamburger").removeClass("is-active");
		$("body,html").removeClass("sidebar-open");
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
				$("body,html").toggleClass("sidebar-open");
				$(".nav-wrap").toggleClass("is-open");
			});

		$(".overlay")
			.off()
			.click(function () {
				$(".hamburger").removeClass("is-active");
				$("body,html").removeClass("sidebar-open");
				$(".nav-wrap").removeClass("is-open");
			});
	} else {
		$(".hamburger").removeClass("is-active");
		$("body,html").removeClass("sidebar-open");
		$(".nav-wrap").removeClass("is-open");
	}
});

//=======Header JS End=============//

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

//=======Banner Crousal Js Start=============//
$(function () {
	// Owl Carousel
	var owl = $(".banner-carousel");
	owl.owlCarousel({
		items: 1,
		margin: 0,
		loop: true,
		nav: true,        
		dots: true,
		autoplay: true,
		autoplaySpeed: 1000,
		smartSpeed: 800    
	});
});
//=======Banner Crousal Js End=============//

//=======Animation Js Start=============//
AOS.init({
	duration: 1200,
})
//=======Animation Js End=============//

//=======photo gallery Crousal Js Start=============//
$(function () {
	var owl = $(".gallery-carousel");
	owl.owlCarousel({
		items: 3,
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
				items: 3 
			}
		}
	});
});
//========photo gallery Js End=============//


//=======On Zoom Gallery Js Start=============//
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
//=======On Zoom Gallery Js End=============//

//=============Floor plan Tabbing js start==========//
$(document).ready(function () {

	//Default Action
	$(".tab_content").hide(); //Hide all content
	$("ul.tabs li:first").addClass("active").show(); //Activate first tab
	$(".tab_content:first").show(); //Show first tab content

	//On Click Event
	$("ul.tabs li").click(function () {
		$("ul.tabs li").removeClass("active"); //Remove any "active" class
		$(this).addClass("active"); //Add "active" class to selected tab
		$(".tab_content").hide(); //Hide all tab content
		var activeTab = $(this).find("a").attr("href"); //Find the rel attribute value to identify the active tab + content
		$(activeTab).fadeIn(); //Fade in the active content
		return false;
	});

});
//=============Floor plan Tabbing js End==========//

//=======Location Crousal Js Start=============//
$(function () {
	var owl = $(".location-carousel");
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
//========Location Js End=============//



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


//=======Location Gallery Js Start=============//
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
//=======Location Gallery Js End=============//



const text = "Let's get in touch";
let i = 0;
let isDeleting = false;
const speed = 120;
const eraseSpeed = 80;
const delay = 1000;

function typeWriter() {
	const typingEl = document.getElementById("typing");

	if (!isDeleting && i < text.length) {
		typingEl.textContent += text.charAt(i);
		i++;
		setTimeout(typeWriter, speed);
	}
	else if (isDeleting && i > 0) {
		typingEl.textContent = text.substring(0, i - 1);
		i--;
		setTimeout(typeWriter, eraseSpeed);
	}
	else if (!isDeleting && i === text.length) {
		isDeleting = true;
		setTimeout(typeWriter, delay);
	}
	else if (isDeleting && i === 0) {
		isDeleting = false;
		setTimeout(typeWriter, delay);
	}
}

typeWriter();

