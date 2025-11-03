
var app = angular.module("Property", []);
app.controller("Overview", function ($scope, $http) {

    $scope.urlParam = function (name) {
        var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
        if (results == null) {
            return null;
        }
        else {
            return decodeURI(results[1]) || 0;
        }
    }
    var PropertyID = 0;
    var TagTypeData = $scope.urlParam('TagTypeData');
    var ProductID = $scope.urlParam('ProductID');
    if (TagTypeData == "PageID") {
        ProductID = $scope.urlParam('PageID');
    }
    if (TagTypeData == undefined || TagTypeData == "null")
    {
        TagTypeData = 'ProductID';
    }
    $http.get('/Home/ReviewParameter?WebsiteID=9&GuestID=&TagTypeData=' + TagTypeData + '&PropertyID=' + ProductID).then(function mySuccess(response) {
            $scope.ReviewParameter = response.data;
        });
});




function sendapi(record) {
    var apiresponse = "";
    var hidappid = 'APL-5';
    if (hidappid != null && hidappid != "") {
        $.ajax({
            type: "POST",
            url: "/Interactions/Index",
            data: record,
            async: false,
            success: function (response) {
               
                    alert("Thank you,Owner, will get back to you shortly");
                

                //$("#ProjectOffers").hide();
                //RefreshSaleListing();
                //window.location.reload();
                apiresponse = response;
            },
            error: function (response) {
            }
        });
    }
    else {
        alert("Please Firstly Login in our website....");
    }
    return apiresponse;
}

$(".closebtn").click(function () {

    $(".popup").addClass("popclose");
    $(".popup").removeClass("popopen");
    //$("#popupback").hide();
    //$("#popupback").removeAttr("style");
});
$.urlParam = function (name) {
    var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
    if (results == null) {
        return null;
    }
    else {
        return decodeURI(results[1]) || 0;
    }
}





$('#modalpic').modal();
$('#modalproof').modal();
$("#myFile").change(function () {
    readURL(this);
})
function readURL(input) {
    if (input.files && input.files[0]) {
        var reader = new FileReader();

        reader.onload = function (e) {
            $('#GuestDocument')
                .attr('src', e.target.result)
            ;
        };

        reader.readAsDataURL(input.files[0]);
    }
}


submitDocument = function () {


    var file = document.getElementById("myFile").files[0];
    var data = new FormData();
    data.append("File", file);
    data.append("transactionid", $("#transactionid").val());
    data.append("guestid", $("#guestIDpic").val());

    $.ajax({
        cache: false,
        type: "POST",
        url: '/Property/insertGuestDocument',
        data: data,
        processData: false,
        contentType: false,
        complete: function (data) {
            $("#guestIDpic").val("0");
            M.toast({ html: 'Document Uploaded Successfully' });
            angular.element(document.getElementById('transactionid')).scope().Getguest();
            $('#modalproof').modal().close();

        },
        error: function (xhr, ajaxOptions, thrownError) {

        },
        traditional: true
    });



};

function StarClick(e)
{

    $(e).toggleClass("checked");
    if ($(e).prevAll().length == 0)
    {
        $(e).toggleClass("checked");
    }
    $(e).nextAll().removeClass("checked");
    $(e).prevAll().addClass("checked");
}

function urlParam(name) {
    var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
    if (results == null) {
        return null;
    }
    else {
        return decodeURI(results[1]) || 0;
    }
}
function ReviewRating()
{
    
    var PageName = urlParam('PageName');
    //var ddlproid = ProjectID;
    //var ddlproidtext = projectname;
    if (PageName == "SinglePage") {
        projectrentpart = sessionStorage.getItem("ProjectRentPart");
    }
    //var PropertyID = urlParam('PropertyID');
    var projectrentpart = "";
    var Tagtypedata = "";
    var tags = urlParam("ProductID");
    var ProductID = urlParam("ProductID");
    var Type = urlParam("TagTypeData");
    var PageType = urlParam("PageType");
    if (PageType == "PagesSinglePage") {
        tags = urlParam("PageID");
        var PageID = urlParam("PageID");
        PropertyID = urlParam("PageID");
        var PageNamePage = urlParam("PageNamePage");
        Tagtypedata = "PageID-" + PageID +"-"+ PageNamePage;

    }
    else {
        tags = urlParam("ProductID");
        ProductID = urlParam("ProductID");
        PropertyID = urlParam("PropertyID");
        Tagtypedata = "ProductID-" + ProductID + "-grapevine.work.com";

    }
    
    var txtbankreviewername = $("#txthiddenname").val();
    var txtbankrevieweremail = $("#txthiddenemail").val();;
    var txtbanktitle = $("#txttitle").val();
    var txtbankreview = $("#txtreview").val();
    var dynamicbankratings = "";
    var ContactID = $("#txthiddenapplicantid").val();
    var scoreis = 0;
    $(".RatingStar").each(function () {
        var parameterid = $(this).attr("ParameterID");
        scoreis = $(".checked.RatingStar[parameterid='" + parameterid + "'").length;
        if (dynamicbankratings.indexOf(parameterid) == -1) {
            dynamicbankratings += parameterid + "-" + scoreis + ",";
        }
    });
    dynamicbankratings = dynamicbankratings.substring(0, dynamicbankratings.length - 1); 
    var datais = {
        'website_id': '9',
        'applicant_id': ContactID,
        'Interaction_TypeID': '1',
        'Tagtypedata': Tagtypedata,
        'ThreadTitle': txtbanktitle,
        'ContactText': txtbankreview,
        'RatingParameter': Tagtypedata + "/" + dynamicbankratings,
        'Name': txtbankreviewername,
        'Email': txtbankrevieweremail,
        'NextThreadID':'',
        'ThreadType':'New',
        'RootNodeId':0,
    };  
    $.ajax({
        type: "POST",
        url: "/Home/insert_interactionapi_testreview",
        data: datais,
        success: function (response) {
            alert("Review Submitted Successfully");
            $("#txtdevelopertitle").val("");
            $("#txtdeveloperreview").val(""); 
            if (Type == "PageID") {
                alert("Review Successfully Submitted.");
            }
            else {
                window.location.href = "/workplace/ShopProducts?FeedListCategoryID=3&FeedListTopicID=1043"                                         
            }
        },
        failure: function (response) {
        },
        error: function (response) {
            alert("Something Went Wrong.");
        }
    });
}



