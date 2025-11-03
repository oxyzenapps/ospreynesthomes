///*!
// * pulltorefreshjs v0.1.19
// * (c) Rafael Soto
// * Released under the MIT License.
// */

//function geta(degrees) { $(".ptr--ptr").css({ 'transform': 'rotate(' + degrees * 3+ 'deg)' });}
//(function (global, factory) {
//  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
//  typeof define === 'function' && define.amd ? define(factory) :
//  (global = global || self, global.PullToRefresh = factory());
//}(this, function () { 'use strict';
   
//  var _shared = {
//    pullStartY: null,
//    pullMoveY: null,
//    handlers: [],
//    styleEl: null,
//    events: null,
//    dist: 0,
//    state: 'pending',
//    timeout: null,
//    distResisted: 0,
//    supportsPassive: false,
//    supportsPointerEvents: !!window.PointerEvent
//  };

//  try {
//    window.addEventListener('test', null, {
//      get passive() {
//        // eslint-disable-line getter-return
//        _shared.supportsPassive = true;
//      }

//    });
//  } catch (e) {// do nothing
//  }

//  function setupDOM(handler) {
    
//      if (!handler.ptrElement) {
        
//      var ptr = document.createElement('div');

//      if ($(".feedscroll_event").hasClass("active")) {
        
//          if (handler.mainElement !== document.body) {
//              handler.mainElement.parentNode.insertBefore(ptr, handler.mainElement);

//          } else {
//              document.body.insertBefore(ptr, document.body.firstChild);
//          }

//          ptr.classList.add(((handler.classPrefix) + "ptr"));
//          ptr.innerHTML = handler.getMarkup().replace(/__PREFIX__/g, handler.classPrefix);

//          handler.ptrElement = ptr;
//      }
//      if (typeof handler.onInit === 'function') {
//        handler.onInit(handler);
//      } // Add the css styles to the style node, and then
//      // insert it into the dom


//      if (!_shared.styleEl) {
//        _shared.styleEl = document.createElement('style');

//        _shared.styleEl.setAttribute('id', 'pull-to-refresh-js-style');

//        document.head.appendChild(_shared.styleEl);
//      }

//      _shared.styleEl.textContent = handler.getStyles().replace(/__PREFIX__/g, handler.classPrefix).replace(/\s+/g, ' ');
//    }

//    return handler;
//  }

//  function onReset(handler) {
//  handler.ptrElement.classList.remove(((handler.classPrefix) + "refresh"));
//    handler.ptrElement.style[handler.cssProp] = '-43px';
//    setTimeout(function () {
//      // remove previous ptr-element from DOM
//      if (handler.ptrElement && handler.ptrElement.parentNode) {
//        handler.ptrElement.parentNode.removeChild(handler.ptrElement);
//        handler.ptrElement = null;
//      } // reset state


//      _shared.state = 'pending';
//    }, handler.refreshTimeout);
//  }

//  function update(handler) {
//    var iconEl = handler.ptrElement.querySelector(("." + (handler.classPrefix) + "icon"));
//    var textEl = handler.ptrElement.querySelector(("." + (handler.classPrefix) + "text"));

//    if (iconEl) {
//      if (_shared.state === 'refreshing') {
//        iconEl.innerHTML = handler.iconRefreshing;
//      } else {
//        iconEl.innerHTML = handler.iconArrow;
//      }
//    }

//    if (textEl) {
//      if (_shared.state === 'releasing') {
//        textEl.innerHTML = handler.instructionsReleaseToRefresh;
//      }

//      if (_shared.state === 'pulling' || _shared.state === 'pending') {
//        textEl.innerHTML = handler.instructionsPullToRefresh;
//      }

//      if (_shared.state === 'refreshing') {
//        textEl.innerHTML = handler.instructionsRefreshing;
//      }
//    }
//  }

//  var _ptr = {
//    setupDOM: setupDOM,
//  onReset: onReset,
//    update: update
//  };

//  var _timeout;

//  var screenY = function screenY(event) {
//    if (_shared.pointerEventsEnabled && _shared.supportsPointerEvents) {
//      return event.screenY;
//    }

