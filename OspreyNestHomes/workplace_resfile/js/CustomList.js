
app.controller("CustomListPartial", function ($scope, $http, $timeout, $filter, $compile, $rootScope) {

    //-----------------custom list--------------

    $scope.LogUserDetail = [];
    function LoginUserDetails() {
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/GetLoginUserDetail",
            data: {},
            async: false,
            success: function (response) {
                if (response._ListLoginInfo.length > 0) {
                    $scope.GoogleApiKey = response._ListLoginInfo[0].GoogleApiKey;
                    $scope.Latitude = response._ListLoginInfo[0].Latitude;
                    $scope.Longitude = response._ListLoginInfo[0].Longitude;
                    $scope.customer_applicant = response._ListLoginInfo[0].ContactID;
                    $scope.UserContactID = response._ListLoginInfo[0].ContactID;
                    $scope.FeedChannelID = response._ListLoginInfo[0].FeedChannelID;
                    $scope.UserName = response._ListLoginInfo[0].name;

                }
            }
        })
    }
    LoginUserDetails();

    $(document).on("click", ".AddCustomListNamePopUp", function () {
    
        $("#CreateNewCustomList").attr("CustomListID", "0");
        var FeedChannelID = $scope.FeedChannelID;
        $("#CreateNewCustomList").attr("FeedChannelId", FeedChannelID);
        $("#CreateNewCustomListName").val("");
    });


    GetCustomlists();
    function GetCustomlists() {
        $("#CreateNewCustomList").attr("CustomListID", "0");
        var FeedChannelID = $scope.FeedChannelID;
        $("body").addClass("bottomloader");

        $http.get("/workplace/Customlists?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.Customlists = Data.table;

            setTimeout(function () {
                $("body").removeClass("bottomloader");
            }, 1000)
            //$(".CustomListPopUpAction").addClass("hide");
        });
    }


    $scope.DeleteData = function () {
        var Data = $scope.DataToDelete;
        if (Data.Mode == "DeleteCustomListsname") {
            var ActionType = "Delete Custom List";
            var FeedChannelID = $scope.FeedChannelID;
            var CustomListName = "";
            var CustomListID = $scope.DataToDelete.CustomListID;
            var CustomListImagepath = "";
            var FriendFeedChannelID = "";
            var FeedVisibilityID = "3";

            Customlists(ActionType, FeedChannelID, CustomListID, CustomListName, CustomListImagepath, FriendFeedChannelID, FeedVisibilityID);


            setTimeout(function () {
                GetCustomlists();
                $scope.Customlistmember = [];
                //$(".CustomListPopUpAction").addClass("hide");
                $("#GrapevineClosefriendstabs_Friends").modal("close");
            }, 500);


        }

        else if (Data.Mode == "DeleteCustomListsMember") {

            var ActionType = "delete Custom List Member";
            var FeedChannelID = $scope.FeedChannelID;
            var CustomListID = $scope.DataToDelete.CustomListID;
            var FriendFeedChannelID = $scope.DataToDelete.FriendID;

            var FeedVisibilityID = "3";

                Customlists(ActionType, FeedChannelID, CustomListID, "", "", FriendFeedChannelID, FeedVisibilityID);
                setTimeout(function () {
                    GetAllCustomListMember(CustomListID);
                    GetCustomlists();

                }, 500);

        }
    }
    
    function Customlists(ActionType, FeedChannelID, CustomListID, CustomListName, CustomListImagepath, FriendFeedChannelID, FeedVisibilityID) {
        if (ActionType == "Insert Custom List Member") {
            if (FriendFeedChannelID == null || FriendFeedChannelID == "" || FriendFeedChannelID == undefined) {


                M.toast({ html: "Please Select Member" });
                return false;
            }
            //if (CustomListName == null || CustomListName == "" || CustomListName == undefined) {

            //    M.toast({ html: "Please Select Custom List Name" });

            //    return false;

            //}
        }


        $http.get("/workplace/CreateCustomList?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID + "&CustomListID=" + CustomListID + "&CustomListName=" + CustomListName + "&CustomListImagepath=" + CustomListImagepath + "&FriendFeedChannelID=" + FriendFeedChannelID + "&FeedVisibilityID=" + FeedVisibilityID).then(function mySuccess(response) {
            if (ActionType == "Insert Custom List Member") {
                M.toast({ html: "Saved Succesfully" });
            }
            else if (ActionType == "delete Custom List Member") {
                M.toast({ html: "Deleted Succesfully" });
            }

            $("#NameoftheMember").val("");
            $(".GetMemberList").attr("ContactID", "");
            $(".GetMemberList").attr("RelatedFeedChannelID", "");
            $(".GetMemberList").html("Enter Name of Person");

            $('#AddCustomList').modal("close");
        });

    }


    $(document).on("click", "#CreateNewCustomList", function () {
        var ActionType = "Insert Custom List";
        var FeedChannelID = $scope.FeedChannelID;
        var CustomListName = $("#CreateNewCustomListName").val();
        $scope.CustomListName = CustomListName;
        var CustomListID = $(this).attr("CustomListID");
        var CustomListImagepath = "";
        var FriendFeedChannelID = "";
        var FeedVisibilityID = "3";
        if (CustomListID == null || CustomListID == undefined) {
            CustomListID = "0";
        }
        Customlists(ActionType, FeedChannelID, CustomListID, CustomListName, CustomListImagepath, FriendFeedChannelID, FeedVisibilityID);
        setTimeout(function () {
        GetCustomlists();
        }, 500);
    });


    $(document).on("click", ".EditCustomListname", function () {

        var CustomListID = $(this).attr("CustomListID");
        var CustomListName = $(this).attr("CustomListName");

        $("#CreateNewCustomList").attr("CustomListID", CustomListID);
        $("#CreateNewCustomListName").val(CustomListName);
        $("#AddCustomListName").modal("open");


    });
    $(document).on("click", ".DeletCustomListsname", function () {

        $scope.DataToDelete = {};
        
        $scope.DataToDelete.Mode = "DeleteCustomListsname";
        $scope.DataToDelete.CustomListID = $(this).attr("CustomListID");
    

        //var r = confirm("are you want sure to remove Custom list!");
        //if (r == true) {
        //    $.ajax({
        //        url: "/workplace/DeleteCustomListname",
        //        type: 'POST',
        //        data: { CustomListID: UpdateCustomListID },
        //        async: false,
        //        success: function (response) {

        //        }
        //    });
        //}
        //else {

        //}


        //Geteditdetail();
    });
    //-----------------custom list--------------


    //-----------------custom list members--------------
    //$(document).on("click", ".GetAllCustomMember", function () {
    //    $(".SaveCustomList").attr("CustomListID", "")
    //    $("#NameoftheMember").attr("contactid", "");
    //    $("#NameoftheMember").attr("FriendFeedChannelID", "");
    //    $("#NameoftheMember").val("");

    //    var ContactID = GetParameterValues("ContactID");
    //    var WebsiteID = GetParameterValues("WebsiteID");
    //    var PrevPage = GetParameterValues("PrevPage");
    //    var CustomListID = $(this).attr("CustomListID");
    //    var CustomListName = $(this).attr("CustomListName");
    //    $("#memberlist").attr("CustomListName", CustomListName)
    //    $("#memberlist").attr("CustomListID", CustomListID)

    //    $(".SaveCustomList").attr("CustomListID", CustomListID)
    //    //$("#ShowAllcustomListMember").modal("open");

    //    GetAllCustomListMember(CustomListID)


    //});

    //$(document).on("click", ".GetCustomlistsMembers", function () {
    //    var CustomListID = $(this).attr("CustomListID");
    //    GetAllCustomListMember(CustomListID)
    //});

    $(document).on("click", ".GetCustomlistsMembers", function () {
        var CustomListID = $(this).attr("CustomListID");
        var CustomListName = $(this).val();
        $scope.CustomListName = CustomListName
        $(".EditCustomListname").attr("CustomListID", CustomListID);
        $(".EditCustomListname").attr("CustomListName", CustomListName);
        $(".SaveCustomList").attr("CustomListID", CustomListID);

        $(".AddCustomList").attr("CustomListID", CustomListID);

        $(".DeletCustomListsname").attr("CustomListID", CustomListID);
        $(".ManageCustomListPopUp").attr("CustomListID", CustomListID);
        if (CustomListName == "Family Members" || CustomListName == "Acquaintances" || CustomListName == "Close friends" || CustomListName == "Co-workers") {
            $(".EditCustomListPopUp").addClass("hide");
            //$(".ManageCustomListPopUp").removeClass("hide");
        }
        else {
            $(".EditCustomListPopUp").removeClass("hide");
            //$(".ManageCustomListPopUp").addClass("hide");
        }

        //$(".CustomListPopUpAction").removeClass("hide");
        



        GetAllCustomListMember(CustomListID)
    });

    $(document).on("click", ".AddCustomListMember", function () {
        var CustomListName = $(this).attr("CustomListName");
        var CustomListID = $(this).attr("customlistid");
        var ContactID = GetParameterValues("ContactID");
        $("#CustomListName").html(" ");

        $("#CustomListName").html('<option value="' + CustomListName + '" selected>' + CustomListName + '</option>')

        GetAllCustomListMember(ContactID, CustomListID)


    });

    

    $(document).on("keyup", "#CustomListMember", function () {
        if ($(this).val().trim() != "") {
            $(".selectuserulFamily").show();
        }

        if ($(this).val().trim().length >= 3) {
            var SearchString = $(this).val().trim();
            search_Friends(SearchString);
        }
        else if ($(this).val().trim().length == 0) {
            search_Friends("");
        }
    });

    

    $(document).on("click", ".SaveCustomList", function () {
        var ActionType = "Insert Custom List Member";
        var FeedChannelID = $scope.FeedChannelID;
        var CustomListID = $(".SaveCustomList").attr("CustomListID")
        var CustomListImagepath = "";
        //var FriendFeedChannelID = $("#NameoftheMember").attr("FriendFeedChannelID");
        var FriendFeedChannelID = $(".GetMemberList").attr("relatedfeedchannelid");

        var FeedVisibilityID = "3";

        Customlists(ActionType, FeedChannelID, CustomListID, "", "", FriendFeedChannelID, FeedVisibilityID);

        setTimeout(function () {
            GetAllCustomListMember(CustomListID);
            GetCustomlists();
        }, 500);
        

    });

    function GetAllCustomListMember(CustomListID) {
        var ActionType = "get Custom List Members";
        var FeedChannelID = $scope.FeedChannelID;
        var FeedVisibilityID = "3";
        var FriendFeedChannelID = "";

        $http.get("/workplace/GetCustomlistmember?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID + "&CustomListID=" + CustomListID + "&FriendFeedChannelID=" + FriendFeedChannelID + "&FeedVisibilityID=" + FeedVisibilityID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.Customlistmember = Data.table;
        });

        //$("#AddCustomList").modal("open");

        //$.ajax({
        //    type: "Get",
        //    url: "/workplace/GetCustomlistmember",
        //    data: { ContactID: ContactID, CustomListID: CustomListID },
        //    success: function (response) {
        //        $("#AllCustomerListMemberinList").html(" ");
        //        $.each(response, function (i) {
        //            $("#AllCustomerListMemberinList").append('<div class="d-flex alignv bottomborder_ccc">' +
        //                '<div class="crbox fg1 left-align padddingno activeno cr_iconleft cr_circleicon">' +
        //                '<div class="cr_content"> <div class="fg1 d-flex alignv">' +
        //                '<img id="ProfilePic" src="' + response[i].profile_pic + '" class="coversize circle radiusnone_with_materialboxed" height="30" width="30" alt_firstleter="' + response[i].firstlattername + '">' +
        //                '<div class="f14px c_black bold ml10px">' + response[i].name + '</div> </div> </div>' +
        //                '<a href="#!" class="c_light_black linkactive  EditCustomList" FeedContactID="' + response[i].FeedContactID + '"        FriendID="' + response[i].FriendID + '"      CustomListID="' + response[i].CustomListID + '"><i class="material-icons">edit</i></a>' +
        //                '<a href="#!" class="c_light_black linkactive ml5px DeletCustomList" FeedContactID="' + response[i].FeedContactID + '"        FriendID="' + response[i].FriendID + '"      CustomListID="' + response[i].CustomListID + '"><i class="material-icons">delete</i></a></div>  </div>');




        //        })
        //    }
        //});

        //$("#ShowAllcustomListMember").modal("open");
    }

    //-------------------add custom list member------------------------

    $(document).on("keyup", "#NameoftheMember", function () {
        if ($(this).val().trim() != "") {
            $(".selectuserulFamily").show();
        }
        if ($(this).val().trim().length >= 3) {
            var SearchString = $(this).val().trim();
            search_Friends(SearchString);
        }
        else if ($(this).val().trim().length == 0) {
            search_Friends("");
        }
    });

    function search_Friends(SearchString) {
        var ContactID = $scope.UserContactID;
        var WebsiteID = "9";

        $http.get("/workplace/RelationshipwithContactID?WebsiteID=" + WebsiteID + "&ContactID=" + ContactID + "&SearchString=" + SearchString).then(function mySuccess(response) {
            $scope.search_Friends = response.data;

        });

    }


    $(document).on("click", ".selectuser", function () {
        var ContactID = $(this).attr("ContactID");
        var full_name = $(this).attr("full_name");
        var FriendFeedChannelID = $(this).attr("FriendFeedChannelID");
        $(".selectuserulFamily").hide();
        $("#NameoftheMember").val(full_name);
        $(".GetMemberList").attr("ContactID", ContactID);
        $(".GetMemberList").attr("RelatedFeedChannelID", FriendFeedChannelID);

        $('#NameofPerson_list_page').modal("close");

        $(".GetMemberList").html(full_name);

    });


    $(document).on("click", ".AddCustomList", function () {
        var CustomListID = $(this).attr("CustomListID");
        $(".SaveCustomList").attr("CustomListID", CustomListID);
    })

    //-------------------add custom list member------------------------

    var OldCustomListId = 0;
    $(document).on("click", ".EditCustomList", function () {
        var ActionType = "get Custom List Members";
        var FeedChannelID = $scope.FeedChannelID;
        var CustomListID = $(this).attr("CustomListID");
        var FriendFeedChannelID = $(this).attr("FriendID");
        var FeedVisibilityID = "3";

        $http.get("/workplace/GetCustomlistmember?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID + "&CustomListID=" + CustomListID + "&FriendFeedChannelID=" + FriendFeedChannelID + "&FeedVisibilityID=" + FeedVisibilityID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            var Customlistmember = Data.table[0];

            $(".SaveCustomList").attr("CustomListID", Customlistmember.customListid);

            $(".GetMemberList").attr("ContactID", ContactID);
            $(".GetMemberList").attr("RelatedFeedChannelID", FriendFeedChannelID);
            $(".GetMemberList").html(Customlistmember.friendname);

            //$("#NameoftheMember").attr("FriendFeedChannelID", Customlistmember.friendfeedchannelid);
            //$("#NameoftheMember").val(Customlistmember.friendname);

            //$("#CustomListName").find("option[value='" + response[0].CustomListName + "']").attr("selected", "selected");

        });





        $("#AddCustomList").modal("open");
    });


    //----------------------DeletCustomList-----------------
    var DelCustomListId = "";
    var DelFriendid = "";
    $(document).on("click", ".DeletCustomList", function () {
        $scope.DataToDelete = {};

        $scope.DataToDelete.Mode = "DeleteCustomListsMember";
        $scope.DataToDelete.CustomListID = $(this).attr("CustomListID");
        $scope.DataToDelete.FriendID = $(this).attr("FriendID");





    });
    //----------------------DeletCustomList-----------------


    //-----------------custom list members--------------

});