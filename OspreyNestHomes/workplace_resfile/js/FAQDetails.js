//import { urlparser } from "modernizr";

var Latitude = "";
var Longitude = "";
let searchParamss = new URLSearchParams(window.location.search);
let type = searchParamss.get('type');
Latitude = searchParamss.get("Latitude");
Longitude = searchParamss.get("Longitude");
var FbAppId="";
var FbUserName="";
var FbUserEmail="";
var GoogleAppId="";
var GoogleUserName="";
var GoogleUserEmail="";
var SourceChannel="";

FbAppId=searchParamss.get("FbAppId");
FbUserName=searchParamss.get("FbUserName");
FbUserEmail=searchParamss.get("FbUserEmail");
GoogleAppId=searchParamss.get("GoogleAppId");
GoogleUserName=searchParamss.get("GoogleUserName");
GoogleUserEmail=searchParamss.get("GoogleUserEmail");
SourceChannel=searchParamss.get("type");
var ApplicantID = "";
if (FbAppId != null && FbAppId != "") {
    UpdateFbGoogle(ApplicantID, 5, FbUserName, FbUserEmail, FbAppId, "Facebook");
}
if (GoogleAppId != null && GoogleAppId != "") {
    UpdateFbGoogle(ApplicantID, 5, GoogleUserName, GoogleUserEmail, GoogleAppId, "Google");
}


var Amount = "";
var app = angular.module("FAQ", []);

app.controller("FAQRecord", function ($scope, $http) {
    $scope.urlParam = function (name) {
        var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
        if (results == null) {
            return null;
        }
        else {
            return decodeURI(results[1]) || 0;
        }
    }
    var TagTypeData = $scope.urlParam('TagTypeData');
    var ProductID = $scope.urlParam('DeliveryDesignID');
    var PropertyID = 3;
    if (TagTypeData == undefined)
    {
        TagTypeData = 'ProductID';
    }
    if (TagTypeData == "PageID") {
        PropertyID = urlParam("id");
    }
    //var PropertyID = $scope.urlParam('ProductID');

    
  
    $http.get('https://www.oxyzenhomes.com/RentalApp/Property/GetReviews?WebsiteID=9&contact_id=&TagTypeData=' + TagTypeData + '&id=' + PropertyID).then(function mySuccess(response) {
        $scope.Reviews = response.data;
    });
    
    $http.get("https://www.oxyzenhomes.com/RentalApp/Property/GetAllReviewReply?RootNodeID=" + urlParam("RootNodeID") + "&ParentThreadID=" + urlParam("ThreadID") + "&WebsiteID=3&ThreadID=" + urlParam("ParentThreadID")).then(function (response) {
        $scope._List_ReviewMaster = response.data;
    });
    $http.get("https://www.oxyzenhomes.com/RentalApp/Property/GetAllReviewReply?RootNodeID=" + urlParam("RootNodeID") + "&ParentThreadID=" + urlParam("ParentThreadID") + "&WebsiteID=3&ThreadID=" + urlParam("ThreadID")).then(function (response) {
        $scope.List_ReviewMaster = response.data;
    });
    $http.get("https://www.oxyzenhomes.com/RentalApp/Property/FAQTopics?HomeBookID=" + $scope.urlParam('HomeBookID') + "&SectionID=" + $scope.urlParam('SectionID') + "&TopicID=" + $scope.urlParam('TopicID')).then(function (response)
    {
        $scope.FAQTopics = response.data;
        if (response.data.Topic_Header != null)
        {                   
            $("#Topic_Header").append(response.data.Topic_Header);        
        }
        if(response.data.Topic_Body != null)
        {
            $("#Topic_Body").append(response.data.Topic_Body);
          
        }
        if (response.data.Topic_Footer != null) {
            $("#Topic_Footer").append(response.data.Topic_Footer);
            
        }
        
    });
    function htmlToPlaintext(text)
    {
        return text ? String(text).replace(/<[^>]+>/gm, '') : '';
    }   
});


//function GetCustomerAppID() {
//    var CustomerAppID = "";
//    $.ajax({
//        type: "GET",
//        url: "https://www.oxyzenhomes.com/RentalApp/Property/GetCustomerAppID",
//        data: { Latitude: "", Longitude: "" },
//        async: false,
//        success: function (response) {
//            CustomerAppID = response;

         
//        }
//    })
//    return CustomerAppID;
//}


