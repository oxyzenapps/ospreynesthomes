var month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
var full_month = ["January", "Feburary", "March",
"April", "May", "June",
"July", "August", "September",
"October", "November", "December"];
Date.prototype.toShortFormat = function () {



var day = this.getDate();
var month_index = this.getMonth();
var year = this.getFullYear();

return "" + day + "-" + month[month_index] + "-" + year;
}
Date.prototype.addDays = function (days) {
var date = new Date(this.valueOf());
date.setDate(date.getDate() + days);
return date;
}
function formatAMPM(date) {
    var hours = date.getHours();
    var minutes = date.getMinutes();
    var ampm = hours >= 12 ? 'pm' : 'am';
    hours = hours % 12;
    hours = hours ? hours : 12;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    var strTime = hours + ':' + minutes + ' ' + ampm;
    return strTime;
}
var today = new Date();

var pubnub_FeedChannelID = "";
var pubnub = "";
var input = "";
var box = "";
var globalChannel = "";
var ftpChannel = "";
var SpinChannel = "";

//CompanySelection
var tabsSelction = null;
var FromType = "";
function contactcompanyModal(modalPara, tabtype,From,Applicant_id) {
    var contactCompany = $("#hisab-kitab-AddNew-Contact")
    contactCompany.modal({
        onOpenStart: function (modal, trigger) {
            $("#ContactCompanytabs").addClass("hide");
            FromType = From;
            if (tabtype == "CompanyOnly") {
                $("#a_contact").hide();
                $("#a_company").show();
                CompanyDetailListAG(Applicant_id)

            } else if (tabtype == "ContactOnly") {
                $("#a_contact").show();
                $("#a_company").hide();

            }
            else {
                $("#ContactCompanytabs").removeClass("hide");
                contactCompany.find(".tabs").tabs();
                setTimeout(function () {
                    //tabsindicators(contactCompany);
                }, 100)
            }

        },
        onCloseStart: function (modal, trigger) {
            tabtype = null
        }

    });
    if (modalPara == "open" || modalPara == "close") {
        contactCompany.modal(modalPara)
    }
   
    

}
function CompanyDetailListAG(Applicant_id) {
    angular.element(document.getElementById('CompanyContactContainer')).scope().CompanyDetailList(Applicant_id);
}

