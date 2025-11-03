//var geocoder="",map="",loadScript=0,LoadGoogleMap=function(e){var t={zoom:null==e.mapZoom?14:e.mapZoom,center:new google.maps.LatLng(e.latitude,e.longitude),mapTypeId:google.maps.MapTypeId.ROADMAP,radius:1500},a=new google.maps.Marker({position:new google.maps.LatLng(e.latitude,e.longitude),map:map});a.Circle=new google.maps.Circle({center:new google.maps.LatLng(e.latitude,e.longitude),radius:100,map:map}),null!=e.mapId&&(map=new google.maps.Map($(e.mapId)[0],t),a.Circle=new google.maps.Circle({center:new google.maps.LatLng(e.latitude,e.longitude),radius:1e3,map:map,color:"Red"}),a.setMap(map))},GoogleMap=function(e){var t;if($(e.mapId).html(""),"CurrentLocation"==e.type){var a;null!=e.ContactID?(isAndroid?(a=1,window.location.href="intent://CheckInFlag=0&FeedID=0#Intent;scheme=http;"):a=isIphone?1:-1,$.ajax({type:"Post",url:"/workplace/ode_get_current_location",data:{WebsiteID:"9",ContactID:e.ContactID,FeedChannelID:"0"},async:!1,success:function(o){t=0!=o.length?Object.assign(o[0],{mapId:e.mapId,sts:"success",updlocsts:a}):{sts:"nodata",updlocsts:a}},error:function(e){t={sts:"Error",updlocsts:a}}})):console.log("Contact Id is Missing")}else{if(e.latitude=null==e.latitude?$("#Latitude").val():e.latitude,e.longitude=null==e.longitude?$("#Longitude").val():e.longitude,e.ApiKEy=null==e.ApiKEy?$("#GoogleApiKey").val():e.ApiKEy,e.latitude,e.longitude,null!=e.ApiKEy)if(0==loadScript){var o=document.createElement("script");o.src="https://maps.googleapis.com/maps/api/js?key="+e.ApiKEy+"&libraries=places&location="+e.latitude+","+e.longitude+"&radius=1000",o.type="text/javascript",document.getElementsByTagName("head")[0].appendChild(o);var l=" .centerMarker { position: absolute; background: url(https://www.oxyzenhomes.com/Areas/RentalApp/images/marker.png) no-repeat;   top: 50%; left: 50%; z-index: 1;  margin-left: -10px; margin-top: -34px;   height: 34px; width: 35px; background-size: contain; cursor: pointer; }";head=document.head||document.getElementsByTagName("head")[0],style=document.createElement("style"),style.type="text/css",style.styleSheet?style.styleSheet.cssText=l:style.appendChild(document.createTextNode(l)),head.appendChild(style),o.onload=function(){LoadGoogleMap(e),loadScript=1}}else LoadGoogleMap(e);else console.log("check all Parameter -- lat,long,apikey");t={mapbindsts:"success"}}return t};
var geocoder = "", map = "", loadScript = 0;;
var LoadGoogleMap = function (obj) {

    obj["locations"] = obj.locations ? obj.locations : [{ lat: obj.latitude, lng: obj.longitude }]
    
    var mapOptions = {
        zoom: (obj.mapZoom == undefined) ? 14 : obj.mapZoom,
        center: new google.maps.LatLng(obj.locations[0].lat, obj.locations[0].lng),
        mapTypeId: google.maps.MapTypeId.ROADMAP,
        radius: 1500,
    };
    var marker = []
    var infoWindow = new google.maps.InfoWindow();
    obj.locations.forEach(item => {
        let markerItem = new google.maps.Marker({
            position: new google.maps.LatLng(item.lat, item.lng),
            map: map,
            title: item.title ? item.title : '',
            
        })
        if (item.pinInfoWindowContent) {
                  /*let infoWindow = new google.maps.InfoWindow({
                    content: item.pinInfoWindowContent
                });*/
            markerItem.addListener("click", function () {
                infoWindow.setContent(item.pinInfoWindowContent)
                infoWindow.open(map, markerItem);
                });
              }

       /* google.maps.event.addListener(markerItem, "click", function () {
            alert("Latitude: " + item.lat);
        });*/
        marker.push(markerItem);

    })

    //Circle circle = map.addCircle(new CircleOptions()
    //    .center(new LatLng(latitude, longitude))
    //    .radius(10000)
    //    .strokeColor(Color.RED)
    //    .fillColor(Color.BLUE));

    if (obj.mapId != undefined) {
        map = new google.maps.Map($(obj.mapId)[0], mapOptions);
        marker[0].Circle = new google.maps.Circle({
            center: new google.maps.LatLng(obj.locations[0].lat, obj.locations[0].lng),
            radius: 1000,
            map: map,
            color: 'red'
        });
         
      

        //$('<div/>').addClass('centerMarker').appendTo(map.getDiv())
        //     .click(function () {
        //        var that = $(this);
        //        if (!that.data('win')) {
        //            that.data('win', new google.maps.InfoWindow({
        //                content: 'this is the center'
        //            }));
        //            that.data('win').bindTo('position', map, 'center');
        //        }
        //        that.data('win').open(map);
        //     });
        marker.forEach(mark => {

            
            


            mark.setMap(map);
        })
         

    }



}
function detectDeviceType() {
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;

    if (/android/i.test(userAgent)) {
        return "Android";
    } else if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) {
        return "iOS";
    } else {
        return "Other";
    }
}
var GoogleMap = function (obj) {
    $(obj.mapId).html("");
    var Data;
    debugger
    if (obj.type == "CurrentLocation") {
        var updlocsts;
        if (obj.ContactID != undefined) {
            var intent;
            let deviceType = detectDeviceType()
            if (deviceType == "Android") {
                updlocsts = 1
                window.location.href = "intent://CheckInFlag=0&FeedID=0#Intent;scheme=http;";
                intent="called:intent://CheckInFlag=0&FeedID=0#Intent;scheme=http;"
            }
            else if (deviceType == "iOS") {
                updlocsts = 1
                intent = "called:iphone"
            }
            else {
                updlocsts = -1
            }

            $.ajax({
                type: "Post",
                url: "/workplace/ode_get_current_location",
                data: { WebsiteID: "9", ContactID: obj.ContactID, FeedChannelID: "0" },
                async: false,
                success: function (response) {
                    if (response.length != 0) {
                        if (obj.alert) {
                            alert("ContactID:" + obj.ContactID + "\ndeviceType:" + deviceType + "\nAddress:" + response[0].Address + "\nIntent:" + intent)
                             }
                        Data = Object.assign(response[0], { mapId: obj.mapId, sts: 'success', updlocsts: updlocsts });
                    } else {
                        Data = { sts: 'nodata', updlocsts: updlocsts };
                    }
                   },
                error: function (response) {
                    Data = { sts: 'Error', updlocsts: updlocsts };
                 }
            });


        } else {
            console.log("Contact Id is Missing")
        }


    }
    else {
        obj.latitude = (obj.latitude == undefined) ? $("#Latitude").val() : obj.latitude
        obj.longitude = (obj.longitude == undefined) ? $("#Longitude").val() : obj.longitude
        obj.ApiKEy = (obj.ApiKEy == undefined) ? $("#GoogleApiKey").val() : obj.ApiKEy

        if (((obj.latitude != undefined && obj.longitude != undefined) || obj.locations != undefined) && obj.ApiKEy != undefined) {
            if (loadScript == 0) {
                var script = document.createElement("script");
                script.src = "https://maps.googleapis.com/maps/api/js?key=" + obj.ApiKEy + "&libraries=places&location=" + obj.latitude + "," + obj.longitude + "&radius=1000";
                script.type = "text/javascript";
                document.getElementsByTagName("head")[0].appendChild(script);
                var css = /*obj.mapId + */' .centerMarker { position: absolute; background: url(https://www.oxyzenhomes.com/Areas/RentalApp/images/marker.png) no-repeat;   top: 50%; left: 50%; z-index: 1;  margin-left: -10px; margin-top: -34px;   height: 34px; width: 35px; background-size: contain; cursor: pointer; }'
                head = document.head || document.getElementsByTagName('head')[0],
                    style = document.createElement('style');
                style.type = 'text/css';
                if (style.styleSheet) {
                    style.styleSheet.cssText = css;
                } else {
                    style.appendChild(document.createTextNode(css));
                }
                head.appendChild(style);
                script.onload = function () {
                    LoadGoogleMap(obj);
                    loadScript = 1
                }
            } else { LoadGoogleMap(obj); }

        } else {
            console.log("check all Parameter -- lat,long,apikey");
        }
        Data = { mapbindsts: 'success' };
    }

    return Data
}