function AllReviews()
{

    var TagTypeData = urlParam("TagTypeData");
    var DeliveryDesignID = urlParam("DeliveryDesignID");   
    window.location.href = "/Main/AllReviewss?TagTypeData=" + TagTypeData + "&DeliveryDesignID=" + DeliveryDesignID;
}
function ReplyData(e)
{
    $(e).parent().parent().next().slideToggle();
}
function ReplyData1(e)
{
    $(e).next().slideToggle();
}

function getlocality1(latitude, longitude) {
    return new Promise(function (resolve, reject) {
        var request = new XMLHttpRequest();

        var method = 'GET';
        var url = 'https://maps.googleapis.com/maps/api/geocode/json?key=AIzaSyC1dfOwGL9-4hEDTVAKePnjNPhA_SLH4pE&latlng=' + latitude + ',' + longitude + '&sensor=true';
        var async = true;

        request.open(method, url, async);
        request.onreadystatechange = function () {
            if (request.readyState == 4) {
                if (request.status == 200) {
                    var data = JSON.parse(request.responseText);
                    var Locality = data.results[0].formatted_address;
                    var City = data.results[0].address_components[3].long_name;
                    $("#locality").val(Locality);
                    $("#City").text(City);
                    //resolve(address);
                }
                else {
                    reject(request.status);
                }
            }
        };
        request.send();
    });
};


function LikeClick(e) {
    $(e).toggleClass("checked");
  
}
function DisLikeClick(e) {
    $(e).toggleClass("checked");
    
}


function SubmitReply(e)
{
    var count = 0;
    var page = $(e).attr("page");
    if (page != "index")
    {
        page = "AllReviews";
    }
    var ContactID = $("#txthiddenapplicantid").val();
    if (ContactID == "" || ContactID==undefined)
    {
        ContactID = $("#cookies").val();
        if (ContactID == "" && ContactID == undefined)
        {
            count = 1;
            window.location.href = "NovaGold/UserLogin?type=backtologin";
        }

        
    }
    if(count==0)
    {
        var Tagtypedata = "";
        var tags = urlParam("TagTypeData");
        var PropertyID = urlParam("PropertyID");
        if (tags == "WebsiteID") {
            Tagtypedata = "WebsiteID-6-gold.novabills.com";
        }
        else if (tags == "PropertyID") {
            Tagtypedata = "PropertyID-" + PropertyID + "-Rental.OxyzenHomes.com";
        }
        else if (tags == null)
        {
            Tagtypedata = "WebsiteID-6-gold.novabills.com";
        }
        var txtbankreviewername = $("#txthiddenname").val();
        var txtbankrevieweremail = $("#txthiddenemail").val();;
        var ThreadID = $(e).attr("ThreadID");
        var Contact_Text = $("#comment").val();
        var RootNoteID = $(e).attr("RootnodeID");
        if (RootNoteID == undefined) {
            RootNoteID = ThreadID;
        }
        var datais = {
            
            'ContactID': ContactID,
            'ContactText': Contact_Text,
            'NextThreadID': ThreadID,
           
        };
        $.ajax({
            type: "POST",
            url: "https://www.oxyzenhomes.com/RentalApp/Overview/Insert_ReviewComment",
            data: datais,
            success: function (response) {

                $("#comment").val("");
                //window.location.href = "/RentalApp/Property/AllReviews";
                
                window.history.back();
            },
            failure: function (response) {
            },
            error: function (response) {
                alert("Something Went Wrong.");
            }
        });
    }
   
}

