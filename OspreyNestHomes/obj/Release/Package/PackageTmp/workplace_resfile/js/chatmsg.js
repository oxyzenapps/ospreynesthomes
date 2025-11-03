 

//importScripts("jquery.min.js")
var i = 0;

function timedCount() {
    i = i + 1;
    postMessage("");
    
   setTimeout("timedCount()", 500);
}

timedCount();


onmessge = function (event) {

}

function getmsgs() {
    var inputlength = document.getElementsByClassName(".msgSearchID").length;
    var SearchID = $(".msgSearchID")[0];

    SearchID = $(SearchID).val();
    pageno = $(".msgPageNo")[0];
    pageno = $(pageno).val();
    pageno = parseInt(pageno) + 1;
    var FeedChannelID = $("#SendMessage").attr("sendtofeedchannelid");
    var CustomFriendListID = $("#SendMessage").attr("sendToCustomListID");
    if (CustomFriendListID != undefined) {
        FeedChannelID = "0";
    }
    var PrevMDay = $($(".comp_msg")[0]).attr("MDay");
    var FeedID = $($(".comp_msg")[0]).attr("FeedID");
    var myHtml=GetMyAllMessages(FeedChannelID, SearchID, pageno, "", CustomFriendListID, "0");
    if ($(".comp_msg[MDay='" + PrevMDay + "'][FeedID='" + FeedID + "']").length > 0) {
        $(".comp_msg[MDay='" + PrevMDay + "'][FeedID='" + FeedID + "']").each(function (i) {
            if (i != 0) {
                $($(".comp_msg[MDay='" + PrevMDay + "'][FeedID='" + FeedID + "']")[i]).remove();
            }
        });
    }

    var NewMDay = $($(".comp_msg")[0]).attr("MDay");
    if (PrevMDay != NewMDay) {
        $("#msgtime").addClass("ontranstop50pxblock");
        $("#msgtime").find("span").html(NewMDay);
        setTimeout(function () {
            $("#msgtime").removeClass("ontranstop50pxblock");
        }, 2000);

    }

    var msg_element_position = $(".chatmessage .msgPageNo.current_msges + div").position();
    var first_current_element_height = $(".chatmessage .msgPageNo.current_msges + div").height();
    var msg_element_position_top = "";
    if (msg_element_position != undefined) {
        msg_element_position_top = msg_element_position.top;
        var scrollpause = msg_element_position_top - first_current_element_height;
        var scrollpause_2ext = scrollpause - 10;
        $(this).scrollTop(scrollpause_2ext);

        var current_msg_value = $(".chatmessage .msgPageNo.current_msges").attr("value");
        var current_msg_value_prev = parseInt(current_msg_value) + 1;
        $(".chatmessage .msgPageNo").removeClass("current_msges")
        $('.chatmessage .msgPageNo[value="' + current_msg_value_prev + '"]').addClass("current_msges");


    }
    return myHtml;
}

function GetMyAllMessages(FeedChannelID, SearchID, PageNo, SearchString, CustomFriendListID, FeedID, type) {
    var result = "";
    $.ajax({
        type: "GET",
        url: "/workplace/GetAllMessages",
        data: { FeedChannelID: FeedChannelID, SearchID: SearchID, PageNo: PageNo, SearchString: SearchString, CustomFriendListID: CustomFriendListID, FeedID: FeedID },
        async: false,
        success: function (response) {
            result = response;
            if (PageNo != "1") {
                if (response != "No Record") {
                    $("#AllMessages").prepend(response);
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
            BindJsForHold();
            MessageFeedLocation();
            dom_pxvalue();
            $('.materialboxed').materialbox();


        }
    })
    return result;


}
function MessageFeedLocation() {
    $(".MessageFeedLocation").each(function () {
        var Latitude = $(this).attr("Latitude");
        var Longitude = $(this).attr("Longitude");
        var address = $(this).attr("address");
        SetMessagemapToLocation(Latitude, Longitude, address, $(this));
    });
}
var geocoder = "";
var map = "";
function SetMessagemapToLocation(Latitude, Longitude, address, element) {

    geocoder = new google.maps.Geocoder();
    geocoder.geocode({ 'address': address }, function (results, status) {
        if (status === 'OK') {
            Latitude = parseFloat(Latitude);
            Longitude = parseFloat(Longitude);

            map = new google.maps.Map($(element)[0], {
                center: { lat: Latitude, lng: Longitude },
                zoom: 13
            });
            map.setOptions({ draggable: false });
            var marker = new google.maps.Marker({
                map: "",
                position: results[0].geometry.location
            });
            $('<div/>').addClass('centerMarker').appendTo(map.getDiv())
      //do something onclick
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
        } else {
            //alert('Geocode was not successful for the following reason: ' + status);
        }
    });

}