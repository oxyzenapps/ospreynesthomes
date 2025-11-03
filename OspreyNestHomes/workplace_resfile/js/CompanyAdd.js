
var month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

app.controller("CompanyAddPage", function ($scope, $http, $timeout, $filter, $compile) {

    $(document).on("keyup", ".SearchLocation_search", function () {
        var SearchString = $(this).val();
        if (SearchString.length >= 3) {
            $http.get("/workplace/ode_get_location_search?SearchString=" + SearchString).then(function mySuccess(response) {
                $scope.location_search = response.data;
            });
        }

    });
    $(document).on("click", ".SetCompanyCity", function () {
        var CityID = $(this).attr("CityID");
        var LocalityID = $(this).attr("LocalityID");
        var placename = $(this).attr("placename");
        $("#CityLocalityCompany").val(placename);
        $("#CityLocalityCompany").attr("CityID", CityID);
        $("#CityLocalityCompany").attr("LocalityID", LocalityID);
        M.updateTextFields();
    });

    $(document).on("click", ".OpenAddConmpany", function () {
        $("#ProfileCompanyAdd").modal();
        $("#ProfileCompanyAdd").modal("open");
        FeedChannelPageType();

    })
    $(document).on("click", ".PageType", function () {
        $("#PageType").modal();
        $("#PageType").modal("open");

    })
    $(document).on("click", ".OpenPageCategory", function () {
        $("#PageCategory").modal();
        $("#PageCategory").modal("open");

    })
    function FeedChannelPageType() {
        $.ajax({
            type: "Post",
            url: "../workplace/bindCRM_FeedChannelPageType",
            data: {
            },
            async: true,
            success: function (response) {
                $.each(response, function (i) {
                    $("#PageTypeDiv").append("<a href='#!' class='modal-close padding10px d-block borderbottom1pxed fc_inherit fz_inherit SetPageType' FeedChannelPageTypeID='" + response[i].FeedChannelPageTypeID + "' FeedChannelPageType='" + response[i].FeedChannelPageType + "'>" + response[i].FeedChannelPageType + "</a>")
                })

                $('.companySelect').formSelect();
            },
            error: function (response) {
            }
        });
    }
    $(document).on("click", ".OpenPageCategory", function () {
        var FeedChannelPageTypeID = $("#CompanyPageType").attr("FeedChannelPageTypeID");
        crm_get_Feed_PageCategory(FeedChannelPageTypeID);
    })
    function crm_get_Feed_PageCategory(FeedChannelPageTypeID) {
        $.ajax({
            type: "Post",
            url: "../workplace/crm_get_Feed_PageCategory",
            data: {
                FeedChannelPageTypeID: FeedChannelPageTypeID
            },
            async: true,
            success: function (response) {
                $.each(response, function (i) {
                    $("#PageCategoryDiv").append("<a href='#!' class='modal-close padding10px d-block borderbottom1pxed fc_inherit fz_inherit SetPageCategory' FeedChannelPageCategory='" + response[i].FeedChannelPageCategory + "' FeedChannelPageCategoryID='" + response[i].FeedChannelPageCategoryID + "'>" + response[i].FeedChannelPageCategory + "</a>")
                })
            },
            error: function (response) {
            }
        });
    }

    $(document).on("click", ".SetPageType", function () {
        var FeedChannelPageTypeID = $(this).attr("FeedChannelPageTypeID");
        var FeedChannelPageType = $(this).attr("FeedChannelPageType");
        $("#CompanyPageType").attr("FeedChannelPageTypeID", FeedChannelPageTypeID);
        $("#CompanyPageType").val(FeedChannelPageType);
    })
    $(document).on("click", ".SetPageCategory", function () {
        var FeedChannelPageCategory = $(this).attr("FeedChannelPageCategory");
        var FeedChannelPageCategoryID = $(this).attr("FeedChannelPageCategoryID");
        $("#CompanyPageCategory").attr("FeedChannelPageCategoryID", FeedChannelPageCategoryID);
        $("#CompanyPageCategory").val(FeedChannelPageCategory);
    })
    //function CompanyProfileCompany(Company_ID) {
    //    $.ajax({
    //        type: "Post",
    //        url: "../web/CompanyProfileCompany",
    //        data: {
    //            Company_ID: Company_ID
    //        },
    //        async: true,
    //        success: function (response) {

    //            $("#company_profiledetail").html(response);
    //            var Mode = GetParameterValues("Mode");
    //            if (Mode == "Edit") {
    //                $(".EditShowHide").removeClass("hide");
    //            }
    //            else {
    //                $(".EditShowHide").addClass("hide");
    //            }
    //        },
    //        error: function (response) {
    //        }
    //    });
    //}
    $(".tabbtnW").click(function () {

        if ($(this).hasClass("activeW")) {
            $(this).removeClass("activeW");
        }
        else {
            $(".tabbtnW").removeClass("activeW");
            $(this).addClass("activeW");
        }


    });

    function urlParam(name) {
        var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
        if (results == null) {
            return null;
        }
        else {
            return decodeURI(results[1]) || "";
        }
    }
    $(document).on('click', '.donesearch,#htmldesc', function () {
        //CKEDITOR.replace('editor1');
        //CKEDITOR.instances['txtprofile'].setData($("#htmldataAppend").text());
        tinymce.get('txtprofile').setContent($("#htmldataAppend").text());
        $("#searchfield_profileCompany").modal("open")
    });
    $(document).on('click', '.savehtmlData', function () {
        var obj = tinyMCE.get('Editor_Text').getContent();
        $("#htmldataAppend").text(obj);
        $("#searchfield_profileCompany").modal("close")
    });

    var CompanyLogo = "";
    var CompanyBanner = "";
    function GetTodayDate() {
        var tdate = new Date();
        var dd = tdate.getDate(); //yields day
        var MM = tdate.getMonth() + 1; //yields month
        var yyyy = tdate.getFullYear(); //yields year
        if (parseInt(dd) < 10) {
            dd = "0" + dd;
        }
        if (parseInt(MM) < 10) {
            MM = "0" + MM;
        }
        var currentDate = yyyy + "-" + (MM) + "-" + dd;

        return currentDate;
    }
    $(document).on("click", "#submitCompany", function () {
        var Mode = $(this).attr("Mode");
        var name = $('#txtname').val();
        var BrandName = $("#BrandName").val();
        var UrlType = $(this).attr("type");
        var Company_Typeid = $('#txtCompanytypeId').val();
        var TaxStatusID = $('#txtTaxStatusID').val();
        var Established_Since = $('#txtestablishedsince').val();
        if (Established_Since == "") {
            Established_Since = GetTodayDate();
        }
        else {
            if (Mode == "Edit") {
                Established_Since = Established_Since.split(" ");
                var index = jQuery.inArray(Established_Since[1].trim(), month);
                index = index + 1;
                if (index < 10) {
                    index = "0" + (index);
                }
                Established_Since = Established_Since[2] + "-" + index + "-" + Established_Since[0];
            }
            else {
                Established_Since = Established_Since.replace(",", "");
                Established_Since = Established_Since.split(" ");
                var index = jQuery.inArray(Established_Since[0].trim(), month);
                index = index + 1;
                if (index < 10) {
                    index = "0" + (index);
                }
                Established_Since = Established_Since[2] + "-" + index + "-" + Established_Since[1];
            }

        }
        var Website_Url = $('#txtwebsiteUrl').val();
        var Active = $("#CompanyActive").prop("checked");
        if (Active == true) {
            Active = "1";
        }
        else {
            Active = "0";
        }
        var Profile = $("#htmldataAppend").text();
        var CompanyLogo = $("#CompanyLogo").attr("Path");
        var CompanyBanner = $("#CompanyBanner").attr("Path");
        if (CompanyLogo == undefined) {
            CompanyLogo = "";
        }
        else {
            CompanyLogo = CompanyLogo.replace("https://cdn.oxyzenhomes.com/ode.oxyzen", "");
        }
        if (CompanyBanner == undefined) {
            CompanyBanner = "";
        }
        else {
            CompanyBanner = CompanyBanner.replace("https://cdn.oxyzenhomes.com/ode.oxyzen", "");
        }
        var CompanyID = "0";
        var PageTypeID = $("#CompanyPageType").attr("FeedChannelPageTypeID");
        var PageCategoryID = $("#CompanyPageCategory").attr("FeedChannelPageCategoryID");
        var EditLocked = $("#CompanyEditLocked").prop("checked");
        if (EditLocked == true) {
            EditLocked = "1";
        }
        else {
            EditLocked = "0";
        }
        var LogoBannerWebsiteID = "7";
        var CityID = $("#CityLocalityCompany").attr("CityID");
        var LocalityID = $("#CityLocalityCompany").attr("LocalityID");
        var ProjectsFinished = $("#ProjectsFinished").val();
        var ProjectsOngoing = $("#ProjectsOngoing").val();
        var ActionType = "Insert";
        if (Mode == "Edit") {
            CompanyID = $(this).attr("CompanyID");
            ActionType = "Update";
        }
        $.ajax({
            type: "POST",
            url: "/web/InsertUpdateCompany",
            data: {
                ActionType: ActionType, name: name, Company_Typeid: Company_Typeid, TaxStatusID: TaxStatusID, Established_Since: Established_Since, Website_Url: Website_Url, Active: Active,
                Profile: Profile, CompanyLogo: CompanyLogo, CompanyBanner: CompanyBanner, CompanyID: CompanyID,
                PageTypeID: PageTypeID, PageCategoryID: PageCategoryID, EditLocked: EditLocked, BrandName: BrandName, LogoBannerWebsiteID: LogoBannerWebsiteID, CityID: CityID,
                LocalityID: LocalityID, ProjectsFinished: ProjectsFinished, ProjectsOngoing: ProjectsOngoing
            },
            success: function (response) {
                M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">"Company Saved!!"</div></div>' });
                var PrevPage = urlParam("PrevPage");
                if (PrevPage != "" && PrevPage != undefined && PrevPage != null && PrevPage != "null") {

                }
                else {
                    if (UrlType == "HisabKitab") {


                    }
                    else {
                        //window.location.href = "/Web/ProfileCompany";
                    }
                }
                $("#ProfileCompanyAdd").modal("close");


            },
            failure: function (response) {
                M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Something Went Wrong.</div></div>' });
                return false;

            },
            error: function (response) {
                M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Something Went Wrong.</div></div>' });
                return false;
            }
        });
    });

    $(document).on("click", "#BackToPrevPage", function () {
        var PrevPage = urlParam("PrevPage");
        if (PrevPage != "" && PrevPage != undefined && PrevPage != null && PrevPage != "null") {
            if (PrevPage.indexOf("!") != -1) {
                window.location.href = PrevPage.replace(/!/g, "&");
            }
            else {
                window.location.href = PrevPage;
            }

        }
        else {
            if (UrlType == "HisabKitab") {

            }
            else {
                window.location.href = "/Web/ProfileCompany";

            }
        }
    });
    $(document).on("change", "#CompanyLogo", function () {
        resizePhotos(this).then((response) => {
            UploadLogo();
        });
    });
    $(document).on("change", "#CompanyBanner", function () {
        resizePhotos(this).then((response) => {
            UploadBanner();
        });
    });
    function UploadLogo() {
        var fileUpload = $("#CompanyLogo").get(0);
        var files = fileUpload.files;
        var fileData = new FormData();
        var file_name = "";
        for (var i = 0; i < files.length; i++) {
            if (file_name == "") {
                file_name = files[i].name;
            }
            else {
                file_name = file_name + "," + files[i].name;
            }
            fileData.append(files[i].name, files[i]);
        }
        if (window.FormData !== undefined) {
            $.ajax({
                cache: false,
                type: "POST",
                url: '/workplace/SendFileToFTP?FolderPath=IMG_CompanyLogo&website_id=7',
                data: fileData,
                async: false,
                processData: false,
                contentType: false,
                complete: function (response) {
                    response = JSON.parse(response.responseText);
                    $.each(response, function (i) {
                        var url = response[i].FileUrl;
                        url = url.replace("https://cdn.oxyzenhomes.com/ode.oxyzen", "");
                        $("#CompanyLogo").attr("Path", url);
                    })
                }
            })
        }
    }
    function UploadBanner() {
        var fileUpload = $("#CompanyBanner").get(0);
        var files = fileUpload.files;
        var fileData = new FormData();
        var file_name = "";
        for (var i = 0; i < files.length; i++) {
            if (file_name == "") {
                file_name = files[i].name;
            }
            else {
                file_name = file_name + "," + files[i].name;
            }
            fileData.append(files[i].name, files[i]);
        }
        if (window.FormData !== undefined) {
            $.ajax({
                cache: false,
                type: "POST",
                url: '/workplace/SendFileToFTP?FolderPath=IMG_CompanyBanner&website_id=7',
                data: fileData,
                async: false,
                processData: false,
                contentType: false,
                complete: function (response) {
                    response = JSON.parse(response.responseText);
                    $.each(response, function (i) {
                        var url = response[i].FileUrl;
                        url = url.replace("https://cdn.oxyzenhomes.com/ode.oxyzen", "");
                        $("#CompanyBanner").attr("Path", url);
                    })
                }
            })
        }
    }

    (function (proxied) {
        window.alert = function (Msg) {
            $('.alerttext').html(Msg);
            $('.alertpop').show();
            setTimeout(function () {
                $('.alertpop').hide();
            }, 5000);
        };
    })(window.alert);


    var loadFile = function (event) {
        var ext = (event.target.files["0"].name).substr(((event.target.files["0"].name).lastIndexOf('.') + 1));
        var output = document.getElementById('txtCompanyLogoShow');
        output.src = "https://www.oxyzenhomes.com/AgencyLogo/backadd.png";
        if (ext == "jpg" || ext == "JPG" || ext == "png" || ext == "PNG") {
            var output = document.getElementById('txtCompanyLogoShow');
            output.src = URL.createObjectURL(event.target.files[0]);
        }
        else {
            alert("Please select only image file");
        }
    };

    (function (proxied) {
        window.alert = function (Msg) {
            $('.alerttext').html(Msg);
            $('.alertpop').show();
            setTimeout(function () {
                $('.alertpop').hide();
            }, 5000);
        };
    })(window.alert);


    var loadFile2 = function (event) {
        var ext = (event.target.files["0"].name).substr(((event.target.files["0"].name).lastIndexOf('.') + 1));
        var output = document.getElementById('txtCompanyBannerShow');
        output.src = "https://www.oxyzenhomes.com/AgencyLogo/backadd.png";
        if (ext == "jpg" || ext == "JPG" || ext == "png" || ext == "PNG") {
            var output = document.getElementById('txtCompanyBannerShow');
            output.src = URL.createObjectURL(event.target.files[0]);
        }
        else {
            alert("Please select only image file");
        }
    };

});