function ViewReplies(e)
{
    var ParentThreadID = $(e).attr("ParentThreadID");
    var RootnodeID = $(e).attr("RootNodeId");
    $(e).toggleClass("rotateE");
    if ($(e).parent().parent().next().hasClass("replybox")) {
        $(e).parent().parent().next().slideToggle();
    }
    else {
    }
    if ($(e).hasClass("rotateE")) {
        $.ajax({
            type: "GET",
            url: "https://www.oxyzenhomes.com/RentalApp/Property/GetAllReviewReply",
            data: { RootNodeID: RootnodeID, ParentThreadID: ParentThreadID, WebsiteID: 9 },
            success: function (response) {
                var abc = response;
                $(e).parent().parent().next().html("");
                $.each(response, function (i) {
                    $(e).parent().parent().next().append('<div class="commentbocxE">' +
                                '<div class="contentbocxE">                                                                                 ' +
                                '    <div class="profilebocxE">                                                                             ' +
                                '        <div class="profilephotoE"><img src="' + response[i].GuestPic + '"></div>                          ' +
                                '        <div class="profileinfoE">                                                                         ' +
                                '            <div class="nameE">' + response[i].GuestName + '</div>                                         ' +
                                '            <div class="shortinfo"> <span class="timeE">' + response[i].ReviewDate + '</span></div>     ' +
                                '        </div>                                                                                             ' +
                                '        <div class="moreE">                                                                                ' +
                                '            <a href="#!"><i class="material-icons"> more_vert </i></a>                                     ' +
                                '            <ul class="moreElink">                                                                         ' +
                                '                <li><a class="openmodel" data-toggle="modal" data-target="#myModal" ThreadID="' + response[i].Review_ThreadId + '">Report</a></li>                                                           ' +
                                '                <li><a class="sendreplytocomment" ThreadID="' + response[i].Review_ThreadId + '" ParentThreadID="' + response[i].ParentThreadID + '" RootNodeID="' + response[i].RootNodeId + '">Reply</a></li>                                             ' +
                                '            </ul>                                                                                          ' +
                                '        </div>                                                                                             ' +
                                '    </div>                                                                                                 ' +
                                '    <div class="mycommentE">                                                                               ' +
                  response[i].GuestText +

                '</div>' +
                '<a href="#!" class="contlink">' +
                '    <span class="contired">Continue Reading</span><span class="text-center arwtop">' +
                '        <i class="material-icons">' +
                '            keyboard_arrow_up' +
                '        </i>' +
                '    </span>' +
                '</a>' +
                '<div class="gotoEinfo">' +
                '    <div class="statusbarE">' +
                '        <ul class="vote">' +
                '            <li><a class="votebtn upvote ReportReason thumps" Interaction_type="Upvote"  ThreadID="' + response[i].Review_ThreadId + '"><i class="material-icons"> thumb_up_alt</i></a><span id="TotalUpvote" class="TotalUpvote" GuestUpvote="' + response[i].GuestUpvote + '" ThreadID="' + response[i].Review_ThreadId + '">' + response[i].TotalUpvote + '</span></li>' +

                '            <li><a class="votebtn ReportReason thumps" Interaction_type="Downvote" ThreadID="' + response[i].Review_ThreadId + '"><i class="material-icons"> thumb_down_alt </i></a><span id="TotalDownvote" class="TotalDownvote" GuestDownvote="' + response[i].GuestDownvote + '" ThreadID="' + response[i].Review_ThreadId + '">' + response[i].TotalDownvote + '</span></li>' +
                ' <li><a class="ReportReason cobtnE" ThreadID="' + response[i].Review_ThreadId + '" GuestHelpful="' + response[i].GuestHelpful + '" Interaction_type="Helpful">Helpful</a></li>' +
                ' <li class="rightE"> <a href="#!" class="replydrpbtn" onclick="ViewReplies(this)" ParentThreadID="' + response[i].Review_ThreadId + '" RootnodeID="' + response[i].RootNodeId + '"><span class="replycount">'+response[i].Count+'</span> <span class="settext">Reply</span><i class="material-icons">expand_more</i></a>  </li>' +

                '        </ul>' +
                '        <div class="replybox">' +


                '        </div>' +

                '    </div>' +
                '</div>' +


            '</div>' +

    '    </div>');
                });

                $(".TotalDownvote").each(function () {
                    if (parseInt($(this).attr("GuestDownvote")) > 0) {
                        $(this).prev().addClass("thumbactive");
                    }
                });
                $(".TotalUpvote").each(function () {
                    if (parseInt($(this).attr("GuestUpvote")) > 0) {
                        $(this).prev().addClass("thumbactive");
                    }
                });
                $(".ReportReason[Interaction_type=Helpful]").each(function () {
                    if (parseInt($(this).attr("GuestHelpful")) > 0) {
                        $(this).addClass("activecobtn");
                    }
                });
            }
        });

    }


}

function CloseReplies(e)
{
    $(e).parent().next().next().next().html("");
    $(e).prev().show();
    $(e).hide();
}


