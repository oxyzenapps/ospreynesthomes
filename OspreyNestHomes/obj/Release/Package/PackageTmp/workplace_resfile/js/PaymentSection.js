app.controller("PaymentSectionPartial", function ($scope, $http, $timeout, $filter, $compile) {
    
    //GetPaymentSectionsPages();
    function GetPaymentSectionsPages() {
        $http.get("/workplace/_PaymentSections?ContactID=").then(function mySuccess(response) {
            console.log(response.data);
        });
    }


    

    //GetFeedChannelID();
    //function GetFeedChannelID() {
    //    $http.get("/workplace/GetLoginInfo").then(function mySuccess(response) {
    //        $scope.FeedChannelID = response.data.loginInfo[0].FeedChannelID;
    //    });
    //}


    //$scope.GetPaymentFeedChannelID = function (FeedChannelID) {
    //    $scope.FeedChannelID = FeedChannelID;
    //}

    $(document).on("click", ".GetPaymentFeedChannelID", function()
    {
        var feedchannelid = $(this).attr("FeedChannelID");
        var FeedChannelName = $(this).attr("FeedChannelName");
        $scope.FeedChannelID = feedchannelid;
        $scope.FeedChannelName = FeedChannelName;
        })
    

    GetBankStatus();
    function GetBankStatus() {
        $http.get("/workplace/ode_get_bank_status").then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);

            $scope.GetBankStatusList = Data.table;

        });
    }

    $scope.GetBank_NonBankList = function (PageTypeID, PageCategoryID) {

        //var PageTypeID = $(this).attr("PageTypeID");
        //var PageCategoryID = $(this).attr("PageCategoryID");
        var FilterName = "";
        var PageID = "1";
        var BankFeedChannelID = "0";
        if (PageCategoryID == "117")//-------for nonbank accounts---------
        {
            $("#SearchCompany").attr("PageTypeID", PageTypeID);
            $("#SearchCompany").attr("PageCategoryID", PageCategoryID);
        }

        else if (PageCategoryID == "87")//-------for bank accounts---------
        {
            $("#SearchBankName").attr("PageTypeID", PageTypeID);
            $("#SearchBankName").attr("PageCategoryID", PageCategoryID);
        }
        Bank_NonBank_List(PageTypeID, PageCategoryID, PageID, BankFeedChannelID, FilterName)

    };

    //=======================================NonBankAccountList start====================================

    $scope.MyNonBankAccountList = function () {
        GetMyNonBankAccount();
    };
    function GetMyNonBankAccount() {
        var FeedChannelID = $scope.FeedChannelID;
        $http.get("/workplace/GetNonBankAccount?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);

            $scope.NonBankAccountList = Data.table;

        });
    }

    $scope.AddNonBankPopUp = function () {
        
        $("#NonBankComapnyID").val("");
        $("#NonBankComapnyID").attr("CompanyID", "");
        $("#NonBankComapnyID").attr("PageFeedChannelID", "");
        $("#NonBankComapnyAddress").val("");
        $("#NonBankAccountNumber").val("");
        $("#NonBankAccountDescription").val("");
        $("#NonBankAccountType_ID").val("");
        $("#NonBankOpenedSince").val("");
        $("#NonBankStatus").val("");
    };
    
    $scope.selectCompany=function (Company_ID, PageFeedChannelID,name) {
        $("#NonBankComapnyID").attr("CompanyID", Company_ID);
        $("#NonBankComapnyID").attr("PageFeedChannelID", PageFeedChannelID);
        $("#NonBankComapnyID").val(name);

        var LoginFeedChannelID = $scope.FeedChannelID;
        show_NonBankComapnyAddress(LoginFeedChannelID, PageFeedChannelID);
        //show_AddressRegistration(Company_ID);
    };

    function show_NonBankComapnyAddress(LoginFeedChannelID, PageFeedChannelID) {
        $http.get("/workplace/show_NonBankComapnyAddress?LoginFeedChannelID=" + LoginFeedChannelID + "&PageFeedChannelID=" + PageFeedChannelID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);

            $scope.CompanyAddress = Data.table;

        });
    }

    $scope.EditNonBankAccount = function (NonBankCompanyFeedChannelID, Account_no) {

        var FeedChannelID = $scope.FeedChannelID;
        $http.get("/workplace/GetNonBankAccount?FeedChannelID=" + FeedChannelID + "&NonBankCompanyFeedChannelID=" + NonBankCompanyFeedChannelID + "&AccountNumber=" + Account_no).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);

            $scope.EditNonBankAccountList = Data.table[0];

             
            $("#NonBankComapnyID").attr("CompanyID", $scope.EditNonBankAccountList.companyid);
            $("#NonBankComapnyID").attr("PageFeedChannelID", $scope.EditNonBankAccountList.nonbankcompanyfeedchannelid);
            $("#NonBankStatus option:selected").val($scope.EditNonBankAccountList.bankaccountstatusid);
            $("#NonBankAccountType_ID option:selected").val($scope.EditNonBankAccountList.bankaccounttypeid);

            //$scope.nonbankaccountstatus = $scope.EditNonBankAccountList.bankaccountstatus;


        });
    }

    $scope.SaveNonBankAccount = function () {
        
        var NonBankCompanyID = $("#NonBankComapnyID").attr("CompanyID");
        var NonBankCompanyFeedChannelID = $("#NonBankComapnyID").attr("PageFeedChannelID");
        var AddressID = $("#NonBankComapnyAddress option:selected").val();
        var AccountNumber = $("#NonBankAccountNumber").val();
        var AccountDescription = $("#NonBankAccountDescription").val();
        var BankAccountTypeID = $("#NonBankAccountType_ID option:selected").val();
        var OpenedSince = $("#NonBankOpenedSince").val();
        var Status = $("#NonBankStatus option:selected").val();
        var primary = $("#NonBankPrimary:checked").length;
        var FeedChannelID = $scope.FeedChannelID;
        var ActionType = "insert";

        if (AddressID == "" || AddressID == undefined || AddressID == null) {
            AddressID = "0";
        }

        if (AccountNumber == "" || AccountNumber == undefined || AccountNumber == null) {
            M.toast({ html: "Enter Account Number" }, 1000);
            return false;
        }

        else if (AccountNumber == "" || AccountNumber == undefined || AccountNumber == null) {
            M.toast({ html: "Enter Account Number" }, 1000);
            return false;
        }

        else if (Status == "" || Status == undefined || Status == null || Status == "0") {
            M.toast({ html: "Select Status" }, 1000);
            return false;
        }

        else if (BankAccountTypeID == "" || BankAccountTypeID == undefined || BankAccountTypeID == null || BankAccountTypeID == "0") {
            M.toast({ html: "Select Bank Account Type" }, 1000);
            return false;
        }

        else {
            $("#AddNonBank").addClass("bottomloader");
            //InsertNonBankAccount(NonBankCompanyID, AddressID, AccountNumber, BankAccountTypeID, AccountDescription, OpenedSince, Status, primary)
            InsertNonBankAccount(ActionType, FeedChannelID, AddressID, NonBankCompanyID, BankAccountTypeID, AccountNumber, OpenedSince, primary, Status, NonBankCompanyFeedChannelID, AccountDescription)

            setTimeout(function () {
                $("#AddNonBank").removeClass("bottomloader");
            }, 500);
        }


       
    };


    $scope.DeleteNonBankAccount = function (NonBankCompanyFeedChannelID, AccountNumber) {
        var ActionType = "Delete";
        var FeedChannelID = $scope.FeedChannelID;
        
        var r = confirm("Do you want to remove this Non Bank Account?");
        if (r == true) {
        }

        else {
            return false;
        }

        InsertNonBankAccount(ActionType, FeedChannelID, "", "", "", AccountNumber, "", "", "", NonBankCompanyFeedChannelID, "")

        setTimeout(function () {
            M.toast({ html: "Record Delete" }, 1000);
        }, 500);
    };

    function InsertNonBankAccount(ActionType, FeedChannelID, AddressID, NonBankCompanyID, BankAccountTypeID, AccountNumber, OpenedSince, primary, Status, NonBankCompanyFeedChannelID, AccountDescription) {
        $http.get("/workplace/InsertNonBankAccount?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID + "&AddressID=" + AddressID + "&NonBankCompanyID=" + NonBankCompanyID + "&BankAccountTypeID=" + BankAccountTypeID + "&AccountNumber=" + AccountNumber + "&OpenedSince=" + OpenedSince + "&primary=" + primary + "&Status=" + Status + "&NonBankCompanyFeedChannelID=" + NonBankCompanyFeedChannelID + "&AccountDescription=" + AccountDescription).then(function mySuccess(response) {
            $("#AddNonBank").modal("close");
            GetMyNonBankAccount();
        });
    }

    $(".validateNonBankAccountBlank").change(function () {
        var AccountNumber = $("#NonBankAccountNumber").val();
        var BankAccountTypeID = $("#NonBankAccountType_ID").val();

        if (AccountNumber == "" || AccountNumber == undefined || AccountNumber == null) {
            $(".SaveNonBankAccount").addClass("disablestylebtn");
        }

        else if (BankAccountTypeID == "" || BankAccountTypeID == undefined || BankAccountTypeID == null) {

            $(".SaveNonBankAccount").addClass("disablestylebtn");

        }
        else {

            $(".SaveNonBankAccount").removeClass("disablestylebtn");
        }
    });

    //=======================================NonBankAccountList end====================================


    //=======================================bankaccountlist Start====================================

    $scope.MyBankList = function () {
        GetBankAccountList();
    };


    $(document).on("keyup", "#SearchCompany", function () {
        var SearchString = $(this).val();
        var PageTypeID = $("#SearchCompany").attr("PageTypeID");
        var PageCategoryID = $("#SearchCompany").attr("PageCategoryID");
        var BankFeedChannelID = "0";
        var PageID = "1";

        if (SearchString.length > 3 || SearchString == "") {

            Bank_NonBank_List(PageTypeID, PageCategoryID, PageID, BankFeedChannelID, SearchString)
        }


    });

    $(".validateBankDetailBlank").change(function () {
        var ReAccountNumber = $(".ReAccountNumber").val();
        var AccountNumber = $(".AccountNumber").val();
        var Ifsccode = $(".Ifsccode").val();
        //var BankName = $(".BankName").val();
        var BankName = $("#SearchBankName").val();

        var BranchName = $(".BranchName").val();
        var ApplicantName = $(".ApplicantName").val();
        var BankAccountTypeID = $(".BankAccountTypeID option:selected").val();
        if (AccountNumber == "" || AccountNumber == undefined || AccountNumber == null) {
            $(".finalSaveBankDetail").addClass("disablestylebtn");
        }
        else if (ReAccountNumber == "" || ReAccountNumber == undefined || ReAccountNumber == null) {
            $(".finalSaveBankDetail").addClass("disablestylebtn");
        }
        else if (Ifsccode == "" || Ifsccode == undefined || ReAccountNumber == null) {

            $(".finalSaveBankDetail").addClass("disablestylebtn");

        }

        else if (ApplicantName == "" || ApplicantName == undefined || ApplicantName == null) {

            $(".finalSaveBankDetail").addClass("disablestylebtn");

        }
        else if (BankAccountTypeID == "" || BankAccountTypeID == undefined || BankAccountTypeID == null) {

            $(".finalSaveBankDetail").addClass("disablestylebtn");

        }
        else {

            $(".finalSaveBankDetail").removeClass("disablestylebtn");
        }

    });

    $(document).on("keyup", "#SearchBankName", function () {
        var SearchString = $(this).val();
        var PageTypeID = $("#SearchBankName").attr("PageTypeID");
        var PageCategoryID = $("#SearchBankName").attr("PageCategoryID");
        var BankFeedChannelID = "0";
        var PageID = "1";


        if (SearchString.length > 3 || SearchString == "") {

            Bank_NonBank_List(PageTypeID, PageCategoryID, PageID, BankFeedChannelID, SearchString)
        }
    });

    


    $scope.selectBankName = function (Company_ID, PageFeedChannelID, SearchBankName) {
        //var Company_ID = $(this).attr("Company_ID");
        //var PageFeedChannelID = $(this).attr("PageFeedChannelID");
        //var name = $(this).attr("name");
        $(".BankName").attr("CompanyID", Company_ID);
        $(".BankName").attr("PageFeedChannelID", PageFeedChannelID);
        //$(".BankName").val(name);
        //$('.BankName').attr("bankid", PageFeedChannelID)

        $("#SearchBankName").val(SearchBankName);
        $('#SearchBankName').attr("bankid", PageFeedChannelID);
        $(".selectedbankname").val(SearchBankName);
        //$(".BranchName").formSelect();

        var PageTypeID = $("#SearchBankName").attr("PageTypeID");
        var PageCategoryID = $("#SearchBankName").attr("PageCategoryID");
        var PageID = "1";
        var SearchString = "";

        //IFSCList(PageFeedChannelID, "", PageTypeID, PageCategoryID);

        ///BindBranchList(PageTypeID, PageCategoryID, PageID, PageFeedChannelID, SearchString);

    };


    function BindBranchList(PageTypeID, PageCategoryID, PageID, BankFeedChannelID, SearchString, SelectedBranchName) {
        var LoginFeedChannelID = $scope.FeedChannelID;

        $http.get("/workplace/GetBindBranchList?LoginFeedChannelID=" + LoginFeedChannelID + "&PageTypeID=" + PageTypeID + "&PageCategoryID=" + PageCategoryID + "&FeedChannelID=" + BankFeedChannelID + "&PageID=" + PageID + "&SearchString=" + SearchString).then(function mySuccess(response) {

            var Data = $.parseJSON(response.data.ActionResult.result);

            $scope.BranchList = Data.table1;



            //$(".BranchName option:contains(" + SelectedBranchName + ")").attr('selected', 'selected');

            var BranchId = $(".BranchName option:selected").val();
            if (BranchId != "0" && BranchId != undefined) {
                IFSCList(BranchId);
            }
        });
    }

    function IFSCList(BankFeedChannelID, SearchString, PageTypeID, PageCategoryID) {
        var LoginFeedChannelID = $scope.FeedChannelID;
        $http.get("/workplace/GetIFSCList?BankFeedChannelID=" + BankFeedChannelID + "&SearchString=" + SearchString + "&LoginFeedChannelID=" + LoginFeedChannelID + "&PageTypeID=" + PageTypeID + "&PageCategoryID=" + PageCategoryID).then(function mySuccess(response) {

            var Data = $.parseJSON(response.data.ActionResult.result);

            $scope.IFSCList = Data.table;
        });
    }

    $(document).on("keyup", "#SearchIFSC", function () {
        if ($(this).val().trim().length > 3) {
            var BranchId = $('#SearchBankName').attr("bankid");
            var PageTypeID = $("#SearchBankName").attr("PageTypeID");
            var PageCategoryID = $("#SearchBankName").attr("PageCategoryID");
            var SearchString = $(this).val().trim();
            IFSCList(BranchId, SearchString, PageTypeID, PageCategoryID);
        } 
    });


    function Bank_NonBank_List(PageTypeID, PageCategoryID, PageID, BankFeedChannelID, SearchString) {
        var LoginFeedChannelID = $scope.FeedChannelID;

        var PageSize = "20";
        $http.get("/workplace/GetBank_NonBank_List?LoginFeedChannelID=" + LoginFeedChannelID + "&PageTypeID=" + PageTypeID + "&PageCategoryID=" + PageCategoryID + "&FeedChannelID=" + BankFeedChannelID + "&PageID=" + PageID + "&SearchString=" + SearchString).then(function mySuccess(response) {

            var Data = $.parseJSON(response.data.ActionResult.result);

            $scope.CompanyList = Data.table;
        });
    }



    //-----------------ifsc list------------------


    
    //$scope.selectBranchName = function () {
    //    var BranchId = $scope.BranchName;
    //    //var BranchId = $(".BranchName option:selected").val();

    //    if (BranchId != "0") {
    //        IFSCList(BranchId);
    //    }
    //};

    //$scope.GetIFSCList = function () {
    //    var BranchId = $(".BranchName option:selected").val();
    //    IFSCList(BranchId)
    //};

    


    //$(document).on("click", ".selectIFSC", function () {
    $scope.selectIFSC = function (Ifsccode,branch) {

        //var Ifsccode = $(this).attr("IFSC");
        $(".Ifsccode").val(Ifsccode);
        $(".BranchName").val(branch);
        $('.validateBlank').change();
    };

    $scope.SearchIFSC = function ($event) {
        var SearchIFSC = $event.currentTarget.value;
        if (SearchIFSC.length > 3) {
            PageFeedChannelID = $('#SearchBankName').attr("bankid");
            IFSCList(PageFeedChannelID, SearchIFSC, "3", "87");
        }
        else if (SearchIFSC == "") {
            IFSCList(PageFeedChannelID, "", "3", "87");
        }
    }

    //$(document).on("keyup", "#SearchIFSC", function () {

    //    // Search text
    //    var text = $(this).val().trim();
    //    if (text.trim() != "") {
    //        $(".selectIFSC").hide();

    //        // Hide all content class element
    //        //$('.content').hide();

    //        // Search and show
    //        //var len = $('table tbody tr:not(.notfound) td:contains("' + search + '")').length;
    //        $(".selectIFSC").each(function () {
    //            if (($(this).html().toLowerCase()).search(text) > -1) {
    //                $(this).show();
    //            }
    //            else {
    //                $(this).hide();
    //            }
    //        })
    //        //: contains("' + text + '")').show();
    //        //$('.content:contains("' + text + '")').show();
    //    }
    //    else {
    //        $(".selectIFSC").show();
    //    }
    //});

    $scope.btnaddbankaccount = function () {
        $('.BankName').removeAttr("disabled");
        $(".BankName").val("");
        $('.AccountNumber').removeAttr("disabled");
        

        $("#SearchBankName").attr("bankid", "");
        $("#SearchBankName").val("");
        

        $(".Ifsccode").val("");
        $(".BranchName").val("");
        $(".ReAccountNumber").val("");
        $(".AccountNumber").val("");
        $("#BankAccountOperatingInstructions").val("");
        $("#BankAccountRouteCode").val("");
        $("#BankAccountSwitftCode").val("");
        $("#BankAccountBranchCode").val("");
    };

    


    $scope.finalSaveBankDetail=function () {
        

        var FeedChannelID = $scope.FeedChannelID;
        //var BankID = $(".BankName").attr("bankid");

        var BankID = $("#SearchBankName").attr("bankid");

        var bank_Ifsc_code = $(".Ifsccode").val();
        var BranchName = $(".BranchName").val();
        //var BranchName = $(".BranchName option:selected").text();
        var Account_Type = $(".BankAccountTypeID option:selected").val();
        var Account_Number = $(".ReAccountNumber").val();
        var ApplicantName = $(".ApplicantName").val();
        


        var BankPrimaryAccount = $("#BankPrimaryAccount:checked").length;
        var BankAccountStatus = $("#BankAccountStatus option:selected").val();
        var BankAccountOperatingInstructions = $("#BankAccountOperatingInstructions").val();
        var BankAccountRouteCode = $("#BankAccountRouteCode").val();
        var BankAccountSwitftCode = $("#BankAccountSwitftCode").val();
        var BankAccountBranchCode = $("#BankAccountBranchCode").val();

        if (ApplicantName == "" || ApplicantName == undefined || ApplicantName == null) {
            M.toast({ html: "Enter Recipient Name" }, 1000);
            return false;

        }
        else if (BankID == "" || BankID == undefined || BankID == null) {
            M.toast({ html: "Select Bank" }, 1000);
            return false;
        }
        else if (bank_Ifsc_code == "" || bank_Ifsc_code == undefined || bank_Ifsc_code == null) {
            M.toast({ html: "Enter IFSC Code" }, 1000);
            return false;
        }
        else if (BranchName == "" || BranchName == undefined || BranchName == null) {
            M.toast({ html: "Enter Branch Name" }, 1000);
            return false;
        }
        else if (Account_Type == "" || Account_Type == undefined || Account_Type == null) {
            M.toast({ html: "Please Select Account Type" }, 1000);
            return false;
        }
        else if (Account_Number == "" || Account_Number == undefined || Account_Number == null) {
            M.toast({ html: "Enter Account Number" }, 1000);
            return false;
        }

        else if (BankAccountStatus == "" || BankAccountStatus == undefined || BankAccountStatus == null) {
            M.toast({ html: "Please Select Account Status" }, 1000);
            return false;
        }
        else {
            $("#bankdetail_pay").addClass("bottomloader");
            $.ajax({
                url: "/workplace/Save_Applicant_Bank",
                type: 'POST',
                //data: { ContactID:ContactID,bank_name: BranchName, bank_Ifsc_code: bank_Ifsc_code, Account_Type: Account_Type, Account_Number: Account_Number, BankID: BankID, rowid: ContactBankID, type: type },
                data: {
                    bank_name: BranchName, bank_Ifsc_code: bank_Ifsc_code, Account_Type: Account_Type, Account_Number: Account_Number, BankID: BankID, ApplicantName: ApplicantName, FeedChannelID: FeedChannelID
                    , BankAccountStatus: BankAccountStatus, BankAccountOperatingInstructions: BankAccountOperatingInstructions
                    , BankAccountRouteCode: BankAccountRouteCode, BankAccountSwitftCode: BankAccountSwitftCode
                    , BankAccountBranchCode: BankAccountBranchCode, BankPrimaryAccount: BankPrimaryAccount
                },

                async: false,
                success: function (response) {
                    //alert("bank Add");
                    M.toast({ html: "Bank Added" }, 1000);
                    $("#bankdetail_pay").modal("close");
                    $("#SearchBankName").val("");
                    $('#SearchBankName').attr("bankid", "")
                    $("#SearchBankName").attr("PageTypeID", "");
                    $("#SearchBankName").attr("PageCategoryID", "");
                    $(".selectedbankname").val("");
                    GetBankAccountList();

                }
            });

            setTimeout(function () {
                $("#bankdetail_pay").removeClass("bottomloader");
            }, 500);

        }

        

    };
    $scope.main_model = {};
    $scope.main_model.listfilename="";
    $scope.GetExcelListFile = function (file) {
        $scope.main_model.listfilename = $scope.main_model.listfilename.substring(0, $scope.main_model.listfilename.indexOf('@'));
        $scope.main_model.origfilename = file.substring(file.indexOf('@')).replace("@", "");
        var excel = $scope.main_model.listfilename;
        var dataValue = JSON.stringify({ "file": excel, "File_Name": $scope.main_model.origfilename, "ListNameID": 0 });
        if (!$scope.ListNameClearPreviousData) {
            $scope.ListNameClearPreviousData = 0;
        }
        $.ajax({
            type: 'POST',
            //url: '/workplace/SendFileToFTP?FolderPath=' + $("#user_FeedChannelID").val(),
            url: '/workplace/UploadProfileBankDataTemp?file=' + excel + '&File_Name=' + $scope.main_model.origfilename
                + '&ListNameID=' + $scope.NewListNameID + '&ClearPreviousData=' + $scope.ListNameClearPreviousData,
            data: {},
            contentType: false,
            cache: false,
            processData: false,
            beforeSend: function () {
            },
            error: function () {
                ShowToastPopup("Check your network, try again.");
            },
            success: function (response) {
                $("#crm_Update_ListMember_File").modal("close");
                $scope.main_model.listfilename = "";
                $scope.new_d_file_name = "";
                $scope.ShowLists(1, 10);
            }
        });
    }

    //$(document).on("click", ".editbank", function () {

    $scope.editbank = function (bankfeedchannelid, account_no) {
        var FeedChannelID = $scope.FeedChannelID;
        //var bankfeedchannelid = $(this).attr("bankfeedchannelid");
        //var account_no = $(this).attr("account_no");

        $('.BankName').attr("disabled", "disabled");
        $('.AccountNumber').attr("disabled", "disabled");

        $http.get("/workplace/Get_Applicant_Banks_Details?FeedChannelID=" + FeedChannelID + "&bankfeedchannelid=" + bankfeedchannelid + "&account_no=" + account_no + "").then(function mySuccess(response) {
            var data = $.parseJSON(response.data.ActionResult.result);
            var Applicant_Banks_Details = data.table[0];


            $(".ApplicantName").val(Applicant_Banks_Details.accountname);
            $(".AccountNumber").val(Applicant_Banks_Details.account_no);
            $(".ReAccountNumber").val(Applicant_Banks_Details.account_no);
            $(".BankName").val(Applicant_Banks_Details.pagename);
            $("#SearchBankName").attr("bankid", Applicant_Banks_Details.bankfeedchannelid);
            $("#SearchBankName").val(Applicant_Banks_Details.pagename);
            $(".selectedbankname").val(Applicant_Banks_Details.pagename);

            $("#SearchBankName").attr("PageTypeID", "3");
            $("#SearchBankName").attr("PageCategoryID", "87");


            var PageID = "1";
            var SearchString = "";


            BindBranchList("3", "87", PageID, Applicant_Banks_Details.bankfeedchannelid, SearchString, Applicant_Banks_Details.branch);

            setTimeout(function () {
                $scope.BranchName = Applicant_Banks_Details.branch;
                $("#WorkSalaryType").formSelect();

                $(".BankAccountTypeID").val(Applicant_Banks_Details.account_type);
                $(".BankAccountTypeID").siblings().find(".select-in-data").html($(".BankAccountTypeID option:selected").text());
                $("#BankPrimaryAccount").prop("checked", Applicant_Banks_Details.primaryaccount);
                $("#BankAccountStatus").val(Applicant_Banks_Details.status);
                $("#BankAccountStatus").siblings().find(".select-in-data").html(Applicant_Banks_Details.bankaccountstatus);

                $("#BankAccountOperatingInstructions").val(Applicant_Banks_Details.operatinginstructions);
                $("#BankAccountRouteCode").val(Applicant_Banks_Details.bankroutecode);
                $("#BankAccountSwitftCode").val(Applicant_Banks_Details.bankswiftcode);
                $("#BankAccountBranchCode").val(Applicant_Banks_Details.bankbranchcode);
                $(".BranchName").val(Applicant_Banks_Details.branch);
                //$(".BranchName").siblings().find(".select-in-data").html(Applicant_Banks_Details.branch);

            }, 500);

            //$(".BranchName").text(Applicant_Banks_Details.branch);



            IFSCList(Applicant_Banks_Details.bankfeedchannelid,"","3","87");
            setTimeout(function () {
                $(".Ifsccode").val(Applicant_Banks_Details.ifsc_code);
            }, 500);


            $('.finalSaveBankDetail').removeClass("disablestylebtn");
            $("#bankdetail_pay").modal("open");

        });



    };



    //$(document).on("click", ".Deletebank", function () {

    $scope.Deletebank = function (BankFeedChannelID, Account_No) {
        var FeedChannelID = $scope.FeedChannelID;
        //var BankFeedChannelID = $(this).attr("BankFeedChannelID");
        //var Account_No = $(this).attr("Account_No");
        var r = confirm("Do you want to remove this bank account?");
        if (r == true) {
        }

        else {
            return false;
        }

        $http.get("/workplace/Delete_Banks?FeedChannelID=" + FeedChannelID + "&BankFeedChannelID=" + BankFeedChannelID + "&Account_No=" + Account_No).then(function mySuccess(response) {
            M.toast({ html: "Bank Account Deleted" }, 1000);
            GetBankAccountList();
        });




    };



    function GetBankAccountList() {

        var FeedChannelID = $scope.FeedChannelID;
        $http.get("/workplace/GetBankAccountList?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.GetBankAccountList = $.parseJSON(response.data.ActionResult.result);

        });
    }

    
    //=======================================bankaccountlist end====================================



    //=======================================myupilist end====================================
    $scope.myupilist = function () {
        myupilist();
    };

    function myupilist() {
        var FeedChannelID = $scope.FeedChannelID;
        $http.get("/workplace/GetMyUPIList?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {

            var Data = $.parseJSON(response.data.ActionResult.result);

            $scope.GetMyUPIList = Data.table;
        });
        
        
    }

    $(document).on("change", "#FileaddUPIScanQRcode", function () {
        resizePhotos(this).then((response) => {
            var fileUpload = $("#FileaddUPIScanQRcode").get(0);
            var files = fileUpload.files;
            var name = files[0].name;
            $("#FileaddUPIScanQRcodeSrc").attr("src", URL.createObjectURL(files[0]));
        });
    });

    $scope.AddUPI = function () {
        

        var FeedChannelID = $scope.FeedChannelID;
        var UPIVirtualAddress = $("#UpiVirtualAddress").val();
        var UPIVABankFeedChannelID = $("#SearchBankName").attr("bankid");
        var LinkedMobileCountryCode = $("#UpiLinkedMobileCountryCode option:selected").val();
        var LinkedMobileNumber = $("#UpiLinkedMobileNo").val();
        
        var OperationInstructions = $("#UpiOperatinginstructions").val();
        var PrimaryAccount = $("#UpiPrimaryAccount:checked").length;
        var AccountStatusID = $("#Upi_BankStatus option:selected").val();
        var TransactionLimit = $("#UpiTransactionLimit").val();
        var DayLimit = $("#UpiDailyLimit").val();

        if (UPIVirtualAddress == "" || UPIVirtualAddress == undefined || UPIVirtualAddress == null) {
            M.toast({ html: "Please Enter UPIVirtualAddress" }, 1000);
            return false;
        }

        else if (UPIVABankFeedChannelID == "" || UPIVABankFeedChannelID == undefined || UPIVABankFeedChannelID == null) {
            M.toast({ html: "Please Select Bank" }, 1000);
            return false;
        }

        else if (LinkedMobileNumber == "" || LinkedMobileNumber == undefined || LinkedMobileNumber == null) {
            M.toast({ html: "Please Enter Linked Mobile Number" }, 1000);
            return false;
        }

        else if (AccountStatusID == "" || AccountStatusID == undefined || AccountStatusID == null || AccountStatusID == "0") {
            M.toast({ html: "Please Select Status" }, 1000);
            return false;
        }

        else {
            
            $("#addUPI").addClass("bottomloader");


            var ActionType = "Insert";
            var UPIIDScanQRcodePath = "";
            var qrcodeimagepath = $('#FileaddUPIScanQRcode').attr("filepath");
            if (qrcodeimagepath != "" && qrcodeimagepath != undefined && qrcodeimagepath != null) {
                UPIIDScanQRcodePath = qrcodeimagepath;
            }

            var fileUpload = $("#FileaddUPIScanQRcode").get(0);
            var files = fileUpload.files;
            //-----------------FileaddUPIScanQRcode--------------
            if (window.FormData !== undefined && files.length > 0) {

                //-----------------FileaddUPIScanQRcode--------------

                var name = files[0].name;
                var FolderPath = "Gallery/UPIID" + LinkedMobileNumber;
                var FileSize = "";


                // Create FormData object
                var fileData = new FormData();
                // Looping over all files and add it to FormData object
                for (var i = 0; i < files.length; i++) {
                    fileData.append(files[i].name, files[i]);
                    FileSize = files[i].size;
                }
                if (FileSize > 100000) {
                    $("#filedownload_progress").modal("open");
                }
                FileSize = formatBytes(FileSize, 2);
                $.ajax({
                    cache: false,
                    type: "POST",
                    url: "/workplace/SendFileToFTP?FolderPath=" + FolderPath + "&website_id=9&FileName=" + name,
                    data: fileData,
                    processData: false,
                    contentType: false,
                    async: false,
                    complete: function (response) {
                        response = JSON.parse(response.responseText);
                        $.each(response, function (i) {
                            UPIIDScanQRcodePath = response[i].FileUrl;
                            var ImageFileLength = response[i].ImageFileLength;
                            var FeedObjectTypeID = response[i].FeedObjectTypeID;


                        })
                    }
                })
            }

            ContactUPIaddresses(ActionType, FeedChannelID, UPIVirtualAddress, UPIVABankFeedChannelID, LinkedMobileCountryCode, LinkedMobileNumber, UPIIDScanQRcodePath, OperationInstructions
                , PrimaryAccount, Upi_BankStatus, AccountStatusID, TransactionLimit, DayLimit)

            
            setTimeout(function () {
                $("#addUPI").removeClass("bottomloader");
            }, 500);
        }

        
    };

    $scope.SetUPIListPrimaryAccount = function (UPIVABankFeedChannelID, UPIVirtualAddress) {
        var FeedChannelID = $scope.FeedChannelID;
        var ActionType ="Mark Primary";
        ContactUPIaddresses(ActionType, FeedChannelID, UPIVirtualAddress, UPIVABankFeedChannelID, "", "", "", "", "", "", "", "", "")
    };
    
    $scope.AddUPIPopUp = function () {
        $("#UpiVirtualAddress").val("");
        $("#UpiLinkedBank").val("");
        $("#SearchBankName").attr("bankid", "");
        $("#SearchBankName").val("");
        $("#UpiLinkedMobileNo").val("");
        $("#UpiOperatinginstructions").val("");
        $("#Upi_BankStatus option:selected").val("");
        $("#UpiTransactionLimit").val("");
        $("#UpiDailyLimit").val("");
        $("#FileaddUPIScanQRcode").val(null);
        $('#FileaddUPIScanQRcode').attr("filepath", "");
        $('#FileaddUPIScanQRcodeSrc').attr("src", "../workplace_resfile/images/icons/picture.png");
    }

    function ContactUPIaddresses(ActionType, FeedChannelID, UPIVirtualAddress, UPIVABankFeedChannelID, LinkedMobileCountryCode, LinkedMobileNumber, QRCodeImagePath, OperationInstructions
        , PrimaryAccount, Upi_BankStatus, AccountStatusID, TransactionLimit, DayLimit)
        {
        if (UPIVirtualAddress.indexOf("@") != -1) {

            $.ajax({
                url: "/workplace/ContactUPIaddressesProcedure",
                type: 'GET',
                data: {
                    ActionType: ActionType, FeedChannelID: FeedChannelID, UPIVirtualAddress: UPIVirtualAddress, UPIVABankFeedChannelID: UPIVABankFeedChannelID
                    , LinkedMobileCountryCode: LinkedMobileCountryCode
                    , LinkedMobileNumber: LinkedMobileNumber, QRCodeImagePath: QRCodeImagePath, OperationInstructions: OperationInstructions, PrimaryAccount: PrimaryAccount
                    , AccountStatusID: AccountStatusID, TransactionLimit: TransactionLimit, DayLimit: DayLimit
                },
                //data: { ContactID: ContactID, AutoID: AutoID, UPIID: UPIIDNumber, UPIVirtualAddress: UPIVirtualAddress, Status: status, flag: flag },
                async: false,
                success: function () {
                    if (ActionType == "Insert") {
                        M.toast({ html: "Upi Save" }, 1000);
                    }
                    else if (ActionType == "Mark Primary"){
                        M.toast({ html: "Mark Primary" }, 1000);
                    }
                    else {
                        M.toast({ html: "Upi Update" }, 1000);
                    }
                    
                    $("#addUPI").modal("close");
                    myupilist();
                    // window.location.href = "/web/Edit_User_Profile?ContactID=" + ContactID + "&WebsiteID=" + WebsiteID + "&PrevPage=" + PrevPage + "&PopType=EditProfilePopBank";
                }
            });
        }
        else {
            M.toast({ html: "Please enter Valid UPI Virtual Address" }, 1000);
            return false;
        }
    }

    $scope.editUPIID = function (upivabankfeedchannelid, upivirtualaddress) {
        var FeedChannelID = $scope.FeedChannelID;
        $http.get("/workplace/GetMyUPIList?FeedChannelID=" + FeedChannelID + "&UPIVABankFeedChannelID=" + upivabankfeedchannelid + "&UPIVirtualAddress=" + upivirtualaddress).then(function mySuccess(response) {

            var Result = $.parseJSON(response.data.ActionResult.result);
            var Data = Result.table[0];
            $("#UpiVirtualAddress").val(Data.upivirtualaddress);
            $("#SearchBankName").attr("bankid", Data.upivabankfeedchannelid);
            $("#UpiLinkedBank").val(Data.issuingbanktitle);
            
            $("#UpiLinkedMobileCountryCode optyion:selected").val(Data.linkedmobilecountrycode);
            $("#UpiLinkedMobileNo").val(Data.linkedmobilenumber);
            var QRCodeImagePath = "";
            var primaryaccount=Data.primaryaccount;
            if (primaryaccount == null || primaryaccount == "1") {
                $("#UpiPrimaryAccount").prop('checked', 'checked');
            }
            else {
                $("#UpiPrimaryAccount").prop('checked', false);
            }
            $("#UpiOperatinginstructions").val(Data.operatinginstructions);
            
            $("#Upi_BankStatus").val(Data.accountstatusid);
            var Upi_BankStatus = $("#Upi_BankStatus option:selected").text();
            $("#Upi_BankStatus").siblings().find(".select-in-data").html(Upi_BankStatus);
            
            $("#UpiTransactionLimit").val(Data.transactionlimit);
            $("#UpiDailyLimit").val(Data.daylimit);

            $('#FileaddUPIScanQRcode').attr("filepath", Data.qrcodeimagepath);
            
            
        });
        //AutoID = $(this).attr("UPIID");
        //var UPIVirtualAddress = 0;
        //var Status = 0;
        //$.ajax({
        //    url: "https://gold.novabills.com/Dashboard/GETBHIMUPIAccounts",
        //    type: 'GET',
        //    data: { UPIID: AutoID },
        //    async: false,
        //    success: function (response) {
        //        UPIID = response[0].UPIID;
        //        UPIVirtualAddress = response[0].UPIVirtualAddress;
        //        Status = response[0].Status;
        //        AutoID = response[0].AutoID;
        //    }
        //});
        //$("#UPIIDNumber").val(UPIID);
        //$("#UPIVirtualAddress").val(UPIVirtualAddress);
        //$("#status").find("option[value='" + Status + "']").attr("selected", "selected");
        //flag = 'UPDATE';

        //UPIVirtualAddress
        //$("#bhimupiadd").modal("show");
    };

    $scope.DelUPIID = function (upivabankfeedchannelid, upivirtualaddress) {
        var FeedChannelID = $scope.FeedChannelID;

        $http.get("/workplace/DeleteUPIAccount?FeedChannelID=" + FeedChannelID + "&upivabankfeedchannelid=" + upivabankfeedchannelid + "&upivirtualaddress=" + upivirtualaddress).then(function mySuccess(response) {
            M.toast({ html: "UPI Delete" }, 1000);
            myupilist();
        });
    };

    
    //=======================================myupilist end====================================



    //=======================================mywalletlist start====================================
    $scope.mywalletlist = function () {
        mywalletlist();

    };
    function mywalletlist() {
        var FeedChannelID = $scope.FeedChannelID;
        $http.get("/workplace/MyWalletlist?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.MyWalletlist = $.parseJSON(response.data.ActionResult.result);

        });
         
    }

    $scope.AddWalletPopUp = function () {
$("#WalletACNumber").val("");
        $("#WalletMobileNumber").val("");
        $('#WalletTransactionLimit').val("");
        $('#WalletDailyLimit').val("");
        $('#WalletOperatinginstructions').val("");
        $('#WalletBankAccountStatus').val("");
        $("#FileWalletScanQRcode").val(null);
        $('#FileWalletScanQRcode').attr("filepath", "");
        $('#FileWalletScanQRcodeSrc').attr("src", "../workplace_resfile/images/icons/picture.png");
    };

    $scope.SetPrimaryWalletAccount = function (WalletNetWorkID, WalletAccountNumber) {
        var FeedChannelID = $scope.FeedChannelID;
        $http.get("/workplace/SetPrimaryWalletAccount?FeedChannelID=" + FeedChannelID + "&WalletNetworkID=" + WalletNetWorkID + "&WalletAccountNumber=" + WalletAccountNumber).then(function mySuccess(response) {
            M.toast({ html: "Wallet Mark Primary" }, 1000);
        });
    };

    

    $(document).on("change", "#FileWalletScanQRcode", function () {
        resizePhotos(this).then((response) => {
            var fileUpload = $("#FileWalletScanQRcode").get(0);
            var files = fileUpload.files;
            var name = files[0].name;
            $("#FileWalletScanQRcodeSrc").attr("src", URL.createObjectURL(files[0]));
        });
    });
    var WalletID = 0;

    $scope.AddWallet = function () {
        
        if (WalletID == "" || WalletID == null || WalletID == undefined) {
            WalletID = 0;
        }
        var ActionType = "insert";
        var FeedChannelID = $scope.FeedChannelID;

        var WalletNetWorkID = $('.networktype:checked').val();
        var WalletACNumber = $("#WalletACNumber").val();
        var WalletMobileNumber = $("#WalletMobileNumber").val();
        var WalletPrimaryAccount = $('#WalletPrimaryAccount:checked').length;
        var WalletTransactionLimit = $('#WalletTransactionLimit').val();
        var WalletDailyLimit = $('#WalletDailyLimit').val();
        var WalletOperatinginstructions = $('#WalletOperatinginstructions').val();
        var LinkedMobileCountryCode = $("#LinkedMobileCountryCode option:selected").text();
        var WalletBankAccountStatus = $('#WalletBankAccountStatus').val();

        if (WalletNetWorkID == "" || WalletNetWorkID == undefined || WalletNetWorkID == null) {
            alert("please select wallet type");
            return false;
        }
        if (WalletMobileNumber == "" || WalletMobileNumber == undefined || WalletMobileNumber == null) {
            alert("Please Enter Wallet Mobile Number ");
            return false;
        }

        if (WalletBankAccountStatus == "" || WalletBankAccountStatus == undefined || WalletBankAccountStatus == null || WalletBankAccountStatus == "0") {
            alert("Please Select Wallet BankAccount Status ");
            return false;
        }


        $("#addwallet").addClass("bottomloader");

        var status = $("#status option:selected").val();
        var WalletScanQRcodePath = "";
        var qrcodeimagepath = $('#FileWalletScanQRcode').attr("filepath");
        if (qrcodeimagepath != "" && qrcodeimagepath != undefined && qrcodeimagepath != null) {
            WalletScanQRcodePath = qrcodeimagepath;
        }
        //-----------------WalletScanQRcodePath--------------

        var fileUpload = $("#FileWalletScanQRcode").get(0);
        var files = fileUpload.files;

        if (window.FormData !== undefined && files.length > 0) {

            
            var name = files[0].name;
            var FolderPath = "Gallery/Wallet" + WalletACNumber;
            var FileSize = "";
            

            // Create FormData object
            var fileData = new FormData();
            // Looping over all files and add it to FormData object
            for (var i = 0; i < files.length; i++) {
                fileData.append(files[i].name, files[i]);
                FileSize = files[i].size;
            }
            if (FileSize > 100000) {
                $("#filedownload_progress").modal("open");
            }
            FileSize = formatBytes(FileSize, 2);
            $.ajax({
                cache: false,
                type: "POST",
                url: "/workplace/SendFileToFTP?FolderPath=" + FolderPath + "&website_id=9&FileName=" + name,
                data: fileData,
                processData: false,
                contentType: false,
                async: false,
                complete: function (response) {
                    response = JSON.parse(response.responseText);
                    $.each(response, function (i) {
                        WalletScanQRcodePath = response[i].FileUrl;
                        var ImageFileLength = response[i].ImageFileLength;
                        var FeedObjectTypeID = response[i].FeedObjectTypeID;

                        

                    })
                }
            })

        }
        //-----------------WalletScanQRcodePath--------------

        InsertContactWalletAC(ActionType, FeedChannelID, WalletACNumber, WalletNetWorkID, LinkedMobileCountryCode,
            WalletMobileNumber, WalletScanQRcodePath, WalletPrimaryAccount, WalletDailyLimit, WalletTransactionLimit, WalletOperatinginstructions
            , WalletBankAccountStatus);

        setTimeout(function () {
            $("#addwallet").removeClass("bottomloader");
        }, 500);
    };

    

    $scope.editwallitAccount = function (WalletNetWorkID, WalletAccountNumber) {
        var FeedChannelID = $scope.FeedChannelID;

        $http.get("/workplace/GetApplicantWallitACcount?FeedChannelID=" + FeedChannelID + "&WalletNetworkID=" + WalletNetWorkID + "&WalletAccountNumber=" + WalletAccountNumber).then(function mySuccess(response) {
            $scope.MyWalletACcount = $.parseJSON(response.data.ActionResult.result[0]);

            $('input:radio[class=networktype][value=' + $scope.MyWalletACcount[0].walletnetworkid + ']').prop('checked', true);
            $("#WalletMobileNumber").val($scope.MyWalletACcount[0].linkedmobilenumber);
            $("#WalletACNumber").val($scope.MyWalletACcount[0].walletaccountnumber);
            $('#WalletPrimaryAccount').prop("checked", $scope.MyWalletACcount[0].primaryaccount);
            $('#WalletTransactionLimit').val($scope.MyWalletACcount[0].transactionlimit);
            $('#WalletDailyLimit').val($scope.MyWalletACcount[0].daylimit);
            $('#WalletOperatinginstructions').val($scope.MyWalletACcount[0].operatinginstructions);
            //$("#LinkedMobileCountryCode option:selected").text($scope.MyWalletACcount[0].linkedmobilecountrycode);

            $("#LinkedMobileCountryCode option:contains(" + $scope.MyWalletACcount[0].linkedmobilecountrycode+")").attr('selected', 'selected');
            $("#LinkedMobileCountryCode").formSelect();
            $('#WalletBankAccountStatus').val($scope.MyWalletACcount[0].accountstatusid);
            $("#ExecutiveCompanyAddressID").formSelect();

            $('#FileWalletScanQRcode').attr("filepath", $scope.MyWalletACcount[0].qrcodeimagepath);
        });

    };
    
    function InsertContactWalletAC(ActionType, FeedChannelID, WalletACNumber, WalletNetWorkID, LinkedMobileCountryCode,
        WalletMobileNumber, WalletScanQRcodePath, WalletPrimaryAccount, WalletDailyLimit, WalletTransactionLimit, WalletOperatinginstructions, WalletBankAccountStatus) {
        $.ajax({
            url: "/workplace/InsertContactWalletAC",
            type: 'GET',
            data: {
                ActionType: ActionType, FeedChannelID: FeedChannelID, WalletAccountNumber: WalletACNumber, WalletNetworkID: WalletNetWorkID
                , LinkedMobileCountryCode: LinkedMobileCountryCode, LinkedMobileNumber: WalletMobileNumber, QRCodeImagePath: WalletScanQRcodePath
                , PrimaryAccount: WalletPrimaryAccount, WalletDailyLimit: WalletDailyLimit, WalletTransactionLimit: WalletTransactionLimit
                , WalletOperatinginstructions: WalletOperatinginstructions, WalletBankAccountStatus: WalletBankAccountStatus
            },
            async: false,
            success: function () {
                M.toast({ html: "Wallet Save" }, 1000);
                $("#addwallet").modal("close");
                mywalletlist();
                //  window.location.reload();
                // window.location.href = "/web/Edit_User_Profile?ContactID=" + ContactID + "&WebsiteID=" + WebsiteID + "&PrevPage=" + PrevPage + "&PopType=EditProfilePopBank";

            }
        });
    }


    $scope.DeleteWallitAccount = function (WalletNetWorkID, WalletAccountNumber) {
        var FeedChannelID = $scope.FeedChannelID;
        $http.get("/workplace/DeleteWalletAccount?FeedChannelID=" + FeedChannelID + "&WalletNetworkID=" + WalletNetWorkID + "&WalletAccountNumber=" + WalletAccountNumber).then(function mySuccess(response) {
            M.toast({ html: "Wallet Deleted" }, 1000);
            mywalletlist();
        });

        
    };


    

    //=======================================mywalletlist end====================================


   //=======================================mysavedcards start====================================
    $scope.mysavedcards= function () {
        mysavedcards()
    };
    function mysavedcards() {
        var FeedChannelID = $scope.FeedChannelID;
        $http.get("/workplace/GetMySavedCardlist?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.MySavedCards = $.parseJSON(response.data.ActionResult.result).table;

        });
        

        

    }

    $scope.AddNewCardsPopUp = function () {
        $("#CustomerCardNumber").val("");
        $("#CardHolderName").val("");
        $("#Card_CVV").val("");
        $("#Card_LinkedAccountNo").val("");
        $("#SearchBankName").attr("bankid", "");
        $("#Card_Operatinginstructions").val("");
        $("#Card_TransactionLimit").val("");
        $("#Card_DailyLimit").val("");
        $("#Card_MonthlyLimit").val("");
    }

    $scope.delete_card = function (CardNetworkcardTypeID, CardNumber) {
    var r = confirm("Do you want to delete the card? ");
    if (r == true) {

    } else {
        return false;
        }
        var FeedChannelID = $scope.FeedChannelID;
        $http.get("/workplace/DeleteMySavedCardlist?FeedChannelID=" + FeedChannelID + "&CardNetworkcardTypeID=" + CardNetworkcardTypeID + "&CardNumber=" + CardNumber).then(function mySuccess(response) {
            M.toast({ html: "Card Deleted" }, 1000);
            $(this).off('click');
            mysavedcards();
    });
    


};

    $scope.Save_Card = function () {
        
    var card_type = "1";
    var ActionType = "Insert";
    var FeedChannelID = $scope.FeedChannelID;
    var CardContactFeedChannelID = "";
    var cardnumber = $("#CustomerCardNumber").val();
    var nickname = $("#CardHolderName").val();
    var select_year = $("#CardSelectedYear option:selected").val();
    var card_month = $("#CardSelectedMonth option:selected").val();
    var Card_CVV = $("#Card_CVV").val();
    var IssuingBankFeedChannelID = $("#SearchBankName").attr("bankid");
    var OperationInstructions = $("#Card_Operatinginstructions").val();
    var PrimaryAccount = $("#Card_PrimaryAccount:checked").length;
    var AccountStatusID = $("#Card_BankStatus option:selected").val();
    var Currency = "INR";
    var AutoLimitAmount = $("#Card_TransactionLimit").val();
    var DayLimit = $("#Card_DailyLimit").val();
    var MonthLimit = $("#Card_MonthlyLimit").val();
    var customerpaymentMode = "";
    var customerchannelCode = "";
    
    var customerissuingBank = "0";
    var customerissuingBankCode = "0";
    var customerpaymentMode = "0";
    var customerchannelName = "0";
    var customerchannelCode = "0";
    var customercnMin = "0";
    var customercnMax = "0";
    var customercvvR = "0";
    var customercvvL = "0";
    var customerexpR = "0";
    var customerisActive = "0";
    var customerisIndian = "0";
    var customerauthModes = "0";
    if (nickname == "" || nickname == undefined || nickname == null) {
        M.toast({ html: "Please Enter Your Name" }, 1000);
        //alert("Please Enter Your Name");
        return false;
    }
    else if (cardnumber == "" || cardnumber == undefined || cardnumber == null || cardnumber.length != 16) {
        M.toast({ html: "Please Enter Valid  Card Number" }, 1000);
        //alert("Please Enter Valid  Card Number");
        $("#CustomerCardNumber").val("");
        return false;
    }
    else if (select_year == "" || select_year == undefined || select_year == null || select_year == 0) {
        M.toast({ html: "Please Enter Expiry Year" }, 1000);
        //alert("Please Enter Expiry Year ");
        return false;
    }
    else if (card_month == "" || card_month == undefined || card_month == null || card_month == 0) {
        M.toast({ html: "Please Enter Expiry Month" }, 1000);
        return false;
    }

    else if (AccountStatusID == "" || AccountStatusID == undefined || AccountStatusID == null || AccountStatusID == 0) {
        M.toast({ html: "Please Select Status " }, 1000);
        return false;
    }
    var CustomerID = "";
    
        $("#addnewcards").addClass("bottomloader");
    $.ajax({
        url: "https://gold.novabills.com/Dashboard/ValidateCustomerCard",
        type: 'GET',
        data: { SixDigitCard: cardnumber },
        async: false,
        success: function (response) {
            customerissuingBank = response.issuingBank;
            customerissuingBankCode = response.issuingBankCode;
            customerpaymentMode = response.paymentMode;
            customerchannelName = response.channelName;
            customerchannelCode = response.channelCode;
            customercnMin = response.cnMin;
            customercnMax = response.cnMax;
            customercvvR = response.cvvR;
            customercvvL = response.cvvL;
            customerexpR = "";
            customerisActive = response.isActive;
            customerisIndian = response.isIndian;
            customerauthModes = "otp";
        }
    });
    $.ajax({
        url: "/workplace/Save_Applicant_Cards",
        type: 'POST',
        data: {

            ActionType: ActionType, FeedChannelID: FeedChannelID, CardContactFeedChannelID: CardContactFeedChannelID, CardNumber: cardnumber, NameonCard: nickname
            , ExpireMonth: card_month, ExpireYear: select_year, cvv: Card_CVV, IssuingBankFeedChannelID: IssuingBankFeedChannelID
            , OperationInstructions: OperationInstructions, PrimaryAccount: PrimaryAccount, AccountStatusID: AccountStatusID, Currency: Currency, AutoLimitAmount: AutoLimitAmount
            , DayLimit: DayLimit, MonthLimit: MonthLimit, customerpaymentMode: customerpaymentMode, customerchannelCode: customerchannelCode

            
        },
        async: false,
        success: function (response) {
            M.toast({ html: "Card Add Successfully" }, 1000);
            //alert("Card Add Successfully");
            $("#addnewcards").modal("close");
            mysavedcards();
            // window.location.href = "/web/Edit_User_Profile?ContactID=" + ContactID + "&WebsiteID=" + WebsiteID + "&PrevPage=" + PrevPage;

        }
    });
        setTimeout(function () {
            $("#addnewcards").removeClass("bottomloader");
        }, 500);
};

