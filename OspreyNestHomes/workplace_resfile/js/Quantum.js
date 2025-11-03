var month_list = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
app.controller("QuantumController", function ($scope, $http, $timeout, $filter, $compile, QuantumFactory, $rootScope) {

    $scope.EntryMode = "Direct Mode";
    $scope.project_main_model = {};
    $scope.land_parcel_main_model = {};
    $scope.land_chronology_model = {};
    $scope.land_deduct_add_main_model = {};
    $scope.project_type_main_model = {};
    $scope.component_type_main_model = {};
    $scope.develp_authority_main_model = {};
    $scope.dcr_main_model = {};
    $scope.dcr_rule_comp_multi_basis = {};
    $scope.dcr_rule_comp_multi = {};
    $scope.dcr_rule_comp_matrix = {};
    $scope.dcr_rule_comp_matrix_lookup = {};
    $scope.dcr_rule_comp_matrix_lookup_value = {};
    $scope.DCR_Zones_main_model = {};
    $scope.DCR_Applicability_main_model = {};
    $scope.DCR_Rules_main_model = {};
    $scope.DCR_Component_main_model = {};
    $scope.value_type_main_model = {};
    $scope.Selected_DCR = {};
    $scope.Selected_DCR_Rule_Details = {};
    $scope.approval_category_main_model = {};
    $scope.approval_status_main_model = {};
    $scope.approval_cost_basis_main_model = {};
    $scope.Selected_Land_Chronology = {};
    $scope.approval_risk_main_model = {};
    $scope.matrix_values_main_model = {};
    $scope.approval_type_main_model = {};
    $scope.approval_cost_main_model = {};
    $scope.project_approvals_main_model = {};
    $scope.dcr_comp_copy_multi = {};
    $scope.validity_period_main_model = {};
    $scope.AreaToggle = {};
    $scope.AreaToggle.isSQMtr = true;
    $scope.document_category_main_model = {};
    $scope.document_type_main_model = {};
    $scope.DCR_Documents_main_model = {};
    $scope.Project_Approval_Conditions = [{ approval_condition_id: 0, approval_condition: "Not Applicable" }, { approval_condition_id: 1, approval_condition: "Not Required" }, { approval_condition_id: 2, approval_condition: "Required" }];

    function GetCurrentDate() {
        var d = new Date();

        var month = month_list[d.getMonth()];
        var day = d.getDate();

        var output = ((day < 10 ? '0' : '') + day).toString() + '-'
             + month + '-' +
             d.getFullYear().toString();
        return output;
    }
    function ReturnPartial(PageName) {
        $.ajax({
            type: "GET",
            url: "/Quantum/ReturnPartial",
            data: { PageName: PageName },
            async: false,
            success: function (response) {
                var result = $compile(response)($scope);
                $(".AppendPartial[PageName='" + PageName + "']").html(result);
                basicModal($(".AppendPartial[PageName='" + PageName + "']").find(".modal"));
            }
        });
    }

    ReturnPartial("_QuantumPopups");
    

    function LoadActivityDocuments(PageName) {
        $.ajax({
            type: "GET",
            url: "/workplace/ReturnPartial",
            data: { PageName: PageName },
            async: false,
            success: function (response) {
                var result = $compile(response)($scope);
                $(".AppendPartial[PageName='" + PageName + "']").html(result);
                basicModal($(".AppendPartial[PageName='" + PageName + "']").find(".modal"));
            }
        });
    }
    LoadActivityDocuments("_ActivityDocuments");
    $scope.LogUserDetail = { ContactID: "", AgencyID: "", DevelperID: "", EntityFeedChannelID: "", LoginFeedChannelID: "" };
    function LoginUserDetails() {
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/GetLoginUserDetail",
            data: {},
            async: false,
            success: function (response) {
                if (response.ContactID == "" || response.ContactID == undefined || response.ContactID == null) {
                    setTimeout(function () {
                        $("#Model_Welcome").modal("open");
                        $(".toast").remove();
                    }, 100);
                    $(".LoginClose").addClass("hide");
                }
                else {
                    $scope.LogUserDetail.ContactID = response.ContactID;
                    $scope.LogUserDetail.EntityFeedChannelID = response.EntityFeedChannelID;
                    $scope.LogUserDetail.LoginFeedChannelID = response.LoginFeedChannelID;
                    if (response.EntityTypeID == "2") {
                        $scope.LogUserDetail.AgencyID = response.EntityID;
                    }
                    else if (response.EntityTypeID == "1") {
                        $scope.LogUserDetail.DevelperID = response.EntityID;
                    }
                    if (response._ListLoginInfo.length > 0) {
                        $scope.LogUserDetail.LoginName = response._ListLoginInfo[0].name;
                        $scope.LogUserDetail.LoginLogo = response._ListLoginInfo[0].image;
                        $scope.LogUserDetail.LoginMobile = response._ListLoginInfo[0].mobile;
                    }
                    //GetAllBusiness($scope.LogUserDetail.EntityFeedChannelID, "", "1", "1");
                    GetAllBusiness("0", "", "1", "1000");
                }
            }
        })
    }
    LoginUserDetails();

    function ProfileCompanyAdd(CompanyID) {
        $.ajax({
            type: "GET",
            url: "/web/ProfileCompanyAdd",
            data: {
                CompanyID: CompanyID,
            },
            async: false,
            success: function (response) {
                var result = $compile(response)($scope);
                $("#ProfileCompany").html(result);
                setTimeout(function () {
                    //$("#txtCompanytypeId").formSelect();
                    //$("#txtTaxStatusID").formSelect();
                    $("#ExecutiveCompanyAddressID").formSelect();
                    basicModal($("#ProfileCompany").find(".modal"));
                    $("#presale_dashboard").show();
                }, 1000);
            }
        })
    };
    ProfileCompanyAdd(0);

    $(document).on("click", ".GetAllBusiness", function (e) {
        GetAllBusinessSearch("0", "", "1", "20");

    });
    $(document).on("keyup", "#SearchBusinessText", function (e) {
        var SearchString = $(this).val();
        var PageID = $scope.EntityCompList.PageID;
        if (SearchString.length > 3) {
            GetAllBusinessSearch("0", SearchString, PageID, "20");
        }
    });

    function GetAllBusinessSearch(EntityFeedChannelID, SearchString, PageID, PageSize) {
        $http.get("/workplace/GetAllBusiness?SearchString=" + SearchString + "&PageID=" + PageID + "&PageSize=" + PageSize + "&EntityFeedChannelID=" + EntityFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (PageID == "1") {
                if (EntityFeedChannelID && EntityFeedChannelID != "0") {
                    if (response.data._List_EntityList.length > 0) {
                        if (response.data._List_EntityList[0].RoleDescription == "Associate") {
                            $(".AssociateDisabled").addClass("disabled");
                        }
                    }
                }
                else {
                    $scope.EntityCompList = response.data;
                    $scope.EntityCompList.PageID = response.data.PageID;
                }
            }
            else {
                $scope.EntityCompList._List_EntityList = $scope.EntityCompList._List_EntityList.concat(response.data._List_EntityList);
                $scope.EntityCompList.PageID = $scope.EntityCompList.PageID.concat(response.data.PageID);
            }
        });
    }

    $(document).on("click", ".selectentitytype", function (e) {

        var EntityFeedChannelID = $(this).attr("EntityFeedChannelID");
        if ($scope.EntryMode == "Direct Mode") {
            $scope.LogUserDetail.EntityFeedChannelID = EntityFeedChannelID;

            $.ajax({
                type: "GET",
                url: "/workplace/SetEntityType",
                data: { EntityFeedChannelID: EntityFeedChannelID },
                async: false,
                success: function (response) {
                    //$.ajax({
                    //    url: "/workplace/crm_feed_Get_FeedChannel_Details",
                    //    type: 'GET',
                    //    data: { EntityFeedChannelID: EntityFeedChannelID },
                    //    async: true,
                    //    success: function (response) {
                    //        if (response != undefined && response.length > 0) {
                    //            $("#CompanyLogo").attr("src", response[0].Logo);
                    //            $("#CompanyName").html(response[0].Title);
                    //        }

                    //    }
                    //});
                    //$(".SelfSetEntity").attr("EntityFeedChannelID", EntityFeedChannelID);
                    $(".linkboardtabs>div[id]").css({ "display": "none", "overflow-y": "", "height": "" });
                    crm_update_feed_user_preferences("", "0", "0", "0", "0", "0", "0", "0", "0", "0", EntityFeedChannelID);
                    window.location.reload();
                }
            });
        }
        else {
            $scope.AgencyFeedChannelID = EntityFeedChannelID;
            var Data = GetUserName($scope.AgencyFeedChannelID);
            $(".CompanyLogo").attr("src", Data.Logo);
            $(".CompanyName").html(Data.Title);
            $scope.main_model.Lead_Project_Agency = GetUserName($scope.AgencyFeedChannelID).full_name;
            $scope.main_model.Lead_Project_Agency_FeedChannelID = $scope.AgencyFeedChannelID;
        }
        
    });

    function crm_update_feed_user_preferences(FeedByID, LastUsedMediaButtonID, LastUsedActivityButtonID, LastUsedListingButtonID, LastUsedListingCategoryID, LastUsedListingTopicID, LastUsedVisibilityID, UpdateAudio, AudioStatus, LastUsedNewsViewTypeID, LastUsedEntityFeedChannelID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_update_feed_user_preferences",
            data: {
                FeedByID: FeedByID,
                LastUsedMediaButtonID: LastUsedMediaButtonID,
                LastUsedActivityButtonID: LastUsedActivityButtonID,
                LastUsedListingButtonID: LastUsedListingButtonID,
                LastUsedListingCategoryID: LastUsedListingCategoryID,
                LastUsedListingTopicID: LastUsedListingTopicID,
                LastUsedVisibilityID: LastUsedVisibilityID,
                UpdateAudio: UpdateAudio,
                AudioStatus: AudioStatus,
                LastUsedNewsViewTypeID: LastUsedNewsViewTypeID, LastUsedEntityFeedChannelID: LastUsedEntityFeedChannelID
            },
            async: false,
            success: function () {

            }
        })
    }

    function crm_feed_Get_FeedChannel_Details(EntityFeedChannelID) {
        $.ajax({
            url: "/workplace/crm_feed_Get_FeedChannel_Details",
            type: 'GET',
            data: { EntityFeedChannelID: EntityFeedChannelID },
            async: true,
            success: function (response) {
                if (response != undefined && response.length > 0) {
                    $(".CompanyLogo").attr("src", response[0].Logo);
                    $(".CompanyName").html(response[0].Title);
                }

            }
        });
    }
    $scope.GetUserSavedPreferencesJson = function () {
        $http.get("/workplace/GetUserSavedPreferencesJson").then(function (response) {
            $scope.UserSavedPreferences = response.data;
            var EntityFeedChannelID = $scope.UserSavedPreferences.LastUsedEntityFeedChannelID;
            var EntityFeedChannelID = $scope.UserSavedPreferences.LastUsedEntityFeedChannelID;
            crm_feed_Get_FeedChannel_Details(EntityFeedChannelID);
        })
    }
    $scope.GetUserSavedPreferencesJson();

    function GetAllBusiness(EntityFeedChannelID, SearchString, PageID, PageSize) {
        QuantumFactory.GetAllBusiness(EntityFeedChannelID, SearchString, PageID, PageSize).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (PageID == "1") {

                if (response._List_EntityList.length > 0) {
                    $scope.EntityCompList = response._List_EntityList;
                    $scope.EntityCompList.PageID = response.PageID;
                }

            }
            else {
                $scope.EntityCompList._List_EntityList = $scope.EntityCompList._List_EntityList.concat(response._List_EntityList);
                $scope.EntityCompList.PageID = $scope.EntityCompList.PageID.concat(response.PageID);
            }
        });
    }

    $scope.Project_For_Create = function (type) {
        var FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        $(".Project_Region_Name").html("select");
        $scope.insert_update_Project_Type("Get");
        $scope.AgencyDeveloperSearch(FeedChannelID, "3", "99", "1", "1000", "0", "1", "", "1");

        $scope.AgencyDeveloperSearch(FeedChannelID, "3", "1", "1", "100", "0", "1", "", "1");

        $scope.ode_get_location_search("",0,0,0,1);
        $scope.GetAllCities("0");
        
        if (type == "Edit") {
            $scope.project_main_model = this.x;
            $(".Project_City_Name").html(this.x.city_name);
            $(".Project_Region_Name").html(this.x.region_name);
            $(".Project_Client_Name").html(this.x.client_feed_channel);
            $(".Project_Client_Contact_Name").html(this.x.client_contact_feed_channel);
            $(".Project_Developer_Name").html(this.x.developer_feed_channel);
            $(".Project_Developer_Contact_Name").html(this.x.developer_contact_feed_channel);
            $(".Project_Type_Name").html(this.x.project_type);
        }
    }

    $scope.AgencyDeveloperSearch = function (LoginFeedChannelID, PageTypeID, PageCategoryID, PageID, PageSize, FeedChannelID, EmployeeOnly, SearchString, MyPagesOnly) {
        QuantumFactory.AgencyDeveloperSearch(LoginFeedChannelID, PageTypeID, PageCategoryID, PageID, PageSize, FeedChannelID, EmployeeOnly, SearchString, MyPagesOnly).then(function mySuccess(response) {
            if (PageID == "1") {
                if (PageCategoryID == "99") {
                    $scope.AgencyData = response._ListingAgencyDev;
                    $scope.AgencyData.PageID = response.PageID;
                }
                else {
                    $scope.DeveData = response._ListingAgencyDev;
                    $scope.DeveData.PageID = response.PageID;
                }
            }
            else {
                if (PageCategoryID == "99") {
                    $scope.AgencyData = $scope.AgencyData.concat(response._ListingAgencyDev);
                    $scope.AgencyData.PageID = response.PageID;
                }
                else {
                    $scope.DeveData = $scope.DeveData.concat(response._ListingAgencyDev);
                    $scope.DeveData.PageID = response.PageID;
                }
            }
        });
    }

    $scope.ode_get_location_search = function (SearchString, CityIDRequired, localityIDRequired, LandMarkIDRequired, RegionIDRequired, CityID) {
        $http.get("/OxyzenCRM/ode_get_location_search?SearchString=" + SearchString + "&CityIDRequired=" + CityIDRequired
            + "&localityIDRequired=" + localityIDRequired + "&LandMarkIDRequired=" + LandMarkIDRequired + "&RegionIDRequired=" + RegionIDRequired + "&CityID=" + CityID).then(function mySuccess(response) {
                var obj = $.parseJSON(response.data.ActionResult.result[0]);
                if (RegionIDRequired == 1) {
                    $scope.Region_search = obj;
                }
            });
    }

    $scope.GetAllCities = function (state_id) {
        if (!state_id) {
            state_id = 0;
        }
        QuantumFactory.GetAllCities(state_id).then(function mySuccess(response) {
            $scope.CityList = response;
        });
    }

    $scope.Create_Project_Types = function (type) {
        if (type == "Add") {
            $scope.project_type_main_model = {};
        }
        else if (type == "Delete") {
            $scope.project_type_main_model = this.x;

            fnConfirmBoxPopup("Do you want to delete this project type","Delete Project Type").then((response) => {
                if (response) {
                    $scope.insert_update_Project_Type("Delete");
                }

            });
            
        }
    }
    $scope.insert_update_Project_Type = function (ActionType) {
        var Project_Type = $scope.project_type_main_model.project_type;
        if (!Project_Type) {
            Project_Type = "";
        }
        var Project_Type_ID = $scope.project_type_main_model.project_type_id;
        if (!Project_Type_ID) {
            Project_Type_ID = "0";
        }
        QuantumFactory.insert_update_Project_Type(Project_Type, ActionType, Project_Type_ID).then(function mySuccess(response) {
            if (ActionType == "Insert" || ActionType == "Delete") {
                $scope.project_type_main_model = {};
                $scope.insert_update_Project_Type("Get");
            }
            else if (ActionType == "Get") {
                $scope.ProjectTypeList = $.parseJSON(response.ActionResult.result[0]);
            }
        });
    }

    $scope.Create_Approval_Category = function (type) {
        if (type == "Add") {
            $scope.insert_update_Project_Type("Get");
            $scope.insert_update_Project_Type("Get");
            $scope.insert_update_DCR_Zones("Get");
        }
        if (type == "Add") {
            $scope.approval_category_main_model = {};
        }
        else if (type == "Delete") {
            $scope.approval_category_main_model = this.x;
            fnConfirmBoxPopup("Do you want to delete this Approval category", "Delete Approval category").then((response) => {
                if (response) {
                    $scope.insert_update_Approval_Category("Delete");
                }

            });
            
        }
    }
    $scope.insert_update_Approval_Category = function (ActionType) {
        var Approval_Category = $scope.approval_category_main_model.approval_category;
        if (!Approval_Category) {
            Approval_Category = "";
        }
        var Approval_Category_ID = $scope.approval_category_main_model.approval_category_id;
        if (!Approval_Category_ID) {
            Approval_Category_ID = "0";
        }
        QuantumFactory.insert_update_Approval_Category(Approval_Category, ActionType, Approval_Category_ID).then(function mySuccess(response) {
            if (ActionType == "Insert" || ActionType == "Delete") {
                $scope.approval_category_main_model = {};
                $scope.insert_update_Approval_Category("Get");
            }
            else if (ActionType == "Get") {
                $scope.Approval_Category_List = $.parseJSON(response.ActionResult.result[0]);
            }
        });
    }

    $scope.Create_Approval_Status = function (type) {
        if (type == "Add") {
            $scope.approval_status_main_model = {};
        }
        else if (type == "Delete") {
            $scope.approval_status_main_model = this.x;
            fnConfirmBoxPopup("Do you want to delete this Approval Status", "Delete Approval Status").then((response) => {
                if (response) {
                    $scope.insert_update_Approval_Status("Delete");
                }
            });
            
        }
    }
    $scope.insert_update_Approval_Status = function (ActionType) {
        var Approval_Status = $scope.approval_status_main_model.approval_status;
        if (!Approval_Status) {
            Approval_Status = "";
        }
        var Approval_Category_ID = $scope.approval_status_main_model.approval_status_id;
        if (!Approval_Category_ID) {
            Approval_Category_ID = "0";
        }
        QuantumFactory.insert_update_Approval_Status(Approval_Status, ActionType, Approval_Category_ID).then(function mySuccess(response) {
            if (ActionType == "Insert" || ActionType == "Delete") {
                $scope.approval_status_main_model = {};
                $scope.insert_update_Approval_Status("Get");
            }
            else if (ActionType == "Get") {
                $scope.Approval_Status_List = $.parseJSON(response.ActionResult.result[0]);
            }
        })
    }

    $scope.Create_Approval_Cost_Basis = function (type) {
        if (type == "Add") {
            $scope.approval_cost_basis_main_model = {};
        }
        else if (type == "Delete") {
            $scope.approval_cost_basis_main_model = this.x;
            fnConfirmBoxPopup("Do you want to delete this Approval Cost Basis", "Delete Approval Cost Basis").then((response) => {
                if (response) {
                    $scope.insert_update_Approval_Cost_Basis("Delete");
                }
            });
            
        }
    }
    $scope.insert_update_Approval_Cost_Basis = function (ActionType) {
        var Approval_Cost_Basis = $scope.approval_cost_basis_main_model.approval_cost_basis;
        if (!Approval_Cost_Basis) {
            Approval_Cost_Basis = "";
        }
        var Approval_Cost_Basis_ID = $scope.approval_cost_basis_main_model.approval_cost_basis_id;
        if (!Approval_Cost_Basis_ID) {
            Approval_Cost_Basis_ID = "0";
        }
        QuantumFactory.insert_update_Approval_Cost_Basis(Approval_Cost_Basis, ActionType, Approval_Cost_Basis_ID).then(function mySuccess(response) {
            if (ActionType == "Insert" || ActionType == "Delete") {
                $scope.approval_cost_basis_main_model = {};
                $scope.insert_update_Approval_Cost_Basis("Get");
            }
            else if (ActionType == "Get") {
                $scope.Approval_Cost_Basis_List = $.parseJSON(response.ActionResult.result[0]);
            }
        })
    }

    $scope.Create_Approval_Risk = function (type) {
        if (type == "Add") {
            $scope.approval_risk_main_model = {};
        }
        else if (type == "Delete") {
            $scope.approval_risk_main_model = this.x;
            fnConfirmBoxPopup("Do you want to delete this Approval Risk", "Delete Approval Risk").then((response) => {
                if (response) {
                    $scope.insert_update_Approval_Risk("Delete");
                }
            });
            
        }
    }
    $scope.insert_update_Approval_Risk = function (ActionType) {
        var Approval_Risk = $scope.approval_risk_main_model.approval_risk;
        if (!Approval_Risk) {
            Approval_Risk = "";
        }
        var Approval_Risk_ID = $scope.approval_risk_main_model.approval_risk_id;
        if (!Approval_Risk_ID) {
            Approval_Risk_ID = "0";
        }
        QuantumFactory.insert_update_Approval_Risk(Approval_Risk, ActionType, Approval_Risk_ID).then(function mySuccess(response) {
            if (ActionType == "Insert" || ActionType == "Delete") {
                $scope.approval_risk_main_model = {};
                $scope.insert_update_Approval_Risk("Get");
            }
            else if (ActionType == "Get") {
                $scope.Approval_Risk_List = $.parseJSON(response.ActionResult.result[0]);
            }
        })
    }
    $scope.Create_Component_Types = function (type) {
        if (type == "Add") {
            $scope.component_type_main_model = {};
        }
        else if (type == "Delete" || type=="Edit") {
            $scope.component_type_main_model = this.x;
            if (type == "Delete") {
                fnConfirmBoxPopup("Do you want to delete this Component Type", "Delete Component Type").then((response) => {
                    if (response) {
                        $scope.insert_update_Component_Type("Delete");
                    }
                });
                
            }            
        }
    }

    $scope.insert_update_Component_Type = function (ActionType) {
        var Component_Type_ID = $scope.component_type_main_model.component_type_id;
        if (!Component_Type_ID) {
            Component_Type_ID = "0";
        }
        var Component_abbreviation = $scope.component_type_main_model.component_abbreviation;
        if (!Component_abbreviation) {
            Component_abbreviation = "";
        }
        var Component_Description = $scope.component_type_main_model.component_description;
        if (!Component_Description) {
            Component_Description = "";
        }
        var Component_Direction = $scope.component_type_main_model.component_direction;
        if (!Component_Direction) {
            Component_Direction = "0";
        }
        var Component_Area_Description = $scope.component_type_main_model.component_area_description;
        if (!Component_Area_Description) {
            Component_Area_Description = "";
        }
        var Sort_Order = $scope.component_type_main_model.sort_order;
        if (!Sort_Order) {
            Sort_Order = "0";
        }
        QuantumFactory.insert_update_Component_Type(Component_Type_ID, Component_abbreviation, Component_Description, Component_Direction, ActionType, Component_Area_Description, Sort_Order).then(function mySuccess(response) {
            if (ActionType == "Insert" || ActionType == "Delete") {
                $scope.component_type_main_model = {};
                $scope.insert_update_Component_Type("Get");
            }
            else if (ActionType == "Get") {
                $scope.ComponentTypeList = $.parseJSON(response.ActionResult.result[0]);
            }
        });
    }

    $scope.UpdateProject = function (ActionType) {
        var LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        var Project_ID = $scope.project_main_model.project_id;
        if (!Project_ID) {
            Project_ID = "0";
        }
        var Project_Name = $scope.project_main_model.project_name;
        var Project_Description = $scope.project_main_model.project_description;
        var Client_Feed_Channel_ID = $scope.project_main_model.client_feed_channel_id;
        if (!Client_Feed_Channel_ID) {
            Client_Feed_Channel_ID = "0";
        }
        var Client_Contact_Person_Feed_Channel_ID = $scope.project_main_model.client_contact_person_feed_channel_id;
        if (!Client_Contact_Person_Feed_Channel_ID) {
            Client_Contact_Person_Feed_Channel_ID = "0";
        }
        var Developer_Feed_Channel_ID = $scope.project_main_model.developer_feed_channel_id;
        if (!Developer_Feed_Channel_ID) {
            Developer_Feed_Channel_ID = "0";
        }
        var Developer_Contact_Person_Feed_Channel_ID = $scope.project_main_model.developer_contact_person_feed_channel_id;
        if (!Developer_Contact_Person_Feed_Channel_ID) {
            Developer_Contact_Person_Feed_Channel_ID = "0";
        }
        var Project_Type_ID = $scope.project_main_model.project_type_id;
        if (!Project_Type_ID) {
            Project_Type_ID = "0";
        }
        var Latitude = $scope.project_main_model.latitude;
        if (!Latitude) {
            Latitude = "0";
        }
        var Longitude = $scope.project_main_model.longitude;
        if (!Longitude) {
            Longitude = "0";
        }
        var Road_Width_adjacent_to_Project = $scope.project_main_model.road_width_adjacent_to_project;
        if (!Road_Width_adjacent_to_Project) {
            Road_Width_adjacent_to_Project = "0";
        }

        var Total_Plot_Area = $scope.project_main_model.total_plot_area;
        if (!Total_Plot_Area) {
            Total_Plot_Area = "0";
        }
        var PermissibleBUA = $scope.project_main_model.permissiblebua;
        if (!PermissibleBUA) {
            PermissibleBUA = "0";
        }

        var CompanyFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        if (!CompanyFeedChannelID) {
            CompanyFeedChannelID = "0";
        }
        var City_ID = $scope.project_main_model.city_id;
        if (!City_ID) {
            City_ID = "0";
        }
        var Region_ID = $scope.project_main_model.region_id;
        if (!Region_ID) {
            Region_ID = "0";
        }
        QuantumFactory.insert_qtm_project(LoginFeedChannelID, Project_ID, Project_Name, Project_Description, Client_Feed_Channel_ID,
                                                 Client_Contact_Person_Feed_Channel_ID, Developer_Feed_Channel_ID, Developer_Contact_Person_Feed_Channel_ID,
                                                 Project_Type_ID, Latitude, Longitude, Road_Width_adjacent_to_Project, Total_Plot_Area,
                                                 PermissibleBUA, ActionType, CompanyFeedChannelID, City_ID, Region_ID).then(function mySuccess(response) {
                                                     if (ActionType == "Insert") {
                                                         $scope.project_main_model = {};
                                                         $scope.UpdateProject("Get");
                                                     }
                                                     else if (ActionType == "Get") {
                                                         $scope.Project_List = $.parseJSON(response.ActionResult.result[0]);
                                                         $(".crmTab[tabtype='Projects']").removeClass("d-none");
                                                     }
                                                 });
    }

    $scope.GetProfileCompanyExecutives = function (EntityFeedChannelID) {
        var CompanyID = "0";
        var ind = $scope.EntityCompList.findIndex(x=>x.EntityFeedChannelID == EntityFeedChannelID);
        if (ind > -1) {
            CompanyID = $scope.EntityCompList[ind].Company_ID;
        }
        QuantumFactory.GetProfileCompanyExecutives(CompanyID).then(function mySuccess(response) {
            $scope.ProfileCompanyExecutives = response.data;
        });
    }

    $scope.UpdateProject("Get");

    $scope.Get_Project_Land_Parcels = function () {
        var obj = this.x;
        $scope.Selected_Project = obj;
        $scope.land_parcel_main_model.latitude = obj.latitude;
        $scope.land_parcel_main_model.longitude = obj.longitude;
        $scope.CreateLandParcel("Get");
    }

    $scope.Create_Project_Land_Parcel = function () {
        $scope.land_parcel_main_model = {};
        $scope.land_parcel_main_model.latitude = $scope.Selected_Project.latitude;
        $scope.land_parcel_main_model.longitude = $scope.Selected_Project.longitude;
    }

    $scope.CreateLandParcel = function (ActionType) {
        var Project_ID = $scope.Selected_Project.project_id;
        var Land_ID = $scope.land_parcel_main_model.land_id;
        if (!Land_ID) {
            Land_ID = 0;
        }
        var Land_Description = $scope.land_parcel_main_model.land_description;
        if (!Land_Description) {
            Land_Description = "";
        }
        var Land_Area = $scope.land_parcel_main_model.land_area;
        if (!Land_Area) {
            Land_Area = "0";
        }
        var Latitude = $scope.land_parcel_main_model.latitude;
        if (!Latitude) {
            Latitude = "0.0";
        }
        var Longitude = $scope.land_parcel_main_model.longitude;
        if (!Longitude) {
            Longitude = "0.0";
        }
        var CompanyFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        if (!CompanyFeedChannelID) {
            CompanyFeedChannelID = "0";
        }
        var Tenement_Density_PHA = $scope.land_parcel_main_model.tenement_density_pha;
        if (!Tenement_Density_PHA) {
            Tenement_Density_PHA = 0;
        }
        var Existing_Tenements = $scope.land_parcel_main_model.existing_tenements;
        if (!Existing_Tenements) {
            Existing_Tenements = 0;
        }
        var Incentive_Area_Per_Tenement = $scope.land_parcel_main_model.incentive_area_per_tenement;
        if (!Incentive_Area_Per_Tenement) {
            Incentive_Area_Per_Tenement = 0.0;
        }
        QuantumFactory.insert_update_project_land_details(Project_ID, Land_ID, Land_Description, Land_Area, Latitude, Longitude,
            ActionType, CompanyFeedChannelID, Tenement_Density_PHA, Existing_Tenements, Incentive_Area_Per_Tenement).then(function mySuccess(response) {

            if (ActionType == "Insert") {
                $scope.land_parcel_main_model = {};
                $scope.CreateLandParcel("Get");
            }
            else if (ActionType == "Get") {
                $scope.LandParcelList = $.parseJSON(response.ActionResult.result[0]);
            }
        });
    }

    $scope.EditLandParcels = function () {
        $scope.land_parcel_main_model = this.x;
    }
    $scope.Open_Single_Land_Parcel = function () {
        $scope.Selected_Land_Parcel_Details = this.x;
        $scope.land_chronology_model = {};
        $scope.land_chronology_model.cost_of_construction = 0;
        $scope.CreateLandChronology("Get");

    }

    $scope.CreateLandChronology = function (ActionType) {
        var Project_Chronology_ID = $scope.land_chronology_model.project_chronology_id;
        if (!Project_Chronology_ID) {
            Project_Chronology_ID = 0;
        }
        var Project_ID = $scope.Selected_Project.project_id;
        if (!Project_ID) {
            Project_ID = "0";
        }
        var Land_ID = $scope.Selected_Land_Parcel_Details.land_id;
        if (!Land_ID) {
            Land_ID = "0";
        }
        var Value_Type_ID = $scope.land_chronology_model.value_type_id;
        if (!Value_Type_ID) {
            Value_Type_ID = "0";
        }
        //var Value_Date = "";

        //if ($scope.land_chronology_model.value_date) {
        //    Value_Date = GetSqlFormatDate($scope.land_chronology_model.value_date);
        //}

        var Approval_ID = $scope.land_chronology_model.approval_id;
        if (!Approval_ID) {
            Approval_ID = "0";
        }

        var Approval_Date = "";
        if ($scope.land_chronology_model.approval_date) {
            Approval_Date = GetSqlFormatDate($scope.land_chronology_model.approval_date);
        }

        var Development_Authority_ID = $scope.land_chronology_model.development_authority_id;
        if (!Development_Authority_ID) {
            Development_Authority_ID = "0";
        }
        var Zone_ID = $scope.land_chronology_model.zone_id;
        if (!Zone_ID) {
            Zone_ID = "0";
        }
        var DCR_ID = $scope.land_chronology_model.dcr_id;
        if (!DCR_ID) {
            DCR_ID = "0";
        }
        var DCR_Rule_ID = $scope.land_chronology_model.dcr_rule_id;
        if (!DCR_Rule_ID) {
            DCR_Rule_ID = "0";
        }
        var Cost_of_Land = $scope.land_chronology_model.cost_of_land;
        if (!Cost_of_Land) {
            Cost_of_Land = "0";
        }
        var Cost_of_Construction = $scope.land_chronology_model.cost_of_construction;
        if (!Cost_of_Construction) {
            Cost_of_Construction = "0";
            if (ActionType == "Insert") {
                ShowToastPopup("Please enter Construction Cost");
                return false;
            }            
        }

        var Permissible_FSI = $scope.land_chronology_model.permissible_fsi;
        if (!Permissible_FSI) {
            Permissible_FSI = "0";
        }

        var CompanyFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        if (!CompanyFeedChannelID) {
            CompanyFeedChannelID = "0";
        }
        QuantumFactory.insert_update_Project_Chronology(Project_Chronology_ID, Project_ID, Land_ID, Approval_ID, Approval_Date,
                    Value_Type_ID, Development_Authority_ID, Zone_ID, DCR_ID, DCR_Rule_ID,
                    Cost_of_Land, Cost_of_Construction, Permissible_FSI, ActionType, CompanyFeedChannelID).then(function mySuccess(response) {
                        if (ActionType == "Insert") {
                            $("#quantum_create_land_chronology").modal("close");
                $scope.land_chronology_model = {};
                $scope.CreateLandChronology("Get");
            }
            else if (ActionType == "Get") {
                $scope.LandChronologyList = $.parseJSON(response.ActionResult.result[0]);
            }
        });
    }
    function GetSqlFormatDate(value) {
        value = value.replace(",", "").split(" ");
        date = value[1];
        mon = value[0];
        year = value[2];
        mon = month_list.findIndex(x => x == mon) + 1;

        if (mon < 10) {
            mon = "0" + mon;
        }
        value = year + "-" + mon + "-" + date;
        return value;
    }

    $scope.Create_Project_Land_Chronology = function (type) {
        $(".chronology_value_type_desc").html("Select");
        $(".chronology_DA_desc").html("Select");
        $(".chronology_DCR_desc").html("Select");
        $(".chronology_DCR_Zone_desc").html("Select");
        $(".chronology_DCR_Rule_desc").html("Select");
        
        if (type == "Edit") {
            let value = this.x;
            $(".chronology_value_type_desc").html(value.value_type);
            $(".chronology_DA_desc").html(value.development_authority_abbvt);
            $(".chronology_DCR_desc").html(value.dcr_abbreviation);
            $(".chronology_DCR_Zone_desc").html(value.zone_description);
            $(".chronology_DCR_Rule_desc").html(value.dcr_rule_description);
            $scope.land_chronology_model = value;
            $scope.Selected_DCR.dcr_id = value.dcr_id;
            var approval_date = value.approval_date_formatted;
            $scope.land_chronology_model.approval_date = InputDateFormat(approval_date);
           
        }
        if (type == "Add" || type == "Edit") {
            $scope.insert_update_Development_Authority("Get");
            $scope.insert_update_DCR_Zones("Get");
            $scope.insert_update_Development_Control_Rules("Get");
            $scope.insert_update_DCR_Rules_Details("Get");
            $scope.insert_update_Value_types("Get");
        }
    }


    $scope.BindCurrency = function () {
        QuantumFactory.BindCurrency().then(function mySuccess(response) {
            $scope.CurrencyList = $.parseJSON(response.ActionResult.result[0]).table;            
        });
    }

    $scope.show_country_name = function () {
        QuantumFactory.show_country_name().then(function mySuccess(response) {
            $scope.Country_List = $.parseJSON(response.ActionResult.result[0]);
            var ind = $scope.Country_List.findIndex(x=>x.name == "India");
            if (ind > -1) {
                $scope.develp_authority_main_model.country_id = $scope.Country_List[ind].country_id;
                $scope.show_state_name($scope.develp_authority_main_model.country_id);
            }
        });
    }

    $scope.show_state_name = function (country_id) {
        QuantumFactory.show_state_name(country_id).then(function mySuccess(response) {
            $scope.State_List = $.parseJSON(response.ActionResult.result[0]);
        });
    }

    $scope.Create_Development_Authority = function (type) {
        if (type == "Add" || type == "Edit") {
            $(".Develp_Country").html("Select");
            $(".Develp_State").html("Select");
            $scope.show_country_name();
        }
        if (type == "Get") {
            $scope.GetAllPages();
            $scope.insert_update_Development_Authority("Get");
        }
        if (type == "Add") {
            
            $scope.develp_authority_main_model = {};
        }
        else if (type == "Delete" || type == "Edit") {
            $scope.develp_authority_main_model = this.x;
            if (type == "Edit") {
                $(".Develp_Country").html(this.x.country_name);
                $(".Develp_State").html(this.x.state_name);
            }
            
            if (type == "Delete") {
                fnConfirmBoxPopup("Do you want to delete this Development Authority", "Delete Development Authority").then((response) => {
                    if (response) {
                        $scope.insert_update_Development_Authority("Delete");
                    }
                });
                
            }
        }
    }

    $scope.insert_update_Development_Authority = function (ActionType) {
        var Development_Authority_ID = $scope.develp_authority_main_model.development_authority_id;
        if (!Development_Authority_ID) {
            Development_Authority_ID = "0";
        }
        var Development_Authority_Abbvt = $scope.develp_authority_main_model.development_authority_abbvt;
        if (!Development_Authority_Abbvt) {
            Development_Authority_Abbvt = "";
        }
        var Development_Authority_Description = $scope.develp_authority_main_model.development_authority_description;
        if (!Development_Authority_Description) {
            Development_Authority_Description = "";
        }
        var Country_ID = $scope.develp_authority_main_model.country_id;
        if (!Country_ID) {
            Country_ID = "0";
        }
        var State_ID = $scope.develp_authority_main_model.state_id;
        if (!State_ID) {
            State_ID = "0";
        }
        var DA_FeedChannel_ID = $scope.develp_authority_main_model.da_feedchannel_id;
        if (!DA_FeedChannel_ID) {
            DA_FeedChannel_ID = "0";
        }
        QuantumFactory.insert_update_Development_Authority(Development_Authority_ID, Development_Authority_Abbvt, Development_Authority_Description,
             Country_ID, State_ID, ActionType, DA_FeedChannel_ID).then(function mySuccess(response) {
                 if (ActionType == "Insert" || ActionType == "Delete") {
                     $scope.develp_authority_main_model = {};
                     $scope.insert_update_Development_Authority("Get");
                 }
                 else if (ActionType == "Get") {
                     $scope.Development_Authority_List = $.parseJSON(response.ActionResult.result[0]);
                 }
            
        });
    }

    $scope.Create_Development_Control_Rules = function (type) {
        if (type == "Add" || type == "Edit") {
            $(".Develp_Country").html("Select");
            $(".Develp_State").html("Select");
            $scope.show_country_name();

        }
        if (type == "Add") {

            $scope.dcr_main_model = {};
        }
        else if (type == "Delete" || type == "Edit") {
            $scope.dcr_main_model = this.x;

            $scope.dcr_main_model.applicablefrom = InputDateFormat(this.x.applicablefrom_formatted);

            $(".Develp_Country").html(this.x.country_name);
            $(".Develp_State").html(this.x.state_name);
            if (type == "Delete") {
                fnConfirmBoxPopup("Do you want to delete this Development Control Rules", "Delete Development Control Rules").then((response) => {
                    if (response) {
                        $scope.insert_update_Development_Control_Rules("Delete");
                    }
                });
                
            }
        }
    }

    function InputDateFormat(date) {
        var approval_date = date.split("-");
        var day = parseInt(approval_date[0]);
        var mon = approval_date[1];
        var year = parseInt(approval_date[2]);
        if (day < 10) {
            day = "0" + day;
        }
        //mon = parseInt(mon) - 1;
        //mon = month_list[mon];
        approval_date = mon + " " + day + ", " + year;
        return approval_date;
        
    }


    $scope.Create_DCR_Zones = function (type) {
        if (type == "Add" || type == "Edit") {
            $(".Develp_Country").html("Select");            
        }
        if (type == "Add") {
            $scope.DCR_Zones_main_model = {};
        }
        else if (type == "Delete" || type == "Edit") {
            $scope.DCR_Zones_main_model = this.x;
            $(".DCR_Desc").html(this.x.dcr_description);
            if (type == "Delete") {
                fnConfirmBoxPopup("Do you want to delete this DCR Zones", "Delete DCR Zones").then((response) => {
                    if (response) {
                        $scope.insert_update_DCR_Zones("Delete");
                    }
                });
            }
        }
    }

    $scope.insert_update_DCR_Zones = function (ActionType) {
        var DCR_ID = $scope.Selected_DCR.dcr_id;
        if (!DCR_ID) {
            DCR_ID = "0";
        }
        var DCR_Zone_ID = $scope.DCR_Zones_main_model.dcr_zone_id;
        if (!DCR_Zone_ID) {
            DCR_Zone_ID = "0";
        }
        var Zone_Abbreviation = $scope.DCR_Zones_main_model.zone_abbreviation;
        if (!Zone_Abbreviation) {
            Zone_Abbreviation = "";
        }
        var Zone_Description = $scope.DCR_Zones_main_model.zone_description;
        if (!Zone_Description) {
            Zone_Description = "";
        }
        QuantumFactory.insert_update_DCR_Zones(DCR_ID, DCR_Zone_ID, Zone_Abbreviation, Zone_Description, ActionType).then(function mySuccess(response) {
            if (ActionType == "Insert" || ActionType == "Delete") {
                $scope.DCR_Zones_main_model = {};
                $scope.insert_update_DCR_Zones("Get");
            }
            else if (ActionType == "Get") {
                $scope.Zone_List = $.parseJSON(response.ActionResult.result[0]);
            }
            
        });
    }

    $scope.Create_Value_Type = function (type) {
        if (type == "Add") {
            $scope.value_type_main_model = {};
        }
        else if (type == "Delete" || type == "Edit") {
            $scope.value_type_main_model = this.x;
            if (type == "Delete") {
                fnConfirmBoxPopup("Do you want to delete this Value Types", "Delete Value Types").then((response) => {
                    if (response) {
                        $scope.insert_update_Value_types("Delete");
                    }
                });
            }
        }
    }

    $scope.insert_update_Value_types = function (ActionType) {
        var Value_Type_ID = $scope.value_type_main_model.value_type_id;
        if (!Value_Type_ID) {
            Value_Type_ID = "0";
        }
        var Value_Type = $scope.value_type_main_model.value_type;
        if (!Value_Type) {
            Value_Type = "";
        }
        var Sort_Order = $scope.value_type_main_model.sort_order;
        if (!Sort_Order) {
            Sort_Order = "0";
        }
        QuantumFactory.insert_update_Value_types(Value_Type_ID, Value_Type, Sort_Order, ActionType).then(function mySuccess(response) {
            if (ActionType == "Insert" || ActionType == "Delete") {
                $scope.value_type_main_model = {};
                $scope.insert_update_Value_types("Get");
            }
            else if (ActionType == "Get") {
                $scope.Value_Type_List = $.parseJSON(response.ActionResult.result[0]);
            }
            
        });
    }

    $scope.insert_update_Development_Control_Rules = function (ActionType) {
        var DCR_ID = $scope.dcr_main_model.dcr_id;
        if (!DCR_ID) {
            DCR_ID = "0";
        }
        var DCR_Abbreviation = $scope.dcr_main_model.dcr_abbreviation;
        if (!DCR_Abbreviation) {
            DCR_Abbreviation = "";
        }
        var DCR_Description = $scope.dcr_main_model.dcr_description;
        if (!DCR_Description) {
            DCR_Description = "";
        }
        var Country_ID = $scope.dcr_main_model.country_id;
        if (!Country_ID) {
            Country_ID = "0";
        }
        var State_ID = $scope.dcr_main_model.state_id;
        if (!State_ID) {
            State_ID = "0";
        }
        var ApplicableFrom = "";
        if ($scope.dcr_main_model.applicablefrom) {
            ApplicableFrom = GetSqlFormatDate($scope.dcr_main_model.applicablefrom);
        }
        var DCR_FeedChannel_ID = $scope.dcr_main_model.dcr_feedchannel_id;
        if (!DCR_FeedChannel_ID) {
            DCR_FeedChannel_ID = "0";
        }        
        var Album_ID = $scope.dcr_main_model.album_id;
        if (!Album_ID) {
            Album_ID = "0";
        }
        QuantumFactory.insert_update_Development_Control_Rules(DCR_ID, DCR_Abbreviation, DCR_Description, Country_ID, State_ID,
            ApplicableFrom, ActionType, DCR_FeedChannel_ID, Album_ID).then(function mySuccess(response) {
            if (ActionType == "Insert" || ActionType == "Delete") {
                $scope.dcr_main_model = {};
                
                $scope.insert_update_Development_Control_Rules("Get");
            }
            else if (ActionType == "Get") {
                $scope.DCR_Control_Rules_List = $.parseJSON(response.ActionResult.result[0]);
            }
        });
    }

    $scope.Open_Single_DCR = function () {
        $scope.Selected_DCR = this.x;
    }


    $scope.Open_Land_Chronology = function (type) {
        $scope.Selected_Land_Chronology = this.x;
        if (type == "Approvals") {
            $scope.insert_update_Project_Approvals("Get");
        }
        else {
            $scope.Popup_Type = "Deductions";
            $(".deduction_addition_tabs").find(".tab>a").removeClass("active");
            $(".deduction_addition_tabs").find(".tab:first-child>a").addClass("active");
            $(".deduction_addition_divs").find(".crmTab").addClass("d-none");
            $(".deduction_addition_divs").find(".crmTab:first-child").removeClass("d-none");
            $scope.CreateLandDeductionAdditions("Get Deductions");
        }
    }
    $scope.isOthers = false;
    $scope.Create_Deduction_Additions = function (type, PopupType) {
        $scope.Popup_Type = PopupType;
        $(".component_type_desc").html("Select");
        $(".project_type_desc").html("Select");
        if (PopupType == "Others") {
            $scope.isOthers = true;
        }
        if (type == "Delete") {
            $scope.land_deduct_add_main_model.project_land_deduct_add_id = this.x.project_land_deduct_add_id;
            $scope.CreateLandDeductionAdditions(type);
        }
        else if (type == "Edit") {
            $scope.insert_update_Project_Type("Get");
            $scope.insert_update_Component_Type("Get");
            var values = this.x;
            $(".component_type_desc").html(values.component_description);
            $(".project_type_desc").html(values.project_type);
            //setTimeout(function () {
                $scope.land_deduct_add_main_model = values;
            //},1000)
        }
        else {
            $scope.land_deduct_add_main_model = {};
            $scope.insert_update_Project_Type("Get");
            $scope.insert_update_Component_Type("Get");
        }
    }


    $scope.CreateLandDeductionAdditions = function (ActionType, To_Project_Chronology_ID) {
        if (ActionType == "Get Additions") {
            $scope.Popup_Type = "Additions";
        }
        else if (ActionType == "Get Deductions") {
            $scope.Popup_Type = "Deductions";
        }
        else if (ActionType == "Get Others") {
            $scope.Popup_Type = "Others";
        }
        var CompanyFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        if (!CompanyFeedChannelID) {
            CompanyFeedChannelID = "0";
        }

        var Project_ID = $scope.Selected_Project.project_id;
        var Land_ID = $scope.Selected_Land_Parcel_Details.land_id;
        if (!Land_ID) {
            Land_ID = 0;
        }
        
        var Project_Chronology_ID = $scope.Selected_Land_Chronology.project_chronology_id;
        if (!Project_Chronology_ID) {
            Project_Chronology_ID = 0;
        }
            
        var Component_Type_ID = $scope.land_deduct_add_main_model.component_type_id;
        if (!Component_Type_ID) {
            Component_Type_ID = 0;
        }
        var Project_Type_ID = $scope.land_deduct_add_main_model.project_type_id;
        if (!Project_Type_ID) {
            Project_Type_ID = 0;
        }
        var Area = $scope.land_deduct_add_main_model.area;
        if (!Area) {
            Area = 0;
        }
        var Entry_Type_ID = 3;
        if ($scope.Popup_Type == "Deductions") {
            if (Area.toString().indexOf("-") == -1) {
                Area = "-" + Area;
            }            
            Entry_Type_ID = 1;
        }
        else if ($scope.Popup_Type == "Additions") {            
            Entry_Type_ID = 2;
        }
        var Remarks = $scope.land_deduct_add_main_model.remarks;
        if (!Remarks) {
            Remarks = "";
        }
        var Project_Land_Deduct_Add_ID = $scope.land_deduct_add_main_model.project_land_deduct_add_id;
        if (!Project_Land_Deduct_Add_ID) {
            Project_Land_Deduct_Add_ID = 0;
        }
        var Sort_Order = $scope.land_deduct_add_main_model.sort_order;
        if (!Sort_Order) {
            Sort_Order = 0;
        }
        if (!To_Project_Chronology_ID) {
            To_Project_Chronology_ID = 0;
        }
        QuantumFactory.insert_update_Project_Land_Deductions_Additions(CompanyFeedChannelID, Project_ID, Land_ID, Project_Chronology_ID,
             Component_Type_ID, Area, Remarks, Project_Land_Deduct_Add_ID, ActionType, Entry_Type_ID, Project_Type_ID, Sort_Order, To_Project_Chronology_ID).then(function mySuccess(response) {
                 if (ActionType == "Insert" || ActionType == "Delete") {
                     $scope.land_deduct_add_main_model = {};
                     var callType = "Get Others";
                     if ($scope.Popup_Type == "Deductions")
                     {
                         callType = "Get Deductions";
                     }
                     else if ($scope.Popup_Type == "Additions") {
                         callType = "Get Additions";                         
                     }
                     $scope.CreateLandDeductionAdditions(callType);
                 }
                 else if (ActionType == "Get Deductions") {
                     $scope.LandDeductionList = $.parseJSON(response.ActionResult.result[0]).table;
                     $scope.LandDeductionTotal = $.parseJSON(response.ActionResult.result[0]).table1;
                 }
                 else if (ActionType == "Get Additions") {
                     $scope.LandAdditionList = $.parseJSON(response.ActionResult.result[0]).table;
                     $scope.LandAdditionTotal = $.parseJSON(response.ActionResult.result[0]).table1;
                 }
                 else if (ActionType == "Get Others") {
                     $scope.LandOthersList = $.parseJSON(response.ActionResult.result[0]).table;
                     $scope.LandOthersTotal = $.parseJSON(response.ActionResult.result[0]).table1;
                 }
                 else if (ActionType == "Copy") {
                     ShowToastPopup("Copied..!");
                 }
             })
    }

    $scope.Create_DCR_Rule_Component_Multiplier_Basis = function (type) {        
        if (type == "Add") {
            $scope.dcr_rule_comp_multi_basis = {};
        }
        else if (type == "Delete" || type == "Edit") {
            $scope.dcr_rule_comp_multi_basis = this.x;
            if (type == "Delete") {
                fnConfirmBoxPopup("Do you want to delete this Multiplier Basis", "Delete Multiplier Basis").then((response) => {
                    if (response) {
                        $scope.insert_update_DCR_Rule_Component_Multiplier_Basis("Delete");
                    }
                });
            }
        }
    }


    $scope.insert_update_DCR_Rule_Component_Multiplier_Basis = function (ActionType) {
        var DCR_Rule_Component_Multiplier_Basis_ID = $scope.dcr_rule_comp_multi_basis.dcr_rule_component_multiplier_basis_id;
        if (!DCR_Rule_Component_Multiplier_Basis_ID) {
            DCR_Rule_Component_Multiplier_Basis_ID = "0";
        }
        var DCR_Rule_Component_Multiplier_Basis = $scope.dcr_rule_comp_multi_basis.dcr_rule_component_multiplier_basis;
        if (!DCR_Rule_Component_Multiplier_Basis) {
            DCR_Rule_Component_Multiplier_Basis = "";
        }
        QuantumFactory.insert_update_DCR_Rule_Component_Multiplier_Basis(DCR_Rule_Component_Multiplier_Basis_ID, DCR_Rule_Component_Multiplier_Basis, ActionType).then(function mySuccess(response) {
            if (ActionType == "Insert" || ActionType == "Delete") {
                $scope.dcr_rule_comp_multi_basis = {};
                $scope.insert_update_DCR_Rule_Component_Multiplier_Basis("Get");
            }
            else if (ActionType == "Get") {
                $scope.DCR_Rule_Component_Multiplier_Basis_List = $.parseJSON(response.ActionResult.result[0]);
            }
        })
    }

    $scope.Create_DCR_Rule_Matrix_Lookup_Value = function (type) {
        if (type == "Add" || type == "Edit") {
            $(".dcr_lookup_desc").html("Select");
            $(".dcr_rule_lookup_desc").html("Select");
            $(".dcr_rule_matrix_lookup_desc").html("Select");
            
            //$scope.insert_update_DCR_Rules_Details("Get");
            //$scope.insert_update_DCR_Rule_Matrix("Get");
            $scope.insert_update_DCR_Rule_Matrix_Lookup_Parameters("Get");
        }
        if (type == "Add") {
            $scope.dcr_rule_comp_matrix_lookup_value = {};
        }
        else if (type == "Delete" || type == "Edit") {
            $scope.dcr_rule_comp_matrix_lookup_value = this.x;
            $(".dcr_lookup_desc").html(this.x.dcr_abbreviation);
            $(".dcr_rule_lookup_desc").html(this.x.dcr_rule_abbreviation);
            $(".dcr_rule_matrix_lookup_desc").html(this.x.dcr_rule_matrix_description);
            if (type == "Delete") {
                fnConfirmBoxPopup("Do you want to delete this Lookup Parameters", "Delete Lookup Parameters").then((response) => {
                    if (response) {
                        $scope.insert_update_DCR_Rule_Matrix_Lookup_Parameters_Value("Delete");
                    }
                });
            }
        }
    }


    $scope.insert_update_DCR_Rule_Matrix_Lookup_Parameters_Value = function (ActionType) {
        
        var DCR_ID = $scope.Selected_DCR.dcr_id;
        if (!DCR_ID) {
            DCR_ID = "0";
        }
        var DCR_RULE_ID = $scope.Selected_DCR_Rule_Matrix_Details.dcr_rule_id;
        if (!DCR_RULE_ID) {
            DCR_RULE_ID = "0";
        }
        var DCR_Rule_Matrix_ID = $scope.Selected_DCR_Rule_Matrix_Details.dcr_rule_matrix_id;
        if (!DCR_Rule_Matrix_ID) {
            DCR_Rule_Matrix_ID = "0";
        }
        var Matrix_Lookup_ParameterID1 = $scope.dcr_rule_comp_matrix_lookup_value.matrix_lookup_parameterid1;
        if (!Matrix_Lookup_ParameterID1) {
            Matrix_Lookup_ParameterID1 = "0";
        }
        var Matrix_Lookup_ParameterID2 = $scope.dcr_rule_comp_matrix_lookup_value.matrix_lookup_parameterid2;
        if (!Matrix_Lookup_ParameterID2) {
            Matrix_Lookup_ParameterID2 = "0";
        }

        QuantumFactory.insert_update_DCR_Rule_Matrix_Lookup_Parameters_Value(DCR_ID, DCR_RULE_ID,
                                                                DCR_Rule_Matrix_ID, Matrix_Lookup_ParameterID1, Matrix_Lookup_ParameterID2, ActionType).then(function mySuccess(response) {
            if (ActionType == "Insert" || ActionType == "Delete") {
                $scope.dcr_rule_comp_matrix_lookup_value = {};
                $scope.insert_update_DCR_Rule_Matrix_Lookup_Parameters_Value("Get");
            }
            else if (ActionType == "Get") {
                $scope.DCR_Rule_Matrix_List_Lookup_Value = $.parseJSON(response.ActionResult.result[0]);
            }
        })
    }

    $scope.Create_DCR_Rule_Matrix_Lookup = function (type) {
        
        if (type == "Add") {
            $scope.dcr_rule_comp_matrix_lookup = {};
        }
        else if (type == "Delete" || type == "Edit") {
            $scope.dcr_rule_comp_matrix_lookup = this.x;
            if (type == "Delete") {
                fnConfirmBoxPopup("Do you want to delete this Lookup Parameters", "Delete Lookup Parameters").then((response) => {
                    if (response) {
                        $scope.insert_update_DCR_Rule_Matrix_Lookup_Parameters("Delete");
                    }
                });
            }
        }
    }


    $scope.insert_update_DCR_Rule_Matrix_Lookup_Parameters = function (ActionType) {
        var Matrix_Lookup_Parameter_ID = $scope.dcr_rule_comp_matrix_lookup.matrix_lookup_parameter_id;
        if (!Matrix_Lookup_Parameter_ID) {
            Matrix_Lookup_Parameter_ID = "0";
        }
        
        var Matrix_Lookup_Parameter = $scope.dcr_rule_comp_matrix_lookup.matrix_lookup_parameter;
        if (!Matrix_Lookup_Parameter) {
            Matrix_Lookup_Parameter = "";
        }
        var sort_order = $scope.dcr_rule_comp_matrix_lookup.sort_order;
        if (!sort_order) {
            sort_order = "0";
        }

        QuantumFactory.insert_update_DCR_Rule_Matrix_Lookup_Parameters(Matrix_Lookup_Parameter_ID, Matrix_Lookup_Parameter, sort_order, ActionType).then(function mySuccess(response) {
            if (ActionType == "Insert" || ActionType == "Delete") {
                $scope.dcr_rule_comp_matrix_lookup = {};
                $scope.insert_update_DCR_Rule_Matrix_Lookup_Parameters("Get");
            }
            else if (ActionType == "Get") {
                $scope.DCR_Rule_Matrix_List_Lookup = $.parseJSON(response.ActionResult.result[0]);
            }
       })
    }

    $scope.Create_DCR_Applicable = function (type) {
        if (type == "Add" || type == "Edit") {
            $(".DCR_app_Desc").html("Select");
            $(".DCR_app_state").html("Select");
            $(".DCR_app_city").html("Select");
            $(".DCR_app_region").html("Select");
            $scope.insert_update_Development_Authority("Get");
            $scope.show_state_name(1);
        }
        if (type == "Add") {
            $scope.DCR_Applicability_main_model = {};
        }
        else if (type == "Delete" || type == "Edit") {
            $scope.DCR_Applicability_main_model = this.x;
            $(".DCR_app_Desc").html(this.x.dcr_abbreviation);
            $(".DCR_app_state").html(this.x.state_name);
            $scope.GetAllCities(this.x.state_id)
            $(".DCR_app_city").html(this.x.district_name);
            $scope.ode_get_location_search('',0,0,0,1,this.x.city_id);
            $(".DCR_app_region").html(this.x.region_name);
            $(".DCR_app_DA_desc").html(this.x.development_authority_abbvt);

            if (type == "Delete") {
                fnConfirmBoxPopup("Do you want to delete this DCR Applicability", "Delete DCR Applicability").then((response) => {
                    if (response) {
                        $scope.insert_update_DCR_Applicability("Delete");
                    }
                });
            }
        }
    }

    $scope.insert_update_DCR_Applicability = function (ActionType) {
        var DCR_ID = $scope.Selected_DCR.dcr_id;
        if (!DCR_ID) {
            DCR_ID = "0";
        }
        var State_ID = $scope.DCR_Applicability_main_model.state_id;
        if (!State_ID) {
            State_ID = "0";
        }
        var City_ID = $scope.DCR_Applicability_main_model.city_id;
        if (!City_ID) {
            City_ID = "0";
        }
        var Region_ID = $scope.DCR_Applicability_main_model.region_id;
        if (!Region_ID) {
            Region_ID = "0";
        }
        var Area = $scope.DCR_Applicability_main_model.area;
        if (!Area) {
            Area = "0";
        }
        var DCR_Applicability_ID = $scope.DCR_Applicability_main_model.dcr_applicability_id;
        if (!DCR_Applicability_ID) {
            DCR_Applicability_ID = "0";
        }
        var Development_Authority_ID = $scope.DCR_Applicability_main_model.development_authority_id;
        if (!Development_Authority_ID) {
            Development_Authority_ID = "0";
        }
        QuantumFactory.insert_update_DCR_Applicability(DCR_ID, State_ID, City_ID, Region_ID, Area, DCR_Applicability_ID, ActionType,Development_Authority_ID).then(function mySuccess(response) {
            if (ActionType == "Insert" || ActionType == "Delete") {
                $scope.DCR_Applicability_main_model = {};
                $scope.insert_update_DCR_Applicability("Get");
            }
            else if (ActionType == "Get") {
                $scope.DCR_Applicability_List = $.parseJSON(response.ActionResult.result[0]);
            }
        })
    }


    $scope.Create_DCR_Rules_Details = function (type) {
        if (type == "Add" || type == "Edit") {
            $(".DCR_Desc").html("Select");
            
        }
        if (type == "Add") {
            $scope.DCR_Rules_main_model = {};
        }
        else if (type == "Delete" || type == "Edit") {
            $scope.DCR_Rules_main_model = this.x;
            $(".DCR_Desc").html(this.x.dcr_description);
            if (type == "Delete") {
                fnConfirmBoxPopup("Do you want to delete this DCR Rules Details", "Delete DCR Rules Details").then((response) => {
                    if (response) {
                        $scope.insert_update_DCR_Rules_Details("Delete");
                    }
                });
            }
        }
    }

    $scope.insert_update_DCR_Rules_Details = function (ActionType, To_DCR_Rule_ID) {
        var DCR_ID = $scope.Selected_DCR.dcr_id;
        if (!DCR_ID) {
            DCR_ID = "0";
        }
        var DCR_Rule_ID = $scope.DCR_Rules_main_model.dcr_rule_id;
        if (!DCR_Rule_ID) {
            DCR_Rule_ID = "0";
        }
        var DCR_Rule_Abbreviation = $scope.DCR_Rules_main_model.dcr_rule_abbreviation;
        if (!DCR_Rule_Abbreviation) {
            DCR_Rule_Abbreviation = "";
        }
        var DCR_Rule_Description = $scope.DCR_Rules_main_model.dcr_rule_description;
        if (!DCR_Rule_Description) {
            DCR_Rule_Description = "";
        }
        var Album_ID = $scope.DCR_Rules_main_model.album_id;
        if (!Album_ID) {
            Album_ID = "0";
        }
        QuantumFactory.insert_update_DCR_Rules_Details(DCR_ID, DCR_Rule_ID, DCR_Rule_Abbreviation, DCR_Rule_Description, ActionType,Album_ID,To_DCR_Rule_ID).then(function mySuccess(response) {
            if (ActionType == "Insert" || ActionType == "Delete") {
                $scope.DCR_Rules_main_model = {};
                if (ActionType == "Delete") {
                    var obj = $.parseJSON(response.ActionResult.result[0]);
                    if (obj.length > 0) {
                        ShowToastPopup(obj[0].result);
                    }
                }
                $scope.insert_update_DCR_Rules_Details("Get");
            }
            else if (ActionType == "Get") {
                $scope.DCR_Rule_List = $.parseJSON(response.ActionResult.result[0]);
            }
            else if (ActionType == "Copy") {
                ShowToastPopup("Copied..!");
            }
        });
    }
    $scope.Create_DCR_Rules_Components = function (type) {
        if (type == "Add" || type == "Edit") {
            $(".DCR_Comp_Desc").html("Select");
            $(".DCR_Rule_Comp_Desc").html("Select");
            $(".DCR_Comp_type_Desc").html("Select");
            
            $scope.insert_update_DCR_Rules_Details("Get");
            $scope.insert_update_Component_Type("Get");
        }
        if (type == "Add") {
            $scope.DCR_Component_main_model = {};
        }
        else if (type == "Delete" || type == "Edit") {
            $scope.DCR_Component_main_model = this.x;
            $scope.DCR_Component_main_model.effective_date = InputDateFormat(this.x.effective_date_formatted);
            $(".DCR_Comp_Desc").html(this.x.dcr_abbreviation);
            $(".DCR_Rule_Comp_Desc").html(this.x.dcr_rule_abbreviation);
            $(".DCR_Comp_type_Desc").html(this.x.component_description);

            if (type == "Delete") {
                fnConfirmBoxPopup("Do you want to delete this DCR Rules Components", "Delete DCR Rules Components").then((response) => {
                    if (response) {
                        $scope.insert_update_DCR_Rules_Components("Delete");
                    }
                });
            }
        }
    }

    $scope.Open_Single_DCR_Rule_Details = function () {
        $scope.Selected_DCR_Rule_Details = this.x;
        $scope.insert_update_DCR_Rules_Components("Get");
    }

    $scope.Open_Single_DCR_Rule_Matrix_Details = function () {
        $scope.Selected_DCR_Rule_Matrix_Details = this.x;
        $scope.insert_update_DCR_Rule_Matrix_Lookup_Parameters_Value("Get");
    }

    $scope.Open_Single_DCR_Rule_Matrix_Value_Details = function () {
        $scope.Selected_DCR_Rule_Matrix_Value = this.x;
        $scope.insert_update_DCR_Rule_Matrix_Values("Get");
    }

    $scope.Create_DCR_Rule_Matrix_Value = function (type) {
        if (type == "Add") {
            $scope.matrix_values_main_model = {};
        }
        else if (type == "Delete" || type == "Edit") {
            $scope.matrix_values_main_model = this.x;
            if (type == "Delete") {
                fnConfirmBoxPopup("Do you want to delete this DCR Rules Matrix Value", "Delete DCR Rules Matrix Value").then((response) => {
                    if (response) {
                        $scope.insert_update_DCR_Rule_Matrix_Values("Delete");
                    }
                });
            }
        }
    }

    $scope.insert_update_DCR_Rule_Matrix_Values = function (ActionType) {
        var DCR_ID = $scope.Selected_DCR.dcr_id;
        if (!DCR_ID) {
            DCR_ID = "0";
        }
        var DCR_RULE_ID = $scope.Selected_DCR_Rule_Matrix_Details.dcr_rule_id;
        if (!DCR_RULE_ID) {
            DCR_RULE_ID = "0";
        }
        var DCR_Rule_Matrix_ID = $scope.Selected_DCR_Rule_Matrix_Details.dcr_rule_matrix_id;
        if (!DCR_Rule_Matrix_ID) {
            DCR_Rule_Matrix_ID = "0";
        }
        var LookupParameter1 = $scope.matrix_values_main_model.lookupparameter1;
        if (!LookupParameter1) {
            LookupParameter1 = "0.0";
        }
        var LookupParameter2 = $scope.matrix_values_main_model.lookupparameter2;
        if (!LookupParameter2) {
            LookupParameter2 = "0.0";
        }
        var MatrixValue = $scope.matrix_values_main_model.matrixvalue;
        if (!MatrixValue) {
            MatrixValue = "0.0";
        }
        QuantumFactory.insert_update_DCR_Rule_Matrix_Values(DCR_ID, DCR_RULE_ID, DCR_Rule_Matrix_ID, LookupParameter1, LookupParameter2, MatrixValue, ActionType).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            if (ActionType == "Insert" || ActionType == "Delete") {
                $scope.matrix_values_main_model = {};
                $scope.insert_update_DCR_Rule_Matrix_Values("Get");
            }
            else if (ActionType == "Get") {
                $scope.DCR_Rule_Matrix_Values_List = obj.table;
            }
            else if (ActionType == "Show Matrix") {
                $scope.Matrix_Cols_List = obj.table;
                $scope.MatrixList = obj.table1;
            }
        })
    }

    $scope.insert_update_DCR_Rules_Components = function (ActionType) {
        var DCR_ID = $scope.Selected_DCR.dcr_id;
        if (!DCR_ID) {
            DCR_ID = "0";
        }
        var DCR_Rule_ID = $scope.Selected_DCR_Rule_Details.dcr_rule_id;
        if (!DCR_Rule_ID) {
            DCR_Rule_ID = "0";
        }
        var Component_Type_ID = $scope.DCR_Component_main_model.component_type_id;
        if (!Component_Type_ID) {
            Component_Type_ID = "0";
        }
        var Component_Formula = $scope.DCR_Component_main_model.component_formula;
        if (!Component_Formula) {
            Component_Formula = "";
        }
        var Effective_Date = "";
        if ($scope.DCR_Component_main_model.effective_date) {
            Effective_Date = GetSqlFormatDate($scope.DCR_Component_main_model.effective_date);
        }
        var Sort_Order = $scope.DCR_Component_main_model.sort_order;
        if (!Sort_Order) {
            Sort_Order = "0";
        }
        //var DCR_Rules_Component_ID = $scope.DCR_Component_main_model.dcr_rules_component_id;
        //if (!DCR_Rules_Component_ID) {
        //    DCR_Rules_Component_ID = "0";
        //}
        QuantumFactory.insert_update_DCR_Rules_Components(DCR_ID, DCR_Rule_ID, Component_Type_ID, Component_Formula, Sort_Order, ActionType,Effective_Date).then(function mySuccess(response) {
            if (ActionType == "Insert" || ActionType == "Delete") {
                $scope.DCR_Component_main_model = {};
                $scope.insert_update_DCR_Rules_Components("Get");
            }
            else if (ActionType == "Get") {
                $scope.DCR_Rule_Component_List = $.parseJSON(response.ActionResult.result[0]);
            }
        })
    }

    $scope.Create_DCR_Rule_Matrix = function (type) {
        if (type == "Add" || type == "Edit") {
            $(".DCR_Matrix_Desc").html("Select");
            $(".DCR_Matrix_DCR_Rule_Desc").html("Select");
            
            $scope.insert_update_DCR_Rules_Details("Get");
        }
        if (type == "Add") {
            $scope.dcr_rule_comp_matrix = {};
        }
        else if (type == "Delete" || type == "Edit") {
            $scope.dcr_rule_comp_matrix = this.x;
            $(".DCR_Matrix_Desc").html(this.x.dcr_abbreviation);
            $(".DCR_Matrix_DCR_Rule_Desc").html(this.x.dcr_rule_abbreviation);
            if (type == "Delete") {
                fnConfirmBoxPopup("Do you want to delete this DCR Rules Matrix", "Delete DCR Rules Matrix").then((response) => {
                    if (response) {
                        $scope.insert_update_DCR_Rule_Matrix("Delete");
                    }
                });
            }
        }
    }

    $scope.insert_update_DCR_Rule_Matrix = function (ActionType) {
        var DCR_Rule_Matrix_ID = $scope.dcr_rule_comp_matrix.dcr_rule_matrix_id;
        if (!DCR_Rule_Matrix_ID) {
            DCR_Rule_Matrix_ID = "0";
        }
        var DCR_ID = $scope.Selected_DCR.dcr_id;
        if (!DCR_ID) {
            DCR_ID = "0";
        }
        var DCR_Rule_ID = $scope.dcr_rule_comp_matrix.dcr_rule_id;
        if (!DCR_Rule_ID) {
            DCR_Rule_ID = "0";
        }
        var DCR_Rule_Matrix_Description = $scope.dcr_rule_comp_matrix.dcr_rule_matrix_description;
        if (!DCR_Rule_Matrix_Description) {
            DCR_Rule_Matrix_Description = "";
        }
        QuantumFactory.insert_update_DCR_Rule_Matrix(DCR_Rule_Matrix_ID, DCR_ID, DCR_Rule_ID, DCR_Rule_Matrix_Description, ActionType).then(function mySuccess(response) {
            if (ActionType == "Insert" || ActionType == "Delete") {
                $scope.dcr_rule_comp_matrix = {};
                $scope.insert_update_DCR_Rule_Matrix("Get");
            }
            else if (ActionType == "Get") {
                $scope.DCR_Rule_Matrix_List = $.parseJSON(response.ActionResult.result[0]);
            }
        });
    }

    $scope.ddlMultiplierBasisChange = function (multiplier_basis_id) {
        $(".dcr_rule_matrix_div").removeClass("disabled");
        var ind = $scope.DCR_Rule_Component_Multiplier_Basis_List.findIndex(x=>x.dcr_rule_component_multiplier_basis_id == multiplier_basis_id);
        if (ind > -1) {
            var name = $scope.DCR_Rule_Component_Multiplier_Basis_List[ind].dcr_rule_component_multiplier_basis;
            if (name.replace(/ /g,'').toLowerCase() != "matrixlookup") {
                $(".dcr_rule_matrix_div").addClass("disabled");
                $(".DCR_Rule_Comp_Multi_Matrix").html("Select");
                $scope.dcr_rule_comp_multi.dcr_rule_matrix_id = 0;
            }
        }
    }

    $scope.Create_DCR_Rule_Component_Multiplier = function (type) {
        if (type == "Add" || type == "Edit") {
            $(".DCR_Rule_Comp_Multi_Desc").html("Select");
            $(".DCR_Rule_Comp_Multi_city").html("Select");
            $(".DCR_Rule_Comp_Multi_region").html("Select");
            $(".DCR_Rule_Comp_Multi_Zone").html("Select");
            $(".DCR_Rule_Comp_Multi_Project_Type").html("Select");
            $(".DCR_Rule_Comp_Multi_Basis").html("Select");
            $(".DCR_Rule_Comp_Multi_Matrix").html("Select");
            $(".multiplier_edit").removeClass("disabled");
            $scope.insert_update_DCR_Rules_Details("Get");
            $scope.insert_update_DCR_Zones("Get");
            $scope.insert_update_Project_Type("Get");
            $scope.insert_update_DCR_Rule_Matrix("Get");
            $scope.insert_update_DCR_Rule_Component_Multiplier_Basis("Get");
            $scope.GetAllCities(0);
        }
        if (type == "Add") {
            $scope.dcr_rule_comp_multi = {};
            $scope.dcr_rule_comp_multi.value_from = 0;
            $scope.dcr_rule_comp_multi.value_to = 0;
            $scope.dcr_rule_comp_multi.rule_component_multiplier = 1;
        }
        else if (type == "Delete" || type == "Edit") {
            $scope.dcr_rule_comp_multi = this.x;

            if (type == "Edit") {
                $(".multiplier_edit").addClass("disabled");
                $(".DCR_Rule_Comp_Multi_Desc").html(this.x.dcr_rule_description + " (" + this.x.dcr_rule_abbreviation + ")");
                $(".DCR_Rule_Comp_Multi_city").html(this.x.district_name);
                $(".DCR_Rule_Comp_Multi_region").html(this.x.region_name);
                if (this.x.dcr_zone_id) {
                    $(".DCR_Rule_Comp_Multi_Zone").html(this.x.zone_description + " (" + this.x.zone_abbreviation + ")");
                }                
                $(".DCR_Rule_Comp_Multi_Project_Type").html(this.x.project_type);
                $(".DCR_Rule_Comp_Multi_Basis").html(this.x.dcr_rule_component_multiplier_basis);
                $(".DCR_Rule_Comp_Multi_Matrix").html(this.x.dcr_rule_matrix_description);
                $scope.ddlMultiplierBasisChange(this.x.multiplier_basis_id);
                $scope.ode_get_location_search('', 0, 0, 0, 1, $scope.dcr_rule_comp_multi.city_id);
            }           

            if (type == "Delete") {
                fnConfirmBoxPopup("Do you want to delete this DCR Rules Component Multiplier", "Delete DCR Rules Component Multiplier").then((response) => {
                    if (response) {
                        $scope.insert_update_DCR_Rule_Component_Multiplier("Delete");
                    }
                });
            }
        }
    }
    $scope.Open_Single_DCR_Rule_Component = function () {
        $scope.Selected_Component_Type = this.x;
        $scope.insert_update_DCR_Rule_Component_Multiplier("Get");
    }



    $scope.Copy_DCR_Components = function () {
        var DCR_Rule_ID = $scope.dcr_comp_copy_multi.dcr_rule_id;
        var From_City_ID = $scope.dcr_comp_copy_multi.from_city_id;
        var To_City_ID = $scope.dcr_comp_copy_multi.to_city_id;
        fnConfirmBoxPopup("Do you want to copy this DCR Components", "Copy DCR Components").then((response) => {
            if (response) {
                $scope.insert_update_DCR_Rule_Component_Multiplier("Copy", DCR_Rule_ID,From_City_ID,To_City_ID);
            }
        });        
    }

    $scope.Open_Copy_DCR_Rule = function () {
        $scope.Selected_DCR_Rule_Copy_Item = this.x;
    }

    $scope.Copy_DCR_Rule = function () {
        var DCR_Rule_ID = this.x.dcr_rule_id;
        $scope.DCR_Rules_main_model = $scope.Selected_DCR_Rule_Copy_Item;
        fnConfirmBoxPopup("Do you want to copy this DCR Rule", "Copy DCR Rule").then((response) => {
            if (response) {
                $scope.insert_update_DCR_Rules_Details("Copy", DCR_Rule_ID);
            }
        });
    }

    $scope.Open_City_Selection_To_Components_Copy = function () {
        //$scope.dcr_comp_copy_multi = {};
        //$scope.dcr_comp_copy_multi.dcr_rule_id = this.x.dcr_rule_id;
        $scope.GetAllCities(0);
    }

    $scope.insert_update_DCR_Rule_Component_Multiplier = function (ActionType, To_DCR_Rule_ID, From_City_ID, To_City_ID) {
        var DCR_ID = $scope.Selected_DCR.dcr_id;
        if (!DCR_ID) {
            DCR_ID = "0";
        }
        var DCR_Rule_ID = $scope.Selected_DCR_Rule_Details.dcr_rule_id;
        if (!DCR_Rule_ID) {
            DCR_Rule_ID = "0";
        }
        //var Component_Type_ID = $scope.Selected_Component_Type.dcr_rules_component_id;
        var Component_Type_ID = $scope.Selected_Component_Type.component_type_id;
        if (!Component_Type_ID) {
            Component_Type_ID = "0";
        }
        var City_ID = $scope.dcr_rule_comp_multi.city_id;
        if (!City_ID) {
            City_ID = "0";
        }
        var Region_ID = $scope.dcr_rule_comp_multi.region_id;
        if (!Region_ID) {
            Region_ID = "0";
        }
        var DCR_Zone_ID = $scope.dcr_rule_comp_multi.dcr_zone_id;
        if (!DCR_Zone_ID) {
            DCR_Zone_ID = "0";
        }
        var Project_Type_ID = $scope.dcr_rule_comp_multi.project_type_id;
        if (!Project_Type_ID) {
            Project_Type_ID = "0";
        }
        var Multiplier_Basis_ID = $scope.dcr_rule_comp_multi.multiplier_basis_id;
        if (!Multiplier_Basis_ID) {
            Multiplier_Basis_ID = "0";
        }
        var Value_from = $scope.dcr_rule_comp_multi.value_from;
        if (!Value_from) {
            Value_from = "0";
        }
        var Value_to = $scope.dcr_rule_comp_multi.value_to;
        if (!Value_to) {
            Value_to = "0";
        }
        var Rule_Component_Multiplier = $scope.dcr_rule_comp_multi.rule_component_multiplier;
        if (!Rule_Component_Multiplier) {
            Rule_Component_Multiplier = "0.0";
        }
        //var Multiplier_ID = $scope.dcr_rule_comp_multi.multiplier_id;
        //if (!Multiplier_ID) {
        //    Multiplier_ID = "0";
        //}
        var DCR_Rule_Matrix_ID = $scope.dcr_rule_comp_multi.dcr_rule_matrix_id;
        if (!DCR_Rule_Matrix_ID) {
            DCR_Rule_Matrix_ID = "0";
        }
       
        if (!From_City_ID) {
            From_City_ID = 0;
        }
        if (!To_City_ID) {
            To_City_ID = 0;
        }
        QuantumFactory.insert_update_DCR_Rule_Component_Multiplier(DCR_ID, DCR_Rule_ID, Component_Type_ID, City_ID, Region_ID, DCR_Zone_ID,
             Project_Type_ID, Multiplier_Basis_ID, Value_from, Value_to, Rule_Component_Multiplier, DCR_Rule_Matrix_ID, ActionType, From_City_ID, To_City_ID).then(function mySuccess(response) {
                 if (ActionType == "Insert" || ActionType == "Delete") {
                     $scope.dcr_rule_comp_multi = {};
                     $scope.insert_update_DCR_Rule_Component_Multiplier("Get");
                 }
                 else if (ActionType == "Get") {
                     $scope.DCR_Rule_Component_Multiplier_List = $.parseJSON(response.ActionResult.result[0]);
                 }
                 else if (ActionType == "Copy") {
                     ShowToastPopup("Copied..!");
                 }
        });
    }

    $scope.Get_Project_Chronology = function (type) {
        $scope.Project_Calculate_Type = type;
        if (type != "Copy") {            
            $scope.Selected_Project = this.x;
            $scope.Selected_Land_Parcel_Details = {};
            $scope.Selected_Land_Parcel_Details.land_id = 0;
        }
        $scope.CreateLandChronology("Get");
    }

    $scope.Calculate_buildability = function () {
        var ProjectID = this.x.project_id;
        var Land_ID = this.x.land_id;
        var Project_Chronology_ID = this.x.project_chronology_id;

        $scope.Selected_Value_Types = this.x;
        var CompanyFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        if (!CompanyFeedChannelID) {
            CompanyFeedChannelID = "0";
        }
        if ($scope.Project_Calculate_Type == "Calculate") {
            QuantumFactory.Calculate_buildability(ProjectID, Project_Chronology_ID, Land_ID, CompanyFeedChannelID).then(function mySuccess(response) {
                ShowToastPopup("Buildability Calculated");
            })
        }
        else if ($scope.Project_Calculate_Type == "Show") {
            QuantumFactory.Show_Buildability(ProjectID, Project_Chronology_ID, Land_ID, CompanyFeedChannelID).then(function mySuccess(response) {
                $scope.Project_Calculate_List = $.parseJSON(response.ActionResult.result[0]);
                $("#calculate_chronology_show_popup").modal("open");
            })
        }
        else if ($scope.Project_Calculate_Type == "Copy") {
            $scope.CreateLandDeductionAdditions("Copy", Project_Chronology_ID);
        }
        
    }

    function ShowToastPopup(lable) {
        $("#toast-container").show();
        $("#toast-container").html("");
        M.toast({ html: lable }, 1000);
        setTimeout(function () {
            $("#toast-container").hide();
        }, 1000)
    }

    function fnConfirmBoxPopup(ConfirmText, ConfirmHeader) {
        return new Promise((resolve) => {
            $(document).on("click", ".btnDelete", function () {
                var btnType = $(this).attr("btnType");
                if (btnType == "Yes") {
                    resolve(true);
                }
                else {
                    resolve(false);
                }
            });
            $scope.ConfirmText = ConfirmText;
            $scope.ConfirmHeader = ConfirmHeader;
            
            $("#ConfirmDeletePopup").modal("open");
            
        });

    }

    $scope.GetComponentSortOrder = function () {
        debugger;
        var component_type_id = $scope.land_deduct_add_main_model.component_type_id;
        var ind = $scope.ComponentTypeList.findIndex(x=>x.component_type_id == component_type_id);
        var value = 0;
        if (ind > -1) {
            value = $scope.ComponentTypeList[ind].sort_order;
        }        
        $scope.land_deduct_add_main_model.sort_order = value;
    }
    $scope.GetComponentSortOrderForRulesComponent = function () {
        debugger;
        var component_type_id = $scope.DCR_Component_main_model.component_type_id;
        var ind = $scope.ComponentTypeList.findIndex(x=>x.component_type_id == component_type_id);
        var value = 0;
        if (ind > -1) {
            value = $scope.ComponentTypeList[ind].sort_order;
        }        
        $scope.DCR_Component_main_model.sort_order = value;
    }

    $scope.Get_DCR_Zones_Over_DCR_ID = function (dcr_id) {
        $scope.Selected_DCR.dcr_id = dcr_id;
        $scope.insert_update_DCR_Zones("Get");
    }

    $scope.Create_DCR_Approval_Type = function (type) {
        $(".Approval_Type_DCR_Rule_Desc").html("Select");
        $(".Approval_Type_Approval_Category_Desc").html("Select");
        $(".Approval_Type_DCR_Zone_Desc").html("Select");
        $(".Approval_Type_Project_Type_Desc").html("Select");
        $(".Approval_Type_State_Desc").html("Select");
        $(".Approval_Type_DCR_Desc").html("Select");
        $(".Approval_Type_City_Desc").html("Select");
        $(".Approval_Type_Validity_Period_Desc").html("Select");
        $(".Approval_Type_After_Approval_Category_Desc").html("Select");
        $(".Approval_Type_After_Approval_Type_Desc").html("Select");
        if (type == "Add" || type == "Edit") {
            $scope.GetAllPages();
            $scope.insert_update_DCR_Rules_Details("Get");
            $scope.insert_update_Development_Control_Rules("Get");
            
            $scope.insert_update_Project_Type("Get");
            $scope.insert_update_Approval_Category("Get");
            //$scope.GetAllCities($scope.Selected_DCR.state_id);
            $scope.show_state_name(1);
            //$scope.GetAllCities(0);
            $scope.insert_update_Validity_Period("Get");
        }
        if (type == "Add") {
            $scope.approval_type_main_model = {};
        }
        else if (type == "Delete" || type=="Edit") {
            $scope.approval_type_main_model = this.x;
            if (type == "Delete") {
                fnConfirmBoxPopup("Do you want to delete this Approval Type", "Delete Approval Type").then((response) => {
                    if (response) {
                        $scope.insert_update_Approval_Types("Delete");
                    }
                });
            }
            else {
                $(".Approval_Type_DCR_Desc").html($scope.approval_type_main_model.dcr_description + " (" + $scope.approval_type_main_model.dcr_abbreviation + ")");
                $(".Approval_Type_DCR_Rule_Desc").html($scope.approval_type_main_model.dcr_rule_description + " (" + $scope.approval_type_main_model.dcr_rule_abbreviation + ")");
                $(".Approval_Type_Approval_Category_Desc").html($scope.approval_type_main_model.approval_category);
                if ($scope.approval_type_main_model.dcr_zone_id > 0) {
                    $(".Approval_Type_DCR_Zone_Desc").html($scope.approval_type_main_model.zone_description + " (" + $scope.approval_type_main_model.zone_abbreviation + ")");
                }
                if ($scope.approval_type_main_model.project_type_id > 0) {
                    $(".Approval_Type_Project_Type_Desc").html($scope.approval_type_main_model.project_type);
                }
                if ($scope.approval_type_main_model.city_id > 0) {
                    $(".Approval_Type_City_Desc").html($scope.approval_type_main_model.city_name);
                }
                if ($scope.approval_type_main_model.state_id > 0) {
                    $(".Approval_Type_State_Desc").html($scope.approval_type_main_model.state_name);
                }
                
                if ($scope.approval_type_main_model.validity_period_id > 0) {
                    $(".Approval_Type_Validity_Period_Desc").html($scope.approval_type_main_model.validity_period);
                }
                if ($scope.approval_type_main_model.after_approval_category_id > 0) {
                    $(".Approval_Type_After_Approval_Category_Desc").html($scope.approval_type_main_model.after_approval_category);
                }
                if ($scope.approval_type_main_model.after_approval_type_id > 0) {
                    $(".Approval_Type_After_Approval_Type_Desc").html($scope.approval_type_main_model.after_approval_type_abbre + " (" + $scope.approval_type_main_model.after_approval_type_desc + ")");
                }
                
                $(".").html("Select");
            }
        }
    }

    $scope.insert_update_Validity_Period = function (ActionType) {
        var Validity_Period_ID = $scope.validity_period_main_model.validity_period_id;
        if (!Validity_Period_ID) {
            Validity_Period_ID = 0;
        }
        var Validity_Period = $scope.validity_period_main_model.validity_period;
        if (!Validity_Period) {
            Validity_Period = "";
        }
        QuantumFactory.insert_update_Validity_Period(Validity_Period_ID, Validity_Period, ActionType).then(function mySuccess(response) {
            if (ActionType == "Insert" || ActionType == "Delete") {
                $scope.validity_period_main_model = {};
                $scope.insert_update_Validity_Period("Get");
            }
            else if (ActionType == "Get") {
                $scope.Validity_Period_List = $.parseJSON(response.ActionResult.result[0]);
            }
        })
    }

    $scope.insert_update_Approval_Types = function (ActionType) {
        var Approval_Category_ID = $scope.approval_type_main_model.approval_category_id;
        if (!Approval_Category_ID) {
            Approval_Category_ID = "0";
        }
        var Approval_Type_ID = $scope.approval_type_main_model.approval_type_id;
        if (!Approval_Type_ID) {
            Approval_Type_ID = "0";
        }
        var DCR_ID = $scope.approval_type_main_model.dcr_id;
        if (!DCR_ID) {
            DCR_ID = "0";
        }
        var Country_ID = $scope.approval_type_main_model.country_id;
        if (!Country_ID) {
            Country_ID = "1";
        }
        var State_ID = $scope.approval_type_main_model.state_id;
        if (!State_ID) {
            State_ID = "0";
        }
        var City_ID = $scope.approval_type_main_model.city_id;
        if (!City_ID) {
            City_ID = "0";
        }
        var DCR_Rule_ID = $scope.approval_type_main_model.dcr_rule_id;
        if (!DCR_Rule_ID) {
            DCR_Rule_ID = "0";
        }
        var Approval_Type_Abbre = $scope.approval_type_main_model.approval_type_abbre;
        if (!Approval_Type_Abbre) {
            Approval_Type_Abbre = "0";
        }
        var Approval_Type_Desc = $scope.approval_type_main_model.approval_type_desc;
        if (!Approval_Type_Desc) {
            Approval_Type_Desc = "0";
        }
        var Sort_Order = $scope.approval_type_main_model.sort_order;
        if (!Sort_Order) {
            Sort_Order = "0";
        }

        var DCR_Zone_ID = $scope.approval_type_main_model.dcr_zone_id;
        if (!DCR_Zone_ID) {
            DCR_Zone_ID = "0";
        }

        var Project_Type_ID = $scope.approval_type_main_model.project_type_id;
        if (!Project_Type_ID) {
            Project_Type_ID = "0";
        }
        var Working_Days_Required = $scope.approval_type_main_model.working_days_required;
        if (!Working_Days_Required) {
            Working_Days_Required = "0";
        }
        var Validity_Period_Years = $scope.approval_type_main_model.validity_period_years;
        if (!Validity_Period_Years) {
            Validity_Period_Years = "0";
        }

        var Validity_Period_Months = $scope.approval_type_main_model.validity_period_months;
        if (!Validity_Period_Months) {
            Validity_Period_Months = "0";
        }

        var Validity_Period_Days = $scope.approval_type_main_model.validity_period_days;
        if (!Validity_Period_Days) {
            Validity_Period_Days = "0";
        }

        var After_Approval_Category_ID = $scope.approval_type_main_model.after_approval_category_id;
        if (!After_Approval_Category_ID) {
            After_Approval_Category_ID = "0";
        }

        var After_Approval_Type_ID = $scope.approval_type_main_model.after_approval_type_id;
        if (!After_Approval_Type_ID) {
            After_Approval_Type_ID = "0";
        }

        var Authority_FeedChannel_ID = $scope.approval_type_main_model.authority_feedchannel_id;
        if (!Authority_FeedChannel_ID) {
            Authority_FeedChannel_ID = "0";
        }

        QuantumFactory.insert_update_Approval_Types(Approval_Category_ID, Approval_Type_ID, DCR_ID, DCR_Rule_ID,
                       Approval_Type_Abbre, Approval_Type_Desc, Sort_Order, ActionType, DCR_Zone_ID, Project_Type_ID,
                       Country_ID, State_ID, City_ID, Working_Days_Required,Validity_Period_Years, Validity_Period_Months, Validity_Period_Days, After_Approval_Category_ID,
                       After_Approval_Type_ID,Authority_FeedChannel_ID).then(function mySuccess(response) {
                           if (ActionType == "Insert" || ActionType == "Delete") {
                               $scope.approval_type_main_model = {};
                               $scope.insert_update_Approval_Types("Get");
                           }
                           else if (ActionType == "Get") {
                               $scope.Approval_Types_List = $.parseJSON(response.ActionResult.result[0]);
                           }
                       });
    }

    $scope.Open_Single_Approval_Types = function () {
        $scope.Selected_Approval_Types = this.x;
        $scope.insert_update_Approval_Cost("Get");
    }

    $scope.Create_DCR_Approval_Cost = function (type) {
        $(".Approval_Cost_Basis_Desc").html("Select");
        $(".Approval_Cost_Currency_Desc").html("Select");
        if (type == "Add" || type == "Edit") {
            $scope.insert_update_Approval_Cost_Basis("Get");
            $scope.BindCurrency("Get");
        }
        if (type == "Add") {
            $scope.approval_cost_main_model = {};
        }
        else if (type == "Delete" || type == "Edit") {
            $scope.approval_cost_main_model = this.x;
            if (type == "Delete") {
                fnConfirmBoxPopup("Do you want to delete this Approval Cost", "Delete Approval Cost").then((response) => {
                    if (response) {
                        $scope.insert_update_Approval_Cost("Delete");
                    }
                });
            }
            else {
                $scope.approval_cost_main_model.effective_date = InputDateFormat(this.x.effective_date_formatted);
                $(".Approval_Cost_Basis_Desc").html($scope.approval_cost_main_model.approval_cost_basis);
                $(".Approval_Cost_Currency_Desc").html($scope.approval_cost_main_model.currency + " (" + $scope.approval_cost_main_model.approval_rate_currency + ")");
            }
        }
    }

    $scope.insert_update_Approval_Cost = function (ActionType) {
        
        var Approval_Category_ID = $scope.Selected_Approval_Types.approval_category_id;
        if (!Approval_Category_ID) {
            Approval_Category_ID = "0";
        }
        var Approval_Type_ID = $scope.Selected_Approval_Types.approval_type_id;
        if (!Approval_Type_ID) {
            Approval_Type_ID = "0";
        }
        var Approval_Cost_Basis_ID = $scope.approval_cost_main_model.approval_cost_basis_id;
        if (!Approval_Cost_Basis_ID) {
            Approval_Cost_Basis_ID = "0";
        }
        var Approval_Rate_Currency_ID = $scope.approval_cost_main_model.approval_rate_currency_id;
        if (!Approval_Rate_Currency_ID) {
            Approval_Rate_Currency_ID = "0";
        }
        var Approval_Rate = $scope.approval_cost_main_model.approval_rate;
        if (!Approval_Rate) {
            Approval_Rate = "0";
        }
        var Effective_Date = "";
        if ($scope.approval_cost_main_model.effective_date) {
            Effective_Date = GetSqlFormatDate($scope.approval_cost_main_model.effective_date);
        }
        QuantumFactory.insert_update_Approval_Cost(Approval_Category_ID, Approval_Type_ID, Approval_Cost_Basis_ID, Approval_Rate_Currency_ID, Approval_Rate, Effective_Date, ActionType).then(function mySuccess(response) {
            if (ActionType == "Insert" || ActionType == "Delete") {
                $scope.approval_cost_main_model = {};
                $scope.insert_update_Approval_Cost("Get");
            }
            else if (ActionType == "Get") {
                $scope.DCR_Approval_Cost_List = $.parseJSON(response.ActionResult.result[0]);
            }
        });
    }

    $scope.Get_Approval_Sort_Order = function () {
        var approval_type_id = $scope.project_approvals_main_model.approval_type_id;
        var approval_category_id = $scope.project_approvals_main_model.approval_category_id;
        var obj = $filter('filter')($scope.Approval_Types_List, { approval_type_id: approval_type_id, approval_category_id: approval_category_id });
        $scope.project_approvals_main_model.sort_order = obj[0].sort_order;
    }

    $scope.Create_Project_Chronology_Approvals = function (type) {
        $(".Project_App_Approval_Cat_Desc").html("Select");
        $(".Project_App_Approval_Type_Desc").html("Select");
        $(".Project_App_Approval_Status_Desc").html("Select");
        $(".Project_App_Approval_Risk_Desc").html("Select");
        if (type == "Add" || type == "Edit") {
           
            
            $scope.insert_update_Approval_Category("Get");
            $scope.Selected_DCR.dcr_id = $scope.Selected_Land_Chronology.dcr_id;
            $scope.approval_type_main_model.dcr_rule_id = $scope.Selected_Land_Chronology.dcr_rule_id;
            $scope.insert_update_Approval_Types("Get");
            $scope.insert_update_Approval_Status("Get");
            $scope.insert_update_Approval_Risk("Get");
        }
        if (type == "Add") {
            $scope.project_approvals_main_model = {};
            var CurrDate = GetCurrentDate();

            CurrDate = InputDateFormat(CurrDate);
            $scope.project_approvals_main_model.status_date = CurrDate;
        }
        else if (type == "Delete" || type == "Edit") {
            var value = this.x;
            
            value.applied_on = InputDateFormat(value.applied_on_formatted);
            value.status_date = InputDateFormat(value.status_date_formatted);
            value.expected_date = InputDateFormat(value.expected_date_formatted);
            $scope.project_approvals_main_model = value;

            if (type == "Delete") {
                fnConfirmBoxPopup("Do you want to delete this Approval Cost", "Delete Approval Cost").then((response) => {
                    if (response) {
                        $scope.insert_update_Project_Approvals("Delete");
                    }
                });
            }
            else {
                if ($scope.project_approvals_main_model.approval_category_id > 0) {
                    $(".Project_App_Approval_Cat_Desc").html($scope.project_approvals_main_model.approval_category);
                }
                if ($scope.project_approvals_main_model.approval_type_id > 0) {
                    $(".Project_App_Approval_Type_Desc").html($scope.project_approvals_main_model.approval_type_desc + " (" + $scope.project_approvals_main_model.approval_type_abbre + ")");
                }
                if ($scope.project_approvals_main_model.approval_status_id > 0) {
                    $(".Project_App_Approval_Status_Desc").html($scope.project_approvals_main_model.approval_status);
                }
                if ($scope.project_approvals_main_model.approval_risk_id > 0) {
                    $(".Project_App_Approval_Risk_Desc").html($scope.project_approvals_main_model.approval_risk);
                }                
            }
        }
    }

    $scope.insert_update_Project_Approvals = function (ActionType) {
        var CompanyFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var Project_ID = $scope.Selected_Project.project_id;
        var Land_ID = $scope.Selected_Land_Parcel_Details.land_id;
        if (!Land_ID) {
            Land_ID = 0;
        }
        var Project_Chronology_ID = $scope.Selected_Land_Chronology.project_chronology_id;
        if (!Project_Chronology_ID) {
            Project_Chronology_ID = 0;
        }
        var Approval_Category_ID = $scope.project_approvals_main_model.approval_category_id;
        if (!Approval_Category_ID) {
            Approval_Category_ID = "0";
        }
        var Approval_Type_ID = $scope.project_approvals_main_model.approval_type_id;
        if (!Approval_Type_ID) {
            Approval_Type_ID = "0";
        }
        var Applied_On = "";
        if ($scope.project_approvals_main_model.applied_on) {
            Applied_On = GetSqlFormatDate($scope.project_approvals_main_model.applied_on);
        }
        var Status_Date = "";
        if ($scope.project_approvals_main_model.status_date) {
            Status_Date = GetSqlFormatDate($scope.project_approvals_main_model.status_date);
        }
        var Expected_Date = "";
        if ($scope.project_approvals_main_model.expected_date) {
            Expected_Date = GetSqlFormatDate($scope.project_approvals_main_model.expected_date);
        }
        var Approval_Status_ID = $scope.project_approvals_main_model.approval_status_id;
        if (!Approval_Status_ID) {
            Approval_Status_ID = "0";
        }
        var Approval_Cost = $scope.project_approvals_main_model.approval_cost;
        if (!Approval_Cost) {
            Approval_Cost = "0.0";
        }
        var Approval_Cost_Paid = $scope.project_approvals_main_model.approval_cost_paid;
        if (!Approval_Cost_Paid) {
            Approval_Cost_Paid = "0.0";
        }
        
        
       
        var Approval_Risk_ID = $scope.project_approvals_main_model.approval_risk_id;
        if (!Approval_Risk_ID) {
            Approval_Risk_ID = "0";
        }
        
        var Remarks = $scope.project_approvals_main_model.remarks;
        if (!Remarks) {
            Remarks = "";
        }
        
        var Sort_Order = $scope.project_approvals_main_model.sort_order;
        if (!Sort_Order) {
            Sort_Order = "0";
        }

        var Expiry_Date = "";
        if ($scope.project_approvals_main_model.expiry_date) {
            Expiry_Date = GetSqlFormatDate($scope.project_approvals_main_model.expiry_date);
        }
        var Approval_Condition = $scope.project_approvals_main_model.approval_condition_id;
        if (!Approval_Condition) {
            Approval_Condition = 0;
        }
        
        if (ActionType == "Insert") {
            QuantumFactory.insert_update_Project_Approvals_Validity(CompanyFeedChannelID, Project_ID, Land_ID, Project_Chronology_ID,
              Approval_Category_ID, Approval_Type_ID, Approval_Condition, Remarks, ActionType).then(function mySuccess(response) {

              });
        }
        
        if ((Approval_Condition == 2 && ActionType == "Insert") || (ActionType == "Get" || ActionType == "Delete")) {
            QuantumFactory.insert_update_Project_Approvals(CompanyFeedChannelID, Project_ID, Land_ID, Project_Chronology_ID,
                                                            Approval_Category_ID, Approval_Type_ID, Applied_On, Status_Date,Expiry_Date, Expected_Date, Approval_Status_ID, Approval_Cost,
                                                            Approval_Cost_Paid, Approval_Risk_ID, Remarks, Sort_Order,ActionType).then(function mySuccess(response) {
                                                                if (ActionType == "Insert" || ActionType == "Delete") {
                                                                    $scope.project_approvals_main_model = {};
                                                                    $scope.insert_update_Project_Approvals("Get");
                                                                }
                                                                else if (ActionType == "Get") {
                                                                    $scope.DCR_Project_Approval_List = $.parseJSON(response.ActionResult.result[0]);
                                                                }
                                                            });
        }
       
    }

    $scope.Create_Document_Category = function (type) {
        if (type == "Add") {
            $scope.document_category_main_model = {};
        }
        else if (type == "Delete") {
            $scope.document_category_main_model = this.x;
            fnConfirmBoxPopup("Do you want to delete this Document Category", "Delete Document Category").then((response) => {
                if (response) {
                    $scope.insert_update_Document_Category("Delete");
                }
            });

        }
    }

    $scope.insert_update_Document_Category = function (ActionType) {
        var Document_Category_ID = $scope.document_category_main_model.document_category_id;
        if (!Document_Category_ID) {
            Document_Category_ID = 0;
        }
        var Document_Category_Desc = $scope.document_category_main_model.document_category_desc;
        if (!Document_Category_Desc) {
            Document_Category_Desc = 0;
        }
        QuantumFactory.insert_update_Document_Category(Document_Category_ID, Document_Category_Desc, ActionType).then(function mySuccess(response) {
            if (ActionType == "Insert" || ActionType == "Delete") {
                $scope.document_category_main_model = {};
                $scope.insert_update_Document_Category("Get");
            }
            else if (ActionType == "Get") {
                $scope.Document_Category_List = $.parseJSON(response.ActionResult.result[0]);
            }
        });
    }

    $scope.Create_Document_Type = function (type) {
        $(".Document_Category_desc").html("Select");
        $scope.insert_update_Document_Category("Get");
        if (type == "Add") {
            $scope.document_type_main_model = {};
        }
        else if (type == "Delete" || type == "Edit") {
            $scope.document_type_main_model = this.x;
            if (type == "Delete") {
                fnConfirmBoxPopup("Do you want to delete this Document Type", "Delete Document Type").then((response) => {
                    if (response) {
                        $scope.insert_update_Document_Type("Delete");
                    }
                });
            }
            else {
                $(".Document_Category_desc").html(this.x.document_category_desc);
            }
        }
    }

    $scope.insert_update_Document_Type = function (ActionType) {
        var Document_Category_ID = $scope.document_type_main_model.document_category_id;
        if (!Document_Category_ID) {
            Document_Category_ID = 0;
        }

        var Document_Type_ID = $scope.document_type_main_model.document_type_id;
        if (!Document_Type_ID) {
            Document_Type_ID = 0;
        }
        var Document_Type_Desc = $scope.document_type_main_model.document_type_desc;
        if (!Document_Type_Desc) {
            Document_Type_Desc = "";
        }
        QuantumFactory.insert_update_Document_Type(Document_Category_ID, Document_Type_ID, Document_Type_Desc, ActionType).then(function mySuccess(response) {
            if (ActionType == "Insert" || ActionType == "Delete") {
                $scope.document_type_main_model = {};
                $scope.insert_update_Document_Type("Get");
            }
            else if (ActionType == "Get") {
                $scope.Document_Type_List = $.parseJSON(response.ActionResult.result[0]);
            }
        });
    }

    $scope.GetAllPages = function (SearchString) {
        crm_get_feed_groups("15", "Your Pages", "0", "1", "1", "20", SearchString);
    }

    $scope.searchPages = function () {
        var value = $scope.txtSearchPage;
        if (value.length > 5) {
            $scope.GetAllPages(value);
        }
        else if (value.length == 0) {
            $scope.GetAllPages("");
        }
    }

    $scope.Select_FeedChannel_Page = function () {
        var FeedChannelTitle = this.x.FeedChannelTitle;
        var FeedChannel_ID = this.x.FeedChannel_ID;
        if ($("#quantum_create_Development_Control_Rule").hasClass("open")) {
            $scope.dcr_main_model.dcr_feedchanneltitle = FeedChannelTitle;
            $scope.dcr_main_model.dcr_feedchannel_id = FeedChannel_ID;
        }
        else if ($("#quantum_create_Development_Authority").hasClass("open")) {
            $scope.develp_authority_main_model.da_feedchanneltitle = FeedChannelTitle;
            $scope.develp_authority_main_model.da_feedchannel_id = FeedChannel_ID;
        }
        else if ($("#Create_DCR_Approval_Types_Popup").hasClass("open")) {
            $scope.approval_type_main_model.authority_page_title = FeedChannelTitle;
            $scope.approval_type_main_model.authority_feedchannel_id = FeedChannel_ID;
        }
        $("#DA_FeedChannel_Pages").modal("close");
    }

    function crm_get_feed_groups(FeedChannelParticipantTypeID, grouptab, CommunityGroupTypeID, AdminRoleOnly, PageID, PageSize, SearchString, Sortby) {
        if (!PageID) {
            PageID = "1";
        }
        if (!PageSize) {
            PageSize = "10";
        }
        if (!SearchString) {
            SearchString = "";
        }
        if (!Sortby) {
            Sortby = "Most Visited";
        }
        $http.get("/workplace/crm_get_feed_groups?FeedChannelParticipantTypeID=" + FeedChannelParticipantTypeID + "&CommunityGroupTypeID=" + CommunityGroupTypeID + "&grouptab=" + grouptab + "&AdminRoleOnly=" + AdminRoleOnly + "&PageID=" + PageID + "&PageSize=" + PageSize + "&SearchString=" + SearchString + "&Sortby=" + Sortby).then(function mySuccess(response) {

            if (PageID == "1") {
                $scope.crm_get_feed_groups = response.data;
                $scope.crm_get_feed_groups._Feed_Channel_List_Created = response.data._Feed_Channel_List_Created;
                setTimeout(function () {
                    $('.dropdown-trigger').dropdown();
                }, 2000)
            } else {
                slidercount = 0;
                $scope.crm_get_feed_groups.PageNo = response.data.PageNo;
                $scope.crm_get_feed_groups._Feed_Channel_List_Created = $scope.crm_get_feed_groups._Feed_Channel_List_Created.concat(response.data._Feed_Channel_List_Created);
                $('.dropdown-trigger').dropdown();
            }
            
            $(".pageloader").removeClass("showloader");
            if (PageID == "1") {
                CountLoad = 0;
            }
        });
    }

    $scope.Open_Project_Land_Chronology_Documents = function () {
        var Project_ID = $scope.Selected_Project.project_id;
        var FeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        if (!Project_ID) {
            Project_ID = 0;
        }
        var dcr_abbreviation = $scope.Selected_Project.project_name;
        var Land_ID = $scope.Selected_Land_Parcel_Details.land_id;
        var Approval_Category_ID = 0;
        var Approval_Type_ID = 0;
        if (!Land_ID) {
            Land_ID = 0;
        }
        else {
            dcr_abbreviation = dcr_abbreviation + "-" + $scope.Selected_Land_Parcel_Details.land_description;
        }
        var Project_Chronology_ID = $scope.Selected_Land_Chronology.project_chronology_id;
        if (!Project_Chronology_ID) {
            Project_Chronology_ID = 0;
        }
        else {
            dcr_abbreviation = dcr_abbreviation + "-" + $scope.Selected_Land_Chronology.project_chronology_id;
        }

        if ($scope.Document_Types == "Project Approvals") {
            Approval_Category_ID = $scope.Selected_Project_Approvals.approval_category_id;
            var approval_category = $scope.Selected_Project_Approvals.approval_category;
            Approval_Type_ID = $scope.Selected_Project_Approvals.approval_type_id;
            dcr_abbreviation = dcr_abbreviation + "-" + approval_category;
        }
        else if ($scope.Document_Types == "Approval Documents") {
            Approval_Category_ID = $scope.Selected_Approvals_Documents.approval_category_id;
            var approval_category = $scope.Selected_Approvals_Documents.approval_category;
            Approval_Type_ID = $scope.Selected_Approvals_Documents.approval_type_id;
            var Approval_Type = $scope.Selected_Approvals_Documents.approval_type_abbre;
            dcr_abbreviation = approval_category + "-" + Approval_Type;
            FeedChannelID = 0;
        }
        
        $("#ActivityChecklistDiv").attr("Project_ID", Project_ID);
        $("#ActivityChecklistDiv").attr("Land_ID", Land_ID);
        $("#ActivityChecklistDiv").attr("Project_Chronology_ID", Project_Chronology_ID);
        $("#ActivityChecklistDiv").attr("DCR_Abbr", dcr_abbreviation);
        $("#ActivityChecklistDiv").attr("FeedChannelID", FeedChannelID);
        $("#ActivityChecklistDiv").attr("Approval_Category_ID", Approval_Category_ID);
        $("#ActivityChecklistDiv").attr("Approval_Type_ID", Approval_Type_ID);
        $("#CheckListDiv").hide();
        setTimeout(function run() {
            if (!$("#MainDocModal").hasClass("open")) {               
                $scope.insert_update_DCR_Documents("Get");
            }
            else {
                setTimeout(run, 1000);
            }
        }, 1000);
    }

    $scope.Open_DCR_Documents = function () {
        debugger;
        if ($scope.Document_Types == "Project" || $scope.Document_Types == "Land" || $scope.Document_Types == "Chronology" || $scope.Document_Types == "Project Approvals" || $scope.Document_Types == "Approval Documents") {
            $scope.Open_Project_Land_Chronology_Documents($scope.Document_Types);
            return false;
        }
        var obj = "";
        if ($scope.Document_Types == "DCR") {
            obj = $scope.Selected_DCR;
        }
        else if ($scope.Document_Types == "DCR Rule") {
            obj = $scope.Selected_DCR_Rule_Details;
        }
        var dcr_id = obj.dcr_id;
        var dcr_rule_id = 0;
        var dcr_abbreviation = obj.dcr_abbreviation;

        if ($scope.Document_Types == "DCR Rule") {
            $scope.DCR_Rules_main_model = obj;
            dcr_rule_id = obj.dcr_rule_id;
            var dcr_rule_abbreviation = obj.dcr_rule_abbreviation;
            dcr_abbreviation = dcr_abbreviation + "-" + dcr_rule_abbreviation;
        }
        else {
            $scope.dcr_main_model = obj;
        }        
        var FeedChannelID = obj.dcr_feedchannel_id;
        $("#ActivityChecklistDiv").attr("DCR_ID", dcr_id);
        $("#ActivityChecklistDiv").attr("DCR_Rule_ID",dcr_rule_id);
        $("#ActivityChecklistDiv").attr("DCR_Abbr", dcr_abbreviation);
        $("#ActivityChecklistDiv").attr("FeedChannelID", FeedChannelID);
        $("#CheckListDiv").hide();
        setTimeout(function run() {
            if (!$("#MainDocModal").hasClass("open")) {
                //$scope.crm_get_feed_storage_files(FeedChannelID, "0", "3", "0", "1", "0", 1, 100);
                //if ($scope.Document_Types == "DCR") {
                //    $scope.insert_update_Development_Control_Rules("Get");
                //}
                //else {
                //    $scope.insert_update_DCR_Rules_Details("Get");
                //}
                $scope.insert_update_DCR_Documents("Get");
            }
            else {
                setTimeout(run, 1000);
            }
        },1000);
    }

    $scope.crm_get_feed_storage_files = function (FeedChannelID, ActivityID, AlbumTypeID, AlbumID, CloudApplicationID, SeeMore, PageID, PageSize) {
        QuantumFactory.crm_get_feed_storage_files(FeedChannelID, ActivityID, AlbumTypeID, AlbumID, CloudApplicationID, SeeMore, PageID, PageSize).then(function mySuccess(response) {
            if (SeeMore == "0") {
                $scope.ActivitiesStorageFiles = $.parseJSON(response.data.ActionResult.result).table;
            }
            else {
                $scope.ActivitiesStorageFilesMore = $.parseJSON(response.data.ActionResult.result).table;
                $("#docattchlist").modal("open");
                $("#docattchlist").attr("ApplicationID", CloudApplicationID);
            }
        });

    }

    $scope.Get_DCR_Documents = function (type) {
        $scope.Document_Types = type;
        if (type == "DCR Rule") {
            $scope.Selected_DCR_Rule_Details = this.x;
        }
        else if (type == "DCR") {
            $scope.Selected_DCR_Rule_Details = {};
            $scope.Selected_DCR = this.x;
        }
        else if (type == "Project") {
            $scope.Selected_Project = this.x;
            $scope.Selected_Land_Parcel_Details = {};
            $scope.Selected_Land_Chronology = {};
        }
        else if (type == "Land") {
            $scope.Selected_Land_Parcel_Details = this.x;
            $scope.Selected_Land_Chronology = {};
        }
        else if (type == "Chronology") {            
            $scope.Selected_Land_Chronology = this.x;
        }
        else if (type == "Project Approvals") {
           
            $scope.Selected_Project_Approvals = this.x;
        }
        else if (type == "Approval Documents") {
            $scope.Selected_Project = {};
            $scope.Selected_Land_Parcel_Details = {};
            $scope.Selected_Land_Chronology = {};
            $scope.Selected_Approvals_Documents = this.x;
        }
        $scope.insert_update_DCR_Documents("Get");
    }

    $scope.Create_DCR_Documents = function (type) {
        

        $(".DCR_Doc_Cat_Desc").html("Select");
        $(".DCR_Doc_Type_Desc").html("Select");
        $scope.insert_update_Document_Category("Get");
        $scope.insert_update_Document_Type("Get");
       
        if (type == "Add") {
            $scope.DCR_Documents_main_model = {};
        }
        else if (type == "Delete" || type == "Edit") {
            $scope.DCR_Documents_main_model = this.x;
            if (type == "Delete") {
                fnConfirmBoxPopup("Do you want to delete this Document", "Delete Document").then((response) => {
                    if (response) {
                        $scope.insert_update_DCR_Documents("Delete");
                    }
                });
            }
            else {
                $(".DCR_Doc_Cat_Desc").html(this.x.document_category_desc);
                $(".DCR_Doc_Type_Desc").html(this.x.document_type_desc);
                $scope.DCR_Documents_main_model.document_date = InputDateFormat(this.x.document_date_formatted);
            }
        }
        if ($scope.Document_Types == "Project" || $scope.Document_Types == "Land" || $scope.Document_Types == "Chronology" || $scope.Document_Types == "Project Approvals" || $scope.Document_Types == "Approval Documents") {
            var Album_ID = 0;
            var Project_ID = $scope.Selected_Project.project_id;
            var Land_ID = $scope.Selected_Land_Parcel_Details.land_id;
            if (!Land_ID) {
                Land_ID = 0;
            }
            var Project_Chronology_ID = $scope.Selected_Land_Chronology.project_chronology_id;
            var Approval_Category_ID = 0;
            var Approval_Type_ID = 0;
            if (!Project_Chronology_ID) {
                Project_Chronology_ID = 0;
            }
            if ($scope.Document_Types == "Project") {
                Album_ID = $scope.Selected_Project.album_id;
            }
            else if ($scope.Document_Types == "Land") {
                Album_ID = $scope.Selected_Land_Parcel_Details.album_id;
            }
            else if ($scope.Document_Types == "Chronology") {
                Album_ID = $scope.Selected_Land_Chronology.album_id;
            }
            else if ($scope.Document_Types == "Project Approvals") {
                Album_ID = $scope.Selected_Project_Approvals.album_id;
                Approval_Category_ID = $scope.Selected_Project_Approvals.approval_category_id;
                Approval_Type_ID = $scope.Selected_Project_Approvals.approval_type_id;
            }
            else if ($scope.Document_Types == "Approval Documents") {
                Album_ID = $scope.Selected_Approvals_Documents.album_id;
                Approval_Category_ID = $scope.Selected_Approvals_Documents.approval_category_id;
                Approval_Type_ID = $scope.Selected_Approvals_Documents.approval_type_id;
            }
            if (!Album_ID) {
                Album_ID = 0;
            }
            var CompanyFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
            $("#Submit_DCR_Documents").attr("Album_ID", Album_ID);
            $("#Submit_DCR_Documents").attr("Project_ID", Project_ID);
            $("#Submit_DCR_Documents").attr("Land_ID", Land_ID);
            $("#Submit_DCR_Documents").attr("Project_Chronology_ID", Project_Chronology_ID);
            $("#Submit_DCR_Documents").attr("FeedChannel_ID", CompanyFeedChannelID);
            $("#Submit_DCR_Documents").attr("Approval_Category_ID", Approval_Category_ID);
            $("#Submit_DCR_Documents").attr("Approval_Type_ID", Approval_Type_ID);
        }
        else {
            var DCR_ID = $scope.Selected_DCR.dcr_id;
            var album_id = $scope.Selected_DCR.album_id;
            var dcr_feedchannel_id = $scope.Selected_DCR.dcr_feedchannel_id;
            if (!DCR_ID) {
                DCR_ID = 0;
            }
            var DCR_Rule_ID = $scope.Selected_DCR_Rule_Details.dcr_rule_id;
            if (!DCR_Rule_ID) {
                DCR_Rule_ID = 0;
            }
            else {
                album_id = $scope.Selected_DCR_Rule_Details.album_id;
                dcr_feedchannel_id = $scope.Selected_DCR.dcr_feedchannel_id;
            }

            $("#Submit_DCR_Documents").attr("DCR_ID", DCR_ID);
            $("#Submit_DCR_Documents").attr("DCR_Rule_ID", DCR_Rule_ID);
            $("#Submit_DCR_Documents").attr("album_id", album_id);
            $("#Submit_DCR_Documents").attr("FeedChannel_ID", dcr_feedchannel_id);
        }
        $("#Submit_DCR_Documents").addClass("GetDCRDocuemnts");

    }

    $scope.insert_update_DCR_Documents = function (ActionType) {
        var DCR_ID = $scope.Selected_DCR.dcr_id;
        if (!DCR_ID) {
            DCR_ID = 0;
        }
        var DCR_Rule_ID = $scope.Selected_DCR_Rule_Details.dcr_rule_id;
        if (!DCR_Rule_ID) {
            DCR_Rule_ID = 0;
        }
        var Document_Category_ID = $scope.DCR_Documents_main_model.document_category_id;
        if (!Document_Category_ID) {
            Document_Category_ID = 0;
        }
        var Document_Type_ID = $scope.DCR_Documents_main_model.document_type_id;
        if (!Document_Type_ID) {
            Document_Type_ID = 0;
        }
        var Document_Feed_ID = $scope.DCR_Documents_main_model.document_feed_id;
        if (!Document_Feed_ID) {
            Document_Feed_ID = 0;
        }
        var Document_Date = "";
        if ($scope.DCR_Documents_main_model.document_date) {
            Document_Date = GetSqlFormatDate($scope.DCR_Documents_main_model.document_date);
        }
        var Document_Description = $scope.DCR_Documents_main_model.document_description;
        if (!Document_Description) {
            Document_Description = "";
        }
        if ($scope.Document_Types == "Project" || $scope.Document_Types == "Land" || $scope.Document_Types == "Chronology") {
            var CompanyFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
            var Project_ID = $scope.Selected_Project.project_id;
            if (!Project_ID) {
                Project_ID = 0;
            }
            var Land_ID = $scope.Selected_Land_Parcel_Details.land_id;
            if (!Land_ID) {
                Land_ID = 0;
            }
            var Project_Chronology_ID = $scope.Selected_Land_Chronology.project_chronology_id;
            if (!Project_Chronology_ID) {
                Project_Chronology_ID = 0;
            }
            QuantumFactory.insert_update_Project_Land_Chronology_Documents(CompanyFeedChannelID, Project_ID, Land_ID, Project_Chronology_ID, Document_Category_ID,
             Document_Type_ID, Document_Feed_ID, Document_Date, Document_Description, ActionType).then(function mySuccess(response) {
                 if (ActionType == "Get") {
                     $scope.DCR_Documents_List = $.parseJSON(response.ActionResult.result[0]);
                 }
             });
        }
        else if ($scope.Document_Types == "Project Approvals") {
            var CompanyFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
            var Project_ID = $scope.Selected_Project.project_id;
            if (!Project_ID) {
                Project_ID = 0;
            }
            var Land_ID = $scope.Selected_Land_Parcel_Details.land_id;
            if (!Land_ID) {
                Land_ID = 0;
            }
            var Project_Chronology_ID = $scope.Selected_Land_Chronology.project_chronology_id;
            if (!Project_Chronology_ID) {
                Project_Chronology_ID = 0;
            }
            var Approval_Document_Feed_ID = 0;
            var Approval_Category_ID = $scope.Selected_Project_Approvals.approval_category_id;
            var Approval_Type_ID = $scope.Selected_Project_Approvals.approval_type_id;

            QuantumFactory.insert_update_Project_Approvals_Documents(CompanyFeedChannelID, Project_ID, Land_ID, Project_Chronology_ID,
            Document_Category_ID, Approval_Category_ID, Approval_Type_ID, Document_Type_ID, Document_Date, Document_Description,
            Approval_Document_Feed_ID, ActionType).then(function mySuccess(response) {
                var obj = $.parseJSON(response.ActionResult.result[0]);
                if (ActionType == "Get") {                    
                    $scope.DCR_Documents_List = obj;
                }
            });
        }
        else if ($scope.Document_Types == "Approval Documents") {
            var Document_Feed_ID = 0;
            var Approval_Category_ID = $scope.Selected_Approvals_Documents.approval_category_id;
            var Approval_Type_ID = $scope.Selected_Approvals_Documents.approval_type_id;

            QuantumFactory.insert_update_Approval_Documents(Approval_Category_ID, Approval_Type_ID, Document_Category_ID, Document_Type_ID,
                                                             Document_Date, Document_Description, Document_Feed_ID, ActionType).then(function mySuccess(response) {
                var obj = $.parseJSON(response.ActionResult.result[0]);
                if (ActionType == "Get") {
                    $scope.DCR_Documents_List = obj;
                }
            });
        }
        else {
            QuantumFactory.insert_update_DCR_Documents(DCR_ID, DCR_Rule_ID, Document_Category_ID, Document_Type_ID, Document_Feed_ID,
                                                      Document_Date, Document_Description, ActionType).then(function mySuccess(response) {
                                                          if (ActionType == "Insert" || ActionType == "Delete") {
                                                              $scope.dcr_document_main_model = {};
                                                              $scope.insert_update_DCR_Documents("Get");
                                                              $scope.Open_DCR_Documents();
                                                              $("#MainDocModal").modal("open");
                                                          }
                                                          else if (ActionType == "Get") {
                                                              $scope.DCR_Documents_List = $.parseJSON(response.ActionResult.result[0]);
                                                          }
                                                      });
        }
    }
});