$(document).on("click", ".openmodel", function () {
    var ThreadID = $(this).attr("ThreadID");
    $("#SubmitReport").attr("ThreadID", ThreadID);
})
$(document).on("click", ".ReportReason", function () {
    var button = $(this);
    var ThreadID = $(this).attr("ThreadID");
    var Interaction_type = $(this).attr("Interaction_type");
    var WebsiteID = 5;
    var Report_Description = $("#ReportMessage").val();

    var ReportingReasonID = $("#ReportingReason").val();
    if (Interaction_type != 'Report')
    {
        ReportingReasonID = 0;
    }
  
    $.ajax({
        type: "GET",
        url: "https://www.oxyzenhomes.com/RentalApp/Property/insert_ThirdParty_Interactions",
        data: { ThreadID: ThreadID, Interaction_type: Interaction_type, Report_Description: Report_Description, WebsiteID: 9, ReportingReasonID: ReportingReasonID },
        async: false,
        success: function (response) {
            $("#ReportMessage").val('');
            var TotalDownvote = $("#TotalDownvote").html();
            var TotalUpvote = $("#TotalUpvote").html();
          
            if(Interaction_type=='Upvote')
            {
               
                $("#TotalUpvote[ThreadID='" + ThreadID + "']").html(response.Upvote);
                $("#TotalUpvote[ThreadID='" + ThreadID + "']").prev().addClass("thumbactive");
                
                $("#TotalDownvote[ThreadID='" + ThreadID + "']").html(response.Downvote);
                $("#TotalDownvote[ThreadID='" + ThreadID + "']").prev().removeClass("thumbactive");
            }
            else if (Interaction_type == 'Downvote') {
               
                $("#TotalUpvote[ThreadID='" + ThreadID + "']").html(response.Upvote);
                $("#TotalUpvote[ThreadID='" + ThreadID + "']").prev().removeClass("thumbactive");
                $("#TotalDownvote[ThreadID='" + ThreadID + "']").html(response.Downvote);
                $("#TotalDownvote[ThreadID='" + ThreadID + "']").prev().addClass("thumbactive");
            }
            else if (Interaction_type == 'Helpful') {
                button.addClass("activecobtn");
                //$("a.ReportReason").css({ "background-color": "lightgreen" });
            }
        }
    })
});



$(document).on("change", "#ReportMessage", function () {
    var value = $(this).val();
    if (value == "") {
        $("#ReportingReason").attr("disabled", false);
    }
    else {
        $("#ReportingReason").attr("disabled", true);
    }
})
$(document).on("change", "#ReportingReason", function () {
    var value = $(this).val();
    var text = $("#ReportingReason option:selected").attr("class");
    if (value == "0") {
        $("#ReportMessage").attr("disabled", false);
        $("#ReportMessage").val('');
    }
    else {
        $("#ReportMessage").attr("disabled", true);
        $("#ReportMessage").val(text);
    }
})
urlParam = function (name) {
    var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
    if (results == null) {
        return null;
    }
    else {
        return decodeURI(results[1]) || 0;
    }
}
$(document).on("click", "#ReviewPage", function () {
    
    var FeedChannelPageID = urlParam("FeedChannelPageID");
    var PageName = urlParam("PageName");


    window.location.href = "/Home/Review?TagTypeData=PageID&PageID=" + FeedChannelPageID + "&PageNamePage=" + PageName + "&PageType=PagesSinglePage&backpage1=" + window.location.href;
});

$(document).on("click", ".gotallcomments", function () {
    var RootNodeID = $(this).attr("RootNodeID");
    var ParentThreadID = $(this).attr("ThreadID");
    var TagTypeData = urlParam("TagTypeData");
    var PropertyID = urlParam("PropertyID");
    window.location.href = "/workplace/AllCommentsReviews?RootNodeID=" + RootNodeID + "&ThreadID=" + ParentThreadID + "&TagTypeData=" + TagTypeData + "&PropertyID=" + PropertyID + "&WebsiteID=3";
});

$(document).on("click", ".sendreplytocomment", function () {
    var RootNodeID = $(this).attr("RootNodeID");
    var ParentThreadID = $(this).attr("ParentThreadID");
    var ThreadID = $(this).attr("ThreadID");
    var TagTypeData = urlParam("TagTypeData");
    var PropertyID = urlParam("PropertyID");
    window.location.href = "/workplace/SendReplytoComment?RootNodeID=" + RootNodeID + "&ThreadID=" + ThreadID + "&ParentThreadID="+ParentThreadID+"&TagTypeData=" + TagTypeData + "&PropertyID=" + PropertyID + "&WebsiteID=3";
})
//$(document).on("click", "#BackFromReviews", function () {
   
//        window.location.href = "/Main/Homepage";
    
//});