//    return event.touches[0].screenY;
//  };

//  var _setupEvents = (function () {
//    var _el;

//    function _onTouchStart(e) {
//      // here, we must pick a handler first, and then append their html/css on the DOM
//      var target = _shared.handlers.filter(function (h) { return h.contains(e.target); })[0];

//      _shared.enable = !!target;

//      if (target && _shared.state === 'pending') {
//        _el = _ptr.setupDOM(target);

//        if (target.shouldPullToRefresh()) {
//          _shared.pullStartY = screenY(e);
//        }

//        clearTimeout(_shared.timeout);

//        _ptr.update(target);
//      }
//    }

//    function _onTouchMove(e) {
//      if (!(_el && _el.ptrElement && _shared.enable)) {
//        return;
//      }

//      if (!_shared.pullStartY) {
//        if (_el.shouldPullToRefresh()) {
//          _shared.pullStartY = screenY(e);
//        }
//      } else {
//        _shared.pullMoveY = screenY(e);
//      }

//      if (_shared.state === 'refreshing') {
//        if (e.cancelable && _el.shouldPullToRefresh() && _shared.pullStartY < _shared.pullMoveY) {
//          e.preventDefault();
//        }

//        return;
//      }

//      if (_shared.state === 'pending') {
//        _el.ptrElement.classList.add(((_el.classPrefix) + "pull"));

//        _shared.state = 'pulling';

//        _ptr.update(_el);
//      }

//      if (_shared.pullStartY && _shared.pullMoveY) {
//        _shared.dist = _shared.pullMoveY - _shared.pullStartY;
//      }

//      _shared.distExtra = _shared.dist - _el.distIgnore;

//      if (_shared.distExtra > 0) {
//        if (e.cancelable) {
//          e.preventDefault();
//        }

//        _el.ptrElement.style[_el.cssProp] = (_shared.distResisted) + "px";
//        geta((_shared.distResisted));
//        _shared.distResisted = _el.resistanceFunction(_shared.distExtra / _el.distThreshold) * Math.min(_el.distMax, _shared.distExtra);

//        if (_shared.state === 'pulling' && _shared.distResisted > _el.distThreshold) {
//          _el.ptrElement.classList.add(((_el.classPrefix) + "release"));

//          _shared.state = 'releasing';

//          _ptr.update(_el);
//        }

//        if (_shared.state === 'releasing' && _shared.distResisted < _el.distThreshold) {
//  _el.ptrElement.classList.remove(((_el.classPrefix) + "release"));

//          _shared.state = 'pulling';

//          _ptr.update(_el);
//        }
//      }
//    }

//    function _onTouchEnd() {
//      if (!(_el && _el.ptrElement && _shared.enable)) {
//        return;
//      } // wait 1/2 sec before unmounting...


//      clearTimeout(_timeout);
//      _timeout = setTimeout(function () {
//        if (_el && _el.ptrElement && _shared.state === 'pending') {
//          _ptr.onReset(_el);
//        }
//      }, 500);

//      if (_shared.state === 'releasing' && _shared.distResisted > _el.distThreshold) {
//        _shared.state = 'refreshing';
//        _el.ptrElement.style[_el.cssProp] = (_el.distReload) + "px";

//        _el.ptrElement.classList.add(((_el.classPrefix) + "refresh"));

//        _shared.timeout = setTimeout(function () {
//          var retval = _el.onRefresh(function () { return _ptr.onReset(_el); });

//          if (retval && typeof retval.then === 'function') {
//            retval.then(function () { return _ptr.onReset(_el); });
//          }

//          if (!retval && !_el.onRefresh.length) {
//            _ptr.onReset(_el);
//          }
//        }, _el.refreshTimeout);
//      } else {
//        if (_shared.state === 'refreshing') {
//          return;
//        }

//        _el.ptrElement.style[_el.cssProp] = '-43px';
//        _shared.state = 'pending';
//      }

//      _ptr.update(_el);

//      _el.ptrElement.classList.remove(((_el.classPrefix) + "release"));

//      _el.ptrElement.classList.remove(((_el.classPrefix) + "pull"));

