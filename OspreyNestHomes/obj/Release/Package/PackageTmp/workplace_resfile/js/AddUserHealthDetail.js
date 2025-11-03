
app.controller("AddUserHealthDetail", function ($scope, $http, $timeout, $filter, $compile, $rootScope) {

    var FeedChannelID = urlParam('FeedChannelID');
    $scope.FeedChannelID = FeedChannelID;

    function urlParam(name) {
        var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
        if (results == null) {
            return null;
        }
        else {
            return decodeURI(results[1]) || 0;
        }
    }

    var ActionType = "Get";
    HealthParameeters(ActionType);

    $scope.ShowUpdateHealthParameters_page = function () {
        var ActionType = "Get Health Category";
        HealthParameetersCategory(ActionType);
        clear();
    }

    function HealthParameeters(ActionType, HealthParameterID = "", HealthParameterValue = "", UpdatedOn = "", HealthParameerCategoryID = "") {
        var ContactFeedChannelID = $scope.FeedChannelID;

        $http.get("/workplace/Get_contact_health_parameeters?ActionType=" + ActionType + "&ContactFeedChannelID=" + ContactFeedChannelID + "&HealthParameterID=" + HealthParameterID + "&HealthParameterValue=" + HealthParameterValue + "&UpdatedOn=" + UpdatedOn + "&HealthParameerCategoryID=" + HealthParameerCategoryID).then(function mySuccess(response) {
            if (ActionType == "Get") {
                $scope.ode_insert_contact_health_parameeters = response.data;
            }
            
            setTimeout(function () {
                $("#UpdateHealthParameters_page").removeClass("bottomloader")
            }, 1000);
            

        });
    }

    function HealthParameetersCategory(ActionType, HealthParameterID = "", HealthParameterValue = "", UpdatedOn = "", HealthParameerCategoryID = "") {
        var ContactFeedChannelID = $scope.FeedChannelID;

        $http.get("/workplace/Get_contact_health_parameeterscategory?ActionType=" + ActionType + "&ContactFeedChannelID=" + ContactFeedChannelID + "&HealthParameterID=" + HealthParameterID + "&HealthParameterValue=" + HealthParameterValue + "&UpdatedOn=" + UpdatedOn + "&HealthParameerCategoryID=" + HealthParameerCategoryID).then(function mySuccess(response) {
            if (ActionType == "Get Health Category") {
                $scope.HealthCategory = $.parseJSON(response.data.ActionResult.result);
                $scope.HealthParameterCategoryID = "0";
            }
            else if (ActionType == "Get Health Category Parameter") {
                $scope.HealthCategoryParameter = $.parseJSON(response.data.ActionResult.result);
            }
            setTimeout(function () {
                $("#UpdateHealthParameters_page").removeClass("bottomloader")
            }, 1000);


        });
    }

    $scope.GetSelectedHealthParameterCategoryID = function (HealthParameerCategoryID) {
        var ActionType = "Get Health Category Parameter";
        HealthParameetersCategory(ActionType, "", "", "", HealthParameerCategoryID);
    }

    
    $scope.SetHealthDetailVisibilty = function (VisibiltyId, Visibilty) {
        $("#VisibiltyHealthDetail_popup").attr("SelectedHealthDetailVisibilty", VisibiltyId);
        $(".VisibiltyHealthDetailHtml").html(Visibilty);
    }

    $scope.SaveHealthParameeters = function () {
        var ActionType = "Insert";
        var HealthFeedVisibilityID = $("#VisibiltyHealthDetail_popup").attr("SelectedHealthDetailVisibilty");
        var HealthParameterID = $("#HealthParameterID option:selected").val();
        var HealthParameterCategoryID = $("#HealthParameterCategoryID option:selected").val();
        var HealthParameterValue = $("#HealthParameterValue").val().replace("'", "`");

        

        if (HealthParameterCategoryID == "0") {
            M.toast({ html: "Please select Health Parameter Category" }, 1000);
            return false;
        }

        if (HealthParameterID == "0") {
            M.toast({ html: "Please Select Health Parameter" }, 1000);
            return false;
        }

        

        if (HealthParameterValue == "") {
            M.toast({ html: "Please Enter Health Parameter Value" }, 1000);
            return false;
        }

        if (HealthFeedVisibilityID == "" || HealthFeedVisibilityID == "undefined" || HealthFeedVisibilityID == "0") {
            M.toast({ html: "Please select Health Detail Visibilty" }, 1000);
            return false;
        }

        $("#UpdateHealthParameters_page").addClass("bottomloader");
        $("#SaveHealthParameeters").addClass("disabled");
        InsertHealthParameeters(ActionType, HealthParameterID, HealthParameterValue, UpdatedOn = "", HealthParameterCategoryID, HealthFeedVisibilityID)
    }

    $scope.EditHealthParameeters = function () {
        var obj = "";
        obj = this.x;
        $("#UpdateHealthParameters_page").addClass("bottomloader");
        $("#HealthParameterCategoryID").find("option[value='" + obj.HealthParameterCategoryID + "']").attr("selected", "selected");
        $(".HealthParameterCategoryName").html(obj.HealthParameterCategory);
        $scope.GetSelectedHealthParameterCategoryID(obj.HealthParameterCategoryID);

        setTimeout(function()
            {

                $("#HealthParameterID").find("option[value='" + obj.HealthParameterID + "']").attr("selected", "selected");
            $(".HealthParameterName").html(obj.HealthParameterName);
                $("#HealthParameterValue").val(obj.HealthParameterValue);
            $("#VisibiltyHealthDetail_popup").attr("SelectedHealthDetailVisibilty", obj.FeedVisibilityID);
            $(".VisibiltyHealthDetailHtml").html(obj.FeedVisibility);
            $("#UpdateHealthParameters_page").removeClass("bottomloader");
        }, 1000);

        
        
    }

    function InsertHealthParameeters(ActionType, HealthParameterID = "", HealthParameterValue = "", UpdatedOn = "", HealthParameerCategoryID = "", HealthFeedVisibilityID="0") {
        var ContactFeedChannelID = $scope.FeedChannelID;

        $http.get("/workplace/insert_contact_health_parameeters?ActionType=" + ActionType + "&ContactFeedChannelID=" + ContactFeedChannelID + "&HealthParameterID=" + HealthParameterID + "&HealthParameterValue=" + HealthParameterValue + "&UpdatedOn=" + UpdatedOn + "&HealthParameerCategoryID=" + HealthParameerCategoryID + "&FeedVisibilityID=" + HealthFeedVisibilityID).then(function mySuccess(response) {
            if (ActionType == "Insert") {
                var result = response.data;

                M.toast({ html: "Health Parameter Saved." }, 1000);
                clear();
                //$("#HealthParameterForm")[0].reset();

            }
            else if (ActionType == "Delete") {
                var result = response.data;

                M.toast({ html: "Health Parameter Deleted." }, 1000);

            }
            setTimeout(function () {
                HealthParameeters("Get")
            }, 1000);
        
        
            

        });
    }

    function clear() {
        $("#VisibiltyHealthDetail_popup").attr("SelectedHealthDetailVisibilty","");
        $(".VisibiltyHealthDetailHtml").html("Who can see this");
        $("#SaveHealthParameeters").removeClass("disabled");
        $("#UpdateHealthParameters_page").removeClass("bottomloader")
         
        $("#HealthParameterValue").val("");
        $(".HealthParameterCategoryName").html("Select");
        $(".HealthParameterName").html("Select");

    }

    $scope.DeleteHealthParameetersMode = function () {
        var Data = this.x;
        $scope.DataToDelete = {};
        $scope.DataToDelete.HealthParameterID = Data.HealthParameterID;
        $scope.DataToDelete.UpdatedOn = Data.UpdatedOn;
    }

    $scope.DeleteHealthParametersData = function () {
        $("#UpdateHealthParameters_page").addClass("bottomloader");
        var Data = $scope.DataToDelete;
        var ActionType = "Delete";
        var HealthParameterID = Data.HealthParameterID;
        var UpdatedOn = Data.UpdatedOn;
            
        InsertHealthParameeters(ActionType, HealthParameterID, "", UpdatedOn, "","0");

        
    }
});