app.factory('QuantumFactory', function ($http, $timeout, $q)
{
    return {
        AgencyDeveloperSearch: function (LoginFeedChannelID, PageTypeID, PageCategoryID, PageID, PageSize, FeedChannelID, EmployeeOnly, SearchString, MyPagesOnly) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                LoginFeedChannelID: LoginFeedChannelID, PageTypeID: PageTypeID,
                PageCategoryID: PageCategoryID, PageID: PageID, PageSize: PageSize, FeedChannelID: FeedChannelID,
                EmployeeOnly: EmployeeOnly, SearchString: SearchString, MyPagesOnly: MyPagesOnly
            });
            $http({ method: 'POST', url: '/workplace/crm_get_feed_search_pages', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },

        GetAllBusiness: function (EntityFeedChannelID, SearchString, PageID, PageSize) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                EntityFeedChannelID: EntityFeedChannelID, SearchString: SearchString, PageID: PageID, PageSize: PageSize
            });
            $http({ method: 'POST', url: '/workplace/GetAllBusiness', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_qtm_project: function (LoginFeedChannelID, Project_ID, Project_Name, Project_Description, Client_Feed_Channel_ID,
                                                 Client_Contact_Person_Feed_Channel_ID, Developer_Feed_Channel_ID, Developer_Contact_Person_Feed_Channel_ID,
                                                 Project_Type_ID, Latitude, Longitude, Road_Width_adjacent_to_Project, Total_Plot_Area,
                                                 PermissibleBUA, ActionType, CompanyFeedChannelID, City_ID, Region_ID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                LoginFeedChannelID: LoginFeedChannelID, Project_ID: Project_ID, Project_Name: Project_Name, Project_Description: Project_Description,
                Client_Feed_Channel_ID: Client_Feed_Channel_ID, Client_Contact_Person_Feed_Channel_ID: Client_Contact_Person_Feed_Channel_ID,
                Developer_Feed_Channel_ID: Developer_Feed_Channel_ID, Developer_Contact_Person_Feed_Channel_ID: Developer_Contact_Person_Feed_Channel_ID,
                Project_Type_ID: Project_Type_ID, Latitude: Latitude, Longitude: Longitude, Road_Width_adjacent_to_Project: Road_Width_adjacent_to_Project,
                Total_Plot_Area: Total_Plot_Area, PermissibleBUA: PermissibleBUA, ActionType: ActionType, CompanyFeedChannelID: CompanyFeedChannelID,
                City_ID: City_ID, Region_ID: Region_ID
            });
            $http({ method: 'POST', url: '/Quantum/insert_qtm_project', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },

        insert_update_Project_Type: function (Project_Type, ActionType, Project_Type_ID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                Project_Type: Project_Type, ActionType: ActionType, Project_Type_ID: Project_Type_ID
            });
            $http({ method: 'POST', url: '/Quantum/insert_update_Project_Type', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        GetProfileCompanyExecutives: function (CompanyID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ "companyId": CompanyID });
            $http({ method: 'POST', url: '/web/GetProfileCompanyExecutives', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_project_land_details: function (Project_ID, Land_ID, Land_Description, Land_Area, Latitude, Longitude, ActionType, CompanyFeedChannelID,
            Tenement_Density_PHA, Existing_Tenements, Incentive_Area_Per_Tenement) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                "Project_ID": Project_ID, "Land_ID": Land_ID, "Land_Description": Land_Description,
                "Land_Area": Land_Area, "Latitude": Latitude, "Longitude": Longitude, "ActionType": ActionType,
                "CompanyFeedChannelID": CompanyFeedChannelID, "Tenement_Density_PHA": Tenement_Density_PHA, "Existing_Tenements": Existing_Tenements,
                "Incentive_Area_Per_Tenement":Incentive_Area_Per_Tenement
            });
            $http({ method: 'POST', url: '/Quantum/insert_update_project_land_details', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_Project_Chronology: function (Project_Chronology_ID, Project_ID, Land_ID, Approval_ID, Approval_Date,
                                                             Value_Type_ID,  Development_Authority_ID,  Zone_ID,  DCR_ID,  DCR_Rule_ID,
                                                             Cost_of_Land, Cost_of_Construction, Permissible_FSI, ActionType, CompanyFeedChannelID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                "Project_Chronology_ID": Project_Chronology_ID, "Project_ID": Project_ID, "Land_ID": Land_ID, "Approval_ID": Approval_ID, "Approval_Date": Approval_Date,
                "Value_Type_ID": Value_Type_ID, "Development_Authority_ID": Development_Authority_ID, "Zone_ID": Zone_ID, "DCR_ID": DCR_ID, "DCR_Rule_ID": DCR_Rule_ID,
                "Cost_of_Land": Cost_of_Land, "Cost_of_Construction": Cost_of_Construction, "Permissible_FSI": Permissible_FSI, "ActionType": ActionType,
                "CompanyFeedChannelID": CompanyFeedChannelID
            });
            $http({ method: 'POST', url: '/Quantum/insert_update_Project_Chronology', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_Development_Authority: function (Development_Authority_ID, Development_Authority_Abbvt, Development_Authority_Description,
             Country_ID, State_ID, ActionType, DA_FeedChannel_ID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                Development_Authority_ID: Development_Authority_ID, Development_Authority_Abbvt: Development_Authority_Abbvt, Development_Authority_Description: Development_Authority_Description,
                Country_ID: Country_ID, State_ID: State_ID, ActionType: ActionType, DA_FeedChannel_ID: DA_FeedChannel_ID
            });
            $http({ method: 'POST', url: '/Quantum/insert_update_Development_Authority', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_DCR_Zones: function (DCR_ID, DCR_Zone_ID, Zone_Abbreviation, Zone_Description, ActionType) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                DCR_ID: DCR_ID, DCR_Zone_ID: DCR_Zone_ID, Zone_Abbreviation: Zone_Abbreviation, Zone_Description: Zone_Description, ActionType: ActionType
            });
            $http({ method: 'POST', url: '/Quantum/insert_update_DCR_Zones', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_Development_Control_Rules: function (DCR_ID, DCR_Abbreviation, DCR_Description, Country_ID, State_ID, ApplicableFrom, ActionType, DCR_FeedChannel_ID, Album_ID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                DCR_ID: DCR_ID, DCR_Abbreviation: DCR_Abbreviation, DCR_Description: DCR_Description, Country_ID: Country_ID,
                State_ID: State_ID, ApplicableFrom: ApplicableFrom, ActionType: ActionType, DCR_FeedChannel_ID: DCR_FeedChannel_ID, Album_ID: Album_ID
            });
            $http({ method: 'POST', url: '/Quantum/insert_update_Development_Control_Rules', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_DCR_Rules_Details: function (DCR_ID, DCR_Rule_ID, DCR_Rule_Abbreviation, DCR_Rule_Description, ActionType, Album_ID, To_DCR_Rule_ID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                DCR_ID: DCR_ID, DCR_Rule_ID: DCR_Rule_ID, DCR_Rule_Abbreviation: DCR_Rule_Abbreviation,
                DCR_Rule_Description: DCR_Rule_Description, ActionType: ActionType, Album_ID: Album_ID, To_DCR_Rule_ID: To_DCR_Rule_ID
            });
            $http({ method: 'POST', url: '/Quantum/insert_update_DCR_Rules_Details', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        GetAllCities: function (state_id) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ state_id: state_id })
            $http({ method: 'POST', url: '/workplace/GetAllCities', data: dataValue }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_Value_types: function (Value_Type_ID, Value_Type, Sort_Order, ActionType) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                Value_Type_ID: Value_Type_ID, Value_Type: Value_Type, Sort_Order: Sort_Order, ActionType: ActionType,
            });
            $http({ method: 'POST', url: '/Quantum/insert_update_Value_types', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_Component_Type: function (Component_Type_ID, Component_abbreviation, Component_Description, Component_Direction, ActionType,Component_Area_Description, Sort_Order) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                Component_Type_ID: Component_Type_ID, Component_abbreviation: Component_abbreviation,
                Component_Description: Component_Description, Component_Direction: Component_Direction, ActionType: ActionType,
                Component_Area_Description: Component_Area_Description, Sort_Order: Sort_Order
            });
            $http({ method: 'POST', url: '/Quantum/insert_update_Component_Type', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_Project_Land_Deductions_Additions: function (CompanyFeedChannelID, Project_ID, Land_ID, Project_Chronology_ID,
             Component_Type_ID, Area, Remarks, Project_Land_Deduct_Add_ID, ActionType, Entry_Type_ID, Project_Type_ID, Sort_Order, To_Project_Chronology_ID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                "CompanyFeedChannelID": CompanyFeedChannelID, "Project_ID": Project_ID, "Land_ID": Land_ID, "Project_Chronology_ID": Project_Chronology_ID,
                "Component_Type_ID": Component_Type_ID, "Area": Area, "Remarks": Remarks, "Project_Land_Deduct_Add_ID": Project_Land_Deduct_Add_ID, "ActionType": ActionType,
                "Entry_Type_ID": Entry_Type_ID, "Project_Type_ID": Project_Type_ID, "Sort_Order": Sort_Order, "To_Project_Chronology_ID": To_Project_Chronology_ID
            });
            $http({ method: 'POST', url: '/Quantum/insert_update_Project_Land_Deductions_Additions', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        show_country_name: function () {
            var deferred = $q.defer();
            var dataValue = "";
            $http({ method: 'POST', url: '/Quantum/show_country_name', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        show_state_name: function (country_id) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                "country_id": country_id
            });
            $http({ method: 'POST', url: '/Quantum/show_state_name', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_DCR_Rule_Component_Multiplier_Basis: function (DCR_Rule_Component_Multiplier_Basis_ID, DCR_Rule_Component_Multiplier_Basis, ActionType) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                DCR_Rule_Component_Multiplier_Basis_ID: DCR_Rule_Component_Multiplier_Basis_ID, DCR_Rule_Component_Multiplier_Basis: DCR_Rule_Component_Multiplier_Basis, ActionType: ActionType
            });
            $http({ method: 'POST', url: '/Quantum/insert_update_DCR_Rule_Component_Multiplier_Basis', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_DCR_Rule_Matrix_Lookup_Parameters_Value: function ( DCR_ID, DCR_RULE_ID,
                                                                DCR_Rule_Matrix_ID, Matrix_Lookup_ParameterID1, Matrix_Lookup_ParameterID2, ActionType) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                DCR_ID: DCR_ID, DCR_RULE_ID: DCR_RULE_ID,
                DCR_Rule_Matrix_ID: DCR_Rule_Matrix_ID, Matrix_Lookup_ParameterID1: Matrix_Lookup_ParameterID1,
                Matrix_Lookup_ParameterID2: Matrix_Lookup_ParameterID2, ActionType: ActionType
            });
            $http({ method: 'POST', url: '/Quantum/insert_update_DCR_Rule_Matrix_Lookup_Parameters_Value', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_DCR_Rule_Matrix_Lookup_Parameters: function (Matrix_Lookup_Parameter_ID, Matrix_Lookup_Parameter,Sort_Order, ActionType) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                Matrix_Lookup_Parameter_ID: Matrix_Lookup_Parameter_ID, Matrix_Lookup_Parameter: Matrix_Lookup_Parameter, Sort_Order: Sort_Order, ActionType: ActionType
            });
            $http({ method: 'POST', url: '/Quantum/insert_update_DCR_Rule_Matrix_Lookup_Parameters', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_DCR_Applicability: function (DCR_ID, State_ID, City_ID, Region_ID, Area, DCR_Applicability_ID, ActionType, Development_Authority_ID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                DCR_ID: DCR_ID, State_ID: State_ID, City_ID: City_ID, Region_ID: Region_ID, Area: Area,
                DCR_Applicability_ID: DCR_Applicability_ID, ActionType: ActionType, Development_Authority_ID: Development_Authority_ID
            });
            $http({ method: 'POST', url: '/Quantum/insert_update_DCR_Applicability', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_DCR_Rules_Components: function (DCR_ID, DCR_Rule_ID, Component_Type_ID, Component_Formula, Sort_Order, ActionType, Effective_Date) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                DCR_ID: DCR_ID, DCR_Rule_ID: DCR_Rule_ID, Component_Type_ID: Component_Type_ID, Component_Formula: Component_Formula,
                Sort_Order: Sort_Order, ActionType: ActionType, Effective_Date: Effective_Date
            });
            $http({ method: 'POST', url: '/Quantum/insert_update_DCR_Rules_Components', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_DCR_Rule_Matrix: function (DCR_Rule_Matrix_ID, DCR_ID, DCR_Rule_ID, DCR_Rule_Matrix_Description, ActionType) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                DCR_Rule_Matrix_ID: DCR_Rule_Matrix_ID, DCR_ID: DCR_ID, DCR_Rule_ID: DCR_Rule_ID, DCR_Rule_Matrix_Description: DCR_Rule_Matrix_Description, ActionType: ActionType
            });
            $http({ method: 'POST', url: '/Quantum/insert_update_DCR_Rule_Matrix', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_DCR_Rule_Component_Multiplier: function (DCR_ID,  DCR_Rule_ID,  Component_Type_ID,  City_ID, Region_ID, DCR_Zone_ID,
             Project_Type_ID, Multiplier_Basis_ID, Value_from, Value_to, Rule_Component_Multiplier, DCR_Rule_Matrix_ID, ActionType, From_City_ID, To_City_ID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                DCR_ID: DCR_ID, DCR_Rule_ID: DCR_Rule_ID, Component_Type_ID: Component_Type_ID, City_ID: City_ID, Region_ID: Region_ID, DCR_Zone_ID: DCR_Zone_ID,
                Project_Type_ID: Project_Type_ID, Multiplier_Basis_ID: Multiplier_Basis_ID, Value_from: Value_from, Value_to: Value_to,
                Rule_Component_Multiplier: Rule_Component_Multiplier, DCR_Rule_Matrix_ID: DCR_Rule_Matrix_ID, ActionType: ActionType,
                From_City_ID: From_City_ID, To_City_ID: To_City_ID
            });
            $http({ method: 'POST', url: '/Quantum/insert_update_DCR_Rule_Component_Multiplier', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        Calculate_buildability: function (ProjectID, Project_Chronology_ID, Land_ID, CompanyFeedChannelID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                ProjectID: ProjectID, Project_Chronology_ID: Project_Chronology_ID, Land_ID: Land_ID, CompanyFeedChannelID: CompanyFeedChannelID
            });
            $http({ method: 'POST', url: '/Quantum/Calculate_buildability', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        Show_Buildability: function (ProjectID, Project_Chronology_ID, Land_ID, CompanyFeedChannelID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                ProjectID: ProjectID, Project_Chronology_ID: Project_Chronology_ID, Land_ID: Land_ID, CompanyFeedChannelID: CompanyFeedChannelID
            });
            $http({ method: 'POST', url: '/Quantum/Show_Buildability', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_Approval_Category: function (Approval_Category, ActionType, Approval_Category_ID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                Approval_Category: Approval_Category, ActionType: ActionType, Approval_Category_ID: Approval_Category_ID
            });
            $http({ method: 'POST', url: '/Quantum/insert_update_Approval_Category', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_Approval_Status: function (Approval_Status, ActionType, Approval_Status_ID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                Approval_Status: Approval_Status, ActionType: ActionType, Approval_Status_ID: Approval_Status_ID
            });
            $http({ method: 'POST', url: '/Quantum/insert_update_Approval_Status', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_Approval_Cost_Basis: function (Approval_Cost_Basis, ActionType, Approval_Cost_Basis_ID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                Approval_Cost_Basis: Approval_Cost_Basis, ActionType: ActionType, Approval_Cost_Basis_ID: Approval_Cost_Basis_ID
            });
            $http({ method: 'POST', url: '/Quantum/insert_update_Approval_Cost_Basis', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_Approval_Risk: function (Approval_Risk, ActionType, Approval_Risk_ID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                Approval_Risk: Approval_Risk, ActionType: ActionType, Approval_Risk_ID: Approval_Risk_ID
            });
            $http({ method: 'POST', url: '/Quantum/insert_update_Approval_Risk', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_DCR_Rule_Matrix_Values: function (DCR_ID,  DCR_RULE_ID, DCR_Rule_Matrix_ID,  LookupParameter1, LookupParameter2, MatrixValue,  ActionType) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                DCR_ID: DCR_ID, DCR_RULE_ID, DCR_Rule_Matrix_ID: DCR_Rule_Matrix_ID,
                LookupParameter1: LookupParameter1, LookupParameter2: LookupParameter2,
                MatrixValue: MatrixValue, ActionType: ActionType
            });
            $http({ method: 'POST', url: '/Quantum/insert_update_DCR_Rule_Matrix_Values', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_Approval_Types: function (Approval_Category_ID, Approval_Type_ID, DCR_ID, DCR_Rule_ID,
                                                Approval_Type_Abbre, Approval_Type_Desc, Sort_Order, ActionType, DCR_Zone_ID, Project_Type_ID,
                                                Country_ID, State_ID, City_ID, Working_Days_Required, Validity_Period_Years, Validity_Period_Months, Validity_Period_Days,
                                                After_Approval_Category_ID, After_Approval_Type_ID, Authority_FeedChannel_ID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                Approval_Category_ID: Approval_Category_ID, Approval_Type_ID: Approval_Type_ID, DCR_ID: DCR_ID, DCR_Rule_ID: DCR_Rule_ID,
                Approval_Type_Abbre: Approval_Type_Abbre, Approval_Type_Desc: Approval_Type_Desc, Sort_Order: Sort_Order, ActionType: ActionType,
                DCR_Zone_ID: DCR_Zone_ID, Project_Type_ID: Project_Type_ID, Country_ID: Country_ID, State_ID: State_ID, City_ID: City_ID,
                Working_Days_Required: Working_Days_Required, Validity_Period_Years: Validity_Period_Years, Validity_Period_Months: Validity_Period_Months, Validity_Period_Days: Validity_Period_Days,
                After_Approval_Category_ID: After_Approval_Category_ID, After_Approval_Type_ID: After_Approval_Type_ID, Authority_FeedChannel_ID: Authority_FeedChannel_ID
            });
            $http({ method: 'POST', url: '/Quantum/insert_update_Approval_Types', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_Approval_Cost: function (Approval_Category_ID, Approval_Type_ID, Approval_Cost_Basis_ID, Approval_Rate_Currency_ID, Approval_Rate, Effective_Date, ActionType) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                 Approval_Category_ID: Approval_Category_ID, Approval_Type_ID: Approval_Type_ID,
                 Approval_Cost_Basis_ID: Approval_Cost_Basis_ID, Approval_Rate_Currency_ID: Approval_Rate_Currency_ID, Approval_Rate: Approval_Rate, Effective_Date: Effective_Date, ActionType: ActionType
            });
            $http({ method: 'POST', url: '/Quantum/insert_update_Approval_Cost', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        BindCurrency: function () {
            var deferred = $q.defer();
            var dataValue = "";
            $http({ method: 'POST', url: '/workplace/BindCurrency', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_Project_Approvals: function (CompanyFeedChannelID, Project_ID,  Land_ID,  Project_Chronology_ID, 
                                                             Approval_Category_ID, Approval_Type_ID, Applied_On,  Status_Date,
                                                             Expiry_Date,  Expected_Date,  Approval_Status_ID,  Approval_Cost,
                                                             Approval_Cost_Paid,  Approval_Risk_ID,  Remarks,  Sort_Order,
                                                             ActionType) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                CompanyFeedChannelID: CompanyFeedChannelID, Project_ID: Project_ID, Land_ID: Land_ID, Project_Chronology_ID: Project_Chronology_ID,
                Approval_Category_ID: Approval_Category_ID, Approval_Type_ID: Approval_Type_ID, Applied_On: Applied_On, Status_Date: Status_Date,
                Expiry_Date: Expiry_Date, Expected_Date: Expected_Date, Approval_Status_ID: Approval_Status_ID, Approval_Cost: Approval_Cost,
                Approval_Cost_Paid: Approval_Cost_Paid, Approval_Risk_ID: Approval_Risk_ID, Remarks: Remarks, Sort_Order: Sort_Order, ActionType: ActionType
            });
            $http({ method: 'POST', url: '/Quantum/insert_update_Project_Approvals', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_Project_Approvals_Validity: function (CompanyFeedChannelID, Project_ID, Land_ID, Project_Chronology_ID,
             Approval_Category_ID, Approval_Type_ID, Approval_Condition, Approval_Condition_Remarks, ActionType) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                CompanyFeedChannelID: CompanyFeedChannelID, Project_ID: Project_ID, Land_ID: Land_ID, Project_Chronology_ID: Project_Chronology_ID,
                Approval_Category_ID: Approval_Category_ID, Approval_Type_ID: Approval_Type_ID, Approval_Condition: Approval_Condition,
                Approval_Condition_Remarks: Approval_Condition_Remarks, ActionType: ActionType
            });
            $http({ method: 'POST', url: '/Quantum/insert_update_Project_Approvals_Validity', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_Validity_Period: function (Validity_Period_ID,  Validity_Period,  ActionType) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                Validity_Period_ID: Validity_Period_ID, Validity_Period: Validity_Period, ActionType: ActionType
            });
            $http({ method: 'POST', url: '/Quantum/insert_update_Validity_Period', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_Document_Category: function (Document_Category_ID, Document_Category_Desc, ActionType) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                Document_Category_ID: Document_Category_ID, Document_Category_Desc: Document_Category_Desc, ActionType: ActionType
            });
            $http({ method: 'POST', url: '/Quantum/insert_update_Document_Category', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_Document_Type: function (Document_Category_ID, Document_Type_ID, Document_Type_Desc, ActionType) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                Document_Category_ID: Document_Category_ID, Document_Type_ID: Document_Type_ID, Document_Type_Desc: Document_Type_Desc, ActionType: ActionType
            });
            $http({ method: 'POST', url: '/Quantum/insert_update_Document_Type', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_DCR_Documents: function (DCR_ID, DCR_Rule_ID, Document_Category_ID, Document_Type_ID, Document_Feed_ID,
                                                              Document_Date, Document_Description,  ActionType) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                DCR_ID: DCR_ID, DCR_Rule_ID: DCR_Rule_ID, Document_Category_ID: Document_Category_ID, Document_Type_ID: Document_Type_ID, Document_Feed_ID: Document_Feed_ID,
                Document_Date: Document_Date, Document_Description: Document_Description,  ActionType: ActionType
            });
            $http({ method: 'POST', url: '/Quantum/insert_update_DCR_Documents', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_get_feed_storage_files: function (FeedChannelID, ActivityID, AlbumTypeID, AlbumID, CloudApplicationID, SeeMore, PageID, PageSize) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                FeedChannelID: FeedChannelID, ActivityID: ActivityID, AlbumTypeID: AlbumTypeID, AlbumID: AlbumID,
                CloudApplicationID: CloudApplicationID, SeeMore: SeeMore, PageID: PageID, PageSize: PageSize
            });
            $http({ method: 'POST', url: '/workplace/crm_get_feed_storage_files', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_Project_Land_Chronology_Documents: function (Company_FeedChannel_ID, Project_ID, Land_ID, Project_Chronology_ID, Document_Category_ID,
             Document_Type_ID, Document_Feed_ID, Document_Date, Document_Description, ActionType) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                Company_FeedChannel_ID: Company_FeedChannel_ID, Project_ID: Project_ID, Land_ID: Land_ID, Project_Chronology_ID: Project_Chronology_ID, Document_Category_ID: Document_Category_ID,
                Document_Type_ID: Document_Type_ID, Document_Feed_ID: Document_Feed_ID, Document_Date: Document_Date, Document_Description: Document_Description, ActionType: ActionType
            });
            $http({ method: 'POST', url: '/Quantum/insert_update_Project_Land_Chronology_Documents', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_Project_Approvals_Documents: function (Company_FeedChannel_ID, Project_ID, Land_ID, Project_Chronology_ID,
            Document_Category_ID,
            Approval_Category_ID, Approval_Type_ID, Document_Type_ID, Document_Date, Document_Description,
            Approval_Document_Feed_ID, ActionType) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                Company_FeedChannel_ID: Company_FeedChannel_ID, Project_ID: Project_ID, Land_ID: Land_ID, Project_Chronology_ID: Project_Chronology_ID,
                Document_Category_ID: Document_Category_ID, Approval_Category_ID: Approval_Category_ID, Approval_Type_ID: Approval_Type_ID,
                Document_Type_ID: Document_Type_ID, Document_Date: Document_Date, Document_Description: Document_Description,
                Approval_Document_Feed_ID: Approval_Document_Feed_ID, ActionType: ActionType
            });
            $http({ method: 'POST', url: '/Quantum/insert_update_Project_Approvals_Documents', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_Approval_Documents: function (Approval_Category_ID, Approval_Type_ID, Document_Category_ID, Document_Type_ID,
                                                             Approval_Type_Circular_Date, Approval_Type_Circular_Desc, Document_Feed_ID, ActionType) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                Approval_Category_ID: Approval_Category_ID, Approval_Type_ID: Approval_Type_ID, Document_Category_ID: Document_Category_ID, Document_Type_ID: Document_Type_ID,
                Approval_Type_Circular_Date: Approval_Type_Circular_Date, Approval_Type_Circular_Desc: Approval_Type_Circular_Desc, Document_Feed_ID: Document_Feed_ID, ActionType: ActionType
            });
            $http({ method: 'POST', url: '/Quantum/insert_update_Approval_Documents', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
    }
});