//      _shared.pullStartY = _shared.pullMoveY = null;
//      _shared.dist = _shared.distResisted = 0;
//    }

//    function _onScroll() {
       
//      if (_el) {
//        _el.mainElement.classList.toggle(((_el.classPrefix) + "top"), _el.shouldPullToRefresh());
//      }

//    }

//    var _passiveSettings = _shared.supportsPassive ? {
//      passive: _shared.passive || false
//    } : undefined;

//    if (_shared.pointerEventsEnabled && _shared.supportsPointerEvents) {
//      window.addEventListener('pointerup', _onTouchEnd);
//      window.addEventListener('pointerdown', _onTouchStart);
//      window.addEventListener('pointermove', _onTouchMove, _passiveSettings);
//    } else {
//      window.addEventListener('touchend', _onTouchEnd);
//      window.addEventListener('touchstart', _onTouchStart);
//      window.addEventListener('touchmove', _onTouchMove, _passiveSettings);
//    }

//    window.addEventListener('scroll', _onScroll);
//    return {
//      onTouchEnd: _onTouchEnd,
//      onTouchStart: _onTouchStart,
//      onTouchMove: _onTouchMove,
//      onScroll: _onScroll,

//      destroy: function destroy() {
//        if (_shared.pointerEventsEnabled && _shared.supportsPointerEvents) {
//          window.removeEventListener('pointerdown', _onTouchStart);
//          window.removeEventListener('pointerup', _onTouchEnd);
//          window.removeEventListener('pointermove', _onTouchMove, _passiveSettings);
//        } else {
//          window.removeEventListener('touchstart', _onTouchStart);
//          window.removeEventListener('touchend', _onTouchEnd);
//          window.removeEventListener('touchmove', _onTouchMove, _passiveSettings);
//        }

//        window.removeEventListener('scroll', _onScroll);
//      }

//    };
//  });

//  var _ptrMarkup = "\n <i class='material-icons'></i>\n";

//  var _ptrStyles = "\n.__PREFIX__ptr {\n position: fixed;  \n z-index:9009091;\n background:#fff; \n  left: calc(50% - 27px);  \n   box-shadow: 0px 0px 6px 3px rgba(0, 0, 0, 0.07);\n  pointer-events: none;\n  font-size:25px;\n  font-weight: bold;\n  top: -43px;\n transform :rotate(-45deg); \n height:40px;\n  transition:all 0.1s linear;\n  text-align: center;\n  width: 40px;\n border-radius:50%; \n  overflow: hidden;\n  display: flex;\n  align-items:center;\n  justify-content: center;\n} \n.__PREFIX__release {\n color:green!important } \n.__PREFIX__refresh {\n  animation:pulldown_refresh .8s cubic-bezier(0.6, 0.51, 0.06, 0.6) infinite!important } ";

//  var _defaults = {
//    distThreshold: 60,
//    distMax: 80,
//    distReload: 50, 
//    distIgnore: 0,
//    mainElement: 'body',
//    triggerElement: 'body',
//    ptrElement: '.ptr',
//    classPrefix: 'ptr--',
//    cssProp: 'top',
//    iconArrow: '&#8675;',
//    iconRefreshing: '&hellip;',
//    //instructionsPullToRefresh: 'Pull down to refresh',
//   // instructionsReleaseToRefresh: 'Release to refresh',
//   // instructionsRefreshing: 'Refreshing',
//    refreshTimeout: 500,
//    getMarkup: function () { return _ptrMarkup; },
//    getStyles: function () { return _ptrStyles; },
//    onInit: function () {},
//    onRefresh: function () { return location.reload(); },
//    resistanceFunction: function (t) { return Math.min(1, t / 2.5); },
//    shouldPullToRefresh: function () { return !window.scrollY; }
//  };

//  var _methods = ['mainElement', 'ptrElement', 'triggerElement'];
//  var _setupHandler = (function (options) {
//    var _handler = {}; // merge options with defaults

//    Object.keys(_defaults).forEach(function (key) {
//      _handler[key] = options[key] || _defaults[key];
//    }); // normalize timeout value, even if it is zero

//    _handler.refreshTimeout = typeof options.refreshTimeout === 'number' ? options.refreshTimeout : _defaults.refreshTimeout; // normalize elements