$scope.SaveCustomerCard= function () {
    var card_type = "1";

    var nickname = $(".cardselected .NameOfCardHolder").val();
    var cardnumber = $(".cardselected .CardNumber").val();
    var select_year = $(".cardselected .ExpiryYear option:selected").val();
    var card_month = $(".cardselected .ExpiryMonth option:selected").val();
    
    if (nickname == "" || nickname == undefined || nickname == null) {
        alert("Please Enter Your Name");
        return false;
    }
    else if (cardnumber == "" || cardnumber == undefined || cardnumber == null || cardnumber.length != 16) {
        alert("Please Enter Valid  Card Number");
        $("#CustomerCardNumber").val("");
        return false;
    }
    else if (select_year == "" || select_year == undefined || select_year == null || select_year == 0) {
        alert("Please Enter Expiry Year ");
        return false;
    }
    else if (card_month == "" || card_month == undefined || card_month == null || card_month == 0) {
        alert("Please Enter Expiry Month ");
        return false;
    }
    $.ajax({
        url: "/workplace/Update_Applicat_Card",
        type: 'POST',
        data: { ContactCardsID: ContactCardsID, cardnumber: cardnumber, nickname: nickname, select_year: select_year, card_month: card_month, card_type: card_type },
        async: false,
        success: function (response) {
            alert("Card Updated");
            mysavedcards();
            //window.location.href = "/web/Edit_User_Profile?ContactID=" + ContactID + "&WebsiteID=" + WebsiteID + "&PrevPage=" + PrevPage + "&PopType=EditProfilePopBank";
        }
    });
};
    //=======================================mysavedcards end====================================

    function formatBytes(bytes, decimals) {
        if (bytes === 0) return '0 Bytes';

        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];

        const i = Math.floor(Math.log(bytes) / Math.log(k));

        return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
    }

    //var res = 0;
        //$.ajax({
        //    type: "GET",
        //    url: "/workplace/_Walletlist",
        //    data: { ContactID: ContactID },
        //    async: false,
        //    success: function (response) {

        //        $("#mywalletlist").html(" ");
        //        $("#mywalletlist").append(response);
        //    }
        //})
        //$("#mywalletlist").modal("open");

    //WalletID = $(this).attr("WalletID");
    //$.ajax({
    //    url: "/workplace/DeleteWalletAccount",
    //    type: 'GET',
    //    data: { WalletID: WalletID, WalletNetworkID: 0, WalletAccountNo: 0, LinkedMobileNo: 0, Status: 0, Primary: 0, type: 'Delete' },
    //    async: false,
    //    success: function () {

    //        alert("Wallet Deleted");
    //        mywalletlist();
    //        //  window.location.href = "/web/Edit_User_Profile?ContactID=" + ContactID + "&WebsiteID=" + WebsiteID + "&PrevPage=" + PrevPage + "&PopType=EditProfilePopBank";

    //    }
    //});

