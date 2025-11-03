
$(document).ready(function () {
    //  $("#app_gesture").css({ "touch-action": "pan-y", })

});
//$(window).scroll(function () {
// var scroll = $(window).scrollTop();
//    if (scroll < 1) {
//        $("#app_gesture").css({ "touch-action": "none"})
//    }
//    else {
//        $("#app_gesture").css({ "touch-action": "",  })
//    }

//});
$(document).on("touchend", "#app_gesture", function () {
    $(this).removeClass("pseudoStyle")

})

var UID = {
    _current: 0,
    getNew: function () {
        this._current++;
        return this._current;
    }
};

HTMLElement.prototype.pseudoStyle = function (element, prop, value) {
    var _this = this;
    var _sheetId = "pseudoStyles";
    var _head = document.head || document.getElementsByTagName('head')[0];
    var _sheet = document.getElementById(_sheetId) || document.createElement('style');
    _sheet.id = _sheetId;
    var className = "pseudoStyle" /*+ UID.getNew();*/

    _this.className += " " + className;

    _sheet.innerHTML += "\n." + className + ":" + element + "{" + prop + ":" + value + "}";
    _head.appendChild(_sheet);
    return this;
};


var myElement = document.getElementById('app_gesture');

//myElement.classList.remove("pseudoStyles");


var mc = new Hammer.Manager(myElement, {
    touchAction: 'pan-y',
    recognizers: [
         [Hammer.Swipe, { direction: Hammer.DIRECTION_ALL }],
	     [Hammer.Pan, { direction: Hammer.DIRECTION_ALL }]
    ]
});




mc.on("pandown", function (event) {


    var scroll = $(window).scrollTop();
    if (scroll < 1) {
        $("#app_gesture").css({ "touch-action": "none", })
        if (event.deltaY < 90 && event.deltaY > -50) {
            myElement.pseudoStyle("after", "top", event.deltaY + "px!important");
            myElement.pseudoStyle("after", "transform", "rotateZ(" + event.deltaY * 2 + "deg)!important");
        }
        myElement.classList.remove("pseudoStyles")
    }


    if (event.velocityY > 1 && scroll > 1) {


        //var r = confirm("Going Top" + (event.velocityY) + "," + event.deltaTime);
        //if (r == true) {
        //    window.scrollTo(0, 0);
        //}
        window.scrollTo(0, 0);
    }

});
mc.on("panup", function (event) {
    var scroll = $(window).scrollTop();

    if (scroll < 1) {
        $("#app_gesture").css({ "touch-action": "none", })
        if (event.deltaY < 90 && event.deltaY > -50) {
            myElement.pseudoStyle("after", "top", event.deltaY + "px!important");
            myElement.pseudoStyle("after", "transform", "rotateZ(" + event.deltaY * 2 + "deg)!important");
        }

        myElement.classList.remove("pseudoStyles")

    }
});
mc.on("panend", function (event) {
    $("#app_gesture").css({ "touch-action": "pan-y", })
    var scroll = $(window).scrollTop();
    if (scroll < 1) {
        myElement.pseudoStyle("after", "top", "-50px!important");
        myElement.pseudoStyle("after", "transform", "rotateZ(" + event.deltaY * 2 + "deg)!important");
        if (event.deltaY > 60) {

            window.location.reload();
            myElement.classList.add("pagerefresh")
            //$('#gravine_browser_iframe').get(0).contentDocument.location.reload()


        }
    }
});


//mc.get('swipe').set({
//    threshold: 1,
//    velocity:.1,

//});

//mc.on("swipedown", function (ev) {



//});