//    _methods.forEach(function (method) {
//      if (typeof _handler[method] === 'string') {
//        _handler[method] = document.querySelector(_handler[method]);
//      }
//    }); // attach events lazily


//    if (!_shared.events) {
//      _shared.events = _setupEvents();
//    }

//    _handler.contains = function (target) {
//      return _handler.triggerElement.contains(target);
//    };

//    _handler.destroy = function () {
//      // stop pending any pending callbacks
//      clearTimeout(_shared.timeout); // remove handler from shared state

//      var offset = _shared.handlers.indexOf(_handler);

//      _shared.handlers.splice(offset, 1);
//    };

//    return _handler;
//  });

//  var index = {
//    setPassiveMode: function setPassiveMode(isPassive) {
//      _shared.passive = isPassive;
//    },

//    setPointerEventsMode: function setPointerEventsMode(isEnabled) {
//      _shared.pointerEventsEnabled = isEnabled;
//    },

//    destroyAll: function destroyAll() {
//      if (_shared.events) {
//        _shared.events.destroy();

//        _shared.events = null;
//      }

//      _shared.handlers.forEach(function (h) {
//        h.destroy();
//      });
//    },

    
//    init: function init(options) {
//      if ( options === void 0 ) options = {};

//      var handler = _setupHandler(options);

//      _shared.handlers.push(handler);

//      return handler;
//    },

//    // export utils for testing
//    _: {
//      setupHandler: _setupHandler,
//      setupEvents: _setupEvents,
//      setupDOM: _ptr.setupDOM,
//      onReset: _ptr.onReset,
//      update: _ptr.update
//    }
//  };

//  return index;

//}));
///* global PullToRefresh */
//PullToRefresh.init({
//    mainElement: '#feedrefresh',
//    onRefresh: function () {


//        $("body").addClass("bottomloader");

//        var proleng = $(".productcard>.productcarditem").length;
//        var inputlength = $(".SearchID").length;
        

//        var SearchID = "0";
//        var pageno = "1";
//        var FeedChannelID = urlParam("FeedChannelID");
//        if (FeedChannelID == "" || FeedChannelID == null || FeedChannelID == "null" || FeedChannelID == undefined) {
//            FeedChannelID = "0";
//        }
//        var FeedBy = $("#feedby").html();
//        var ContactID = urlParam("Contact_ID");

//        if (ContactID == "" || ContactID == null || ContactID == "null" || ContactID == undefined) {
//            ContactID = "";
//        }
//        if (FeedBy == "" || FeedBy == null || FeedBy == "null" || FeedBy == undefined) {
//            FeedBy = "0";
//        }
//        var ObjectTypeID = urlParam("ObjectTypeID");
//        var ParticipantTypeID = urlParam("ParticipantTypeID");
//        var FeedTypeID = urlParam("FeedTypeID");

//        var url = window.location.href;
//        if (url.indexOf("Index") != -1) {
//            ParticipantTypeID = $(".GetAllGroups.selected").attr("ParticipantTypeID");


//            FeedTypeID = $(".GetAllGroups.selected").attr("FeedTypeID");
//            ObjectTypeID = $(".GetAllGroups.selected").attr("ObjectTypeID");
//            var ButtonName = $(".GetAllGroups.selected").attr("ButtonName");
//            if (ButtonName == "Activities" || ButtonName == "Media" || ButtonName == "Lists") {
//                var ButtonID = $(".MediaChild[Parent='" + ButtonName + "']").val();
//                FeedTypeID = $(".MediaChild[Parent='" + ButtonName + "']>option[value='" + ButtonID + "']").attr("FeedTypeID");
//                ObjectTypeID = $(".MediaChild[Parent='" + ButtonName + "']>option[value='" + ButtonID + "']").attr("ObjectTypeID");
//                ParticipantTypeID = $(".MediaChild[Parent='" + ButtonName + "']>option[value='" + ButtonID + "']").attr("ParticipantTypeID");
//            }
//            if ($(".GetAllFeeds.active").length > 0) {
//                var Type = $(".GetAllFeeds.active").attr("type");
//                FeedBy = $(".FeedBy_Feeds.active").attr("value");
//                if (FeedBy == "All") {
//                    FeedBy = "";
//                    $("#feedby").html("All");
//                }
//                else {
//                    $("#feedby").html(FeedBy);
//                }
//                FeedChannelID = "0";
//                ParticipantTypeID = "";