app.controller("PartialCompanyPage", function ($scope, $http, $timeout, $filter, $compile, $rootScope) {


    $scope.App = {};
    $scope.AppPrice = {};
    function GetParameterValues(param) {
        var url = window.location.href.slice(window.location.href.indexOf('?') + 1).split('&');
        for (var i = 0; i < url.length; i++) {
            var urlparam = url[i].split('=');
            if (urlparam[0] == param) {
                return urlparam[1].split("#")[0];
            }
        }
    }
    var CountLoad = 0;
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
    var PopType = GetParameterValues("PopType");
    if (PopType == "company_profiledetail") {
        var FeedChannelID = GetParameterValues("FeedChannelID");
        $scope.CompanyProfileCompany("", FeedChannelID, GetParameterValues("ContactID"));
        //CompanyProfileOnFeedchannnelID("", FeedChannelID, GetParameterValues("ContactID"));
    }
    else if (PopType == "mybanklist") {
        $("#mybanklist").modal("open");
    }
    else if (PopType == "mywalletlist") {
        $("#mywalletlist").modal("open");

    }
    else if (PopType == "myupilist") {
        $("#myupilist").modal("open");
    }
    else if (PopType == "mynonbankinglist") {
        $("#mynonbankinglist").modal("open");

    }
    else if (PopType == "paymentaccounts") {
        $("#paymentaccounts").modal("open");

    }

    $scope.CompanyProfileCompany = function (Company_ID, FeedChannelID, ContactID) {
        if (!ContactID) {
            ContactID = "";
        }
        if (!Company_ID) {
            Company_ID = "";
        }
        $http.get("/workplace/CompanyProfileCompany?Company_ID=" + Company_ID + "&FeedChannelID=" + FeedChannelID + "&ContactID=" + ContactID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.data.ActionResult.result);
            if (obj.length > 0) {
                $scope.Company_Detail = obj[0];

                //var CanEdit = $("#CanEdit").attr("CanEdit");
                if ($scope.Company_Detail.canedit == 1) {
                    $(".EditShowHide").removeClass("hide");
                }
                else {
                    $(".EditShowHide").addClass("hide");
                }
                $("#company_profiledetail").modal();
                $("#company_profiledetail").modal("open");
            }
            else {
                $scope.Company_Detail = [];
                M.toast({ html: "Some Error Occured!" }, 1000);
                $("#company_profiledetail").modal("close");
            }
        });
    }
    $scope.Bind_CompanyEntityType = function () {
        $http.get("/workplace/Bind_CompanyEntityType").then(function mySuccess(response) {
            $scope.EntityTypeList = $.parseJSON(response.data.ActionResult.result);
        });
    }
    $scope.Bind_CompanyTaxStatusID = function () {
        $http.get("/workplace/Bind_CompanyTaxStatusID").then(function mySuccess(response) {
            $scope.TaxStatusList = $.parseJSON(response.data.ActionResult.result);
        });
    }
    $scope.BindCompanyAddressType = function () {
        $http.get("/workplace/BindCompanyAddressType").then(function mySuccess(response) {
            $scope.AddressTypeList = $.parseJSON(response.data.ActionResult.result);
        });
    }
    $scope.show_BankAccountType = function () {
        $http.get("/workplace/show_BankAccountType").then(function mySuccess(response) {
            $scope.AccountTypeList = $.parseJSON(response.data.ActionResult.result);
        });
    }
    $scope.BindCurrencyList = function () {
        $http.get("/workplace/BindCurrency").then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.CurrencyList = Data.table;
        });
    }
    //On load
    $scope.Bind_CompanyEntityType();
    $scope.Bind_CompanyTaxStatusID();
    $scope.BindCompanyAddressType();
    $scope.show_BankAccountType();
    $scope.BindCurrencyList();
    //End
    $(document).on("click", ".Get_CompanyID", function () {
        var Company_ID = $(this).attr("Company_ID");
        var ContactID = $(this).attr("ContactID");
        if (ContactID == undefined) {
            ContactID = GetParameterValues("ContactID");
        }
        var FeedChannelID = $(this).attr("EntityFeedChannelID");
        if (FeedChannelID == undefined) {
            FeedChannelID = "0";
        }
        $scope.CompanyProfileCompany(Company_ID, FeedChannelID, ContactID);
    });
    $(document).on("click", ".ChangeEditLocked", function () {
        var EditLocked = "";
        if ($(this).prop("checked")) {
            EditLocked = "1";
        }
        else {
            EditLocked = "0";
        }
        UpdateCompany(EditLocked);
    });
    function UpdateCompany(EditLocked) {
        $.ajax({
            type: "POST",
            url: "/workplace/InsertUpdateCompany",
            data: {
                ActionType: "Insert", name: "", Company_Typeid: "", TaxStatusID: "", Established_Since: "", Website_Url: "", Active: "",
                Subscription_Number: "", Profile: "", CompanyLogo: "", CompanyBanner: "", CompanyID: "",
                PageTypeID: "", PageCategoryID: "", EditLocked: EditLocked
            },
            success: function (response) {
            }
        });
    }

    $(document).on("click", ".SavePageCompany", function (e) {
        var FeedChannel_ID = $(this).attr("FeedChannel_ID")
        var Company_ID = $(".BindPage").attr("Company_ID");
        $http.get("/workplace/GetPageDetails?FeedChannelID=" + FeedChannel_ID + "&LoginFeedChannelID=0").then(function mySuccess(response) {
            $scope.SinglePageRecord = $.parseJSON(response.data.ActionResult.result);
            $scope.SinglePageData = $scope.SinglePageRecord.table[0];
            var PageID = $scope.SinglePageData.FeedChannelPageID;
            LinkCompanyPage(PageID, Company_ID);
        });
    });
    function LinkCompanyPage(PageID, Company_ID) {
        $.ajax({
            url: "/workplace/crm_update_feed_PageDetails",
            type: 'get',
            data: {
                OnlineGoodsServices: "0", WebsiteAddress: "0", updateMode: "3", PhysicalAddress: "0", PhysicalLocation: "0", AppointmentInvitation: "0",
                TravelToCustomers: "0", PageID: PageID, PageTypeID: "0", PageName: "", PageDescription: "", PageWebsite: "", CagtegoryIDList: "",

                LegalEntityID: Company_ID
            },
            async: false,
            success: function (response) {
                alert("Successfully Linked");
            }
        });
    }
    $(document).on("click", ".BindPage", function (e) {
        var From = GetParameterValues("From");
        if (From == "Pages") {
            M.toast({ html: "Couldn't change from here." }, 1000);
            return false;
        }
        else {
            crm_get_feed_groups("15", "Your Pages", "0", "1", "1", "20", "");
        }
    });
    $(document).on("keyup", "#TextSearchPage", function (e) {
        var SearchString = $(this).val();
        if (SearchString.length > 2) {
            crm_get_feed_groups("15", "Your Pages", "0", "1", "1", "20", SearchString);
        }
    });

    //------------------------PublicFacingOfficers----------------------------------

    

    $scope.GetPublicFacingOfficers_SelectAddress = function () {
        $scope.SetPublicFacingOfficersAddressID = "";
        $scope.SetPublicFacingOfficersAddressName = "";

        $scope.SetPublicFacingOfficersAddressPurposesID = "";
        $scope.SetPublicFacingOfficersAddressPurposesName = "";

        $scope.SetPublicFacingOfficerDesginationID = "";
        $scope.SetPublicFacingOfficerDesginationName = "";

        $scope.SetPublicFacingOfficerID = "";
        $scope.SetPublicFacingOfficerName = "";

        $scope.SetPublicFacingLocatonID = "";
        $scope.SetPublicFacingLocatonName = "";
        $scope.SetPublicFacingLocationTypeID = "";

        $scope.SetPublicFacingSalesChannelID = "";
        $scope.SetPublicFacingSalesChannelName = "";

        $scope.SetPublicFacingOfficersProjectsID = "";
        $scope.SetPublicFacingOfficersProjectsName = "";

        crm_get_feed_Page_Addresses();
    }


    $scope.AddPublicFacingOfficersPage = function () {
        $scope.GetPublicFacingOfficers_SelectAddress();
    }

    //-------------------SelectAddress------------------
    

    $scope.SetPublicFacingOfficers_SelectAddress = function (AddressID, AddressName) {
        $scope.SetPublicFacingOfficersAddressID = AddressID;
        $scope.SetPublicFacingOfficersAddressName = AddressName;
    }
    //-------------------SelectAddress------------------

    //-----------------SelectOfficerDesgination------------------------
    $scope.GetPublicFacingOfficers_SelectOfficerDesgination = function () {
        var ActionType = "Get officer Desginations";
        ode_insert_company_public_facing_officers(ActionType);
    }

    $scope.SetPublicFacingOfficers_SelectOfficerDesgination = function (OfficerDesginationID, OfficerDesginationName) {
        $scope.SetPublicFacingOfficerDesginationID = OfficerDesginationID;
        $scope.SetPublicFacingOfficerDesginationName = OfficerDesginationName;
    }
    //-----------------SelectOfficerDesgination------------------------


    //-----------------PublicFacingOfficerID------------------------
    $scope.GetPublicFacingOfficers_SelectOfficerList = function () {
        var EntityFeedChannelID = $(".SavePublicFacingOfficersPage").attr("FeedChannelID");
        var PageID = "1";
        $("#AddPublicFacingOfficersPage").addClass("bottomloader");
        Getode_Get_CompanyExecutives(EntityFeedChannelID, PageID);
    }

    $scope.SetPublicFacingOfficers_SelectOfficerList = function (PublicFacingOfficerID, PublicFacingOfficerName) {
        $scope.SetPublicFacingOfficerID = PublicFacingOfficerID;
        $scope.SetPublicFacingOfficerName = PublicFacingOfficerName;
    }

    //-----------------PublicFacingOfficerID------------------------


    //-----------------PublicFacingLocaton------------------------
    //$scope.GetPublicFacingOfficers_LocatonList = function () {
        
    //        var SearchString = $(this).val();
    //        if (SearchString.length >= 3) {
    //            $http.get("/workplace/ode_get_location_search?SearchString=" + SearchString).then(function mySuccess(response) {
    //                $scope.location_search = response.data;
    //            });
    //        }

    //}

    $scope.SetPublicFacingOfficers_LocatonList = function (PublicFacingLocatonID, PublicFacingLocatonName, LocationTypeID) {
        $scope.SetPublicFacingLocatonID = PublicFacingLocatonID;
        $scope.SetPublicFacingLocatonName = PublicFacingLocatonName;
        $scope.SetPublicFacingLocationTypeID = LocationTypeID;
        
    }

    $(document).on("keyup", ".SearchPublicFacingOfficersLocaton_search", function () {
        var SearchString = $(this).val();
        if (SearchString.length >= 3) {
            $http.get("/workplace/ode_get_location_search?SearchString=" + SearchString).then(function mySuccess(response) {
                $scope.location_search = response.data;
            });
        }

    });
    //-----------------PublicFacingLocaton------------------------

    //-----------------PublicFacingSalesChannel------------------------
    $scope.GetPublicFacingOfficers_SalesChannelList = function () {
        var SalesChannelID = "0";
        GetSalesChannelList(SalesChannelID)
    }

    $scope.SetPublicFacingOfficers_SalesChannelList = function (PublicFacingSalesChannelID, PublicFacingSalesChannelName) {
        $scope.SetPublicFacingSalesChannelID = PublicFacingSalesChannelID;
        $scope.SetPublicFacingSalesChannelName = PublicFacingSalesChannelName;
    }
    //-----------------PublicFacingSalesChannel------------------------


    //-----------------AddressPurposes----------------------
    $scope.GetPublicFacingOfficers_AddressPurposes = function () {
        var ActionType = "Get Address Purposes";
        ode_insert_company_public_facing_officers(ActionType);
    }

    $scope.SetPublicFacingOfficers_AddressPurposes = function (OfficerAddressPurposesID, OfficerAddressPurposesName) {
        $scope.SetPublicFacingOfficersAddressPurposesID = OfficerAddressPurposesID;
        $scope.SetPublicFacingOfficersAddressPurposesName = OfficerAddressPurposesName;
    }
    //-----------------AddressPurposes----------------------


    //--------------------PublicFacingOfficers_get_projects-----------------------
    $scope.GetPublicFacingOfficers_get_projects = function () {
        var  ProjectName = "";
        var ProjectTypeID = ""
        var CHSRWAID = "";
        var CityID = "";
        var LocalityID = "";

        $scope.get_projects(ProjectName, ProjectTypeID, CHSRWAID, CityID, LocalityID)
    }

    $scope.SetPublicFacingOfficers_projects = function (OfficerAddressProjectsID, OfficerAddressProjectsName) {
        $scope.SetPublicFacingOfficersProjectsID = OfficerAddressProjectsID;
        $scope.SetPublicFacingOfficersProjectsName = OfficerAddressProjectsName;
    }
    //--------------------PublicFacingOfficers_get_projects-----------------------


    
    $scope.SavePublicFacingOfficersPage = function () {
        var ActionType = "Insert";
        $("#AddPublicFacingOfficersPage").addClass("bottomloader");
        
        var AddressID=  $scope.SetPublicFacingOfficersAddressID;
        var AddressPurposeID = $scope.SetPublicFacingOfficersAddressPurposesID;
        var OfficerDesignationID= $scope.SetPublicFacingOfficerDesginationID;
        var OfficerFeedChannelID = $scope.SetPublicFacingOfficerID;
        var LocationTypeID = $scope.SetPublicFacingLocationTypeID;
        var LocationID= $scope.SetPublicFacingLocatonID;
        var SalesChannelID= $scope.SetPublicFacingSalesChannelID;
        var ProjectID= $scope.SetPublicFacingOfficersProjectsID;


        ode_insert_company_public_facing_officers(ActionType, AddressID, AddressPurposeID, OfficerDesignationID, OfficerFeedChannelID, LocationTypeID
            , LocationID, SalesChannelID, ProjectID)
    }

    $scope.GetCompanyPublicFacingofficers = function () {
        var ActionType = "Get";
        ode_insert_company_public_facing_officers(ActionType);
    }

    $scope.DeleteCompanyPublicFacingofficers = function () {
        $scope.DataToDelete = [];
        var obj = this.x;
        
        var AddressID = obj.addressid;
        var OfficerDesignationID = obj.officerdesignationid;
        var OfficerFeedChannelID = obj.officerfeedchannelid;

        $scope.DataToDelete.Mode = "DeletePublicFacing";
        $scope.DataToDelete.PublicFacingAddressID = AddressID;
        $scope.DataToDelete.PublicFacingOfficerDesignationID = OfficerDesignationID;
        $scope.DataToDelete.PublicFacinOfficerFeedChannelID = OfficerFeedChannelID;
        
    }

    $scope.DeleteData = function () {
        var Data = $scope.DataToDelete;

        if (Data.Mode == "DeletePublicFacing") {
            var ActionType="Delete";
            var AddressID= $scope.DataToDelete.PublicFacingAddressID;
            var OfficerDesignationID= $scope.DataToDelete.PublicFacingOfficerDesignationID;
            var OfficerFeedChannelID = $scope.DataToDelete.PublicFacinOfficerFeedChannelID;

            ode_insert_company_public_facing_officers(ActionType, AddressID, "", OfficerDesignationID, OfficerFeedChannelID);
        }
        else if (Data.Mode == "MyApplications") {
            var ActionType="Delete";
            var ApplicationID = Data.ApplicationID;
            $scope.crm_insert_feed_application("Delete", ApplicationID, "", "", "", "", "", "");
        }
    }
    

    $scope.EditCompanyPublicFacingofficers = function () {
        var obj = this.x;
        var ActionType = "Get";
        var AddressID = obj.addressid;
        var OfficerDesignationID = obj.officerdesignationid;
        var OfficerFeedChannelID = obj.officerfeedchannelid;

        $scope.SetPublicFacingOfficersAddressID = obj.addressid;
        $scope.SetPublicFacingOfficersAddressName = obj.addressname;

        $scope.SetPublicFacingOfficersAddressPurposesID = obj.addresspurposeid;
        $scope.SetPublicFacingOfficersAddressPurposesName = obj.addresspurpose;

        $scope.SetPublicFacingOfficerDesginationID = obj.officerdesignationid;
        $scope.SetPublicFacingOfficerDesginationName = obj.designations;

        $scope.SetPublicFacingOfficerID = obj.officerfeedchannelid;
        $scope.SetPublicFacingOfficerName = obj.officertitle;

        $scope.SetPublicFacingLocatonID = obj.locationid;
        $scope.SetPublicFacingLocatonName = obj.location;
        $scope.SetPublicFacingLocationTypeID = obj.locationtypeid
        $scope.SetPublicFacingLocationType = obj.locationtype;

        $scope.SetPublicFacingSalesChannelID = obj.saleschannelid;
        $scope.SetPublicFacingSalesChannelName = obj.saleschanneldescription;

        $scope.SetPublicFacingOfficersProjectsID = obj.projectid;
        $scope.SetPublicFacingOfficersProjectsName = obj.workteamname;


        //ode_insert_company_public_facing_officers(ActionType, AddressID, "", OfficerDesignationID, OfficerFeedChannelID);
    }


    

    function crm_get_feed_Page_Addresses() {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var FeedChannelID = $(".SavePublicFacingOfficersPage").attr("FeedChannelID");
        $http.get("/workplace/crm_get_feed_Page_Addresses?LoginFeedChannelID=" + LoginFeedChannelID + "&FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.AddressesList = response.data._PlaceNametable;
        });
    }

    function Getode_Get_CompanyExecutives(EntityFeedChannelID, PageID) {
        
        $http.get("/workplace/Get_PublicFacingOfficersList?EntityFeedChannelID=" + EntityFeedChannelID + "&PageID=" + PageID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.GetCompanyExecutivesList = Data.table;
        });

        setTimeout(function () {
            $("#AddPublicFacingOfficersPage").removeClass("bottomloader");
        }, 1000);
        
    }

    function GetSalesChannelList(SalesChannelID) {

        $http.get("/workplace/crm_get_SalesChannels?SalesChannelID=" + SalesChannelID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.SalesChannelList = Data.table;
        });
    }

    function ode_insert_company_public_facing_officers(ActionType, AddressID = "", AddressPurposeID = "", OfficerDesignationID = "", OfficerFeedChannelID = "", LocationTypeID = ""
        , LocationID = "", SalesChannelID = "", ProjectID = "") {
        var CompanyFeedChannelID = $(".SavePublicFacingOfficersPage").attr("FeedChannelID");

        $http.get("/workplace/ode_insert_company_public_facing_officers?ActionType=" + ActionType + "&CompanyFeedChannelID=" + CompanyFeedChannelID + "&AddressID=" + AddressID + "&AddressPurposeID=" + AddressPurposeID + "&OfficerDesignationID=" + OfficerDesignationID + "&OfficerFeedChannelID=" + OfficerFeedChannelID + "&LocationTypeID=" + LocationTypeID + "&LocationID=" + LocationID + "&SalesChannelID=" + SalesChannelID + "&ProjectID=" + ProjectID).then(function mySuccess(response) {

            if (ActionType == "Get Address Purposes") {

                var Data = $.parseJSON(response.data.ActionResult.result);
                $scope.AddressPurposesList = Data.table;
            }

            else if (ActionType == "Insert") {

                M.toast({ html: "Record Saved Successfully" }, 1000);
                ActionType = "Get";

                setTimeout(function () {
                    $scope.GetPublicFacingOfficers_SelectAddress();
                    $("#AddPublicFacingOfficersPage").modal("close");
                    ode_insert_company_public_facing_officers(ActionType);
                    $("#AddPublicFacingOfficersPage").removeClass("bottomloader");
                }, 1000);
                
            }

            else if (ActionType == "Get officer Desginations") {
                var Data = $.parseJSON(response.data.ActionResult.result);
                $scope.OfficerDesginationsList = Data.table;
            }

            else if (ActionType == "Get") {
                var Data = $.parseJSON(response.data.ActionResult.result);
                $scope.ode_insert_company_public_facing_officers = Data.table;
            }

            else if (ActionType == "Delete") {
                M.toast({ html: "Record Delete Successfully" }, 1000);
                ActionType = "Get";

                setTimeout(function () {
                    ode_insert_company_public_facing_officers(ActionType)
                }, 1000);
            }
        });
    }
    $scope.get_projects = function (ProjectName, ProjectTypeID, CHSRWAID, CityID, LocalityID) {
    //function get_projects(ProjectName, ProjectTypeID, CHSRWAID, CityID, LocalityID) {
        $http.get("/OxyzenCRM/get_projects?ProjectName=" + ProjectName + "&ProjectTypeID=" + ProjectTypeID + "&CHSRWAID=" + CHSRWAID + "&CityID=" + CityID + "&LocalityID=" + LocalityID).then(function mySuccess(response) {
            $scope.OxyProjects = response.data.Project_List;
        });
    }

    //------------------------PublicFacingOfficers----------------------------------



    function crm_get_feed_groups(FeedChannelParticipantTypeID, grouptab, CommunityGroupTypeID, AdminRoleOnly, PageID, PageSize, SearchString, Sortby) {
        if (PageID == "undefined" || PageID == undefined || PageID == "null" || PageID == null || PageID == "") {
            PageID = "1";
        }
        if (PageSize == "undefined" || PageSize == undefined || PageSize == "null" || PageSize == null || PageSize == "") {
            PageSize = "10";
        }
        if (SearchString == "undefined" || SearchString == undefined || SearchString == "null" || SearchString == null) {
            SearchString = "";
        }
        if (Sortby == "undefined" || Sortby == undefined || Sortby == "null" || Sortby == null) {
            Sortby = "Most Visited";
        }
        $http.get("/workplace/crm_get_feed_groups?FeedChannelParticipantTypeID=" + FeedChannelParticipantTypeID + "&CommunityGroupTypeID=" + CommunityGroupTypeID + "&grouptab=" + grouptab + "&AdminRoleOnly=" + AdminRoleOnly + "&PageID=" + PageID + "&PageSize=" + PageSize + "&SearchString=" + SearchString + "&Sortby=" + Sortby).then(function mySuccess(response) {

            if (PageID == "1") {
                $scope.crm_get_feed_groups = response.data;
                $scope.crm_get_feed_groups._Feed_Channel_List_Created = response.data._Feed_Channel_List_Created;
            } else {
                slidercount = 0;
                $scope.crm_get_feed_groups.PageNo = response.data.PageNo;
                $scope.crm_get_feed_groups._Feed_Channel_List_Created = $scope.crm_get_feed_groups._Feed_Channel_List_Created.concat(response.data._Feed_Channel_List_Created);
            }
            $(".pageloader").removeClass("showloader");
            if (PageID == "1") {
                CountLoad = 0;
            }
        });
    }
    $("#Page_search").scroll(function (e) {


        if ($("#Page_search").hasClass("open")) {

            var windowheight = $(this).height();
            var documentheight = $(this).find(".Page_Height").height();
            var scrolltop = $(this).scrollTop();

            var x = scrolltop + windowheight + 5;
            if (x == documentheight || x > documentheight) {
                $("body").addClass("bottomloader");
                var PageNo = $(".Page_Height").find(".PagesList").last().attr("PageNo");
                PageNo = parseInt(PageNo) + 1;
                var SearchString = $("#TextSearchPage").val();
                if (CountLoad == 0) {
                    crm_get_feed_groups("15", "Your Pages", "0", "1", PageNo, "20", SearchString);
                    CountLoad = PageNo;
                }
                if (CountLoad != PageNo) {
                    crm_get_feed_groups("15", "Your Pages", "0", "1", PageNo, "20", SearchString);
                    CountLoad = PageNo;
                }
            }

        }
    });

    $(document).on("keyup", "#executiveContactSearch", function (e) {
        var SearchString = $(this).val();
        if (SearchString.length > 2) {
            get_SearchGrapevine(SearchString, "0", "1", "1", "0", "1", "1", "20");
        }
    });
    var SearchGrapevineResult = 0;
    function get_SearchGrapevine(SearchString, Posts, FeedChannels, ParticipantTypeID, ExFeedChannelParticipantTypeID, WhereOneCanPostOnly, PageNo, PageSize) {
        if (PageNo == undefined) {
            PageNo = "1";
        }
        if (PageSize == undefined) {
            PageSize = "20";
        }
        $http.get("/workplace/Getcrm_feed_search_grapevine?SearchString=" + SearchString + "&Posts=" + Posts + "&FeedChannels=" + FeedChannels + "&ParticipantTypeID=" + ParticipantTypeID + "&ExFeedChannelParticipantTypeID=" + ExFeedChannelParticipantTypeID + "&WhereOneCanPostOnly=" + WhereOneCanPostOnly + "&PageNo=" + PageNo + "&PageSize=" + PageSize).then(function mySuccess(response) {

            setTimeout(function () {
                SearchGrapevineResult = 1;
            }, 1000);
            if (ParticipantTypeID == "1") {
                if (PageNo == "1") {
                    $scope.SearchFriends = response.data;
                    CountLoad = 0;
                }
                else {
                    if (response.data._Feed_Channel_List.length > 0) {
                        $scope.SearchFriends._Feed_Channel_List = $scope.SearchFriends._Feed_Channel_List.concat(response.data._Feed_Channel_List);
                    }
                }
                $scope.SearchGrapevine = "";
                $(".pageloader").removeClass("showloader");
            }
            else {
                if (PageNo == "1") {
                    $scope.SearchGrapevine = response.data;

                    CountLoad = 0;
                }
                else {

                    if (response.data._Feed_Channel_List.length > 0) {
                        $scope.SearchGrapevine._Feed_Channel_List = $scope.SearchGrapevine._Feed_Channel_List.concat(response.data._Feed_Channel_List);
                    }

                }
                $scope.SearchFriends = "";
                refreshsuggested = 0;
                setTimeout(function () {
                    if ($("#shortvideos").hasClass("open") || $("#UploadSpinVideo").attr("UploadTo") == "Story") {
                        $(".SelectFeedChannelForActivity").attr("spin", "spin");
                        $(".Cancel").attr("spin", "spin");
                    }
                }, 1000);

                $(".pageloader").removeClass("showloader");
            }

        });

    }
    $(document).on("click", ".SelectExecutive", function (e) {
        var ContactID = $(this).attr("ContactID");
        var FeedChannel_ID = $(this).attr("FeedChannel_ID");
        var FeedChannelTitle = $(this).attr("FeedChannelTitle");
        $("#executiveContact").attr("ContactID", ContactID);
        $("#executiveContact").attr("FeedChannel_ID", FeedChannel_ID);
        $("#executiveContact").val(FeedChannelTitle);
        $("#executiveContactSearch").val(FeedChannelTitle);
        M.updateTextFields();
        $("#SearchExecutive").modal("close");
    });
    $(document).on("click", ".SelectReportingExecutive", function (e) {
        var EmployeeID = $(this).attr("EmployeeID");
        var FeedChannelTitle = $(this).attr("FeedChannelTitle");
        $("#ReportingexecutiveContact").attr("EmployeeID", EmployeeID);
        $("#ReportingexecutiveContact").val(FeedChannelTitle);
        $("#ReportexecutiveContactSearch").val(FeedChannelTitle);
        M.updateTextFields();
        $("#SearchReportingExecutive").modal("close");
    });
    function GetProfileCompanyExecutives(Company_ID, Active) {
        if (!Active) {
            Active = "1";
        }
        $http.get("/web/GetProfileCompanyExecutives?companyId=" + Company_ID + "&Active=" + Active).then(function mySuccess(response) {
            $scope.ProfileCompanyExecutives = response.data;
            setTimeout(function () {
                $("#ExecutiveCompanyDesignationID").formSelect();
                $("#ExecutiveRoleID").formSelect();
                $("#ExecutiveStatus").formSelect();
                $("#HRLevel").formSelect();
            }, 500);
        });
    }
    $(document).on("click", ".CompanyExecutivedetail", function () {
        var Company_ID = $(this).attr("Company_ID");
        $("#SubmitExecutive").attr("Company_ID", Company_ID);
        $("#CompanyExecutivedetail").modal("open");
        GetProfileCompanyExecutives(Company_ID, "0");

        var CanEdit = $("#CanEdit").attr("CanEdit");
        if (CanEdit == "1") {
            $(".EditShowHide").removeClass("hide");
        }
        else {
            $(".EditShowHide").addClass("hide");
        }
        BindAddressRegistration(Company_ID, "ExecutiveCompanyAddressID");
        CompanyRoles(Company_ID);
        CompanyDesignation(Company_ID);
    });
    $(document).on("click", ".SetAddrLocation", function () {
        var PlaceName = $(this).attr("PlaceName");
        var CityID = $(this).attr("CityID");
        var LocalityID = $(this).attr("LocalityID");
        var CountryID = $(this).attr("CountryID");
        var StateID = $(this).attr("StateID");
        var RegionID = $(this).attr("RegionID");
        $("#AddrLocation").attr("PlaceName", PlaceName);
        $("#AddrLocation").val(PlaceName);
        $("#AddrLocation").attr("CityID", CityID);
        $("#AddrLocation").attr("LocalityID", LocalityID);
        $("#AddrLocation").attr("CountryID", CountryID);
        $("#AddrLocation").attr("StateID", StateID);
        $("#AddrLocation").attr("RegionID", RegionID);

    });
    $(document).on("click", ".SetRegLocation", function () {
        var PlaceType = $(this).attr("PlaceType");
        var PlaceName = $(this).attr("PlaceName");
        var CityID = $(this).attr("CityID");
        var LocalityID = $(this).attr("LocalityID");
        var CountryID = $(this).attr("CountryID");
        var StateID = $(this).attr("StateID");
        var RegionID = $(this).attr("RegionID");
        $("#RegLocation").attr("PlaceType", PlaceType);
        $("#RegLocation").attr("PlaceName", PlaceName);
        $("#RegLocation").val(PlaceName);
        $("#RegLocation").attr("CityID", CityID);
        $("#RegLocation").attr("LocalityID", LocalityID);
        $("#RegLocation").attr("CountryID", CountryID);
        $("#RegLocation").attr("StateID", StateID);
        $("#RegLocation").attr("RegionID", RegionID);



    });
    $(document).on("click", ".SetExecutiveCity", function () {
        var PlaceName = $(this).attr("PlaceName");
        var CityID = $(this).attr("CityID");
        var LocalityID = $(this).attr("LocalityID");
        $("#ExecutiveCity").val(PlaceName);
        $("#ExecutiveCity").attr("CityID", CityID);
        $("#ExecutiveCity").attr("LocalityID", LocalityID);
        M.updateTextFields();
    });
    $(document).on("click", ".AddCompanyExecutive", function () {
        $("#SubmitExecutive").attr("Mode", "Add");
     
        var SelectExecutiveCompanyAddressID = $("#ExecutiveCompanyAddressID option:selected").text();
        $(".SelectExecutiveCompanyAddressID").html(SelectExecutiveCompanyAddressID);

        $("#ExecutiveCompanyDesignationID").find("option").removeAttr("selected").prop("checked", false);
        $("#ExecutiveCompanyDesignationID").find("option[value='11']").attr("selected", "selected");
        var SelectExecutiveCompanyDesignationID = $("#ExecutiveCompanyDesignationID option:selected").text();
        $(".SelectExecutiveCompanyDesignationID").html(SelectExecutiveCompanyDesignationID);

        $("#ExecutiveRoleID").find("option").removeAttr("selected").prop("checked", false);
        //$("#ExecutiveRoleID").find("option[value='1014']").attr("selected", "selected");
        $("#ExecutiveRoleID").find("option[value='0']").attr("selected", "selected").prop("checked", true);
        var SelectExecutiveRoleID = $("#ExecutiveRoleID option:selected").text();
        $(".SelectExecutiveRoleID").html(SelectExecutiveRoleID);

        $("#HRLevel").find("option[value='0']").attr("selected", "selected");
        var SelectHRLevel = $("#HRLevel option:selected").text();
        $(".SelectHRLevel").html(SelectHRLevel);
        
        
            
        
        $("#NonPayroll").prop("checked", false);

        $(".HeaderExecText").html("Add Company Executive");
        $("#executiveContact").val("");
        $("#ReportingexecutiveContact").attr("EmployeeID", "0");
        $("#ReportingexecutiveContact").val("");
        $("#executiveContact").attr("FeedChannel_ID", "0");

        $("#ExecutiveFromDate").val("");
        $("#ExecutiveToDate").val("");
        $("#ExecutiveCity").val("");
        $("#ExecutiveCity").attr("CityID", "0");
        $("#ExecutiveCity").attr("LocalityID", "0");
        $("#ExecutiveWeeklyOffDay").val("Wednesday");
        $("#ExecutiveWeeklyOffDay2").val("");
        $("#ExecutiveFromHours").val("10:30 AM");
        $("#ExecutiveToHours").val("06:30 PM");
        $(".SelectWeekOffDays,.SelectWeekOffDays2").prop("checked", false);
        $(".SelectWeekOffDays[value='Wednesday'],.SelectWeekOffDays2[value='Wednesday']").prop("checked", true);
    });

    $(document).on("change", ".SelectWeekOffDays", function () {
        if ($(this).prop("checked")) {
            $(".SelectWeekOffDays").prop("checked", false);
            var Weeklyof = $(this).attr("value");
            $(".SelectWeekOffDays[value='" + Weeklyof + "']").prop("checked", true);
            $("#ExecutiveWeeklyOffDay").val(Weeklyof);
        }
        else {
            $("#ExecutiveWeeklyOffDay").val("");
        }
        //$(".SelectWeekOffDays:checked").each(function () {
        //    if (Weeklyof == "") {
        //        Weeklyof = $(this).attr("value");
        //    }
        //    //else {
        //    //    Weeklyof = Weeklyof + "," + $(this).attr("value");
        //    //}
        //});
    });
    $(document).on("change", ".SelectWeekOffDays2", function () {
        if ($(this).prop("checked")) {
            $(".SelectWeekOffDays2").prop("checked", false);
            var Weeklyof2 = $(this).attr("value");
            $(".SelectWeekOffDays2[value='" + Weeklyof2 + "']").prop("checked", true);
            $("#ExecutiveWeeklyOffDay2").val(Weeklyof2);
        }
        else {
            $("#ExecutiveWeeklyOffDay2").val("");
        }
        //$(".SelectWeekOffDays2:checked").each(function () {
        //    if (Weeklyof2 == "") {
        //        Weeklyof2 = $(this).attr("value");
        //    }
        //    //else {
        //    //Weeklyof2 = Weeklyof2 + "," + $(this).attr("value");
        //    //}
        //});
    });

    var CompanyIDExecutive = 0, IDValueExecutive = 0, CommandTypeExecutive = "";
    $(document).on("click", "#SubmitExecutive", function () {
        var Mode = $(this).attr("Mode");
        var CompanyAddressId = $("#ExecutiveCompanyAddressID").find("Option:Selected").val() || 0;
        var CompanyDesignationid = $("#ExecutiveCompanyDesignationID").find("Option:Selected").val() || 0;
        var ExecutiveRoleID = $("#ExecutiveRoleID").find("Option:Selected").val() || 0;
        var CityID = $("#ExecutiveCity").attr("CityID") || 0;
        var LocalityID = $("#ExecutiveCity").attr("LocalityID") || 0;
        var WeeklyoffDay = "";
        //$(".SelectWeekOffDays:checked").each(function () {
        //if (WeeklyoffDay == "") {
        //WeeklyoffDay = $(this).attr("value");
        //}
        //else {
        //WeeklyoffDay = WeeklyoffDay +","+ $(this).attr("value");
        //}
        //});
        var WeeklyoffDay = $(".SelectWeekOffDays:checked").attr("value");
        var WeeklyoffDay2 = $(".SelectWeekOffDays2:checked").attr("value");
        var ExecutiveName = $("#executiveContact").val();
        var ApplicantID = $("#executiveContact").attr("ContactID");
        var FeedChannelID = $("#executiveContact").attr("FeedChannel_ID");
        var FromHours = $("#ExecutiveFromHours").val();
        var ToHours = $("#ExecutiveToHours").val();
        var Status = "";
        //var Status = $("#ExecutiveStatus").find("Option:Selected").val() || "";
        var From_Date = $("#ExecutiveFromDate").val();
        if (From_Date == "") {
            From_Date = GetTodayDate();
        }

        var To_Date = ""
        //    $("#ExecutiveToDate").val();
        //if (To_Date == "") {
        //    To_Date = "";
        //}
        var Company_ID = $("#SubmitExecutive").attr("Company_ID");
        var ReportingToEmployeeID = $("#ReportingexecutiveContact").attr("EmployeeID");
        if (ReportingToEmployeeID == undefined) {
            ReportingToEmployeeID = "";
        }
        var AutoID = "0";

        if (Mode == "Edit") {
            AutoID = $(this).attr("AutoID");
            if (AutoID == undefined) {
                AutoID = "0";
            }
        }
        if (ExecutiveRoleID == "" || ExecutiveRoleID == null || ExecutiveRoleID == undefined) {
            alert("Please select Executive Role");
            return false;
        }
        else if (From_Date == "" || From_Date == null || From_Date == undefined) {
            alert("Please Enter From Date");
            return false;
        }
        else if (FromHours == "" || FromHours == null || FromHours == undefined) {
            alert("Please Enter From Hours");
            return false;
        }
        else if (ToHours == "" || ToHours == null || ToHours == undefined) {
            alert("Please Enter To Hours");
            return false;
        }
        else if (CityID == "" || CityID == null || CityID == undefined) {
            alert("Please select City");
            return false;
        }
        var HrLevelID = $("#HRLevel").find("Option:Selected").val() || 0;
        var NonPayroll = $("#NonPayroll").prop("checked");
        if (NonPayroll == true) {
            NonPayroll = "1";
        }
        else {
            NonPayroll = "0";
        }
        var ExecActive = "0";
        //var ExecActive = $("#ExecActive").prop("checked");
        //if (ExecActive == true) {
        //    ExecActive = "1";
        //}
        //else {
        //    ExecActive = "0";
        //}

        //if (CommandTypeExecutive == "Add" || CommandTypeExecutive == "") {
        $.ajax({
            type: "POST",
            url: "../web/Insert_Executive",
            data: {
                ActionType: "Insert",
                Company_ID: Company_ID,
                CompanyDesignationid: CompanyDesignationid,
                RoleID: ExecutiveRoleID,
                CompanyAddressId: CompanyAddressId,
                //executivename: executivename,
                From_Date: From_Date,
                To_Date: To_Date,
                Status: Status,
                ApplicantID: ApplicantID,
                FeedChannelID: FeedChannelID,
                CityID: CityID,
                LocalityID: LocalityID,
                WeeklyoffDay: WeeklyoffDay,
                WeeklyoffDay2: WeeklyoffDay2,
                FromHours: FromHours,
                ToHours: ToHours,
                ReportingToEmployeeID: ReportingToEmployeeID,
                Active: ExecActive,
                HrLevelID: HrLevelID,
                NonPayroll: NonPayroll,
                AutoID: AutoID
            },
            success: function (response) {
                var ob = $.parseJSON(response.data.ActionResult.result);
                if (ob.length > 0) {
                    ob = ob[0];
                    if (ob.returnvalue == "-3" || ob.returnvalue == -3) {
                        M.toast({ html: "From Hours cannot be greater then to Hours" }, 1000);
                    }
                    else {
                        if (ob.employeeid && ob.employeeid != "0") {
                            if (Mode == "Add") {
                                M.toast({ html: "Added Successfully" }, 1000);
                            }
                            else {
                                M.toast({ html: "Updated Successfully" }, 1000);
                            }
                            GetProfileCompanyExecutives(Company_ID);
                        }
                        else {
                            M.toast({ html: "Error" }, 1000);
                        }
                    }
                }
            },
            error: function (response) {
            }
        });

        //}

    });

    $scope.ClearExecFilter = function () {
        $("#ActiveFilter").prop("checked", false);
        $("#ReportingToFilter option").removeAttr("selected");
        $("#ReportingToFilter").find("option[value='0']").attr("selected", "selected");
        $(".ReportingToFilterName").html("Select");
        $scope.ApplyExecFilter();
    }
    $scope.ApplyExecFilter = function () {
        var Active = $("#ActiveFilter").prop("checked");
        if (Active == true) {
            Active = "1";
        }
        else {
            Active = "0";
        }
        var EmployeeID = $("#ReportingToFilter").val();
        if (!EmployeeID) {
            EmployeeID = "0";
        }
        var Sort = $("#SortExecFilter").val();
        if (!Sort) {
            Sort = "Name";
        }
        var Company_ID = $("#SubmitExecutive").attr("Company_ID");
        $scope.CompanyExecutives(Company_ID, EmployeeID, Active, Sort);
    }
    $scope.CompanyExecutives = function (Company_ID, EmployeeID, Active, Sortby) {
        $http.get("/web/GetProfileCompanyExecutives?companyId=" + Company_ID + "&ReportingToEmployeeID=" + EmployeeID + "&Active=" + Active + "&Sortby=" + Sortby).then(function mySuccess(response) {
            $scope.ProfileCompanyExecutives = response.data;
        });
    }
    $scope.SaveExecutiveStatus = function () {
        var Active = $("#ExecActive").prop("checked");
        if (Active == true) {
            Active = "1";
        }
        else {
            Active = "0";
        }
        var Mobile = $("#ExecutiveMobile").val();
        if (!Mobile) {
            M.toast({ html: "Enter Mobile" }, 1000);
            return false;
        }
        var To_Date = $("#ExecutiveToDate").val();
        if (!To_Date) {
            To_Date = "";
        }
        var Status = $("#ExecutiveStatus").val();
        if (!Status || Status == "0") {
            M.toast({ html: "Select Status." }, 1000);
            return false;
        }
        var Company_ID = $("#SubmitExecutive").attr("Company_ID");
        var EmployeeID = $scope.Emp_EmployeeID;
        var FeedChannelID = $scope.Emp_FeedChannelID;

        $scope.ode_Insert_Company_Executives("Change Status", Company_ID, Active, Status, To_Date, EmployeeID, FeedChannelID, Mobile);
        $("#ChangeStatus_page").modal("close");
    }
    $scope.ode_Insert_Company_Executives = function (ActionType, Company_ID, Active, Status, To_Date, EmployeeID, FeedChannelID, PersonalMobileNo) {
        $http.get("/workplace/ode_Insert_Company_Executives?ActionType=" + ActionType + "&Company_ID=" + Company_ID + "&Active=" + Active + "&Status=" + Status +
            "&To_Date=" + To_Date + "&EmployeeID=" + EmployeeID + "&FeedChannelID=" + FeedChannelID + "&PersonalMobileNo=" + PersonalMobileNo).then(function mySuccess(response) {
                var ob = $.parseJSON(response.data.ActionResult.result);
                if (ob.length > 0) {
                    ob = ob[0];
                    if (ob.returnvalue == "-2" || ob.returnvalue == -2) {
                        M.toast({ html: "Grapevine Account already exists for this Personal Number" }, 1000);
                    }
                    else {
                        GetProfileCompanyExecutives(Company_ID);
                    }
                }
            });
    }
    $(document).on("click", ".OpenUserProfile", function (e) {
        var FeedChannelID = $(this).attr("FeedChannelID");
        Open_Profile(FeedChannelID);
    });
    function Open_Profile(FeedChannelID) {
        var Applicant_ID = GetApplicantID(FeedChannelID);
        $("#gravine_browser").modal("open");
        $("iframe[name=gravine_browser]").attr("src", "/workplace/User_Profile?Contact_ID=" + Applicant_ID + "&FeedChannelID=" + FeedChannelID + "&backpage=" + window.location.href.replace(/&/g, "!"));
        $("body").css("overflow", "hidden");
        document.getElementById('gravine_browser_iframe').onload = function () {
            $("iframe[name=gravine_browser]").contents().find("#backtohomefromiframe").show();
            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#backtohomefromiframe");

            $(backtohomefromiframe).click(function () {
                $("body").css("overflow", "scroll");
                $("#gravine_browser_iframe").html("");
                $(".pageloader").removeClass("showloader");
                $("#gravine_browser").modal("close");
                $("iframe[name=gravine_browser]").attr("src", "");
            });
        };

    }
    $scope.Edit_ExecutiveStatus = function () {
        var Data = this.x;
        $("#ExecutiveToDate").val(Data.fTo_Date);
        if (Data.Active == "True") {
            $("#ExecActive").prop("checked", true);
        }
        else {
            $("#ExecActive").prop("checked", false);

        }
        $("#ExecutiveStatus").find("option").removeAttr("selected");
        $("#ExecutiveStatus option[value='" + Data.Status + "']").attr("selected", "selected");
        $(".ExecStatusName").html(Data.Status);
        $scope.Emp_EmployeeID = Data.EmployeeID;
        $scope.Emp_FeedChannelID = Data.FeedChannelID;
    }
    $scope.EditExecutive = function () {
        $scope.EditExecutiveDetails = this.x;
        $("#SubmitExecutive").attr("Mode", "Edit");
        $(".HeaderExecText").html("Edit Company Executive");

        var Data = $scope.EditExecutiveDetails;
        $("#companyexecutive").modal("open");
        $("#SubmitExecutive").attr("AutoID", Data.AutoId);
        $("#ExecutiveCompanyAddressID").find("option[value='" + Data.CompanyAddressID + "']").prop("selected", true);
        var SelectExecutiveCompanyAddressID = $("#ExecutiveCompanyAddressID option:selected").text();
        $(".SelectExecutiveCompanyAddressID").html(SelectExecutiveCompanyAddressID);


        $("#ExecutiveCompanyDesignationID").find("option[value='" + Data.CompanyDesignationid + "']").prop("selected", true);
        $(".SelectExecutiveCompanyDesignationID").html(Data.CompanyDesignation);


        $("#ExecutiveRoleID").find("option[value='" + Data.RoleID + "']").prop("selected", true);
        $(".SelectExecutiveRoleID").html(Data.Role);

        $("#HRLevel").val(Data.HRLevelID);
        var SelectHRLevel = $("#HRLevel option:selected").text();
        $(".SelectHRLevel").html(SelectHRLevel);
        
        

        $("#executiveContact").val(Data.FeedChannelTitle);
        $("#ReportingexecutiveContact").attr("EmployeeID", Data.ReportingToEmployeeID);
        $("#ReportingexecutiveContact").val(Data.rptoempname);
        $("#executiveContact").attr("FeedChannel_ID", Data.FeedChannelID);
        $("#ExecutiveFromDate").val(Data.fFrom_Date);
        //$("#ExecutiveToDate").val(Data.fTo_Date);
        $("#ExecutiveCity").val(Data.City);
        $("#ExecutiveCity").attr("CityID", Data.CityID);
        $("#ExecutiveCity").attr("LocalityID", Data.LocalityID);
        $("#ExecutiveWeeklyOffDay").val(Data.fWeeklyOffDay1);
        $("#ExecutiveWeeklyOffDay2").val(Data.fWeeklyOffDay2);
        $("#ExecutiveFromHours").val(Data.FromHours);
        $("#ExecutiveToHours").val(Data.ToHours);
        //$("#ExecutiveStatus").val(Data.Status);

        
        if (Data.NonPayroll == "True") {
            $("#NonPayroll").prop("checked", true);
        }
        else {
            $("#NonPayroll").prop("checked", false);

        }
        //if (Data.Active == "True") {
        //    $("#ExecActive").prop("checked", true);
        //}
        //else {
        //    $("#ExecActive").prop("checked", false);

        //}
        $("#ExecutiveCompanyDesignationID").formSelect();
        $("#ExecutiveRoleID").formSelect();
        $("#ExecutiveStatus").formSelect();
        $("#HRLevel").formSelect();

        M.updateTextFields();
        var WeekDays = [];
        //var Week = Data.WeeklyoffDay;
        //if (Week != "") {
        //WeekDays = Week.split(",");
        //$.each(WeekDays, function (i) {
        //$(".SelectWeekOffDays[value='" + WeekDays[i] + "']").prop("checked", true);
        //})
        //}
        $(".SelectWeekOffDays").prop("checked", false);
        $(".SelectWeekOffDays2").prop("checked", false);

        $(".SelectWeekOffDays[value='" + Data.fWeeklyOffDay1 + "']").prop("checked", true);
        $(".SelectWeekOffDays2[value='" + Data.fWeeklyOffDay2 + "']").prop("checked", true);

        var ContactID = GetApplicantID(Data.FeedChannelID);
        $("#executiveContact").attr("ContactID", ContactID);
    }
    function GetApplicantID(ToFeedChannelID) {
        var result = "";
        $.ajax({
            type: "GET",
            url: "/web/GetApplicantID",
            data: { ToFeedChannelID: ToFeedChannelID },
            async: false,
            success: function (response) {
                result = response;
            }
        });
        return result;
    }
    //Details
    $("#ExecutiveCountry").change(function () {
        var CountryID = $(this).find("Option:Selected").val();
        BindState(CountryID, "ExecutiveState");
    });
    $("#ExecutiveState").change(function () {
        var StateID = $(this).find("Option:Selected").val();
        BindCity(StateID, "ExecutiveCity");
    });
    $("#ExecutiveCity").change(function () {
        var DistrictID = $(this).find("Option:Selected").val();
        BindRegion(DistrictID, "ExecutiveRegion");
    });
    $("#ExecutiveRegion").change(function () {
        var RegionID = $(this).find("Option:Selected").val();
        Bindlocality(RegionID, "ExecutiveLocality");
    });

    function clearExecutive() {
        $("#ExecutiveCompanyAddressID").val(0);
        $("#ExecutiveCompanyDesignationID").val(0);
        $("#ExecutiveRoleID").val(0);
        $("#executiveContact").val("");
        $("#ExecutiveFromDate").val("");
        $("#ExecutiveToDate").val("");
        $("#ExecutiveCountry").val(0);
        $("#ExecutiveState").val(0);
        $("#ExecutiveRegion").val(0);
        $("#ExecutiveWeeklyOffDay").val("Sunday");
        $("#ExecutiveFromHours").val("");
        $("#ExecutiveToHours").val("");
        $("#ExecutiveStatus").val("Operational");
    }

    $(document).on('click', '.Get_CompanyID', function () {
        CompanyIDExecutive = $(this).attr("Company_ID");
        CommandTypeExecutive = "Add";
        if (CompanyIDRegistration != undefined) {
            BindAddressRegistration(CompanyIDExecutive, "ExecutiveCompanyAddressID");
        }
        clearExecutive();
    });

    $(document).on("click", ".editpopupExecutive", function () {
        CompanyIDExecutive = $(this).attr("companyID");
        IDValueExecutive = $(this).attr("IDValue");
        BindAddressRegistration(CompanyIDExecutive, "ExecutiveCompanyAddressID");
        $("#executiveContact").next().addClass("active");

    });

    $(document).on("click", ".DeletepopupExecutive", function () {
        var Company_ID = $(this).attr("Company_ID");
        var AutoId = $(this).attr("AutoId");
        var EmployeeID = $(this).attr("EmployeeID");

        var r = confirm("Do you want to remove this Executive?");
        if (r == true) {
        } else {
            return false;
        }
        if (EmployeeID != "" && EmployeeID != undefined) {
            $.ajax({
                type: "Post",
                url: "../web/Delete_comp_Executive",
                data: { Company_ID: Company_ID, EmployeeID: EmployeeID },
                success: function (response) {
                    if (response == true) {
                        alert("Delete Success");
                    }

                    GetProfileCompanyExecutives(Company_ID);
                },
                error: function (response) {
                }
            });
        }
    });
    function clearDesignation() {
        $("#CompanyDesignation").val(0);
        $("#ReportingToDesignation").val(0);
        $("#jobdescription").val("");
        $("#detailprofile").val("");
    }

    $(document).on('click', '.Get_CompanyID', function () {
        CompanyIDDesignation = $(this).attr("Company_ID");
        CommandTypeDesignation = "Add";
        clearDesignation();

    });
    $(document).on('click', '#AddCompanyDesignation', function () {
        $("#SubmitCompanyDesignation").attr("Mode", "Add");
    });
    $(document).on('click', '#AddCompanyRole', function () {
        $("#SubmitCompanyRole").attr("Mode", "Add");
    });
    $(document).on('click', '.editpopupDesignation', function () {
        var CompanyDesignatonID = $(this).attr("CompanyDesignationID");
        var CompanyID = $(this).attr("CompanyID");
        var Designation = $(this).attr("Designations");
        var JobDescription = $(this).attr("JobDescription");
        var DetailedProfile = $(this).attr("DetailedProfile");
        $("#SubmitCompanyDesignation").attr("CompanyDesignatonID", CompanyDesignatonID);
        $("#SubmitCompanyDesignation").attr("Mode", "Edit");
        $("#CompanyDesignationAdd").val(Designation);
        $("#jobdescription").val(JobDescription);
        $("#jobdescription").html(JobDescription);
        $("#detailprofile").val(DetailedProfile);
        $("#detailprofile").html(DetailedProfile);
        CompanyIDDesignation = CompanyID;
        M.updateTextFields();


    });
    $(document).on('click', '.DeletepopupDesignation', function () {
        var CompanyDesignatonID = $(this).attr("CompanyDesignationID");
        var CompanyID = $(this).attr("CompanyID");
        var Designation = $(this).attr("Designations");
        IDValueDesignation = $(this).attr("IDValue");
        var DesignationData = {
            id: IDValueDesignation,
        };
        var r = confirm("Do you want to remove this Designation?");
        if (r == true) {
        } else {
            return false;
        }
        ode_Insert_CompanyDesignation("Delete", CompanyDesignatonID, CompanyID, Designation, "", "");

    });
    $(document).on('click', '#SubmitCompanyDesignation', function () {
        var Designation = $("#CompanyDesignationAdd").val();
        var JobDescription = $("#jobdescription").val();
        var DetailedProfile = $("#detailprofile").val();
        var Mode = $(this).attr("Mode");
        var CompanyDesignatonID = "0";
        var ActionType = "Insert";
        if (Mode == "Edit") {
            CompanyDesignatonID = $(this).attr("CompanyDesignatonID");
        }
        var CompanyID = CompanyIDDesignation;
        ode_Insert_CompanyDesignation(ActionType, CompanyDesignatonID, CompanyID, Designation, JobDescription, DetailedProfile)
    });
    function ode_Insert_CompanyDesignation(ActionType, CompanyDesignatonID, CompanyID, Designation, JobDescription, DetailedProfile) {
        $http.get("/web/ode_Insert_CompanyDesignation?ActionType=" + ActionType + "&CompanyDesignatonID=" + CompanyDesignatonID + "&CompanyID=" + CompanyID + "&Designation=" + Designation + "&JobDescription=" + JobDescription + "&DetailedProfile=" + DetailedProfile).then(function mySuccess(response) {
            GetCompanyDesignation("0", CompanyID, "");
        });
    }
    function GetCompanyDesignation(CompanyDesignatonID, CompanyID, Designation) {
        $http.get("/web/GetCompanyDesignation?CompanyDesignatonID=" + CompanyDesignatonID + "&CompanyID=" + CompanyID + "&Designation=" + Designation).then(function mySuccess(response) {
            $scope.DesignationDetail = response.data;
            var CanEdit = $("#CanEdit").attr("CanEdit");
            if (CanEdit == "1") {
                $(".EditShowHide").removeClass("hide");
            }
            else {
                $(".EditShowHide").addClass("hide");
            }
            $("#CompanyDesignationdetail").modal("open");
        });
    }
    $(document).on('click', '.editpopupRoles', function () {
        var RoleID = $(this).attr("RoleID");
        var CompanyID = $(this).attr("CompanyID");
        var RoleDescription = $(this).attr("RoleDescription");
        $("#SubmitCompanyRole").attr("RoleID", RoleID);
        $("#SubmitCompanyRole").attr("Mode", "Edit");
        $("#CompanyRoleDesc").val(RoleDescription);
        CompanyIDDesignation = CompanyID;
        M.updateTextFields();

    });
    $(document).on('click', '.DeletepopupRoles', function () {
        var RoleID = $(this).attr("RoleID");
        var CompanyID = $(this).attr("CompanyID");
        var r = confirm("Do you want to remove this Role?");
        if (r == true) {
        } else {
            return false;
        }
        ode_insert_roles("DELETE", RoleID, CompanyID, "");

    });
    $(document).on('click', '#SubmitCompanyRole', function () {
        var CompanyRoleDesc = $("#CompanyRoleDesc").val();
        var Mode = $(this).attr("Mode");
        var RoleID = "0";
        var ActionType = "INSERT";
        if (Mode == "Edit") {
            RoleID = $(this).attr("RoleID");
            ActionType = "UPDATE";
        }
        var CompanyID = CompanyIDDesignation;
        ode_insert_roles(ActionType, RoleID, CompanyID, CompanyRoleDesc);
    });
    function ode_insert_roles(ActionType, RoleID, CompanyID, RoleDescription) {
        $http.get("/web/ode_insert_roles?ActionType=" + ActionType + "&RoleID=" + RoleID + "&CompanyID=" + CompanyID + "&RoleDescription=" + RoleDescription).then(function mySuccess(response) {
            ode_Get_roles("0", CompanyID, "");
        });
    }
    function ode_Get_roles(RoleID, CompanyID, RoleDescription) {
        $http.get("/web/ode_Get_roles?RoleID=" + RoleID + "&CompanyID=" + CompanyID + "&RoleDescription=" + RoleDescription).then(function mySuccess(response) {
            $scope.RoleDetail = response.data;
            var CanEdit = $("#CanEdit").attr("CanEdit");
            if (CanEdit == "1") {
                $(".EditShowHide").removeClass("hide");
            }
            else {
                $(".EditShowHide").addClass("hide");
            }
            $("#CompanyRoledetail").modal("open");
        });
    }
    function CompanyRoles(CompanyID) {
        $http.get("/web/CompanyRoles?CompanyID=" + CompanyID).then(function mySuccess(response) {
            $scope.CompanyRole = response.data;
        });
    }
    function CompanyDesignation(CompanyID) {
        $http.get("/web/CompanyDesignation?CompanyID=" + CompanyID).then(function mySuccess(response) {
            $scope.CompDesignation = response.data;
        });
    }


    $(document).on("click", ".delete_buttoncode", function () {
        var r = confirm("Do you want to remove this Company?");
        if (r == true) {
        } else {
            return false;
        }
        var Company_ID = $(this).attr("value");
        $.ajax({
            url: "/web/Delete_Company",
            type: 'get',
            data: { Company_ID: Company_ID },
            async: false,
            success: function (response) {
            }

        });
    });
    $rootScope.ChannelPageType = function () {
        $.ajax({
            type: "Post",
            url: "../workplace/bindCRM_FeedChannelPageType",
            data: {
            },
            async: false,
            success: function (response) {
                $("#PageTypeDiv").html("");
                $.each(response, function (i) {
                    $("#PageTypeDiv").append("<a href='#!' class='modal-close padding10px d-block borderbottom1pxed fc_inherit fz_inherit SetPageType' FeedChannelPageTypeID='" + response[i].FeedChannelPageTypeID + "' FeedChannelPageType='" + response[i].FeedChannelPageType + "'>" + response[i].FeedChannelPageType + "</a>")
                })

                $('.companySelect').formSelect();
            },
            error: function (response) {
            }
        });
    }

    var Company_ID = 0;
    //$(document).on("click", ".Get_CompanyID", function () {
    //    Company_ID = $(this).attr("Company_ID");
    //});
    $scope.ClearCompany = function () {
        $("#txtname").val("");
        $("#BrandName").val("");
        $("#CityLocalityCompany").attr("CityID", 0);
        $("#CityLocalityCompany").attr("LocalityID", 0);
        $("#CityLocalityCompany").val("");
        $("#txtestablishedsince").val("");
        $("#txtwebsiteUrl").val("");
        $("#CompanyLogo").val("");
        $("#txtCompanyLogoShow").attr("src", "../workplace_resfile/images/icons/picture.png");
        $("#txtCompanyBannerShow").attr("src", "../workplace_resfile/images/icons/picture.png");
        $("#CompanyBanner").val("");
        $("#htmldataAppend").text("");
        $("#ProjectsOngoing").val(0);
        $("#ProjectsFinished").val(0);
    }
    $scope.EditBasicDetails = function () {
        $rootScope.ChannelPageType();
        $("#ProfileCompanyAdd").modal();
        $("#ProfileCompanyAdd").modal("open");
        var obj = this.Company_Detail;
        $("#submitCompany").attr("CompanyID", obj.company_id);
        $("#submitCompany").attr("Mode", "Edit");
        $("#submitCompany").html("Save");
        $("#txtname").val(obj.name);
        $scope.CompanyName = obj.name;
        $("#BrandName").val(obj.brandname);
        $("#txtCompanytypeId").val(obj.company_typeid);
        $("#txtTaxStatusID").val(obj.taxstatusid);
        $("#txtBrandID").val(obj.brandid);
        $("#DD_txtCompanytypeId option").removeAttr("selected");
        $("#DD_txtCompanytypeId option[value='" + obj.company_typeid + "']").attr("selected", "selected");
        var Name = $("#DD_txtCompanytypeId option[value='" + obj.company_typeid + "']").text();
        $(".txtCompanytypeName").html(Name);

        $("#DD_txtTaxStatusID option").removeAttr("selected");
        $("#DD_txtTaxStatusID option[value='" + obj.taxstatusid + "']").attr("selected", "selected");
        var Name2 = $("#DD_txtTaxStatusID option[value='" + obj.taxstatusid + "']").text();
        $(".txtTaxStatusName").html(Name2);

        $("#DD_BrandID option").removeAttr("selected");
        $("#DD_BrandID option[value='" + obj.brandid + "']").attr("selected", "selected");
        var brandname = $("#DD_BrandID option[value='" + obj.brandid + "']").text();
        $(".txtBrandName").html(brandname);
        //$("#txtTaxStatusID").formSelect();
        //$("#txtCompanytypeId").formSelect();
        $("#txtestablishedsince").val(obj.established_since);
        $("#txtwebsiteUrl").val(obj.website_url);
        if (obj.active == 1) {
            $("#CompanyActive").prop("checked", true);
        }
        else {
            $("#CompanyActive").prop("checked", false);
        }
        $("#htmldataAppend").text(obj.profile);
        $("#CompanyLogo").attr("Path", obj.companylogo);
        $("#txtCompanyLogoShow").attr("src", obj.companylogo);
        $("#CompanyBanner").attr("Path", obj.companybanner);
        $("#txtCompanyBannerShow").attr("src", obj.companybanner);
        $("#CompanyPageType").attr("FeedChannelPageTypeID", obj.feedchannelpagetypeid);
        $("#CompanyPageType").val(obj.feedchannelpagetype);
        $scope.FeedChannelPageTypeID = obj.feedchannelpagetypeid;
        $scope.FeedChannelPageCategoryID = obj.feedchannelpagecategoryid;
        $("#CompanyPageCategory").attr("FeedChannelPageCategoryID", obj.feedchannelpagecategoryid);
        $("#CompanyPageCategory").val(obj.feedchannelpagecategory);
        if (obj.edit_locked == true) {
            $("#CompanyEditLocked").prop("checked", true);
        }
        else {
            $("#CompanyEditLocked").prop("checked", false);
        }

        $("#CityLocalityCompany").attr("CityID", obj.companycityid);
        $("#CityLocalityCompany").attr("LocalityID", obj.companylocalityid);
        //$("#CityLocalityCompany").attr("CityID", obj.district_id);
        //$("#CityLocalityCompany").attr("LocalityID", obj.locality_id);
        $("#CityLocalityCompany").val(obj.companylocalityname + "," + obj.companycityname);
        $("#ProjectsOngoing").val(obj.projectsongoing);
        $("#ProjectsFinished").val(obj.projectsfinished);
    }
    $(document).on("click", ".AssignDetails", function () {
        var Company_ID = $(this).attr("Company_ID");
        $scope.Company_ID = Company_ID;
    })
    $scope.ShiftCompany = function () {
        var Company_ID = $scope.Company_ID;
        var Applicant_ID = $scope.ShiftApplicant_ID;
        $scope.Shift_ode_insert_business_firms(Company_ID, Applicant_ID);
    }
    $scope.Shift_ode_insert_business_firms = function (CompanyID, Applicant_ID) {
        $http.get("/workplace/Shift_ode_insert_business_firms?CompanyID=" + CompanyID + "&Applicant_ID=" + Applicant_ID).then(function mySuccess(response) {
            M.toast({ html: "Assigned Successfully." }, 1000);
        });
    }
    $(document).on("keyup", "#ApplicantSearchText", function () {
        var value = $(this).val();
        if (value.length > 2) {
            get_SearchGrapevine(value, "0", "1", "1", "0", "1", "1", "20");
        }
    });
    $scope.SelectShiftApplicant = function () {
        var Data = this.x;
        $scope.ShiftApplicant_ID = Data.FeedChannelParticipantGroupID;
        $(".ShiftAppl_Logo").attr("src", Data.FeedChannelLogo);
        $(".ShiftAppl_Title").html(Data.FeedChannelTitle);
    }
    $(document).on("change", "#UpdateCoverImage", function () {
        resizePhotos(this).then((response) => {
            var PrevPage = urlParam("PrevPage");
            var Company_ID = $("#UpdateCoverImage").attr("Company_ID");
            var WebsiteID = GetParameterValues("WebsiteID");
            if (WebsiteID == null || WebsiteID == undefined || WebsiteID == "null") {
                WebsiteID = "7";
            }
            UploadBannerEdit(Company_ID);
        });
    });
    function UploadBannerEdit(Company_ID) {
        var fileUpload = $("#UpdateCoverImage").get(0);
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
                        $("#UpdateCoverImage").attr("src", response[i].FileUrl);
                        url = url.replace("https://cdn.oxyzenhomes.com/ode.oxyzen", "");
                        var CompanyBanner = url;
                        InsertUpdateCompanyPic(Company_ID, "", CompanyBanner);
                    })
                }
            })
        }
    }






    $(document).on("change", "#UpdateUserProfile", function () {
        resizePhotos(this).then((response) => {
            var Company_ID = $("#UpdateUserProfile").attr("Company_ID");
            var WebsiteID = GetParameterValues("WebsiteID");
            if (WebsiteID == null || WebsiteID == undefined || WebsiteID == "null") {
                WebsiteID = "7";
            }
            UploadLogoEdit(Company_ID);
        });
    });
    function UploadLogoEdit(Company_ID) {
        var fileUpload = $("#UpdateUserProfile").get(0);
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
                        $("#UpdateUserProfile").attr("src", response[i].FileUrl);
                        url = url.replace("https://cdn.oxyzenhomes.com/ode.oxyzen", "");
                        var CompanyLogo = url;
                        InsertUpdateCompanyPic(Company_ID, CompanyLogo, "");
                    })
                }
            })
        }
    }

    function InsertUpdateCompanyPic(CompanyID, CompanyLogo, CompanyBanner) {
        var PageTypeID = $(".CompanyTypeCat").attr("FeedChannelPageTypeID");
        var PageCategoryID = $(".CompanyTypeCat").attr("FeedChannelPageCategoryID");
        var CityID = $scope.Company_Detail.companycityid;

        var LocalityID = $scope.Company_Detail.companylocalityid;
        if (!LocalityID && LocalityID == "0") {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Update Locality First</div></div>' });
        }
        $.ajax({
            type: "POST",
            url: "/workplace/InsertUpdateCompany",
            data: {
                ActionType: "Update", name: "", Company_Typeid: "0", TaxStatusID: "0", Established_Since: "", Website_Url: "", Active: "",
                Profile: "", CompanyLogo: CompanyLogo, CompanyBanner: CompanyBanner, CompanyID: CompanyID,
                PageTypeID: PageTypeID, PageCategoryID: PageCategoryID, EditLocked: "", BrandName: "", LogoBannerWebsiteID: "7", CityID: CityID,
                LocalityID: LocalityID, ProjectsFinished: "0", ProjectsOngoing: "0"
            },
            success: function (response) {
            }
        });
    }
    var CompanyIDAddress = 0,
        IDValueAddress = 0,
        CommandType = "";

    var CompanyIDRegistration = 0,
        IDValueRegistration = 0,
        CommandTypeRegistration = "";

    var CompanyIDDesignation = 0,
        IDValueDesignation = 0,
        CommandTypeDesignation = "";

    var CompanyIDExecutive = 0,
        IDValueExecutive = 0,
        CommandTypeExecutive = "";

    var CompanyIDBankAccount = 0,
        IDValueBankAccount = 0,
        CommandTypeBankAccount = "";

    var CompanyIDNonBankAccount = 0,
        IDValueNonBankAccount = 0,
        CommandTypeNonBankAccount = "";

    var CompanyIDCard = 0,
        IDValueNonCard = 0,
        CommandTypeCard = "";


    $("#CountryRegistration").change(function () {
        var CountryID = $(this).find("Option:Selected").val();
        BindState(CountryID, "StateRegistration");
    });
    $("#StateRegistration").change(function () {
        var StateID = $(this).find("Option:Selected").val();
        BindCity(StateID, "CityRegistration");
    });
    $("#CityRegistration").change(function () {
        var DistrictID = $(this).find("Option:Selected").val();
        BindRegion(DistrictID, "RegionRegistration");
    });
    $("#RegionRegistration").change(function () {
        var RegionID = $(this).find("Option:Selected").val();
        Bindlocality(RegionID, "LocalityRegistration");
    });

    function BindAddressRegistration(ID, Control) {
        $("#AddressRegistration").html(" ");
        $("#ExecutiveCompanyAddressID").html(" ");
        var PageFeedChannelID = $(".CompanyWorkSpacedetail").attr("pagefeedchannelid");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var str = "";
        $.ajax({
            type: "Post",
            url: "../web/show_AddressRegistration",
            data: { LoginFeedChannelID: LoginFeedChannelID, PageFeedChannelID: PageFeedChannelID},
           // data: { company_id: ID },
            async: false,
            success: function (response) {
                $.each(response, function (i) {
                    str += "<option value=" + response[i].CompanyAddressId + ">" + response[i].Address + "</option>";
                    $("#AddressRegistration").append("<option distid='" + response[i].CompanyAddressId + "' value='" + response[i].CompanyAddressId + "'>" + response[i].Address + "</option>");
                    $("#ExecutiveCompanyAddressID").append("<option distid='" + response[i].CompanyAddressId + "' value='" + response[i].CompanyAddressId + "'>" + response[i].Address + "</option>");

                });
                $("#AddressRegistration").formSelect();

                $("#" + Control).html(str);
                if (Control == "ExecutiveCompanyAddressID") {
                    setTimeout(function () {
                        $("#ExecutiveCompanyAddressID").formSelect();
                    }, 500);
                }
            },
            error: function (response) {
            }
        });
    }

    function BindRegistrationType(Control) {
        var str = "";
        $.ajax({
            type: "Post",
            url: "../web/show_RegistrationTypes",
            async: false,
            success: function (response) {
                $.each(response, function (i) {
                    str += "<option value=" + response[i].CompanyAddressId + ">" + response[i].Address + "</option>";


                });
                $("#" + Control).html(str);
                $("#" + Control).formSelect();

            },
            error: function (response) {
            }
        });
    }


    $(document).on('click', '.Get_CompanyID', function () {
        CompanyIDRegistration = $(this).attr("Company_ID");
        CommandTypeRegistration = "Add";
        if (CompanyIDRegistration != undefined) {
            BindAddressRegistration(CompanyIDRegistration, "AddressRegistration");
        }
        //BindRegistrationType("Registrationtype");

        clearRegistration();
    });
    function clearRegistration() {
        $("#AddressRegistration").val(0);
        $("#Registrationtype").val(0);
        $("#Areatype").val(0);
        $("#CountryRegistration").val(0);
        $("#StateRegistration").val(0);
        $("#CityRegistration").val(0);
        $("#RegionRegistration").val(0);
        $("#LocalityRegistration").val(0);
        $("#regidtrationNumber").val("");
        $("#regidtrationsince").val("");
        $("#regidtrationValidUpto").val("");
        $("#RegistrationCopy").val("");
        $(".SearchRegistrationLocationDiv").removeClass("disabled");
        $(".RegistrationTypeDiv").removeClass("disabled");
        $("#RegistrationCopyImage").attr("src", "../workplace_resfile/images/icons/picture.png");
        $("#RegistrationCopyImage").attr("filepath", "");
        
        
    }

    $scope.AddCompanyRegistration = function () {
        clearRegistration();

    }

    $scope.EditReg = function () {
        $("#companyregistration").modal("open");
        var Data = this.x;
        CompanyIDRegistration = Data.Company_ID;
        IDValueRegistration = Data.AutoId;
        CommandTypeRegistration = "Edit";
        $("#regidtrationNumber").next().addClass("active");
        $("#regidtrationsince").next().addClass("active");
        $("#regidtrationValidUpto").next().addClass("active");
        $("#RegLocation").attr("PlaceType", Data.Area);
        //$("#RegLocation").val(Data.Locality + "," + Data.region + "," + Data.district + "," + Data.State + "," + Data.country);
        $("#RegLocation").val(Data.district + "," + Data.State + "," + Data.country);
        $("#RegLocation").attr("CityID", Data.city_id);
        $("#RegLocation").attr("LocalityID", Data.locality_id);
        $("#RegLocation").attr("CountryID", Data.country_id);
        $("#RegLocation").attr("StateID", Data.state_id);
        $("#RegLocation").attr("RegionID", Data.region_id);
        $(".SearchRegistrationLocationDiv").addClass("disabled");
        $("#AddressRegistration").val(Data.CompanyAddressID);
        //$("#RegistrationType").find("[value=" + Data.RegistrationTypeID + "]").attr("selected","selected");
        $("#RegistrationType").val(Data.RegistrationTypeID);
        $("#regidtrationNumber").val(Data.RegistrationNumber);
        $("#regidtrationsince").val(Data.RegistrationSince);
        $("#regidtrationValidUpto").val(Data.Validupto);
        $("#RegistrationCopyText").val(Data.RegistrationCopy);
        $("#RegistrationType").formSelect();
        $("#AddressRegistration").formSelect();
        $(".RegistrationTypeDiv").addClass("disabled");
        $("#RegistrationCopyText").removeAttr("hidden");
        $("#RegistrationCopyImage").attr("src", Data.RegistrationCopy);
        $("#RegistrationCopyImage").attr("filepath", Data.RegistrationCopy);
    }
    $(document).on('click', '.DownloadRegDoc', function () {
        var agent = navigator.userAgent.toLowerCase();
        var UrlDoc = $(this).attr("UrlDoc");

        var isAndroid = agent.indexOf("android webview") > -1;
        if (!isAndroid) {
            window.open(UrlDoc, "_blank");
        }
        else {
            window.location.href = "intent://downloadfile&" + UrlDoc + "#Intent;scheme=http;";
        }

    });
    $scope.DeletepopupRegister= function () {
        var obj = this.x;
        
        CompanyIDRegistration = $(this).attr("companyID");
        IDValueRegistration = $(this).attr("IDValue");
        var Data = {
            Company_Address_typeID: obj.CompanyAddressID,
            RegistrationTypeID: obj.RegistrationTypeID,
            area: obj.Area,
            country_id: obj.country_id,
            state_id: obj.state_id,
            city_id: obj.city_id,
            region_id: obj.region_id,
            locality_id: obj.locality_id,
            CompanyFeedChannelID: obj.CompanyFeedChannelID
        };
        var r = confirm("Do you want to remove this Registration?");
        if (r == true) {
        } else {
            return false;
        }
        $.ajax({
            type: "Post",
            url: "../web/Delete_comp_Registration",
            data: Data,
            success: function (response) {
                setTimeout(function () {
                    GetProfileCompanyRegistration(obj.CompanyFeedChannelID);
                }, 1000);
                
            },
            error: function (response) {
            }
        });
    };
    $(document).on('click', '#SubmitRegistration', function () {
        var CompanyFeedChannelID = $(this).attr("FeedChannelID");

        //$("#SubmitRegistration").click(function () {
        if ($("#RegistrationCopy").get(0).files.length != 0) {
            
            if (window.FormData !== undefined) {
                var fileUpload = $("#RegistrationCopy").get(0);
                var files = fileUpload.files;
                var fileData = new FormData();
                for (var i = 0; i < files.length; i++) {
                    fileData.append(files[i].name, files[i]);
                }

                $("#companyregistration").addClass("bottomloader");
                $("#SubmitRegistration").addClass("disabled");
                var FolderPath = "CompanyDocuments/" + CompanyFeedChannelID;
                $.ajax({
                    cache: false,
                    type: "POST",
                    url: '/workplace/SendFileToFTP?FolderPath='+FolderPath+'&website_id=7',
                    data: fileData,
                    processData: false,
                    contentType: false,
                    complete: function (response) {
                        response = JSON.parse(response.responseText);
                        $.each(response, function (i) {
                            var url = response[i].FileUrl;
                            var ImageFileLength = response[i].ImageFileLength;
                            var FeedObjectTypeID = response[i].FeedObjectTypeID;
                            InsertUpdateRegistration("0", url.replace("https://cdn.oxyzenhomes.com/ode.oxyzen", ""));
                        })
                    }
                });

                setTimeout(function () {
                    $("#companyregistration").removeClass("bottomloader");
                    $("#SubmitRegistration").removeClass("disabled");
                    $("#companyregistration").modal("close");
                    
                }, 3000);
                
            }

        }
        else {
            $("#companyregistration").addClass("bottomloader");
            $("#SubmitRegistration").addClass("disabled");

            var RegistrationCopyImage = $("#RegistrationCopyImage").attr("filepath");
            var RegistrationCopy = RegistrationCopyImage.replace("https://cdn.oxyzenhomes.com/ode.oxyzen", "");
            InsertUpdateRegistration("1", RegistrationCopy);

            setTimeout(function () {
                $("#companyregistration").removeClass("bottomloader");
                $("#SubmitRegistration").removeClass("disabled");
                $("#companyregistration").modal("close");
            }, 1000);
        }

    });

    $scope.UploadOnlyRegistrationCopy = function (selecfile, x) {
        var obj = x;

        if (selecfile.length != 0) {

            /*if (window.FormData !== undefined) {*/
              

            var files = selecfile;
            var name = files[0].name;
            //$("#RegistrationCopyImage").attr("src", URL.createObjectURL(files[0]));
                var fileData = new FormData();
                for (var i = 0; i < files.length; i++) {
                    fileData.append(files[i].name, files[i]);
                }

                $("#companyRegistrationsdetail").addClass("bottomloader");

                
            var CompanyFeedChannelID = $("#SubmitRegistration").attr("FeedChannelID");
            var FolderPath = "CompanyDocuments/" + CompanyFeedChannelID;
            var ActionType = "Insert";
                $.ajax({
                    cache: false,
                    type: "POST",
                    url: '/workplace/SendFileToFTP?FolderPath=' + FolderPath + '&website_id=7',
                    data: fileData,
                    processData: false,
                    contentType: false,
                    complete: function (response) {
                        response = JSON.parse(response.responseText);
                        $.each(response, function (i) {
                            var url = response[i].FileUrl;
                            var ImageFileLength = response[i].ImageFileLength;
                            var FeedObjectTypeID = response[i].FeedObjectTypeID;

                            var RegistrationCopy = url.replace("https://cdn.oxyzenhomes.com/ode.oxyzen","");
                            var count = "0";
                            $.ajax({
                                type: "Post",
                                url: "../web/Update_CompanyRegistration",
                                data: {
                                    ActionType: ActionType,
                                    Autoid: obj.Autoid,
                                    CompanyID: obj.Company_ID,
                                    Company_Address_typeID: obj.CompanyAddressID,
                                    RegistrationTypeID: obj.RegistrationTypeID,
                                    area: obj.Area,
                                    country_id: obj.country_id,
                                    state_id: obj.state_id,
                                    city_id: obj.city_id,
                                    region_id: obj.region_id,
                                    locality_id: obj.locality_id,
                                    RegistrationNumber: obj.RegistrationNumber,
                                    RegistrationSince: obj.RegistrationSince,
                                    Validupto: obj.Validupto,
                                    RegistrationCopy: RegistrationCopy,
                                    count: count,
                                    CompanyFeedChannelID: obj.CompanyFeedChannelID
                                },
                                success: function (response) {
                                    alert("Registration File Updated Successfully");
                                    CommandTypeRegistration = "Add";

                                },
                                error: function (response) {
                                }


                            });
                            setTimeout(function () {
                                GetProfileCompanyRegistration(CompanyFeedChannelID);
                                $("#companyRegistrationsdetail").removeClass("bottomloader");
                            }, 1000);
                            //InsertUpdateRegistration("0", url.replace("https://cdn.oxyzenhomes.com/ode.oxyzen", ""));
                        })
                    }
                });

            /*}*/
        }
    }

    



    $(document).on("change", "#RegistrationCopy", function () {
        resizePhotos(this).then((response) => {
            var fileUpload = $("#RegistrationCopy").get(0);
            var files = fileUpload.files;
            var name = files[0].name;
            $("#RegistrationCopyImage").attr("src", URL.createObjectURL(files[0]));
        });
    });


    function InsertUpdateRegistration(count, RegistrationCopy) {

        //var Company_Address_typeID = $("#AddressRegistration").find("Option:Selected").val() || 0;
        //var Company_Address_typeID = $("#AddressRegistration").attr("CompanyAddressID");
        var Company_Address_typeID = $("#AddressRegistration").val() || 0;
        var RegistrationTypeID = $("#RegistrationType").val();
        var area = $("#RegLocation").attr("PlaceType");
        var country_id = $("#RegLocation").attr("CountryID");
        var state_id = $("#RegLocation").attr("StateID");
        var city_id = $("#RegLocation").attr("CityID");
        var region_id = $("#RegLocation").attr("RegionID");
        var locality_id = $("#RegLocation").attr("LocalityID");
        var RegistrationNumber = $("#regidtrationNumber").val();
        var RegistrationSince = $("#regidtrationsince").val();
        var Validupto = $("#regidtrationValidUpto").val();
        var Company_ID = CompanyIDRegistration;
        var Autoid = IDValueRegistration;
        var ActionType = "Insert";
        var CompanyFeedChannelID = $("#SubmitRegistration").attr("FeedChannelID");
        if (CommandTypeRegistration == "Add" || CommandTypeRegistration == "") {

            $.ajax({
                type: "Post",
                url: "../web/Insert_CompanyRegistration",
                data: {
                    ActionType: ActionType,
                    CompanyID: Company_ID,
                    Company_Address_typeID: Company_Address_typeID,
                    RegistrationTypeID: RegistrationTypeID,
                    area: area,
                    country_id: country_id,
                    state_id: state_id,
                    city_id: city_id,
                    region_id: region_id,
                    locality_id: locality_id,
                    RegistrationNumber: RegistrationNumber,
                    RegistrationSince: RegistrationSince,
                    Validupto: Validupto,
                    RegistrationCopy: RegistrationCopy,
                    CompanyFeedChannelID: CompanyFeedChannelID
                },
                success: function (response) {
                    //if (response == true) {
                        alert("Registration Successfully");
                        CommandTypeRegistration = "Add";
                    //}
                    //else {
                     //   alert("Error!!");
                    //}
                },
                error: function (response) {
                }
            });

        }
        else {
            $.ajax({
                type: "Post",
                url: "../web/Update_CompanyRegistration",
                data: {
                    ActionType: ActionType,
                    Autoid: Autoid,
                    CompanyID: Company_ID,
                    Company_Address_typeID: Company_Address_typeID,
                    RegistrationTypeID: RegistrationTypeID,
                    area: area,
                    country_id: country_id,
                    state_id: state_id,
                    city_id: city_id,
                    region_id: region_id,
                    locality_id: locality_id,
                    RegistrationNumber: RegistrationNumber,
                    RegistrationSince: RegistrationSince,
                    Validupto: Validupto,
                    RegistrationCopy: RegistrationCopy,
                    count: count,
                    CompanyFeedChannelID: CompanyFeedChannelID
                },
                success: function (response) {
                    ////if (response == true) {
                        alert("Registration Updated Successfully");
                        CommandTypeRegistration = "Add";
                   // }
                   // else {
                    //    alert("Error!!");
                  //  }
                },
                error: function (response) {
                }
            });
        }
        setTimeout(function () {
        GetProfileCompanyRegistration(CompanyFeedChannelID);
    }, 1000);
        
    }
    $(document).ready(function () {
        $("#AddressCountry").change(function () {
            var CountryID = $(this).find("Option:Selected").val();
            BindState(CountryID, "AddressState");
        });
        $("#AddressState").change(function () {
            var StateID = $(this).find("Option:Selected").val();
            BindCity(StateID, "AddressCity");
        });
        $("#AddressCity").change(function () {
            var DistrictID = $(this).find("Option:Selected").val();
            BindRegion(DistrictID, "AddressRegion");
        });
        $("#AddressRegion").change(function () {
            var RegionID = $(this).find("Option:Selected").val();
            Bindlocality(RegionID, "Addresslocality");
        });
        $(document).on('click', '.companyAddressdetail', function () {
            CompanyIDAddress = $(this).attr("Company_ID");
            CommandType = "Add";
            clearAddress();
        });
        $(document).on('click', '.Get_CompanyID', function () {
            CompanyIDAddress = $(this).attr("Company_ID");
            CommandType = "Add";
            clearAddress();
        });

        function clearAddress() {
            $("#AddressTypeCompany").val(0);
            $("#address1").val("");
            $("#address2").val("");
            $("#AddressCity").val(0);
            $("#AddressState").val(0);
            $("#AddressCountry").val(0);
            $("#AddressLattitude").val("");
            $("#AddressLongitude").val("");
            $("#Addresspincode").val("");
            $("#Addresslocality").val(0);
            $("#AddressRegion").val(0);
            $("#AddressLandmark").val("");
        }
        $(document).on('click', '#AddAddress', function () {
            var Mode = $(this).attr("Mode");
            var PrevPage = GetParameterValues("PrevPage");
            var Company_Address_TypeID = $("#AddressTypeCompany").val();
            var address1 = $("#address1").val();
            var Pincode = $("#Addresspincode").val();
            var CompanyAddressID = "0";
            var CompanyID = $(this).attr("CompanyID");
            var address2 = $("#address2").val();
            var District_ID = $("#AddrLocation").attr("CityID");
            var Locality_ID = $("#AddrLocation").attr("LocalityID");
            var country_ID = $("#AddrLocation").attr("CountryID");
            var State_ID = $("#AddrLocation").attr("StateID");
            var region_ID = $("#AddrLocation").attr("RegionID");
            var Landmark = $("#AddressLandmark").val();
            var lattitude = $("#AddrMapLocation").attr("Latitude");
            var longitude = $("#AddrMapLocation").attr("Longitude");
            if (address1 == "" || address1 == null || address1 == undefined) {
                alert("Please Enter Address 1");
                return false;
            }
            var ActionType = "Insert";
            if (Mode == "Edit") {
                ActionType = "Update";
                CompanyAddressID = $(this).attr("CompanyAddressID");
            }
            $.ajax({
                type: "Post",
                url: "/web/Insert_Address",
                data: {
                    ActionType: ActionType, CompanyID: CompanyID, CompanyAddressID: CompanyAddressID, Company_Address_TypeID: Company_Address_TypeID, address1: address1, address2: address2,
                    country_ID: country_ID, State_ID: State_ID, District_ID: District_ID, region_ID: region_ID, Locality_ID: Locality_ID, Pincode: Pincode, longitude: longitude,
                    lattitude: lattitude, Landmark: Landmark
                },
                success: function (response) {
                    if (response == "Success") {
                        alert("Address Added Successfully");
                        GetComAdd(Company_ID);
                    }
                    else {
                        alert("Error!!");
                    }
                },
                error: function (response) {
                }
            });


        });

        $(document).on("click", ".editpopupAddress", function () {
            CompanyIDAddress = $(this).attr("companyID");
            IDValueAddress = $(this).attr("IDValue");
            CommandType = "Edit";

            $("#address1").next().addClass("active");
            $("#address2").next().addClass("active");
            $("#AddressLattitude").next().addClass("active");
            $("#AddressLongitude").next().addClass("active");
            $("#Addresspincode").next().addClass("active");
            $("#AddressLandmark").next().addClass("active");

            var Addressdata = {
                id: IDValueAddress,
            };
            $.ajax({
                type: "Post",
                url: "../web/edit_address",
                data: Addressdata,
                async: false,
                success: function (response) {
                    $("#AddressTypeCompany option[value=" + response[0].Company_Address_typeID + "]").attr("selected", "selected");
                    $("#AddressTypeCompany").formSelect();
                    $("#address1").val(response[0].addres);
                    $("#address1").html(response[0].addres);
                    $("#address1").attr("value", response[0].addres);
                    $("#address2").val(response[0].address2);
                    $("#address2").html(response[0].address2);
                    $("#address2").attr("value", response[0].address2);
                    $("#AddrMapLocation").attr("Latitude", response[0].Lattitude);
                    $("#AddrMapLocation").attr("Longitude", response[0].Longitude);
                    $("#Addresspincode").val(response[0].PinCode);
                    $("#AddressLandmark").val(response[0].Landmark);
                    initializeMapPro(response[0].Lattitude, response[0].Longitude);
                    $("#AddressLandmark").val(response[0].Landmark);
                    $("#AddrLocation").attr("CityID", response[0].district_id);
                    $("#AddrLocation").attr("LocalityID", response[0].locality_id);
                    $("#AddrLocation").attr("CountryID", response[0].country_id);
                    $("#AddrLocation").attr("StateID", response[0].state_id);
                    $("#AddrLocation").attr("RegionID", response[0].region_id);
                    var PlaceName = "";
                    var Locality = response[0].Locality;
                    if (Locality != "") {
                        PlaceName = response[0].Locality + "," + response[0].City + "," + response[0].Region + "," + response[0].State + "," + response[0].Country;
                    }
                    else {
                        PlaceName = response[0].City + "," + response[0].Region + "," + response[0].State + "," + response[0].Country;
                    }
                    $("#AddrLocation").val(PlaceName);
                    $("#addcomaddress").modal("open");

                },
                error: function (response) {
                }
            });
        });

        $(document).on('click', '.DeletepopupAddress', function () {
            var r = confirm("Do you want to remove this Address?");
            if (r == true) {
            }
            else {
                return false;
            }
            var CompanyAddressID = $(this).attr("CompanyAddressID");
            var Company_Address_TypeID = $(this).attr("Company_Address_TypeID");
            $.ajax({
                type: "Post",
                url: "../web/Delete_Company_Address",
                data: { CompanyAddressID: CompanyAddressID, Company_Address_TypeID: Company_Address_TypeID },
                success: function (response) {
                    alert("Delete Success");
                },
                error: function (response) {
                }
            });
        });
    });
    $(document).on('click', '#AddAddress', function () {
        $("#AddAddress").attr("Mode", "Add");
    });
    $scope.editAddress = function () {
        var Data = this.x;
        var CompanyAddressID = Data.CompanyAddressID;
        $("#AddAddress").attr("CompanyAddressID", CompanyAddressID);
        $("#AddAddress").attr("Mode", "Edit");
        $("#AddressTypeCompany option[value=" + Data.Company_Address_typeID + "]").attr("selected", "selected");
        $("#AddressTypeCompany").formSelect();
        $("#address1").val(Data.address1);
        $("#address1").html(Data.address1);
        $("#address2").val(Data.address2);
        $("#address2").html(Data.address2);
        $("#AddrMapLocation").attr("Latitude", Data.Lattitude);
        $("#AddrMapLocation").attr("Longitude", Data.Longitude);
        $("#AddrMapLocation").val();
        $("#Addresspincode").val(Data.PinCode);
        $("#AddressLandmark").val(Data.Landmark);
        initializeMapPro(Data.Lattitude, Data.Longitude);
        $("#AddressLandmark").val(Data.Landmark);
        $("#AddrLocation").attr("CityID", Data.district_id);
        $("#AddrLocation").attr("LocalityID", Data.locality_id);
        $("#AddrLocation").attr("CountryID", Data.country_id);
        $("#AddrLocation").attr("StateID", Data.state_id);
        $("#AddrLocation").attr("RegionID", Data.region_id);
        var PlaceName = "";
        var Locality = Data.Locality;
        if (Locality != "") {
            PlaceName = Data.Locality + "," + Data.City + "," + Data.Region + "," + Data.State + "," + Data.Country;
        }
        else {
            PlaceName = Data.City + "," + Data.Region + "," + Data.State + "," + Data.Country;
        }
        $("#AddrLocation").val(PlaceName);
        M.updateTextFields();
        $("#addcomaddress").modal("open");
    }
    function setDate(DataBaseDate) {
        var now = new Date(DataBaseDate);
        var datee = now.getFullYear() + "-" + (("0" + (now.getMonth() + 1)).slice(-2)) + "-" + (("0" + now.getDate()).slice(-2));
        return datee;
    }

    function BindState(ID, Control) {
        var str = "";
        $.ajax({
            url: "../web/BindStateAPI",
            data: { CountryId: ID },
            async: false,
            success: function (response) {
                $.each(response, function (i) {
                    str += "<option value=" + response[i].State_Id + ">" + response[i].State_Name + "</option>";
                });
                $("#" + Control).html(str);
            },
            error: function (response) {
            }
        });
    }
    function BindCity(ID, Control) {
        var str = "";
        $.ajax({
            url: "../web/BindDistrictAPI",
            data: { StateID: ID },
            async: false,
            success: function (response) {
                $.each(response, function (i) {
                    str += "<option value=" + response[i].district_id + ">" + response[i].district_name + "</option>";
                });
                $("#" + Control).html(str);
            },
            error: function (response) {
            }
        });
    }
    function BindRegion(ID, Control) {
        var str = "";
        $.ajax({
            url: "../web/BindRegionAPI",
            data: { DistrictID: ID },
            async: false,
            success: function (response) {
                $.each(response, function (i) {
                    str += "<option value=" + response[i].region_id + ">" + response[i].region_name + "</option>";
                });
                $("#" + Control).html(str);
            },
            error: function (response) {
            }
        });
    }
    function Bindlocality(ID, Control) {
        var str = "";
        $.ajax({
            url: "../web/BindLocalityAPI",
            data: { RegionID: ID },
            async: false,
            success: function (response) {
                $.each(response, function (i) {
                    str += "<option value=" + response[i].locality_id + ">" + response[i].locality_name + "</option>";
                });
                $("#" + Control).html(str);
            },
            error: function (response) {
            }
        });
    }
    function GetParameterValues(param) {
        var url = window.location.href.slice(window.location.href.indexOf('?') + 1).split('&');
        for (var i = 0; i < url.length; i++) {
            var urlparam = url[i].split('=');
            if (urlparam[0] == param) {
                return urlparam[1].split("#")[0];
            }
        }
    }
    $(document).on("click", ".CompanyDesignationdetail", function () {
        var Company_ID = $(this).attr("Company_ID");
        CompanyIDDesignation = Company_ID;
        GetCompanyDesignation("0", Company_ID, "");
    });
    $(document).on("click", ".CompanyRoledetail", function () {
        var Company_ID = $(this).attr("Company_ID");
        CompanyIDDesignation = Company_ID;
        ode_Get_roles("0", Company_ID, "");
    });

    $(document).on("click", ".SetRegAddress", function () {
        var CompanyAddressID = $(this).attr("CompanyAddressID");
        $("#AddressRegistration").attr("CompanyAddressID", CompanyAddressID);
    });


    function ShowCompanyRegistrationTypes() {
        $http.get("/web/ShowCompanyRegistrationTypes").then(function mySuccess(response) {
            $scope.CompanyRegistrationTypes = response.data;
        });
    }
    function GetProfileCompanyRegistration(CompanyFeedChannelID) {
        $http.get("/web/GetProfileCompanyRegistration?CompanyFeedChannelID=" + CompanyFeedChannelID).then(function mySuccess(response) {
            $scope.RegisComp = response.data;
        });
    }
    $(document).on("click", ".companyRegistrationsdetail", function () {
        var Company_ID = $(this).attr("Company_ID");
        var CompanyFeedChannelID = $(this).attr("FeedChannelID");
        if (Company_ID != "" && Company_ID != undefined && Company_ID != null) {
            CompanyIDRegistration = Company_ID;
        }
        GetProfileCompanyRegistration(CompanyFeedChannelID);
        var CanEdit = $("#CanEdit").attr("CanEdit");
        if (CanEdit == "1") {
            $(".EditShowHide").removeClass("hide");
        }
        else {
            $(".EditShowHide").addClass("hide");
        }
        $("#companyRegistrationsdetail").modal("open");
        //ShowCompanyRegistrationTypes();
        BindRegistrationType("RegistrationType");
        BindAddressRegistration(Company_ID, "AddressRegistration");
       
    });
    
    function GetComAdd(Company_ID) {
        $http.get("/web/GetProfileCompanyAddress?companyId=" + Company_ID).then(function mySuccess(response) {
            $scope.AddressComp = response.data;
        });
    }
    $(document).on("click", ".companyAddressdetail", function () {
        var Company_ID = $(this).attr("Company_ID");
        $("#AddAddress").attr("CompanyID", Company_ID);
        $http.get("/web/GetProfileCompanyAddress?companyId=" + Company_ID).then(function mySuccess(response) {
            $scope.AddressComp = response.data;
            var CanEdit = $("#CanEdit").attr("CanEdit");
            if (CanEdit == "1") {
                $(".EditShowHide").removeClass("hide");
            }
            else {
                $(".EditShowHide").addClass("hide");
            }
            $("#companyAddressdetail").modal("open");
        });

    });
    $(document).on("click", ".SaveWorkSpace", function () {
        var ActionType = "Insert";

        var FeedChannelID = $(".CompanyWorkSpacedetail").attr("pagefeedchannelid");
        var ApplicationID = $("#FeedApplications option:selected").val();
        var WorkSpaceID = "0";
        var workSpace = $("#workSpace").val();
        var SpaceID = "0";
        var Space = "";

        if (FeedChannelID == "" || FeedChannelID == undefined || FeedChannelID == "") {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">change_history</i><div class="fg1">Some Thing Wrong</div></div>' });

        }
        else if (ApplicationID == "0" || ApplicationID == undefined || ApplicationID == "") {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">change_history</i><div class="fg1">Select Application</div></div>' });

        }
        else if (workSpace == "" || workSpace == undefined || workSpace == 0) {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">change_history</i><div class="fg1">Enter Work Space Name</div></div>' });
        }
        else {
            crm_insert_feed_workspace(ActionType, FeedChannelID, WorkSpaceID, workSpace, SpaceID, Space, ApplicationID);
            $("#New-Work-Space").modal("close");
        }

    });
    $(document).on("click", ".AddNewSpace", function () {
        var WorkSpaceID = $(this).attr("WorkSpaceID");
        var ApplicationID = $(this).attr("ApplicationID");
        
        $(".SaveSpace").attr("WorkSpaceID", WorkSpaceID);
        $(".SaveSpace").attr("SpaceID", "-1");
        $(".SaveSpace").attr("ApplicationID", ApplicationID);
        $("#Space").val("");

    });

    $scope.Delspace = function (FeedChannelID, WorkSpaceID, SpaceID) {
        var ActionType = "Delete Space";

        
        var ApplicationID = "0"
        
        var workSpace = "";
        
        var Space = "";

        if (FeedChannelID == "" || FeedChannelID == undefined || FeedChannelID == "") {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">change_history</i><div class="fg1">Some Thing Wrong</div></div>' });

        }
        else {

            crm_insert_feed_workspace(ActionType, FeedChannelID, WorkSpaceID, workSpace, SpaceID, Space, ApplicationID);
        }

    };

    
    $(document).on("click", ".DelWorkspace", function () {
        var ActionType = "Delete Workspace";

        var FeedChannelID = $(this).attr("FeedChannelID");
        var ApplicationID = "";
        var WorkSpaceID = $(this).attr("WorkSpaceID");
        var workSpace = "";
        var SpaceID = 0;
        var Space = "";

        if (FeedChannelID == "" || FeedChannelID == undefined || FeedChannelID == "") {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">change_history</i><div class="fg1">Some Thing Wrong</div></div>' });

        }
        else {

            crm_insert_feed_workspace(ActionType, FeedChannelID, WorkSpaceID, workSpace, SpaceID, Space, ApplicationID);
        }

    });
    $(document).on("click", ".SaveSpace", function () {
        var ActionType = "Insert";

        var FeedChannelID = $(".CompanyWorkSpacedetail").attr("pagefeedchannelid");

        var WorkSpaceID = $(this).attr("WorkSpaceID");
        var workSpace = "";
        //var SpaceID = "0";
        var SpaceID = $(this).attr("SpaceID");
        var Space = $("#Space").val();
        var ApplicationID = $(this).attr("ApplicationID");

        if (FeedChannelID == "" || FeedChannelID == undefined || FeedChannelID == "") {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">change_history</i><div class="fg1">Some Thing Wrong</div></div>' });

        }
        else if (WorkSpaceID == "" || WorkSpaceID == undefined || WorkSpaceID == "") {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">change_history</i><div class="fg1">Some Thing Wrong</div></div>' });

        }
        //else if (workSpace == "" || workSpace == undefined || workSpace == 0) {
        //    M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">change_history</i><div class="fg1">EnterSpace Name</div></div>' });
        //}
        else {
            crm_insert_feed_workspace(ActionType, FeedChannelID, WorkSpaceID, workSpace, SpaceID, Space, ApplicationID);
        }

    });

    $scope.EditSpace = function (Space, WorkSpaceID, SpaceID, ApplicationID) {
        $("#Space").val(Space);
        $(".SaveSpace").attr("WorkSpaceID", WorkSpaceID);
        $(".SaveSpace").attr("SpaceID", SpaceID);
        $(".SaveSpace").attr("ApplicationID", ApplicationID);
        
    }
    
    $scope.EditWorkspace = function () {
        var obj = this.x;
        $("#FeedApplications").val(obj.ApplicationID);
        $("#workSpace").val(obj.WorkSpace);
        $("#FeedApplications").formSelect();
    }

    $scope.GetWorkspace = function (FeedChannelID) {
        var ActionType = "get workspace";
        var WorkSpaceID = "0";
        var workSpace = "";
        var SpaceID = "0";
        var Space = "";

        if (FeedChannelID == "" || FeedChannelID == undefined || FeedChannelID == "") {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">change_history</i><div class="fg1">Some Thing Wrong</div></div>' });

        }
        else {
            Get_crm_insert_feed_workspace(ActionType, FeedChannelID, WorkSpaceID, workSpace, SpaceID, Space, "0");
            
            crm_FeedApplications(FeedChannelID);
        }
    }

    //$scope.GetSpace = function (FeedChannelID, WorkSpace, WorkSpaceID, ApplicationID) {
    //    var ActionType = "get space";
    //    Get_crm_insert_feed_space(ActionType, FeedChannelID, WorkSpaceID, WorkSpace, "0", "", "0");
    //}

    function Get_crm_insert_feed_space(ActionType, FeedChannelID, WorkSpaceID, workSpace, SpaceID, Space, ApplicationID) {
        $http.get("/Web/crm_insert_feed_workspace?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID + "&WorkSpaceID=" + WorkSpaceID + "&workSpace=" + workSpace + "&SpaceID=" + SpaceID + "&Space=" + Space + "&ApplicationID=" + ApplicationID).then(function mySuccess(response) {
            $scope.SpaceResponse = response.data;
        });
    }

    
    function crm_FeedApplications(ApplicationFeedChannelID) {
        var ActionType = 'Show';
        $http.get("/Web/crm_FeedApplicationsProcedure?ActionType=" + ActionType + "&ApplicationFeedChannelID=" + ApplicationFeedChannelID).then(function mySuccess(response) {
            $scope.crm_FeedApplications = response.data;
        });
    }
    $scope.ApplicationType = function () {
        $http.get("/workplace/CRM_FeedApplicationTypeProcedure").then(function mySuccess(response) {
            $scope.Application_Types = $.parseJSON(response.data.ActionResult.result);
        });
    }
    $scope.Search_grapevine = function (SearchString, ParticipantTypeID, PageNo) {
        $http.get("/workplace/Search_grapevine?SearchString=" + SearchString + "&ParticipantTypeID=" + ParticipantTypeID + "&PageNo=" + PageNo).then(function mySuccess(response) {
            var obj = $.parseJSON(response.data.ActionResult.result);
            $scope.SearchGrapevine_Lists = obj.table;
        });
    }
    $scope.Get_Application = function () {
        $scope.crm_insert_feed_application("Get", "0", "0", "", "0", "0", "");
        $scope.crm_insert_feed_application("get application Price types", "0", "0", "", "0", "0", "");
        $scope.ApplicationType();
    }
    $scope.GetModule = function (ApplicationID,Mode) {
        $scope.App.ApplicationID = ApplicationID;
        if (Mode == "Prices") {
            $scope.crm_insert_feed_application("get application price", ApplicationID, "", "", "", "", "", "");
        }
        $scope.crm_insert_feed_application("get application modules", ApplicationID, "", "", "", "", "", "");
        
    }
    $scope.SaveModule = function () {
        var ApplicationID = $scope.App.ApplicationID;
        var ModuleName = $scope.App.ModuleName;
        $scope.crm_insert_feed_application("insert application modules", ApplicationID, "", "", "", "", "", ModuleName);
    }
    $scope.SaveApplicationPrice = function () {
        var ModuleID = $scope.AppPrice.ApplicationModuleID;
        var PriceTypeID = $scope.AppPrice.ApplicationPriceTypeID;
        var Amount = $scope.AppPrice.Amount;
        var Currency = $scope.AppPrice.Currency;
        $scope.crm_insert_feed_application("insert application price", $scope.App.ApplicationID, "", "", "", "", "", "", ModuleID, PriceTypeID, Currency, Amount);
    }
    $scope.SaveApplication = function () {
        var ApplicationTypeID = $scope.App.ApplicationTypeID;
        var ApplicationDescription = $scope.App.Name;
        var ApplicationFeedChannelID = $scope.App.ApplicationFeedChannelID;
        var EntityFeedChannelID = "0";
        var ApplicationWebsite = $scope.App.ApplicationWebsite;
        var ApplicationID = "0";
        if ($scope.App.Mode == "Edit") {
            ApplicationID = $scope.App.ApplicationID;
        }
        $scope.crm_insert_feed_application("Insert", ApplicationID, ApplicationTypeID, ApplicationDescription, ApplicationFeedChannelID, EntityFeedChannelID, ApplicationWebsite, "");
    }
    $scope.DeleteApplication = function (ApplicationID) {
        $scope.DataToDelete = [];
        $scope.DataToDelete.Mode = "MyApplications";
        $scope.DataToDelete.ApplicationID = ApplicationID;
    }
    $scope.App_Header = "";
    $scope.OpenApplication = function (Mode) {
        $scope.App.Mode = Mode;
        if (Mode == "Add") {
            $scope.App = {};
            $scope.App_Header = "Add Application";

        }
        else if (Mode == "Edit") {
            $scope.App_Header = "Edit Application";
            var ob = this.x;
            $scope.App.ApplicationTypeID = ob.applicationtypeid;
            $scope.App.Name = ob.applicationdescription;
            $scope.App.ApplicationFeedChannelID = ob.applicationfeedchannelid;
            $scope.App.ApplicationWebsite = ob.applicationwebsite;
            $scope.App.ApplicationID = ob.applicationid;
            $(".App_Type").html(ob.applicationtypes);
            $(".App_Page").html(ob.pagefeedchanneltitle);
        }
    }
    $scope.Bot = {};
    $scope.crm_insert_feed_application = function (ActionType, ApplicationID, ApplicationTypeID, ApplicationDescription, ApplicationFeedChannelID, EntityFeedChannelID,
        ApplicationWebsite, ModuleName, ModuleID, PriceTypeID, Currency, Amount) {
        if (!ModuleName) {
            ModuleName = "";
        }
        if (!ModuleID) {
            ModuleID = "0";
        }
        if (!PriceTypeID) {
            PriceTypeID = "0";
        }
        if (!Currency) {
            Currency = "INR";
        }
        if (!Amount) {
            Amount = "0";
        }
        $http.get("/workplace/crm_insert_feed_application?ActionType=" + ActionType + "&ApplicationID=" + ApplicationID + "&ApplicationTypeID=" + ApplicationTypeID +
            "&ApplicationDescription=" + ApplicationDescription + "&ApplicationFeedChannelID=" + ApplicationFeedChannelID + "&EntityFeedChannelID=" + EntityFeedChannelID +
            "&ApplicationWebsite=" + ApplicationWebsite + "&ModuleName=" + ModuleName + "&ModuleID=" + ModuleID + "&PriceTypeID=" + PriceTypeID + "&Currency=" + Currency + "&Amount=" + Amount).then(function mySuccess(response) {
                var obj = $.parseJSON(response.data.ActionResult.result);
                if (ActionType == "Insert") {
                    $scope.crm_insert_feed_application("Get", "0", "0", "", "0", "0", "");
                }
                else if (ActionType == "Get") {
                    $scope.ApplicationList = obj;
                }
                else if (ActionType == "Delete") {
                    $scope.crm_insert_feed_application("Get", "0", "0", "", "0", "0", "");
                }
                else if (ActionType == "get application Price types") {
                    $scope.AppPriceTypeList = obj;
                }
                else if (ActionType == "insert application price") {
                    $scope.crm_insert_feed_application("get application price", ApplicationID, "", "", "", "", "", "");
                }
                else if (ActionType == "get application price") {
                    $scope.ApplicationPriceList = obj;
                }
                else if (ActionType == "insert application modules") {
                    $scope.crm_insert_feed_application("get application modules", ApplicationID, "", "", "", "", "", "");
                }
                else if (ActionType == "get application modules") {
                    $scope.ApplicationModuleList = obj;
                }
        });
    }
    $scope.SaveBot = function () {
        var BOTDescription = $scope.Bot.Name;
        var BOTID = "0";
        if ($scope.Bot.Mode == "Edit") {
            BOTID = $scope.App.ApplicationID;
        }
        var BOTbyFeedChannelID = $("#user_FeedChannelID").val();
        $scope.crm_insert_feed_BOT("Insert", BOTID, BOTDescription, "0", "0", BOTbyFeedChannelID);
    }
    $scope.crm_insert_feed_BOT = function (ActionType, BOTID, BOTDescription, SystemBOT, BOTAvatarID, BOTbyFeedChannelID, BOTTemplateID,
        MessageTemplateID, TemplateDescritption, SubscribedByFeedChannelID, ActivityChannelID, UABEntityFeedChannelID, UABPageTypeID, UABPageFeedChannelCategoryID, UABPageFeedChannelID) {
        if (!SystemBOT) {
            SystemBOT = "";
        }
        if (!BOTAvatarID) {
            BOTAvatarID = "";
        }
        if (!BOTbyFeedChannelID) {
            BOTbyFeedChannelID = "";
        }
        if (!BOTTemplateID) {
            BOTTemplateID = "";
        }
        if (!MessageTemplateID) {
            MessageTemplateID = "";
        }
        if (!TemplateDescritption) {
            TemplateDescritption = "";
        }
        if (!SubscribedByFeedChannelID) {
            SubscribedByFeedChannelID = "";
        }
        if (!ActivityChannelID) {
            ActivityChannelID = "";
        }
        if (!UABEntityFeedChannelID) {
            UABEntityFeedChannelID = "";
        }
        if (!UABPageTypeID) {
            UABPageTypeID = "";
        }
        if (!UABPageFeedChannelCategoryID) {
            UABPageFeedChannelCategoryID = "";
        }
        if (!UABPageFeedChannelID) {
            UABPageFeedChannelID = "";
        }
        $http.get("/workplace/crm_insert_feed_BOT?ActionType=" + ActionType + "&BOTID=" + BOTID + "&BOTDescription=" + BOTDescription +
            "&SystemBOT=" + SystemBOT + "&BOTAvatarID=" + BOTAvatarID + "&BOTbyFeedChannelID=" + BOTbyFeedChannelID + "&BOTTemplateID=" + BOTTemplateID +
            "&MessageTemplateID=" + MessageTemplateID + "&TemplateDescritption=" + TemplateDescritption + "&SubscribedByFeedChannelID=" + SubscribedByFeedChannelID +
            "&ActivityChannelID=" + ActivityChannelID + "&UABEntityFeedChannelID=" + UABEntityFeedChannelID + "&UABPageTypeID=" + UABPageTypeID +
            "&UABPageFeedChannelCategoryID=" + UABPageFeedChannelCategoryID + "&UABPageFeedChannelID=" + UABPageFeedChannelID).then(function mySuccess(response) {
                var obj = $.parseJSON(response.data.ActionResult.result);
                if (ActionType == "Insert") {
                    $scope.crm_insert_feed_BOT("Get", "0", "");
                }
                else if (ActionType == "Get") {
                    $scope.BOT_Lists = obj;
                }
                else if (ActionType == "Delete") {
                    $scope.crm_insert_feed_BOT("Get", "0", "");
                }
            });
    }

    $(document).on("click", ".GetAllWorkSpace", function () {
        var ActionType = "get workspace";

        var FeedChannelID = $(".CompanyWorkSpacedetail").attr("pagefeedchannelid");

        var WorkSpaceID = "0";
        var workSpace = "";
        var SpaceID = "0";
        var Space = "";

        if (FeedChannelID == "" || FeedChannelID == undefined || FeedChannelID == "") {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">change_history</i><div class="fg1">Some Thing Wrong</div></div>' });

        }
        else {
            Get_crm_insert_feed_workspace(ActionType, FeedChannelID, WorkSpaceID, workSpace, SpaceID, Space, "0");
        }

    });



    function Get_crm_insert_feed_workspace(ActionType, FeedChannelID, WorkSpaceID, workSpace, SpaceID, Space, ApplicationID) {
        var ActionType = "get workspace";
        $http.get("/Web/crm_insert_feed_workspace?ActionType=" + ActionType+"&FeedChannelID=" + FeedChannelID + "&WorkSpaceID=" + WorkSpaceID + "&workSpace=" + workSpace + "&SpaceID=" + SpaceID + "&Space=" + Space + "&ApplicationID=" + ApplicationID).then(function mySuccess(response) {
            $scope.WorkSpaceResponse = response.data;
        });

        Get_crm_insert_feed_space("get space", FeedChannelID, WorkSpaceID, workSpace, "", "", "0");
    }
    function crm_insert_feed_workspace(ActionType, FeedChannelID, WorkSpaceID, workSpace, SpaceID, Space, ApplicationID) {
        $.ajax({
            url: "/Web/crm_insert_feed_workspace",
            type: 'GET',
            data: {
                ActionType: ActionType,
                FeedChannelID: FeedChannelID,
                ApplicationID: ApplicationID,
                WorkSpaceID: WorkSpaceID,
                workSpace: workSpace,
                SpaceID: SpaceID,
                Space: Space,
            },
            async: false,
            success: function (response) {
                if (ActionType == "Insert") {


                    M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Save Work Space</div></div>' });
                    WorkSpaceID = 0;
                    workSpace = "";
                    SpaceID = 0;
                    Space = "";
                    ApplicationID = "0";
                    Get_crm_insert_feed_workspace("get workspace", FeedChannelID, WorkSpaceID, workSpace, SpaceID, Space, ApplicationID);


                }
                else if (ActionType == "Delete Workspace") {

                    M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Delete Work Space</div></div>' });
                    WorkSpaceID = 0;
                    workSpace = "";
                    SpaceID = 0;
                    Space = "";
                    Get_crm_insert_feed_workspace("get workspace", FeedChannelID, WorkSpaceID, workSpace, SpaceID, Space, "0");
                }
                else if (ActionType == "Delete Space") {
                    M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Delete Space</div></div>' });
                    WorkSpaceID = 0;
                    workSpace = "";
                    SpaceID = 0;
                    Space = "";
                    Get_crm_insert_feed_workspace("get space", FeedChannelID, WorkSpaceID, workSpace, SpaceID, Space, "0");
                }
                else if (ActionType == "InsertSpace") {
                    M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">SaveSpace</div></div>' });

                    WorkSpaceID = 0;
                    workSpace = "";
                    SpaceID = 0;
                    Space = "";
                    Get_crm_insert_feed_workspace("get space", FeedChannelID, WorkSpaceID, workSpace, SpaceID, Space, "0");
                }

            }
        });
    }

    //CompanyAdd
    $scope.SetCompanyLocation = function () {
        var ob = this.x;
        $("#CityLocalityCompany").val(ob.PlaceName);
        $("#CityLocalityCompany").attr("CityID", ob.CityID);
        $("#CityLocalityCompany").attr("LocalityID", ob.LocalityID);
    }
    $(document).on("click", ".OpenAddConmpany", function () {
        //$("#ProfileCompanyAdd").modal();
        $("#ProfileCompanyAdd").modal("open");
        $("#txtTaxStatusID").find("option[value='1']").attr("selected", "selected");
        /*$("#txtTaxStatusID").formSelect();*/
        $(".AddCompanyCityLoc").removeClass("hide");
        $("#CompanyActive").prop("checked", true);
        $(".ForAgencyOnlyShowHide").addClass("hide");
        $(".DefaultShowHide").removeClass("hide");
        var Mode = $(this).attr("Mode");
        if (Mode == "Developer") {
            FeedChannelPageType("Developer");
            $(".AddEditTitle").html("Add Developer");
            $("#txtCompanytypeId").find("option[value='3']").attr("selected", "selected");
            $("#CompanyPageType").attr("FeedChannelPageTypeID", "3");
            $rootScope.crm_get_Feed_PageCategory("3", "Developer");
            $("#CompanyPageCategory").attr("FeedChannelPageCategoryID", "1");
        }
        else if (Mode == "Agency") {
            FeedChannelPageType("Agency");
            $(".AddEditTitle").html("Add Agency");
            $(".ForAgencyOnlyShowHide").removeClass("hide");
            $(".DefaultShowHide").addClass("hide");
            $("#txtCompanytypeId").find("option[value='1']").attr("selected", "selected");

            $("#CompanyPageType").attr("FeedChannelPageTypeID", "3");
            $rootScope.crm_get_Feed_PageCategory("3", "Agency");
            $("#CompanyPageCategory").attr("FeedChannelPageCategoryID", "99");

        }
        else {
            $(".AddEditTitle").html("Add Company");
            FeedChannelPageType();
        }
        $scope.ClearCompany();
        //$("#txtCompanytypeId").formSelect();

    });

    $(document).on("keyup", "#SearchAdd_AgencyList", function () {
        if ($(this).val().length > 3) {
            $scope.GetAgencyList($(this).val());
        }
    })
    $scope.GetAgencyList = function (SearchString) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/crm_get_feed_search_pages?LoginFeedChannelID=" + LoginFeedChannelID + "&PageTypeID=3&PageCategoryID=99&PageID=1&PageSize=20&FeedChannelID=0&EmployeeOnly=1&SearchString=" + SearchString).then(function mySuccess(response) {
            $scope.Add_AgencyList = response.data._ListingAgencyDev;
        });
    }
    $scope.SelectAdd_Agency = function () {
        $scope.Agency_FeedChannelID = this.x.FeedChannelID;
        //$scope.GetAssociateList($scope.Agency_FeedChannelID);
        $(".Add_AgencyName").html(this.x.PageName);
        $(".Add_AgencyImage").attr("src", this.x.PageLogo);
        GetProfileCompanyExecutives(this.x.LegalEntityID);
    }

    //$scope.GetAssociateList = function (EntityFeedChannelID) {
    //    $http.get("/OxyzenCRM/crm_get_workteam_members?EntityFeedChannelID=" + EntityFeedChannelID +"&project_id=0").then(function mySuccess(response) {
    //        $scope.Add_AgencyAssociateList = $.parseJSON(response.data.ActionResult.result);
    //    });
    //}
    $scope.Select_Agency_Associate = function () {
        $scope.Agency_AssociateFeedChannelID = this.x.FeedChannelID;
        $(".Add_AgencyAssociateName").html(this.x.FeedChannelTitle);
        $(".Add_AgencyAssociateImage").attr("src", this.x.FeedChannelLogo);
    }
    $(document).on("click", ".BindNextData", function () {
        AgencySubType();
        Get_crm_insert_feed_workspace("get space", "0", "0", "", "0", "", "1");
        Bind_AgenciesBadgeType();
        $scope.GetAgencyList('');
    });
    function Bind_AgenciesBadgeType() {
        $http.get("/workplace/crm_show_AgenciesBadgeType").then(function mySuccess(response) {
            $scope.AgencyBadgeTypeList = response.data;
        });
    }
    function AgencySubType() {
        $http.get("/workplace/bindprojectsubtype").then(function mySuccess(response) {
            $scope.AgenSubType = response.data;
        });
    }
    $(document).on("change", ".AgencySubTypes", function () {
        $("#WrapDealsIn").html("");
        $(".AgencySubTypes:checked").each(function () {
            $("#WrapDealsIn").append("<div class='chip white border2pxinherit d-flex alignv yellow-text text-oxy SelectedDiv' ProjectSubtypeID='" + $(this).attr("project_subtypeid") + "' Sub_Type_Name='" + $(this).attr("Sub_Type_Name") + "'>" + $(this).attr("Sub_Type_Name") + " <i class='material-icons removeDiv'>close</i></div>")
        });
    });
    $(document).on("change", ".AgencyWorkSpace", function () {
        $("#WrapWorkSpace").html("");
        $(".AgencyWorkSpace:checked").each(function () {
            $("#WrapWorkSpace").append("<div class='chip white border2pxinherit d-flex alignv yellow-text text-oxy SelectedDiv' WorkSpaceID='" + $(this).attr("WorkSpaceID") + "' SpaceID='" + $(this).attr("SpaceID") + "'>" + $(this).attr("WorkSpace") + "," + $(this).attr("Space") + " <i class='material-icons removeDiv'>close</i></div>")
        });
    });
    $(document).on("keyup", ".SearchAgencyLocation_search", function () {
        var SearchString = $(this).val();
        if (SearchString.length >= 3) {
            $http.get("/workplace/ode_get_location_search?SearchString=" + SearchString).then(function mySuccess(response) {
                $scope.location_search = response.data;
            });
        }

    });
    $(document).on("click", ".SaveAgency_RegionLocality", function () {
        var AgencyBadgeTypeID = $("#Agency_Badge").attr("AgencyBadgeTypeID");
        var AgencyBadge = $("#Agency_Badge").val();
        var RegionID = $("#Agency_RegionLocality").attr("RegionID");
        var LocalityID = $("#Agency_RegionLocality").attr("LocalityID");
        var Region = $("#Agency_RegionLocality").val();
        var Name = Region + "-" + AgencyBadge;
        $("#WrapLocation").append("<div class='chip white border2pxinherit d-flex alignv yellow-text text-oxy SelectedDiv' AgencyBadgeTypeID='" + AgencyBadgeTypeID + "' RegionID='" + RegionID + "' LocalityID='" + LocalityID + "'>" + Name + " <i class='material-icons removeDiv'>close</i></div>")

    });

    $(document).on("click", ".SetAgencyLocationSearch", function () {
        var PlaceName = $(this).attr("PlaceName");
        var RegionID = $(this).attr("RegionID");
        var LocalityID = $(this).attr("LocalityID");
        $("#Agency_RegionLocality").val(PlaceName);
        $("#Agency_RegionLocality").attr("RegionID", RegionID);
        $("#Agency_RegionLocality").attr("LocalityID", LocalityID);
    });

    $(document).on("change", ".Agency_Badge", function () {
        var AgencyBadgeTypeID = $(this).attr("AgencyBadgeTypeID");
        var AgencyBadgeType = $(this).attr("AgencyBadgeType");
        $("#Agency_Badge").val(AgencyBadgeType);
        $("#Agency_Badge").attr("AgencyBadgeTypeID", AgencyBadgeTypeID);

    });
    //$(document).on("click", ".PageType", function () {
    //    //$("#PageType").modal();
    //    $("#PageType").modal("open");

    //})
    //$(document).on("click", ".OpenPageCategory", function () {
    //    $("#PageCategory").modal();
    //    $("#PageCategory").modal("open");

    //})
    function FeedChannelPageType(Mode) {
        $http.get("/workplace/bindCRM_FeedChannelPageType").then(function mySuccess(response) {
            $scope.CompanyPageType = response.data;
            if (Mode == "Developer" || Mode == "Agency") {
                $.each($scope.CompanyPageType, function (i) {
                    if ($scope.CompanyPageType[i].FeedChannelPageTypeID == "3") {
                        $("#CompanyPageType").val($scope.CompanyPageType[i].FeedChannelPageType);
                    }
                })
            }
        });
    }
    $(document).on("click", ".OpenPageCategory", function () {
        var FeedChannelPageTypeID = $("#CompanyPageType").attr("FeedChannelPageTypeID");
        $rootScope.crm_get_Feed_PageCategory(FeedChannelPageTypeID);
    })
    $rootScope.crm_get_Feed_PageCategory = function (FeedChannelPageTypeID, Mode) {
        $http.get("/workplace/crm_get_Feed_PageCategory?FeedChannelPageTypeID=" + FeedChannelPageTypeID).then(function mySuccess(response) {
            $scope.CompanyPageCategory = response.data;
            if (Mode == "Developer") {
                $.each($scope.CompanyPageCategory, function (i) {
                    if ($scope.CompanyPageCategory[i].FeedChannelPageCategoryID == "1") {
                        $("#CompanyPageCategory").val($scope.CompanyPageCategory[i].FeedChannelPageCategory);
                    }
                })
            }
            else if (Mode == "Agency") {
                $.each($scope.CompanyPageCategory, function (i) {
                    if ($scope.CompanyPageCategory[i].FeedChannelPageCategoryID == "99") {
                        $("#CompanyPageCategory").val($scope.CompanyPageCategory[i].FeedChannelPageCategory);
                    }
                })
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
    //tinymce.init({
    //    selector: 'textarea#txtprofile',
    //    width: 1000,
    //    height: 300,
    //    plugins: [
    //        'advlist', 'autolink', 'link', 'image', 'lists', 'charmap', 'preview', 'anchor', 'pagebreak',
    //        'searchreplace', 'wordcount', 'visualblocks', 'code', 'fullscreen', 'insertdatetime', 'media',
    //        'table', 'emoticons', 'template', 'codesample'
    //    ],
    //    toolbar: 'undo redo | styles | bold italic underline | alignleft aligncenter alignright alignjustify |' +
    //        'bullist numlist outdent indent | link image | print preview media fullscreen | ' +
    //        'forecolor backcolor emoticons',
    //    menu: {
    //        favs: { title: 'menu', items: 'code visualaid | searchreplace | emoticons' }
    //    },
    //    menubar: 'favs file edit view insert format tools table',
    //    content_style: 'body{font-family:Helvetica,Arial,sans-serif; font-size:16px}'
    //});
    //$(document).on('click', '.donesearch,#htmldesc', function () {
    //    //CKEDITOR.replace('editor1', { height: '350px' });
    //    //CKEDITOR.instances['txtprofile'].setData($("#htmldataAppend").text());
    //    tinymce.get('txtprofile').setContent($("#htmldataAppend").text());
    //    $("#searchfield_profileCompany").modal("open")
    //});
    //$(document).on('click', '.savehtmlData', function () {
    //    var obj = tinyMCE.get('Editor_Text').getContent();
    //    $("#htmldataAppend").text(obj);
    //    $("#searchfield_profileCompany").modal("close")
    //});
   
    $(document).ready(() => {
        $(document).on('click', '.donesearch,#htmldesc', function () {
            //ckeditor.replace('editor1', { height: '350px' });
            //ckeditor.instances['txtprofile'].setdata($("#htmldataappend").text());
            //tinymce.get('txtprofile').setcontent($("#htmldataappend").text());
            basicModal($("#searchfield_profileCompany"), 'open');
            //$("#searchfield_profilecompany").modal("open");
            $("#txtprofile").val($("#htmldataAppend").val());
            var textarea = document.getElementById("txtprofile");
            sceditor.create(textarea, {
                format: 'xhtml',
                height: '100%',
                width: '100%'
            });
        });
       $(document).on('click', '#savehtmlData', function () {
        //$scope.savehtmldata = function () {
            var textarea = document.getElementById("txtprofile");
            var obj = sceditor.instance(textarea).val();
            //var obj = tinymce.get('editor_text').getcontent();
           $("#htmldataAppend").val(obj);
           $(".searchfield_profileCompany").modal("close");

           $scope.ClearCompanySCEditor();
    });

        $scope.ClearCompanySCEditor = function () {
            var textarea = document.getElementById("txtprofile");
            sceditor.instance(textarea).destroy();
        }
    })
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
    $scope.COwnerLogo = "/workplace_resfile/images/transparent_img.png";
    $scope.COwnerName = "";
    $scope.COwnerFeedChannelID = "";
    //var count = 0;
    $(document).on("click", "#submitCompany", function () {
        //count += 1;
        //M.toast({ html: count }, 1000);
        var Mode = $(this).attr("Mode");
        var From = $(this).attr("From");
        var name = $('#txtname').val();
        var BrandName = $("#BrandName").val();
        var UrlType = $(this).attr("type");
        var Company_Typeid = $('#txtCompanytypeId').val();
        if (!Company_Typeid && Company_Typeid == "0") {
            Company_Typeid = "1";
        }
        var TaxStatusID = $('#txtTaxStatusID').val();
        if (!TaxStatusID && TaxStatusID == "0") {
            TaxStatusID = "1";
        }
        var Established_Since = $('#txtestablishedsince').val();
        if (Established_Since == "") {
            Established_Since = GetTodayDate();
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
        if (!LocalityID || LocalityID == "0") {
            M.toast({ html: "Select Locality." }, 1000);
            return false;
        }
        if (!CityID || CityID == "0") {
            M.toast({ html: "Select City." }, 1000);
            return false;
        }
        var ProjectsFinished = $("#ProjectsFinished").val();
        var ProjectsOngoing = $("#ProjectsOngoing").val();
        var ReferbyEntityFeedChannelID = $scope.Agency_FeedChannelID;
        var ReferByContactFeedChannelID = $scope.Agency_AssociateFeedChannelID;
        if (!ReferbyEntityFeedChannelID) {
            ReferbyEntityFeedChannelID = "0";
        }
        if (!ReferByContactFeedChannelID) {
            ReferByContactFeedChannelID = "0";
        }
        var ActionType = "Insert";
        var CurrentOwnerFeedChannelID = "0";
        if (Mode == "Edit") {
            CompanyID = $(this).attr("CompanyID");
            ActionType = "Update";
        }
        else if (Mode == "Claim") {
            CompanyID = $scope.CompanyID;
            CurrentOwnerFeedChannelID = $scope.COwnerFeedChannelID;
        }
        if (name.trim() == "") {
            M.toast({ html: "Enter Name." }, 1000);
            return false;
        }
        var BrandID = $('#txtBrandID').val();
;
        //alert("");
        $.ajax({
            type: "post",
            url: "/workplace/InsertUpdateCompany",
            data: {
                ActionType: ActionType, name: name, Company_Typeid: Company_Typeid, TaxStatusID: TaxStatusID, Established_Since: Established_Since, Website_Url: Website_Url, Active: Active,
                Profile: Profile, CompanyLogo: CompanyLogo, CompanyBanner: CompanyBanner, CompanyID: CompanyID,
                PageTypeID: PageTypeID, PageCategoryID: PageCategoryID, EditLocked: EditLocked, BrandName: BrandName, LogoBannerWebsiteID: LogoBannerWebsiteID, CityID: CityID,
                LocalityID: LocalityID, ProjectsFinished: ProjectsFinished, ProjectsOngoing: ProjectsOngoing, ReferbyEntityFeedChannelID: ReferbyEntityFeedChannelID,
                ReferByContactFeedChannelID: ReferByContactFeedChannelID, CurrentOwnerFeedChannelID: CurrentOwnerFeedChannelID, BrandID: BrandID
            },
            success: function (response) {
                var obj = $.parseJSON(response.ActionResult.result);
                if (obj.length > 0 && obj) {
                    obj = obj[0];
                    $scope.CompanyID = obj.companyid;
                    if (obj.returnvalue == 0 || obj.returnvalue == "0") {
                        if (From == "agency" || From == "Agency") {
                            Page2Insert(obj.feedchannelid);
                            var data=GetUserName(obj.feedchannelid);
                            if(!$rootScope.main_model){
                                $rootScope.main_model={};
                            }
                            //$rootScope.main_model.CP_FeedChannelID = obj.feedchannelid;
                            //$rootScope.main_model.CP_Logo = obj.Profile_Pic;
                            //$rootScope.main_model.CP_Title = obj.full_name;
                            $rootScope.Select_CP(obj.feedchannelid, data.full_name, data.Profile_Pic, "Add");
                        }
                        M.toast({ html: "Company Saved." }, 1000);
                    }
                    else if (obj.returnvalue == "-1" || obj.returnvalue == -1) {
                        $scope.$apply(function () {
                            $scope.COwnerLogo = obj.currentownerpic;
                            $scope.COwnerName = obj.currentownername;
                            $scope.COwnerFeedChannelID = obj.currentownerfeedchannelid;
                        });
                        $("#CompanyConfirm_popup").modal("open");
                    }
                    else if (obj.returnvalue == "-2" || obj.returnvalue == -2) {
                        M.toast({ html: "Company Name Cannot be blank." }, 1000);
                    }
                    else {
                        M.toast({ html: "Server Error." }, 1000);
                    }
                }
                $("#ProfileCompanyAdd").modal("close");

            },
            failure: function (response) {
                M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">something went wrong.</div></div>' });
                return false;

            },
            error: function (response) {
                M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">something went wrong.</div></div>' });
                return false;
            }
        });
    });

    function GetUserName(FeedChannelID) {
        var result = "";
        $.ajax({
            type: "GET",
            url: "/workplace/GetUserDetailOverFeedChannelID",
            data: { FeedChannelID: FeedChannelID },
            async: false,
            success: function (response) {
                result = response;
            }
        });
        return result;
    }
    $scope.ClaimCompany = function () {
        var MakeClaim = "1";
        $scope.InsertUpdateCompany("Insert", $scope.CompanyName, $scope.CompanyID, $scope.FeedChannelPageTypeID, $scope.COwnerFeedChannelID, MakeClaim);
    }
    $scope.InsertUpdateCompany = function (ActionType, name, CompanyID, PageTypeID, CurrentOwnerFeedChannelID, MakeClaim) {
        //$scope.FeedChannelPageCategoryID = obj.feedchannelpagecategoryid;
        $http.get("/workplace/InsertUpdateCompany?ActionType=" + ActionType + "&name=" + name + "&CompanyID=" + CompanyID + "&PageTypeID=" + PageTypeID + "&CurrentOwnerFeedChannelID=" + CurrentOwnerFeedChannelID +
            "&MakeClaim=" + MakeClaim).then(function mySuccess(response) {
                var obj = $.parseJSON(response.data.ActionResult.result);
                if (obj && obj.length > 0) {
                    obj = obj[0];
                    if (obj.returnvalue == "-3" || obj.returnvalue == -3) {
                        M.toast({ html: "Company Claim Filed." }, 1000);
                    }
                    else {
                        M.toast({ html: "Please Try Again Later." }, 1000);
                    }
                }
            });
    }
    function Page2Insert(AgencyFeedChannelID) {
        var SalesPriceRangeFrom = $("#AgencyRangeFrom").val();
        var SalesPriceRangeTo = $("#AgencyRangeTo").val();
        AgencyPriceRange("1", SalesPriceRangeFrom, SalesPriceRangeTo, AgencyFeedChannelID);
        $("#WrapDealsIn").find(".SelectedDiv").each(function () {
            var ProjectSubtypeID = $(this).attr("ProjectSubtypeID");
            AgencyDealsIn("Insert", AgencyFeedChannelID, ProjectSubtypeID);
        });
        $("#WrapLocation").find(".SelectedDiv").each(function () {
            var AgencyBadgeTypeID = $(this).attr("AgencyBadgeTypeID");
            var RegionID = $(this).attr("RegionID");
            var LocalityID = $(this).attr("LocalityID");
            if (AgencyBadgeTypeID != "" && AgencyBadgeTypeID != undefined) {
                Agency_Recognitions("Insert", AgencyFeedChannelID, AgencyBadgeTypeID, RegionID, LocalityID);
            }
            OperationalRegion("Insert", AgencyFeedChannelID, RegionID, LocalityID);
        });
        $("#WrapWorkSpace").find(".SelectedDiv").each(function () {
            var WorkSpaceID = $(this).attr("WorkSpaceID");
            var SpaceID = $(this).attr("SpaceID");
            AgencyWotkSpace("Insert", AgencyFeedChannelID, WorkSpaceID, SpaceID);
        });
    }
    function AgencyPriceRange(updateMode, SalesPriceRangeFrom, SalesPriceRangeTo, AgencyFeedChannelID) {
        $http.get("/workplace/UpdateAgenciesSalesPrice?updateMode=" + updateMode + "&SalesPriceRangeFrom=" + SalesPriceRangeFrom + "&SalesPriceRangeTo=" + SalesPriceRangeTo + "&AgencyFeedChannelID=" + AgencyFeedChannelID).then(function mySuccess(response) {
        });
    }
    function AgencyDealsIn(updateMode, AgencyFeedChannelID, ProjectSubtypeID) {
        $http.get("/workplace/UpdateAgencyDealsIn?updateMode=" + updateMode + "&AgencyFeedChannelID=" + AgencyFeedChannelID + "&ProjectSubtypeID=" + ProjectSubtypeID).then(function mySuccess(response) {
        });
    }
    function Agency_Recognitions(ActionType, AgencyFeedChannelID, AgencyBadgeTypeID, RegionID, LocalityID) {
        $http.get("/workplace/Insert_Agency_Recognitions?ActionType=" + ActionType + "&AgencyFeedChannelID=" + AgencyFeedChannelID + "&AgencyBadgeTypeID=" + AgencyBadgeTypeID + "&RegionID=" + RegionID + "&LocalityID=" + LocalityID).then(function mySuccess(response) {
        });
    }
    function OperationalRegion(ActionType, AgencyFeedChannelID, RegionID, LocalityID) {
        $http.get("/workplace/InsertOperationalRegion?ActionType=" + ActionType + "&AgencyFeedChannelID=" + AgencyFeedChannelID + "&RegionID=" + RegionID + "&LocalityID=" + LocalityID).then(function mySuccess(response) {
        });
    }
    function AgencyWotkSpace(ActionType, AgencyFeedChannelID, WorkSpaceID, SpaceID) {
        $http.get("/workplace/OH_Insert_AgencyWotkSpace?ActionType=" + ActionType + "&AgencyFeedChannelID=" + AgencyFeedChannelID + "&WorkSpaceID=" + WorkSpaceID + "&SpaceID=" + SpaceID).then(function mySuccess(response) {
            //$scope.BFloorLayout = response.data;
        });
    }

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
                //window.location.href = "/Web/ProfileCompany";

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

    //CompanySelction
    //GetAllChatParticipantsHisabKitab("", "0", 1, "20");
    $(document).on("click", ".UpdateEntityDetails", function () {

        var Applicant_id = $(this).attr("FeedChannelParticipantGroupID");
        var FilterName = "";
        var Pageid = "1";
        var FeedChannelID = $(this).attr("entityfeedchannelid");
        var CompanyID = "0";
        var PageSizees = "20";
        $(".GetAllCompany").attr("Applicant_id", Applicant_id);
        $(".GetAllCompany").attr("FeedChannelID", FeedChannelID);
        $(".HideClassContactSearch").addClass("hide");
        $(".SearchCompanyName").addClass("hide");
        People_Profile_Details(Applicant_id, FeedChannelID);
        Company_Profile_Details(Applicant_id, FilterName, CompanyID, Pageid, FeedChannelID, PageSizees);

    });

    function People_Profile_Details(ContactID, FeedChannelID) {
        $http.get("/Home/People_Profile_Details?ContactID=" + ContactID + "&FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.ProfileDetails = response.data;
            setTimeout(dom_pxvalue, 100);
            var feedchannellogo = $scope.ProfileDetails.Logo;
            var feedchanneltitle = $scope.ProfileDetails.Title;
            var feedchannelid = $scope.ProfileDetails.FeedChannelID;

            $("#AddcompanyContacts").val(feedchanneltitle);
            $(".ContactSalutationName").html($scope.ProfileDetails.salutation);
            $(".ContactCountryCodeName").html($scope.ProfileDetails.mobile_Country_Code);
            $("#ContactSalutation").find("option[value='" + $scope.ProfileDetails.salutation + "']").attr("selected", "selected");
            $("#ContactCountryCode").find("option[value='" + $scope.ProfileDetails.mobile_Country_Code + "']").attr("selected", "selected");
            //SetCRMFormDetails(feedchanneltitle, feedchannellogo, feedchannelid);
            $('.dropdown-trigger').dropdown();
        });
    }
    $(document).on("click", ".AddNewGovId", function () {
        Government_IDs();
        var value = $(this).attr("Mode");
        if (value == "UploadCrmDoc") {
            $("#SaveGovermentDocument").attr("Mode", value);
            var Contact_ID = $(this).attr("Contact_ID");
            $(".AddNewContact").attr("applicant_id", Contact_ID);
        }
        else {
            $("#SaveGovermentDocument").attr("Mode", "");
        }

    });
    GetCountryCode();
    function GetCountryCode() {
        $http.get("/OxyzenCRM/bind_CountryCode").then(function mySuccess(response) {
            $scope.CountryCodeList = $.parseJSON(response.data.ActionResult.result);

        });
    }
    $(document).on("keyup", ".SearchCompanyName", function (e) {
        var Applicant_id = "";
        var FilterName = $(this).val();
        var Pageid = "1";
        var FeedChannelID = "";
        var CompanyID = "";
        var PageSizees = "30";
        if (FilterName.length > 3) {
            Company_Profile_Details(Applicant_id, FilterName, CompanyID, Pageid, FeedChannelID, PageSizees);
        }
    });
    $(document).on("click", ".GetAllCompany", function (e) {
        var types = $(this).attr("types");
        $scope.CompanyDetailList()
        if (types == "Hisabkitab") {


            //CompanyProfileComp();
        }
        else {
            //ProfileCompanyAdd(0);
            // $scope.CompanyDetailList()
        }


    });

    $(document).on("click", ".Hk_New_Add", function () {
        var ssn = $(this).attr("applicant_id");
        var FeedChannelID = 0;
        City_ContactType()
        Get_Current_Locations(ssn, FeedChannelID);
    });
    function City_ContactType() {
        $http.get("/Home/City_ContactType").then(function mySuccess(response) {
            $scope.CityContact = response.data;

        });
    }
    function Get_Current_Locations(ssn, FeedChannelID) {
        window.location.href = "intent://CheckInFlag=0&FeedID=0#Intent;scheme=http;";
        $.ajax({
            type: "GET",
            url: "/workplace/GetCurrentLocationProgram",
            data: { ssn: ssn, FeedChannelID: FeedChannelID },
            async: false,
            success: function (response) {
                $(".OpenNewAdd_Pop").attr("latitude", response[0].latitude);
                $(".OpenNewAdd_Pop").attr("longitude", response[0].longitude);
                var arr = response[0].Address.split(',');
                $("#address1").val(arr[0]);
                $("#address2").val(arr[1] + arr[2]);
                var length = parseInt(arr.length) - 2;
                var pincode = arr[length];
                var pincode = pincode.replace(/[^0-9]/g, '');
                $("#pincode").val(pincode);
                $("#RWA_Society").attr("latitude", response[0].latitude);
                $("#RWA_Society").attr("longitude", response[0].longitude);
                $("#City").attr("localityid", response[0].LocalityID);
                $("#City").attr("district_id", response[0].CityID);
                if (response[0].locality_name == null || response[0].locality_name == "" || response[0].locality_name == 0) {
                    $("#City").val(response[0].district_name);
                }
                else {
                    $("#City").val(response[0].locality_name + "," + response[0].district_name);
                }


                $("#RWA_Society").attr("latitude", response[0].latitude);
                $("#RWA_Society").attr("longitude", response[0].longitude);
                M.textareaAutoResize($('#address1'));
                M.updateTextFields();
                initializeMapPro(parseFloat(response[0].latitude), parseFloat(response[0].longitude))
            }
        });
    }
    function initializeMapPro(lat, long) {

        var mapOptions = {
            zoom: 14,
            center: new google.maps.LatLng(lat, long),
            mapTypeId: google.maps.MapTypeId.ROADMAP,
            radius: 1500,

        };
        setTimeout(function () {
            if (document.getElementById('LocationShowMap') != null) {
                map = new google.maps.Map(document.getElementById('LocationShowMap'),
                    mapOptions);

                $('<div/>').addClass('centerMarker').appendTo(map.getDiv())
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
            }
            if (document.getElementById('mapPagePartialMap') != null) {
                map = new google.maps.Map(document.getElementById('mapPagePartialMap'),
                    mapOptions);

                $('<div/>').addClass('centerMarker').appendTo(map.getDiv())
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
            }
            if (document.getElementById('CompanyAddressMap') != null) {
                map = new google.maps.Map(document.getElementById('CompanyAddressMap'),
                    mapOptions);

                $('<div/>').addClass('centerMarker').appendTo(map.getDiv())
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
            }
        }, 3000)

    }


    //function CompanyProfileComp() {
    //    $.ajax({
    //        type: "GET",
    //        url: "/web/PartialProfileCompany",
    //        data: {},
    //        async: false,
    //        success: function (response) {
    //            var result = $compile(response)($scope);
    //            $("#partial_CompanyProfileCompany").html(result);
    //        }
    //    })
    //}

    $scope.CompanyDetailList = function (Applicant_id) {

        Applicant_id = (Applicant_id == undefined) ? $(".GetAllCompany").attr("Applicant_id") : Applicant_id;
        var FilterName = "";
        var Pageid = "1";
        var FeedChannelID = $(".GetAllCompany").attr("FeedChannelID");
        var CompanyID = "";
        var PageSize = "20";
        //if (Applicant_id == undefined || Applicant_id == "", Applicant_id = "") {
        if (Applicant_id == undefined) {
            Applicant_id = "";
        }
        if (FeedChannelID == undefined || FeedChannelID == "") {
            FeedChannelID = "0";
        }
        Company_Profile_Details(Applicant_id, FilterName, CompanyID, Pageid, FeedChannelID, PageSize);
    }

    function Company_Profile_Details(ContactID, FilterName, Company_ID, PageID, FeedChannelID, PageSize) {
        //$http.get("/Home/Company_Profile_Details?Applicant_id=" + Applicant_id + "&FilterName=" + FilterName + "&CompanyID=" + CompanyID + "&Pageid=" + Pageid + "&FeedChannelID=" + FeedChannelID + "&PageSizees=" + PageSizees).then(function mySuccess(response) {
        $http.get("/workplace/CompanyProfileCompany?ContactID=" + ContactID + "&FilterName=" + FilterName + "&Company_ID=" + Company_ID + "&PageID=" + PageID + "&FeedChannelID=" + FeedChannelID + "&PageSize=" + PageSize).then(function mySuccess(response) {
            $scope.CompanyProfiledetails = $.parseJSON(response.data.ActionResult.result);
            setTimeout(function () {
                if (FromType == "Pages") {
                    $(".Link_buttoncode").removeClass("hide");
                }
                else {
                    $(".Link_buttoncode").addClass("hide");
                }
            }, 500)

        });
    }
    $(document).on("change", "#AddnewContactImages", function () {
        resizePhotos(this).then((response) => {
            var files = $("#AddnewContactImages").get(0).files;
            for (var i = 0; i < files.length; ++i) {
                $("#AddImagesFiles").attr("src", URL.createObjectURL(files[i]));
            }
        });
    });
    $(document).on("click", ".SetDetails", function () {
        var From = $(this).attr("From");
        $(".AddNewContact").attr("From", From);
    });

    $(document).on("click", ".AddNewContact", function () {
        var name = $("#AddNewContactName").val();
        var password = "";
        var email = $("#AddNewContactemail").val();
        var mobile = $("#AddContactMobileNumber").val();
        var DateofBirth = $("#AddContactDateofBirth").val();
        var AnnivDate = $("#AddContactAnnivDate").val();
        var CountryCode = $("#ContactCountryCode").val();
        var salutation = $("#ContactSalutation").val();
        var ContactID = $(this).attr("Applicant_ID");
        var FeedChannelID = $(this).attr("FeedChannelID");
        var From = $(this).attr("From");
        if (From == "LeadUser") {
            $(".filterChatclearHishavKitab").addClass("disabled")
            $(".GetAllCompany").addClass("disabled");
        }
        else if (From == "Executive") {
            $("#executiveContact").attr("ContactID", ContactID);
            $("#executiveContact").attr("FeedChannel_ID", FeedChannelID);
            $("#executiveContact").val(name);
            $("#executiveContactSearch").val(name);
            M.updateTextFields();
        }
        else {
            $(".filterChatclearHishavKitab").removeClass("disabled")
            $(".GetAllCompany").removeClass("disabled");
        }


        if (name == undefined || name == "") {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Enter Contact Name</div></div>' });
            return false;
        }
        else if (email == undefined || email == "") {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Enter Contact Email</div></div>' });
            return false;
        }
        else if (mobile == undefined || mobile == "") {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Enter Contact Mobile Number</div></div>' });
            return false;
        }
        else {
            if (ContactID != "" && ContactID != undefined) {
                ode_update_contact_birthDetails(ContactID, DateofBirth);
                Update_Contact(ContactID, FeedChannelID, "", salutation, email, mobile, name, CountryCode);
            }
            else {
                Add_New_Contact(name, password, email, mobile, DateofBirth);
            }

        }
        if (From == "Executive" || FromType == "Leads") {
            $("#hisab-kitab-AddNew-Contact").modal("close");
        }

    })
    function ode_update_contact_birthDetails(ContactID, DOBTime) {
        $http.get("/workplace/ode_update_contact_birthDetails?ApplcantID=" + ContactID + "&DOBTime=" + DOBTime).then(function mySuccess(response) {
        });
    }
    function Add_New_Contact(name, password, email, mobile, DateofBirth) {
        var FeedChannelID = "";
        var ContactID = "";
        var ResValue = [];
        var From = "CreateNewEntry";
        $.ajax({
            url: "/Home/Appregistration_final",
            type: 'GET',
            data: { name: name, password: password, email: email, mobile: mobile },
            async: false,
            success: function (response) {
                if (response.ReturnValue == "-1") {
                    M.toast({ html: response.Message }, 1000);
                    return false;
                }
                else if (response.ReturnValue == "-2") {
                    M.toast({ html: response.Message }, 1000);
                    return false;
                }
                else if (response.ReturnValue == "-3") {
                    M.toast({ html: response.Message }, 1000);
                    return false;
                }
                if (response.ReturnValue == "0") {
                    FeedChannelID = response.FeedChannelID;
                    ContactID = response.ApplicantId;
                    $("#executiveContact").attr("ContactID", ContactID);
                    $("#executiveContact").attr("FeedChannel_ID", FeedChannelID);
                    Get_Page_Details(FeedChannelID, From);
                    ode_update_contact_birthDetails(ContactID, DateofBirth);
                    uploadprofilepic(ContactID, FeedChannelID);
                }
                //if (response.length > 0) {
                //    ResValue = response.split(",");
                //    FeedChannelID = ResValue[0];
                //    ContactID = ResValue[1];
                //    $("#executiveContact").attr("ContactID", ContactID);
                //    $("#executiveContact").attr("FeedChannel_ID", FeedChannelID);
                //    Get_Page_Details(FeedChannelID, From);
                //    ode_update_contact_birthDetails(ContactID, DateofBirth);
                //    uploadprofilepic(ContactID, FeedChannelID);
                //    if (window.location.href.indexOf("/OxyzenCRM/LeadIndex") != -1) {
                //        var BuyerSetID = $rootScope.BuyerSetID;
                //        var Contact_FormType = $rootScope.Contact_FormType;
                //        //$rootScope.Re_insert_buyers("Insert", BuyerSetID, FeedChannelID, "0", "", "", "0", "0", "", "0", "0", "0", Contact_FormType);
                //    }
                //}
            }
        });
    }
    $scope.ExecInfo = [];

    $scope.SetExecInfo = function () {
        var ob = this.x;
        $scope.ExecInfo = ob;
    }
    $scope.UpdateExecutiveInfo = function () {
        var Email = $scope.ExecInfo.Email;
        var Mobile = $scope.ExecInfo.Mobile;
        var Name = $scope.ExecInfo.FeedChannelTitle;
        var FeedChannelID = $scope.ExecInfo.FeedChannelID;
        if (!Email) {
            Email = "";
        }
        if (!mobile_no) {
            mobile_no = "";
        }
        if (!Name) {
            Name = "";
        }
        $http.get("/workplace/UpdateUserEmail?ContactID=&Gender=&GenderId=&salutation=&Email=" + Email + "&mobile_no=" + Mobile + "&Name=" + Name + "&FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            var Company_ID = $("#SubmitExecutive").attr("Company_ID");
            GetProfileCompanyExecutives(Company_ID, "0");
        });
    }

    function Update_Contact(ContactID, FeedChannelID, Gender, salutation, Email, mobile_no, Name, CountryCode) {
        var From = "CreateNewEntry";
        $.ajax({
            url: "/workplace/UpdateUserEmail",
            type: 'GET',
            data: { ContactID: ContactID, Gender: Gender, salutation: salutation, Email: Email, mobile_no: mobile_no, Name: Name, CountryCode: CountryCode },
            async: false,
            success: function (response) {
                Get_Page_Details(FeedChannelID, From);
                uploadprofilepic(ContactID, FeedChannelID);
                if (window.location.href.indexOf("/OxyzenCRM/LeadIndex") != -1) {
                    var BuyerSetID = $rootScope.BuyerSetID;
                    var Contact_FormType = $rootScope.Contact_FormType;
                    //$rootScope.Re_insert_buyers("Insert", BuyerSetID, FeedChannelID, "0", "", "", "0", "0", "", "0", "0", "0", Contact_FormType);

                }
            }
        });
    }
    function uploadprofilepic(ContactID, FeedChannelID) {
        var FeedID = "";
        var ObjectId = "";
        var FullPath = "";
        var applicant_id = ContactID;
        var fileUpload = $("#AddnewContactImages").get(0);
        var files = fileUpload.files;
        var fileData = new FormData();
        if (files != undefined) {
            if (files.length > 0) {
                for (var i = 0; i < files.length; i++) {
                    fileData.append(files[i].name, files[i]);
                }
                $.ajax({
                    url: "/workplace/UpdateProfileImage?ContactID=" + applicant_id + "&DateOfBirth=" + $("#DateofBirth").val() + "&type=0",
                    type: "POST",
                    contentType: false, // Not to set any content header
                    processData: false, // Not to process data
                    data: fileData,

                    success: function (response) {
                        FeedID = response.FeedID;
                        ObjectId = response.ObjectId;
                        FullPath = response.FullPath;
                        $.ajax({
                            url: "/workplace/UpdateProfileImage?ContactID=" + applicant_id + "&DateOfBirth=" + $("#DateofBirth").val() + "&type=1",
                            type: "POST",
                            contentType: false, // Not to set any content header
                            processData: false, // Not to process data
                            data: fileData,

                            success: function (response1) {
                                $.ajax({
                                    type: "GET",
                                    url: "/workplace/AddFeaturedImages",
                                    data: { ImageNo: 1, ObjectID: ObjectId },
                                    async: false,
                                    success: function (response2) {
                                        People_Profile_Details(ContactID, FeedChannelID);
                                    }
                                })
                            }
                        })

                    }
                })

            }
            else {
                People_Profile_Details(ContactID, FeedChannelID);
            }
        }
        else {
            People_Profile_Details(ContactID, FeedChannelID);
        }
    }
    $(document).on("click", "#SaveGovermentDocument", function () {
        var ContactID = $(".AddNewContact").attr("applicant_id");
        var FeedChannelID = $(".AddNewContact").attr("feedchannelid");
        var WebsiteID = 9;
        var PrevPage = "";
        var ID_Number = $("#ID_Number").val();
        var ID_Validity_Date = $("#ID_Validity_Date").val();
        var ID_Issue_Date = $("#ID_Issue_Date").val();
        var description = $("#description").val();
        var Government_ID = $("#Government_ID option:selected").val();
        var file_bill = document.getElementById("DocumentFrentside").files[0];
        if (Government_ID == 2 && $("#ID_Number").val().length == 12) {
            if ($("#ID_Number").val().length == 12) {

            }
            else {
                M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Enter Valid Number</div></div>' });
                return false;
            }
        }
        if (ID_Number == "" || ID_Number == null || ID_Number == undefined) {

            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Enter Document Nuumber</div></div>' });
            return false;
        }

        else if (Government_ID == "" || Government_ID == null || Government_ID == undefined) {


            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Select Document Type</div></div>' });
            return false;

        }

        else if (description == "" || description == null || description == undefined) {

            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Enter Document description</div></div>' });
            return false;



        }
        else if (file_bill == "" || file_bill == null || file_bill == undefined) {

            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Select Document Document Image</div></div>' });
            return false;

        }
        else {

            var data = new FormData();
            data.append("ID_Number", ID_Number);
            data.append("ID_Validity_Date", ID_Validity_Date);
            data.append("ID_Issue_Date", ID_Issue_Date);
            data.append("Government_ID", Government_ID);
            data.append("file_bill", file_bill);
            data.append("ContactID", ContactID);
            $.ajax({
                cache: false,
                type: "POST",
                url: '/Home/UploadPanCard',
                data: data,
                processData: false,
                contentType: false,
                complete: function (data) {
                    if (data == 1) {
                        M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Save Goverment ID</div></div>' });
                    }
                    else {
                        M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons red-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Not Saved</div></div>' });
                    }
                    var Mode = $("#SaveGovermentDocument").attr("Mode");
                    if (Mode != "UploadCrmDoc") {
                        People_Profile_Details(ContactID, FeedChannelID);
                    }
                },
                error: function (xhr, ajaxOptions, thrownError) {
                },
                traditional: true
            })
        }
    });
    $(document).on("click", ".DeleteGovermentId", function () {
        var ContactID = $(".AddNewContact").attr("applicant_id");
        var FeedChannelID = $(".AddNewContact").attr("feedchannelid");
        var WebsiteID = 9;
        var Government_ID = $(this).attr("government_id");
        $.ajax({
            url: "/Home/DeleteGovermentID",
            type: 'Get',
            data: {
                ContactID: ContactID,
                Government_ID: Government_ID,
            },
            async: false,
            success: function (response) {
                M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons red-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Goverment Id Deleted</div></div>' });
                People_Profile_Details(ContactID, FeedChannelID);

            }
        });

    });
    $(document).on("click", ".EditGovermentId", function () {
        var Mode = $(this).attr("Mode");

        var ContactID = $(".AddNewContact").attr("applicant_id");
        var Government_ID = $(this).attr("government_id");
        if (Mode == "UploadCrmDoc") {
            ContactID = $(this).attr("Contact_ID");
            Government_ID = $(this).attr("Government_ID");
            $("#SaveGovermentDocument").attr("Mode", Mode);
            $(".AddNewContact").attr("applicant_id", ContactID);
        }
        $.ajax({
            type: "Get",
            url: "/Home/GetCustomerDocumentID",
            data: { ContactID: ContactID, Government_ID: Government_ID },
            success: function (response) {

                $("#description").val(response[0].description);
                $("#ID_Issue_Date").val(response[0].ID_Issue_Date);
                $("#ID_Validity_Date").val(response[0].ID_Validity_Date);
                $("#ID_Number").val(response[0].ID_Number);
                $.ajax({
                    type: "Get",
                    url: "/Home/GetGovernment_ID",
                    data: {},
                    success: function (response) {
                        $("#Government_ID").html(" ");
                        $("#UpdateGovernment_ID").html(" ");
                        $.each(response, function (i) {
                            $("#Government_ID").append("<option distid='" + response[i].Government_ID + "' value='" + response[i].Government_ID + "'>" + response[i].Government_ID_Description + "</option>");
                            $("#UpdateGovernment_ID").append("<option distid='" + response[i].Government_ID + "' value='" + response[i].Government_ID + "'>" + response[i].Government_ID_Description + "</option>");
                        })

                        $(".Government_IDs").find("option[value='" + Government_ID + "']").attr("selected", "selected");
                    }
                });
            }
        });
        $("#addgovermentid").modal("open");
    });
    function Government_IDs() {
        $.ajax({
            type: "Get",
            url: "/Home/GetGovernment_ID",
            data: {},
            success: function (response) {
                $("#Government_ID").html(" ");
                $("#UpdateGovernment_ID").html(" ");
                $.each(response, function (i) {
                    $("#Government_ID").append("<option distid='" + response[i].Government_ID + "' value='" + response[i].Government_ID + "'>" + response[i].Government_ID_Description + "</option>");
                    $("#UpdateGovernment_ID").append("<option distid='" + response[i].Government_ID + "' value='" + response[i].Government_ID + "'>" + response[i].Government_ID_Description + "</option>");
                })
            }
        });
    }

    function GetAllChatParticipantsHisabKitab(SearchString, FeedChannelParticipantTypeID, PageNo, PageSize) {
        $http.get(
            "/workplace/GetAllChatParticipants?SearchString=" + SearchString + "&FeedChannelParticipantTypeID=" + FeedChannelParticipantTypeID 
            + "&WhereOneCanPostOnly=1&PageNo=" + PageNo + "&PageSize=" + PageSize+"&FeedChannels=1")
            .then(function mySuccess(response) {

                if (PageNo == "1") {
                    $scope.ChatParticipantListHisabKitab = response.data;
                }
                else {
                    $scope.ChatParticipantListHisabKitab._Feed_Channel_List = $scope.ChatParticipantListHisabKitab._Feed_Channel_List.concat(response.data._Feed_Channel_List);

                }
                refreshsuggested = 0;
                $("#ShowUserHishavKitab").removeClass("bottomloader");
            });
    }


    $(document).on("click", ".SelectionpartmainToHishavKitab", function (e) {


        var feedchanneltitle = $(this).attr("feedchanneltitle");
        var feedchannelid = $(this).attr("feedchannelid");
        var feedchannellogo = $(this).attr("feedchannellogo");
        var Phone = $(this).attr("Phone");
        var Email = $(this).attr("Email");
        var pageno = $(this).attr("pageno");
        var participanttypeid = $(this).attr("participanttypeid");
        var feedchannelgroupid = $(this).attr("feedchannelgroupid");
        var types = $(this).attr("types");
        People_Profile_Details(feedchannelgroupid, feedchannelid);
        if (types == "Hisabkitab") {

            if (feedchannelid == 0 || feedchannelid == undefined) {
                M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">change_history</i><div class="fg1">Please Create Page Feed Channel ID</div></div>' });
                return false;
            }
            else {
                $(".filterChatclearHishavKitab").val("");
                $(".filterChatclearHishavKitab").val(feedchanneltitle);
                $("#SaleToHishabMainMesg").attr("feedchannellogo", feedchannellogo);
                $("#SaleToHishabMainMesg").attr("pageno", pageno);
                $("#SaleToHishabMainMesg").attr("participanttypeid", participanttypeid);
                $("#SaleToHishabMainMesg").attr("feedchannelgroupid", feedchannelgroupid);
                $("#SaleToHishabMainMesg").attr("feedchannelid", feedchannelid);
                $("#SaleToHishabMainMesg").attr("feedchanneltitle", feedchanneltitle);
                var FirstCharacter = "";
                var lastPostedon = $(this).attr("lastPostedon");
                if (feedchanneltitle == null || feedchanneltitle == "" || feedchanneltitle == undefined) {

                }
                else {
                    FirstCharacter = feedchanneltitle.charAt(0);
                }

                $("#SecondSlideQuestionHishabImageFile").attr("alt_firstleter", FirstCharacter);
                $("#SecondSlideQuestionHishab").html(feedchanneltitle);
                $("#SecondSlideQuestionHishab").attr("feedchannelid", feedchannelid);
                $("#SecondSlideQuestionHishab").attr("Phone", Phone);
                $("#SecondSlideQuestionHishab").attr("Email", Email);
                $("#SecondSlideQuestionHishab").attr("logo", feedchannellogo);
                $("#SecondSlideQuestionHishab").attr("lastPostedon", lastPostedon);
                $("#SaleCustomerNameRecord").attr("feedchannelid", feedchannelid);
                $("#SecondSlideQuestionHishab").attr("Phone", Phone);
                $("#SecondSlideQuestionHishab").attr("Email", Email);
                $("#SecondSlideQuestionHishab").attr("logo", feedchannellogo);
                $("#SecondSlideQuestionHishab").attr("lastPostedon", lastPostedon);
                $("#TansctionTypemainSecondSlide").attr("transactiontypeid", feedchannelid);
                $("#TansctionTypemainSecondSlide").attr("Phone", Phone);
                $("#TansctionTypemainSecondSlide").attr("Email", Email);
                $("#TansctionTypemainSecondSlide").attr("logo", feedchannellogo);
                $("#TansctionTypemainSecondSlide").attr("lastPostedon", lastPostedon);
                $("#SecondSlideQuestionHishabImageFile").attr("src", feedchannellogo);
                $("#SecondSlideQuestionHishabImageFile").css("display", "inline");
                $("#ShowUserHishavKitab").modal("close");
                $(".DynamicSlidingmainHishavKitab").each(function () {
                    if ($(this).hasClass("screenbox-active")) {
                        $(this).find(".gonext_screenHishab").removeClass("NotRun");
                    }
                });
                $(".NewImages").attr("src", feedchannellogo);
                $(".NewImages").attr("alt_firstleter", FirstCharacter);

                var TransactiontypesName = $("#RecordSaleHishabMain").attr("slidequestion");
                if (TransactiontypesName == null || TransactiontypesName == "" || TransactiontypesName == "undefined") {
                    TransactiontypesName = "";
                }
                else {
                    TransactiontypesName = TransactiontypesName.replace("?", "");
                }
                $(".NewEntityName").html(" ");
                $(".NewEntityName").html(TransactiontypesName + " " + feedchanneltitle);
                $(".NewEntityName").attr("customerid", feedchannelid);
                $(".NewEntityName").attr("phone", Phone);
                $(".NewEntityName").attr("email", Email);



                if (lastPostedon == null || lastPostedon == "" || lastPostedon == "undefined") {
                    $(".NewConnected").html("");
                }
                else {
                    $(".NewConnected").html("Connected since" + " " + lastPostedon);
                }

                $(".NewEntityAmount").attr("customerid", feedchannelid);
                $(".NewEntityAmount").attr("feedchannellogo", feedchannellogo);
                $(".NewEntityAmount").attr("feedchanneltitle", feedchanneltitle);

                $(".SelectedEntityEntitySet").attr("feedchannelid", feedchannelid);
                $(".SelectedEntityEntitySet").html(" ")
                $(".SelectedEntityEntitySet").html(feedchanneltitle);

                $(".SelectedShareEntity").attr("feedchannelid", feedchannelid);
                $(".SelectedShareEntity").html(" ")
                $(".SelectedShareEntity").html(feedchanneltitle);


                $(".ARAPEntity").attr("feedchannelid", feedchannelid);
                $(".ARAPEntity").html(" ")
                $(".ARAPEntity").html(feedchanneltitle);

                $(".ArapDocumentsEntity").attr("feedchannelid", feedchannelid);
                $(".ArapDocumentsEntity").html(" ")
                $(".ArapDocumentsEntity").html(feedchanneltitle);

                $("#hisab-kitab-select-customer").modal("close");
                $("#ShowAllGroupandPages").modal("close");
                var AccountGroupNumber = "";
                var AccountHeadNumber = $("#SaleCustomerSaleHeadRecord").attr("accountheadnumber");
                var FeedChannelID = feedchannelid;
                var FromDate = "";
                var ToDate = "";
                var EntityFeedChannelID = $(".openSelectEntity").attr("feedchannel_id");
                if (FeedChannelID == null || FeedChannelID == "" || FeedChannelID == undefined || FeedChannelID == "") {
                    FeedChannelID = 0;
                    Get_crm_get_feed_hk_balances2(EntityFeedChannelID, AccountGroupNumber, AccountHeadNumber, FeedChannelID, FromDate, ToDate);
                }
                else if (AccountHeadNumber == null || AccountHeadNumber == "" || AccountHeadNumber == undefined || AccountHeadNumber == "") {
                    AccountHeadNumber = "";
                    Get_crm_get_feed_hk_balances2(EntityFeedChannelID, AccountGroupNumber, AccountHeadNumber, FeedChannelID, FromDate, ToDate);
                }
                else {
                    AccountHeadNumber = "";
                    Get_crm_get_feed_hk_balances2(EntityFeedChannelID, AccountGroupNumber, AccountHeadNumber, FeedChannelID, FromDate, ToDate);
                }
                var From = "NewEntry";
                var ContactAddressID = 0;
                Get_Page_Details(feedchannelid, From);
                Get_FeedChannel_Address(feedchannelid, ContactAddressID);
            }
        }
        else {

            SetCRMFormDetails(feedchanneltitle, feedchannellogo, feedchannelid);
        }

    });
    function SetCRMFormDetails(feedchanneltitle, feedchannellogo, feedchannelid) {
        var Contact_FormType = $rootScope.Contact_FormType;
        if (Contact_FormType == "POA Attorney Holder") {
            $rootScope.POA_UserName = feedchanneltitle;
            $rootScope.POA_UserPic = feedchannellogo;
            $rootScope.POA_UserFeedChannelID = feedchannelid;
        }
        else if (Contact_FormType == "Autorised Signatory") {
            $rootScope.Autorised_UserName = feedchanneltitle;
            $rootScope.Autorised_UserPic = feedchannellogo;
            $rootScope.Autorised_UserFeedChannelID = feedchannelid;
        }
        else if (Contact_FormType == "Board Resolution") {
            $rootScope.Board_UserName = feedchanneltitle;
            $rootScope.Board_UserPic = feedchannellogo;
            $rootScope.Board_UserFeedChannelID = feedchannelid;
        }
    }
    function Get_FeedChannel_Address(EntityFeedChannelID, ContactAddressID) {
        $.ajax({
            url: "/Home/Crm_Get_All_Address",
            data: { EntityFeedChannelID: EntityFeedChannelID, ContactAddressID: ContactAddressID },
            async: false,
            success: function (Response) {
                if (Response.length > 2) {
                    Crm_Get_All_Address(EntityFeedChannelID, ContactAddressID);

                    $("#hisab-kitab-account-setting-Address-Billing").modal("open");
                }
                else {
                    $.each(Response, function (i) {
                        $("#SaleCustomerTypeAmountRecord").attr("ContactAddressID", Response[i].ContactAddressID);
                        $("#SaleCustomerTypeAmountRecord").attr("CityID", Response[i].CityID);
                        $("#SaleCustomerTypeAmountRecord").attr("LocalityID", Response[i].LocalityID);
                        $("#SaleCustomerTypeAmountRecord").attr("StateID", Response[i].StateID);
                        $("#SaleCustomerTypeAmountRecord").attr("CountryID", Response[i].CountryID);
                    });
                }

            }
        });
    }
    function Get_crm_get_feed_hk_balances2(EntityFeedChannelID, AccountGroupNumber, AccountHeadNumber, FeedChannelID, FromDate, ToDate) {
        var PostingTypeID = 1;
        var AddressID = $(".SelectedAddress").attr("lastuserhisaabkitaabaddressid");
        if (AddressID == undefined || AddressID == "") {
            AddressID = 0;
        }
        if (FeedChannelID == null || FeedChannelID == "" || FeedChannelID == undefined || FeedChannelID == 0 || FeedChannelID == " ") {
            FeedChannelID = 0;
        }
        else if (AccountHeadNumber == null || AccountHeadNumber == "" || AccountHeadNumber == undefined || AccountHeadNumber == 0 || AccountHeadNumber == " ") {
            AccountHeadNumber = "";
        }
        else {
            AccountHeadNumber = "";
        }

        $.ajax({
            url: "/Home/crm_get_feed_hk_balances",
            data: { EntityFeedChannelID: EntityFeedChannelID, AccountGroupNumber: AccountGroupNumber, AccountHeadNumber: AccountHeadNumber, FeedChannelID: FeedChannelID, FromDate, ToDate, PostingTypeID: PostingTypeID, AddressID: AddressID },
            success: function (res) {
                if (res.length > 0) {
                    var Amount = res[0].ClosingBalance;
                    var TotalBalanceAmout = 0;
                    var dir1 = $("#SaleCustomerTypeAmountRecord").attr("direction");
                    if (FeedChannelID > 0) {
                        if (dir1 == "db") {
                            $(".DEbitCustomerPreviusBalance").html('<i><span class="red-text" d="SaleCustomerPreviousBalanceRecord"> <span class="">' + " " + " " + Amount + '</span>&nbsp;</span></i>');
                        }
                        else {
                            $(".DEbitCustomerPreviusBalance").html('<i><span class="green-text" d="SaleCustomerPreviousBalanceRecord"> <span class="">' + " " + " " + Amount + '</span>&nbsp;</span></i>');
                        }

                    }
                    var dir2 = $("#SaleCustomerSaleHeadEntryAmountRecord").attr("direction");
                    if (AccountHeadNumber > 0) {
                        if (dir2 == "db") {
                            $(".CreditCustomerPreviusBalance").html('<i><span class="red-text" d="SaleCustomerPreviousBalanceRecord"> <span class="">' + " " + " " + Amount + '</span>&nbsp;</span></i>');
                        }
                        else {
                            $(".CreditCustomerPreviusBalance").html('<i><span class="green-text" d="SaleCustomerPreviousBalanceRecord"> <span class="">' + " " + " " + Amount + '</span>&nbsp;</span></i>');
                        }
                    }
                }
            }
        });
    }
    function Get_Page_Details(LoginFeedChannelID, From) {
        $.ajax({
            url: "/Home/crm_feed_Get_FeedChannel_Details",
            type: 'GET',
            data: { LoginFeedChannelID: LoginFeedChannelID },
            async: false,
            success: function (response) {
                $rootScope.NewContact_FeedChannelID = response[0].FeedChannelID;
                $rootScope.NewContact_Title = response[0].Title;

                if (From == "NewEntry") {
                    $("#SaleToHishabMainPhone").attr("href", " ");
                    $("#SaleToHishabMainPhone").attr("href", "tel:" + response[0].Mobile);
                    $("#SaleToHishabMainMesg").attr("feedchannellogo", response[0].Logo);
                    $("#SaleToHishabMainMesg").attr("feedchannelgroupid", response[0].FeedChannelParticipantGroupID);
                    $("#SaleToHishabMainMesg").attr("feedchannelid", response[0].FeedChannelID);
                    $("#SaleToHishabMainMesg").attr("feedchanneltitle", response[0].Title);
                    $("#SaleToHishabMainMesg").attr("participanttypeid", response[0].FeedChannelParticipantTypeID);
                    $("#SaleToHishabMainMesg").attr("feedchannelbanner", response[0].Banner);
                    $("#SaleToHishabMainMesg").attr("isblocked", "0");
                    $("#SaleToHishabMainMesg").attr("loginfeedchannelid", response[0].FeedChannelParticipantTypeID);

                }
                else if (From == "CreateNewEntry") {
                    $(".ReplaceAccountHeads").val(response[0].Title);
                    $(".ReplaceGroups").html("Connected Since" + " " + response[0].ConnectedSince);
                    $(".ReplaceAccountHeads").attr("accountheadnumber", "");
                    $(".ReplaceAccountHeads").attr("defaultgroupnumber", "");
                    $(".ReplaceAccountHeads").attr("customerid", response[0].FeedChannelID);
                    $(".AddNewLineValuesAccountHeadNumber").attr("accountheadnumber", "");
                    $(".AddNewLineValuesAccountHeadNumber").attr("defaultgroupnumber", "");
                    $(".AddNewLineValuesAccountHeadNumber").attr("customerid", response[0].FeedChannelID);
                    $(".AddNewLineValuesAccountHeadNumber").attr("accountorentity", "1");



                    $(".ReplaceImages").attr("alt_firstleter", response[0].Title.charAt(0));
                }
                else {
                    $("#EntityFallower").html(response[0].Followers);
                    $("#EntityFallowings").html(response[0].Following);
                    $("#EntityFeedChannelTitles").html(response[0].Title);
                    $("#EntityLogo").attr("src", response[0].Logo);
                    $("#EntityFeedBanner").attr("src", response[0].Banner);

                    $(".openSelectEntity").attr("FeedChannelParticipantTypeID", response[0].FeedChannelParticipantTypeID);
                    $(".openSelectEntity").attr("FeedChannelStatusID", response[0].FeedChannelStatusID);
                    $(".openSelectEntity").attr("TaxStatusID", response[0].TaxStatusID);

                    $(".SelectedAddress").attr("FeedChannelParticipantTypeID", response[0].FeedChannelParticipantTypeID);

                    $("#EntityFeedBanner").attr("alt_firstleter", response[0].Title.slice(0, 1))
                    $("#SettingsEntityLogo").attr("src", response[0].Logo);
                    $("#SettingsEntityLogo").attr("alt_firstleter", response[0].Title.slice(0, 1))


                }
            }
        });
    }

    $(document).on("keyup", ".filterChatclearHishavKitab", function (e) {
        var participanttypeid = "1";
        var SearchString = $(this).val();
        if (SearchString.length > 3) {
            GetAllChatParticipantsHisabKitab(SearchString, participanttypeid, "1", "20");
            e.stopImmediatePropagation();
        }
    });
    $(document).on("click", ".filterChatclearHishavKitab", function (e) {
        var participanttypeid = "1";
        var StringValues = $("#AddcompanyContacts").val();
        
            GetAllChatParticipantsHisabKitab(StringValues, participanttypeid, "1", "20");
            e.stopImmediatePropagation();
        
    });
    $scope.GetBOTLists = function () {
        GetBOTLists("Get");
    }
    $(document).on("click", ".GetBOTLists", function () {
        var CreateBOTType = $(this).attr("BOT_Type");
        $(".CreateBOT").attr("CreateBOTType", CreateBOTType);
        if (CreateBOTType == "Campaign_BOT") {
            var EntityFeedChannelID = $(this).attr("EntityFeedChannelID");
            var ListCampaignID = $(this).attr("ListCampaignID");
            $(".CreateBOT").attr("EntityFeedChannelID", EntityFeedChannelID);
            $(".CreateBOT").attr("ListCampaignID", ListCampaignID);
        }

        GetBOTLists("Get");
    });
    function GetBOTLists(ActionType) {
        $http.get(
            "/OxyzenCRM/crm_insert_feed_BOT?ActionType=" + ActionType)
            .then(function mySuccess(response) {
                $scope.BOT_Lists = $.parseJSON(response.data.ActionResult.result[0]);
            });
    }
    $rootScope.Campaign_BOT_Is_Inserted = false;

    $(document).on("click", ".CreateBOT", function () {
        var CreateBOTType = $(".CreateBOT").attr("CreateBOTType");
        var BOTID = $scope.main_model.BOT_ID;
        if (CreateBOTType == "Campaign_BOT") {
            var EntityFeedChannelID = $(".CreateBOT").attr("EntityFeedChannelID");
            var ListCampaignID = $(".CreateBOT").attr("ListCampaignID");
            $rootScope.Campaign_BOT_Is_Inserted = false;
            crm_Insert_Update_ListCampaignMessages("Add BOT", EntityFeedChannelID, ListCampaignID, BOTID)
        }
    });
    
    function crm_Insert_Update_ListCampaignMessages(ActionType, EntityFeedChannelID, ListCampaignID, BOTID) {
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/crm_Insert_Update_ListCampaignMessages",
            data: { ActionType: ActionType, EntityFeedChannelID: EntityFeedChannelID, ListCampaignID: ListCampaignID, BOTID: BOTID },
            async: false,
            success: function (response) {
                $rootScope.Campaign_BOT_Is_Inserted = true;
                $(".CreateBOT").removeAttr("CreateBOTType");
            }
        })
    }
});