//$(document).on("click", ".delete_card", function () {
//    var r = confirm("Do you want to delete the card? ");
//    if (r == true) {

//    } else {
//        return false;
//    }
//    var ContactCardsID = $(this).attr("ContactCardsID");
//    var month = "";
//    var year = "";
//    $.ajax({
//        url: "/workplace/Delete_Card",
//        type: 'get',
//        data: { ContactCardsID: ContactCardsID },
//        async: false,
//        success: function (response) {
//            alert("Card Deleted");
//            $(this).off('click');
//            mysavedcards();

//        }
//    });


//});

    $(".ReAccountNumber").change(function () {
        var ReAccountNumber = $(".ReAccountNumber").val();
        var AccountNumber = $(".AccountNumber").val();
        if (AccountNumber == "" || AccountNumber == undefined || AccountNumber == null) {
            M.toast({ html: "Enter Account Number" }, 1000);
            //alert("Enter Account Number");
            return false;
        }
        else if (ReAccountNumber == "" || ReAccountNumber == undefined || ReAccountNumber == null) {
            M.toast({ html: "Enter ReAccount Number" }, 1000);
            //alert("Enter ReAccount Number ");
            return false;
        }
        else if (AccountNumber != ReAccountNumber) {
            $(".ReAccountNumber").closest(".matlikeinput").addClass("error");
            $(".AccountNumber").closest(".matlikeinput").addClass("error");
        }
        else {
            $(".ReAccountNumber").closest(".matlikeinput").removeClass("error");
            $(".AccountNumber").closest(".matlikeinput").removeClass("error");

        }

    });

    //$(".validateBlank").change(function () {
    //    var ReAccountNumber = $(".ReAccountNumber").val();
    //    var AccountNumber = $(".AccountNumber").val();
    //    var Ifsccode = $(".Ifsccode").val();
    //    var BankName = $(".BankName").val();
    //    var BranchName = $(".BranchName").val();
    //    var ApplicantName = $(".ApplicantName").val();
    //    var BankAccountTypeID = $(".BankAccountTypeID option:selected").val();
    //    if (AccountNumber == "" || AccountNumber == undefined || AccountNumber == null) {
    //        $(".finalSave").addClass("disablestylebtn");
    //    }
    //    else if (ReAccountNumber == "" || ReAccountNumber == undefined || ReAccountNumber == null) {
    //        $(".finalSave").addClass("disablestylebtn");
    //    }
    //    else if (Ifsccode == "" || Ifsccode == undefined || ReAccountNumber == null) {

    //        $(".finalSave").addClass("disablestylebtn");

    //    }

    //    else if (ApplicantName == "" || ApplicantName == undefined || ApplicantName == null) {

    //        $(".finalSave").addClass("disablestylebtn");

    //    }
    //    else if (BankAccountTypeID == "" || BankAccountTypeID == undefined || BankAccountTypeID == null) {

    //        $(".finalSave").addClass("disablestylebtn");

    //    }
    //    else {

    //        $(".finalSave").removeClass("disablestylebtn");
    //    }

    //});



    //});

    //editwallitAccount
    //var WalletMobileNumber = 0;
    //var status = 0;
    //$.ajax({
    //    url: "/workplace/GetApplicantWallitACcount",
    //    type: 'GET',
    //    data: { FeedChannelID: FeedChannelID, WalletNetWorkID: WalletNetWorkID, WalletAccountNumber: WalletAccountNumber },
    //    async: false,
    //    success: function (response) {
    //        //WalletNetWorkID = response[0].WalletNetworkID;
    //        //WalletACNumber = response[0].WalletAccountNo;
    //        WalletMobileNumber = response[0].LinkedMobileNo;
    //        status = response[0].Status;;
    //    }
    //});

    $(document).on("keyup", ".Ifsccode", function () {
        var count = 0;
        var Ifsccode = $(".Ifsccode").val();
        if (Ifsccode == "" || Ifsccode == undefined || Ifsccode == null) {
            M.toast({ html: "Enter IFSC Code" }, 1000);
            //alert("Enter IFSC Code")
            $(".Ifsccode").addClass("error");
            return false;
        }
        else if ($(".Ifsccode").val().length > 11) {
            $(".Ifsccode").closest(".matlikeinput").addClass("error");
            $(".BankName").val(" ");
            $(".BranchName ").val(" ");
        }
        else if ($(".Ifsccode").val().length == 11) {
            $.ajax({
                //url: "/workplace/GetBankDetailsForIfsc",
                //type: 'Get',
                //data: { IFSC: Ifsccode },

                url: "/workplace/Get_All_Banks_IFSC_Code",
                type: 'Get',
                data: { BankId: Ifsccode, type: "" },
                async: false,
                success: function (response) {
                    if (response.length > 0) {
                        count = 1;
                        $(".BankName").val("");
                        $(".BranchName").val("");
                        $(".BankName").val(response[0].BANK);
                        $(".BankName").attr("BankID", response[0].BankID)
                        $(".BranchName").val(response[0].BRANCH);
                        $(".validateifsccode").html(response[0].IFSC);
                        $("#BranchNameshow").removeClass("hidden");
                        $("#banknameshow").removeClass("hidden");
                    }
                    else {
                        count = 0;
                    }
                }
            });
            if (count == 0) {

                $(".Ifsccode").closest(".matlikeinput").addClass("error");
            }
            else {
                $(".Ifsccode").closest(".matlikeinput").removeClass("error");

            }
        }
    });
    $(document).on("click", ".clickforcreditterms", function () {
        if ($('#conditionchecked').prop('checked')) {
            $.ajax({
                url: "https://gold.novabills.com/Dashboard/UpdateCustomerSettings",
                type: 'POST',
                data: {},
                async: false,
                success: function (response) {
                    window.location.href = "/Main/AddFundFromHome";
                }
            });
        }
        else {
            M.toast({ html: "Please Checked Terms and Conditions" }, 1000);
            //alert("Please Checked Terms and Conditions");
        }
    });
    $(document).on("click", ".DefualtBanks", function () {
        var DefaultPaymentBankID = $(this).attr("BankID");

        $.ajax({
            url: "https://gold.novabills.com/Dashboard/UpdateCustomerPreferenceDefaultBank",
            type: 'POST',
            data: { DefaultPaymentBankID: DefaultPaymentBankID },
            async: false,
            success: function (response) {
            }
        });

        var ButtonType = "";
        if ($('#addfund').prop('checked')) {
            ButtonType = "addfund";
        }
        else if ($('#refund').prop('checked')) {

            ButtonType = "refund";
        }
        window.location.href = "/Main/AddFundFromHome?SelectionType=BankforNetBanking&ButtonType=" + ButtonType + "";

    });

    var Card_id = 0;
    var Payment_Type = "Card";
    var Card_HolderName = "";
    var Card_Number = "";
    var Card_ExpiredMonth = "";
    var Card_ExpiredYear = "";
    var REfundID = 0;
    $(document).on("click", ".clickforcard", function () {
        REfundID = $(this).attr("autoid");
    });
    $(document).on("click", ".clickforcard", function () {
        var ContactCardsID = $(this).attr("ContactCardsID");
        rowid = ContactCardsID;
        $.ajax({
            url: "https://gold.novabills.com/Dashboard/Get_Applicant_Card_Details_By_Card_ID",
            type: 'get',
            data: { ContactCardsID: ContactCardsID },
            async: false,
            success: function (response) {
                Payment_Type = "Save_Card";
                Card_HolderName = response[0].NameonCard;
                Card_Number = response[0].CardNumber;
                Card_ExpiredMonth = response[0].ExpireMonth;
                Card_ExpiredYear = response[0].ExpireYear;
            }
        });
    });
    //$(document).on("click", ".clickforbanks", function () {
    //    var DefaultBankID = $(this).attr("rowid");

    
    //    //   $.ajax({
    //    //   url:"/workplace/UpdateCustomerPrefences",
    //    //   type: 'get',
    //    //   data: { CustomerID:ContactID,DefaultBankID:DefaultBankID},
    //    //   async: false,
    //    //   success: function (response)
    //    //{
    //    //       window.location.href = "/web/Edit_User_Profile?ContactID=" + ContactID + "&WebsiteID=" + WebsiteID + "&PrevPage=" + PrevPage + "&EditProfilePopBank=yes";
    //    //}
    //    //});
    //});

    //$(document).on("click", ".clickforUpi", function () {
    //    var UPIID = $(this).attr("UPIID");

    
    //    //$.ajax({
    //    //    url: "/web/UpdateCustomerPrefences",
    //    //    type: 'get',
    //    //    data: { CustomerID: ContactID,UPIID:UPIID},
    //    //    async: false,
    //    //    success: function (response) {
    //    //        window.location.href = "/web/Edit_User_Profile?ContactID=" + ContactID + "&WebsiteID=" + WebsiteID + "&PrevPage=" + PrevPage + "&EditProfilePopBank=yes";
    //    //    }
    //    //});
    //});
    //$(document).on("click", ".clickForDefaultWallet", function () {
    
    //    //$.ajax({
    //    //    url: "/web/UpdateCustomerPrefences",
    //    //    type: 'get',
    //    //    data: { CustomerID: ContactID, DefaultWalletID: DefaultWalletID },
    //    //    async: false,
    //    //    success: function (response) {
    //    //        window.location.href = "/web/Edit_User_Profile?ContactID=" + ContactID + "&WebsiteID=" + WebsiteID + "&PrevPage=" + PrevPage + "&EditProfilePopBank=yes";
    //    //    }
    //    //});
    //});


    var ContactCardsID = 0;
    $scope.UpdateCustomerCard= function () {
        ContactCardsID = $(this).attr("ContactCardsID");
    };
    var CVVlen = 0;
    var Card_Networks = 0;
    var Card_Type = 0;
    var CardNumerMax = 0;
    var CardNumberMin = 0;
    $(document).on("keyup", ".CardValidation", function () {
        var cardnumber = $("#CustomerCardNumber").val();
        if (cardnumber.length == 6) {
            $.ajax({
                url: "https://gold.novabills.com/Dashboard/ValidateCustomerCard",
                type: 'GET',
                data: { SixDigitCard: cardnumber },
                async: false,
                success: function (response) {
                    if (response.ResultStatus == "S") {
                        CVVlen = response.cvvL;
                        Card_Networks = response.paymentMode;
                        Card_Type = response.channelCode;
                        CardNumerMax = response.cnMax
                        CardNumberMin = response.cnMin
                        CardNumerMax = parseInt(CardNumerMax);
                        CardNumberMin = parseInt(CardNumberMin);
                        if (response.CardNumerMax > 0 || CardNumberMin > 0) {
                            if (CVVlen > 0) {
                                $(".cardnumberinput ").removeClass("validate");
                                $(".validmsg ").html(" ");
                                $(".validmsg ").hide();


                                if (Card_Type == "VISA") {
                                    $("#visacard").removeClass("hidden");
                                    $("#mastercard").addClass("hidden");
                                    $("#rupaycard").addClass("hidden");


                                }
                                else if (Card_Type == "RUPAY") {
                                    $("#rupaycard").removeClass("hidden");
                                    $("#visacard").addClass("hidden");
                                    $("#mastercard").addClass("hidden");

                                } else if (Card_Type == "MASTER") {
                                    $("#mastercard").removeClass("hidden");
                                    $("#visacard").addClass("hidden");
                                    $("#rupaycard").addClass("hidden");

                                }

                            }

                            else {
                                $("#CustomerCardNumber").val("");
                                $(".cardnumberinput ").addClass("validate");
                                $(".validmsg ").html("Enter Valid Card Number");
                                $(".validmsg ").show();


                            }



                        }
                    }
                    else {

                        $("#CustomerCardNumber").val("");
                        $(".cardnumberinput ").addClass("validate");
                        $(".validmsg ").html("Enter Valid Card Number");
                        $(".validmsg ").show();

                    }
                }
            })


        }
        if (cardnumber == "" || cardnumber == undefined || cardnumber == null) {
            $("#mastercard").removeClass("hidden");
            $("#visacard").removeClass("hidden");
            $("#rupaycard").removeClass("hidden");

        }

    });
    $(document).ready(function () {
        $(".CardValidation").change(function () {
            var cardnumber = $("#CustomerCardNumber").val().length;

            if (cardnumber == "" || cardnumber == undefined || cardnumber == null) {
                $(".cardnumberinput ").addClass("validate");
                $("#CustomerCardNumber").val("");

            }
            else if (cardnumber <= CardNumerMax && cardnumber < CardNumberMin) {
                $("#CustomerCardNumber").val("");
                $(".cardnumberinput ").addClass("validate");
            }
            else {
                $(".cardnumberinput ").removeClass("validate");
            }
        });
    });



    

    //        $(document).on("click", ".Save_Card", function () {
    //            var card_type = "1";
    //    var cardnumber = $("#CustomerCardNumber").val();
    //    var nickname = $("#CardHolderName").val();
    //    var select_year = $("#CardSelectedYear option:selected").val();
    //    var card_month = $("#CardSelectedMonth option:selected").val();
    //    var customerissuingBank = "0";
    //    var customerissuingBankCode = "0";
    //    var customerpaymentMode = "0";
    //    var customerchannelName = "0";
    //    var customerchannelCode = "0";
    //    var customercnMin = "0";
    //    var customercnMax = "0";
    //    var customercvvR = "0";
    //    var customercvvL = "0";
    //    var customerexpR = "0";
    //    var customerisActive = "0";
    //    var customerisIndian = "0";
    //    var customerauthModes = "0";
    //if (nickname == "" || nickname == undefined || nickname == null) {
    //        alert("Please Enter Your Name");
    //    return false;
    //}
    //else if (cardnumber == "" || cardnumber == undefined || cardnumber == null || cardnumber.length != 16) {
    //        alert("Please Enter Valid  Card Number");
    //    $("#CustomerCardNumber").val("");
    //    return false;
    //}
    //else if (select_year == "" || select_year == undefined || select_year == null || select_year == 0) {
    //        alert("Please Enter Expiry Year ");
    //    return false;
    //}
    //else if (card_month == "" || card_month == undefined || card_month == null || card_month == 0) {
    //        alert("Please Enter Expiry Month ");
    //    return false;
    //}
    

    //       $.ajax({
    //           url: "https://gold.novabills.com/Dashboard/ValidateCustomerCard",
    //        type: 'GET',
    //       data: {SixDigitCard: cardnumber },
    //        async: false,
    //    success: function (response)
    //    {
    //        customerissuingBank = response.issuingBank;
    //        customerissuingBankCode = response.issuingBankCode;
    //        customerpaymentMode = response.paymentMode;
    //        customerchannelName = response.channelName;
    //        customerchannelCode = response.channelCode;
    //        customercnMin = response.cnMin;
    //        customercnMax = response.cnMax;
    //        customercvvR = response.cvvR;
    //        customercvvL = response.cvvL;
    //        customerexpR = "";
    //        customerisActive = response.isActive;
    //        customerisIndian = response.isIndian;
    //        customerauthModes = "otp";
    //    }
    //    });
    //    $.ajax({
    //        url: "/workplace/Save_Applicant_Cards",
    //    type: 'POST',
    //        data: {
    //            CustomerID:CustomerID,
    //            customerissuingBank : customerissuingBank,
    //            customerissuingBankCode: customerissuingBankCode ,
    //            customerpaymentMode : customerpaymentMode,
    //            customerchannelName : customerchannelName,
    //            customerchannelCode: customerchannelCode ,
    //            customercnMin: customercnMin ,
    //            customercnMax : customercnMax,
    //            customercvvR : customercvvR ,
    //            customercvvL: customercvvL ,
    //            customerexpR: customerexpR ,
    //            customerisActive: customerisActive ,
    //            customerisIndian: customerisIndian ,
    //            customerauthModes: customerauthModes,
    //            cardnumber: cardnumber,
    //            nickname: nickname,
    //            select_year: select_year,
    //            card_month: card_month,
    //            card_type: card_type
    //        },
    //    async: false,
    //                success: function (response)
    //{
    //                    alert("Card Add Successfully");
    //                    mysavedcards();
    //                   // window.location.href = "/web/Edit_User_Profile?ContactID=" + ContactID + "&WebsiteID=" + WebsiteID + "&PrevPage=" + PrevPage;

    //}
    //});
    //});

    var ContactCardsID = "";
    $(document).on("click", ".editcards", function () {

        ContactCardsID = $(this).attr("ContactCardsID");
        $.ajax({
            url: "/workplace/Get_Applicant_Card_Details_By_Card_ID",
            type: 'Get',
            data: { ContactCardsID: ContactCardsID },
            async: false,
            success: function (response) {
                $("#CardHolderNameUPDATE").val(response[0].NameonCard);
                $("#CustomerCardNumberUPDATE").val(response[0].CardNumber);
                $("#CardSelectedMonthUPDATE").find("option[value='" + response[0].ExpireMonth + "']").attr("selected", "selected");
                $("#CardSelectedYearUPDATE").find("option[value='" + response[0].ExpireYear + "']").attr("selected", "selected");
            }

        })
        $("#UPdateCard").modal("open");
    });
    
    $(".validatefield").change(function () {
        ValidateAllInputCardFields();
    });
    $(document).on("change", ".validatefield", function () {
        ValidateAllInputCardFields();
    });
    function ValidateAllInputCardFields() {
        var cardnumber = $("#CustomerCardNumber").val();
        var nickname = $("#CardHolderName").val();
        var select_year = $("#CardSelectedYear option:selected").val();
        var card_month = $("#CardSelectedMonth option:selected").val();
        if (nickname == "" || nickname == undefined || nickname == null) {
            $(".Save_Card").addClass("hidden");
            return false;

        }
        else if (cardnumber == "" || cardnumber == undefined || cardnumber == null || cardnumber.length != 16) {
            $(".Save_Card").addClass("hidden");
            return false;
        }
        else if (select_year == "" || select_year == undefined || select_year == null || select_year == 0) {
            $(".Save_Card").addClass("hidden");
            return false;
        }
        else if (card_month == "" || card_month == undefined || card_month == null || card_month == 0) {
            $(".Save_Card").addClass("hidden");
            return false;
        }
        else {

            $(".Save_Card").removeClass("hidden");
        }

    }
    //$(document).on("click", " .SaveforCustomerPreference", function () {
    //    var ContactCardsID = $(this).attr("contactcardsid");

    
    //    // $.ajax({
    //    // url: "/web/UpdateCustomerPrefences",
    //    // type: 'get',
    //    // data: { CustomerID:ContactID,DefaultCardID:ContactCardsID },
    //    // async: false,
    //    // success: function (response)
    //    // {
    //    //     if ($(".mybankcard").hasClass("cardselected"))
    //    //     { }
    //    //     else
    //    //     {
    //    //         window.location.href = "/web/Edit_User_Profile?ContactID=" + ContactID + "&WebsiteID=" + WebsiteID + "&PrevPage=" + PrevPage + "&PopType=EditProfilePopBank";

    //    //     }

    //    //}
    //    //});
    //});




    

    

    $(document).on("click", "#addbankinformation", function () {
        var data = "";
        $.ajax({
            url: "/workplace/Get_All_Banks",
            type: 'get',
            data: {},
            async: false,
            success: function (response) {
                $("#bank_name_for_account").html("");
                $.each(response, function (i) {
                    data = data + '<option value="' + response[i].BANK + '" BankID="' + response[i].BankID + '">' + response[i].BANK + '</option>';

                });
                $("#bank_name_for_account").html(data);

            }


        });

        $("#addbankinformation_add_new_bank").modal("show");

    });

    var ContactBankID = "";
    var type = 'insert';
    

    
    //$.ajax({
    //    url: "/workplace/Delete_Card",
    //    type: 'get',
    //    data: { ContactCardsID: ContactCardsID },
    //    async: false,
    //    success: function (response) {
    //        alert("Card Deleted");
    //        $(this).off('click');
    //        mysavedcards();

    //    }
    //});

    //$(document).on("click", ".finalSave", function () {


    //    var FeedChannelID = $scope.FeedChannelID;
    //    var BankID = $(".BankName").attr("bankid");
    //    var bank_Ifsc_code = $(".Ifsccode").val();
    //    var BranchName = $(".BranchName").val();
    //    var Account_Type = $(".BankAccountTypeID option:selected").val();
    //    var Account_Number = $(".ReAccountNumber").val();
    //    var ApplicantName = $(".ApplicantName").val();
    
    //    if (ApplicantName == "" || ApplicantName == undefined || ApplicantName == null) {
    //        alert("enter Recipient name");
    //        return false;

    //    }
    //    else if (BankID == "" || BankID == undefined || BankID == null) {
    //        alert("some thing wrong");
    //        return false;
    //    }
    //    else if (bank_Ifsc_code == "" || bank_Ifsc_code == undefined || bank_Ifsc_code == null) {
    //        alert("enter IFSC Code");
    //        return false;
    //    }
    //    else if (BranchName == "" || BranchName == undefined || BranchName == null) {
    //        alert("enter Branch name");
    //        return false;
    //    }
    //    else if (Account_Type == "" || Account_Type == undefined || Account_Type == null) {
    //        alert("Please Select Account Type");
    //        return false;
    //    }
    //    else if (Account_Number == "" || Account_Number == undefined || Account_Number == null) {
    //        alert("enter Account Number");
    //        return false;
    //    }
    //    else {

    //        $.ajax({
    //            url: "/workplace/Save_Applicant_Bank",
    //            type: 'POST',
    //            //data: { ContactID:ContactID,bank_name: BranchName, bank_Ifsc_code: bank_Ifsc_code, Account_Type: Account_Type, Account_Number: Account_Number, BankID: BankID, rowid: ContactBankID, type: type },
    //            data: { ContactID: ContactID, bank_name: BranchName, bank_Ifsc_code: bank_Ifsc_code, Account_Type: Account_Type, Account_Number: Account_Number, BankID: BankID, ApplicantName: ApplicantName, FeedChannelID: FeedChannelID },
    //            async: false,
    //            success: function (response) {
    //                alert("bank Add");
    //                GetBankList();

    //            }
    //        });



    //    }

    //});

    $(document).on("change", "#bank_name_for_account", function () {
        var data = "";
        var BankId = $("#bank_name_for_account :selected").attr("BankID");
        var type = "AllBanks";
        $.ajax({
            url: "/workplace/Get_All_Banks_IFSC_Code",
            type: 'POST',
            data: { BankId: parseInt(BankId), type: type },
            async: false,
            success: function (response) {
                $("#bank_Ifsc_code").html("");
                $.each(response, function (i) {
                    data = data + '<option value="' + response[i].IFSC + '" IFSC="' + response[i].IFSC + '">' + response[i].IFSC + '</option>';
                    $("#Branch_Code").val(response[0].BRANCH);
                });
                $("#bank_Ifsc_code").html(data);
            }
        });
    });










    


    $(document).on("keyup", "#cvv_Number", function () {

        if ($("#cvv_Number").val().length > 4) {

            $("#cvv_Number").val("");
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
    
    //mysavedcard
    //var res = 0;
        //$.ajax({
        //    type: "GET",
        //    url: "/workplace/GetCardlist",
        //    data: { ContactID: ContactID },
        //    async: false,
        //    success: function (response) {

        //        $("#mysavedcards").html(" ");
        //        $("#mysavedcards").append(response);
        //    }
        //})

        //$("#mysavedcards").modal("open");
    //$(document).on("click", ".paymentaccounts", function () {
    //    PaymentSectionsPages();

    //});
    //function PaymentSectionsPages() {

    
    //    $(".modal").modal("close");
    //    var res = 0;
    //    $.ajax({
    //        type: "GET",
    //        url: "/web/_PaymentSections",
    //        data: { ContactID: ContactID },
    //        async: false,
    //        success: function (response) {

    //            $("#paymentaccounts").html(" ");
    //            $("#paymentaccounts").append(response);
    //        }
    //    })

    //    $("#paymentaccounts").modal("open");

    //}
    //$(document).on("click", ".mybanklist", function () {
    //    GetBankList();

    //});
    //$scope.GetBankList = function () {
    

    //    var res = 0;
    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/GetBankList",
    //        data: { ContactID: ContactID },
    //        async: false,
    //        success: function (response) {

    //            $("#mybanklist").html(" ");
    //            $("#mybanklist").append(response);
    //        }
    //    })

    //    //$("#mybanklist").modal("open");

    //}
    

    //$(document).on("click", ".mywalletlist", function () {

        //$scope.editUPIID= function () {
    
    //    UPIIDNumber = $(this).attr("upiid");
    //    $.ajax({
    //        url: "/workplace/GETBHIMUPIAccounts",
    //        type: 'GET',
    //        data: { ContactID: ContactID, UPIID: UPIIDNumber },
    //        async: false,
    //        success: function (response) {
    //            //UPIID = response[0].UPIID;
    //            $("#UpiVirtualAddress").val(response[0].UPIVirtualAddress);
    //        }
    //    });
    //    $("#addUPI").modal("open");
    //};
    
})