//                if (Type == "HomePage") {

//                    ParticipantTypeID = "0";
//                }
//                else if (Type == "Group") {
//                    ParticipantTypeID = "7";
//                }
//                else if (Type == "Workteam") {
//                    ParticipantTypeID = "9";

//                }
//                else {

//                    ParticipantTypeID = "0";
//                }
//                ObjectTypeID = "0";
//                FeedTypeID = "0";
//            }
//        }

//        setTimeout(function () {
//            if (FeedTypeID == null) {
//                FeedTypeID = "0";
//            }
//            if (ParticipantTypeID == null) {
//                ParticipantTypeID = "0";
//            }
//            if (ObjectTypeID == null) {
//                ObjectTypeID = "0";
//            }
//            $.ajax({
//                type: "GET",
//                url: "/workplace/GetAllFeeds",
//                data: {PageName:"Index", FeedChannelID: FeedChannelID, FeedBy: FeedBy, ContactID: ContactID, PageNo: pageno, SearchID: SearchID, FeedID: "0", SearchString: "", ParticipantTypeID: ParticipantTypeID, ObjectTypeID: ObjectTypeID, FeedTypeID: FeedTypeID, Isposted: "1", DateUpto: "0", ExcludeContactID: "0" },
//                async: false,
//                success: function (response) {
//                    $(".pageloader").removeClass("showloader");
//                    $("#allfeeds").html(response);
//                    setTimeout(function () {
//                        dom_pxvalue();
//                    }, 1000)
//                    $(".FeedLocation").each(function () {
//                        var Latitude = $(this).attr("Latitude");
//                        var Longitude = $(this).attr("Longitude");
//                        var address = $(this).attr("address");
//                        SetmapToLocation(Latitude, Longitude, address, $(this));
//                    });
//                    $(".post-content").each(function () {
//                        if ($(this).find(".post-text")) {
//                            if ($(this).find(".post_text_seemore").length == 0) {
//                                if ($(this).find(".post-text").innerHeight() == 80) {
//                                    $(this).find(".post-text").after('<a href="#!" class="post_text_seemore padding9pxlr c_blue">See more</a>')
//                                }
//                            }
//                        }

//                    })
//                    $("body").removeClass("bottomloader");
//                    //$(".post-content .post-text").each(function () {

//                    //    if ($(this).parent().find(".post_text_seemore").length == 0) {
//                    //        if ($(this).innerHeight() == 80) {
//                    //            $(this).after('<a href="#!" class="post_text_seemore padding9pxlr c_blue">See more</a>')
//                    //        }
//                    //    }



//                    //});

//                }
//            })

//        }, 1000);

//        //window.location.reload();
//    }
//});
//var geocoder = "";
//var map = "";
//function SetmapToLocation(Latitude, Longitude, address, element) {

//    geocoder = new google.maps.Geocoder();
//    //geocoder.geocode({ 'address': address }, function (results, status) {
//      //  if (status === 'OK') {
//            Latitude = parseFloat(Latitude);
//            Longitude = parseFloat(Longitude);
//            var uluru = { lat: Latitude, lng: Longitude };
//            map = new google.maps.Map($(element)[0], {
//                center: uluru,
//                zoom: 13
//            });
//            var marker = new google.maps.Marker({
//                map: map,
//                position: uluru
//            });
//            $('<div/>').addClass('centerMarker').appendTo(map.getDiv())
//      //do something onclick
//      .click(function () {
//          var that = $(this);
//          if (!that.data('win')) {
//              that.data('win', new google.maps.InfoWindow({
//                  content: 'this is the center'
//              }));
//              that.data('win').bindTo('position', map, 'center');
//          }
//          that.data('win').open(map);
//      });
//        //} else {
//        //    //alert('Geocode was not successful for the following reason: ' + status);
//        //}
//    //});

//}