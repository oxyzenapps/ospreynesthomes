
var ChatMessageChannel = "";
var pubnub_FeedChannelID = "";
var today = new Date();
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
Date.prototype.addHours = function (h) {
    this.setTime(this.getTime() + (h * 60 * 60 * 1000));
    return this;
}
Date.prototype.addDays = function (days) {
    var date = new Date(this.valueOf());
    date.setDate(date.getDate() + days);
    return date;
}
function formatAMPM(date) {
    var hours = date.getHours();
    var minutes = date.getMinutes();
    var ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    var strTime = hours + ':' + minutes + ' ' + ampm;
    return strTime;
}

var refreshsuggested = 0;
var FilerValues = 0;
app.controller("CreateTemplateChannel", function ($scope, $http, $timeout, $filter, $compile, CreateTemplateFactory, $rootScope) {
    function urlParam(name) {
        var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
        if (results == null) {
            return null;
        }
        else {
            return decodeURI(results[1]) || 0;
        }
    }
    $scope.main_model = {};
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
                    GetAllBusinessSearch($scope.LogUserDetail.EntityFeedChannelID, "", "1", "1")
                }
            }
        })
    }
    LoginUserDetails();

    $(document).ready(function () {
        var type = urlParam("type");
        var Mode = urlParam("Mode");
        var BOT_ID = urlParam("BOT_ID");
        var FormName = urlParam("FormName");
        var EntityFeedChannelID = urlParam("EntityFeedChannelID");
        var ListCampaignID = urlParam("ListCampaignID");
        if (EntityFeedChannelID) {
            $scope.LogUserDetail.EntityFeedChannelID = EntityFeedChannelID;
        }
        if (Mode == "Insert") {
            $scope.Create_Campaign(ListCampaignID, type);
        }
        else {
            
            var ProjectID = urlParam("ProjectID");
            var MessageTemplateID = urlParam("MessageTemplateID");
            $scope.GetCampaignMessageList(ListCampaignID, "Get", ProjectID, MessageTemplateID) 
        }

        if (BOT_ID) {
            $(".MessageFormType").attr("checked", false);
            $(".MessageFormType[chkType='BOT']").attr("checked", true);
            $(".BOT_Div").removeClass("hide");
            setTimeout(function run() {
                if (isBotsLoaded == 0) {
                    var ind = $scope.BOT_Lists.findIndex(x=>x.bot_id == BOT_ID);
                    if (ind > -1) {
                        var description = $scope.BOT_Lists[ind].description;
                        $(".campaign_bot").html(description);
                        $(".campaign_bot_div").addClass("disabled");
                        $scope.main_model.MessageBOT_ID = BOT_ID;
                    }
                }
                else {
                    setTimeout(run, 100);
                }
            },100)
        }
        else {
            $(".MessageFormType").attr("checked", false);
            $(".MessageFormType[chkType='Project']").attr("checked", true);
            $(".BOT_Div").addClass("hide");
        }

        if (FormName) {
            $scope.main_model.MessageFormName = FormName;
        }
        $scope.crm_insert_feed_application();
    });

    $scope.crm_insert_feed_application = function () {
        CreateTemplateFactory.crm_insert_feed_application("Get").then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result);
            $scope.ApplicationList = obj;
        })
    }
    $scope.Select_CP_Project = function () {
        $scope.main_model.CP_Project_Title = this.x.project_name;
        $scope.main_model.CP_Project_Logo = this.x.projectlogo;
        $scope.main_model.CP_Project_ID = this.x.project_id;
        $scope.main_model.Lead_Project_ID = this.x.project_id;
        $(".CP_Project_Title").html(this.x.project_name);
        $(".CP_Project_Logo").attr("src", this.x.projectlogo);
        if ($scope.CallingFrom == "Booking") {
            $scope.Set_Booking_Project_Values($scope.main_model.CP_Project_Title, $scope.main_model.Lead_Project_ID);
            $scope.crm_get_workteam_members(this.x.project_id);
            $scope.inventorywithgenerate_bind(0);
        }
        else if ($scope.CallingFrom == "Fil_Book") {
            var project_id = this.x.project_id;
            var project_name = this.x.project_name;
            $(".Fil_Book_AssoName").html("Select");
            $("#Fil_Book_Associate option[value='0']").attr("selected", "selected");
            if ($(".Fil_Book_ProjList").find(".ListAppendText[S_ID='" + project_id + "']").length == 0) {
                if ($(".Fil_Book_ProjList").find(".ListAppendele").length == 1) {
                    $scope.crm_get_workteam_members(project_id);
                }
                else {
                    $scope.crm_get_workteam_members(0);
                }
                $scope.SetProjList(project_name, project_id, "FB_Project");
            }
        }
    }

    $("#CP_ProjectItem").scroll(function (e) {
        var windowheight = $(this).height();

        var documentheight = $(this).find(".modal-content").height();
        var scrolltop = $(this).scrollTop();

        var x = windowheight + scrolltop + 5;

        if (x == documentheight || x > documentheight) {

            var PageNo = $scope.oh_project_page_id;

            PageNo = parseInt(PageNo) + 1;
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                ShowToastPopup("Loading");

                var CallingFrom = $scope.CallingFrom;
                $scope.OH_get_projects("", PageNo, CallingFrom);

            }

        } else {

        }
    });

    $scope.GetCampaignMessageList = function (ListCampaignID, ActionType, ProjectID, MessageTemplateID) {
        $scope.isCampaignForm = false;
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        var LanguageID = "0";
        
        var ActivityChannelID = "";

        var obj=GetFormattedMessageObjects("Get", EntityFeedChannelID, ListCampaignID, LoginFeedChannelID, LanguageID, 0, MessageTemplateID, "0");;

        //var obj = this.value[0];
        //$scope.SelectedCampaign = this.x;
        language_loaded = 1;
        $scope.GetLanguages();
        setTimeout(function run() {
            if (language_loaded == 0) {
                $(".campaign_lang").html(obj.languagedescription.trim());
                $("#CampaignListLanguage").find("option[value='" + obj.languageid + "']").attr("selected", "selected");
            }
            else {
                setTimeout(run, 100);
            }
        }, 100);
        $scope.main_model.AppAccountID = obj.appaccountid;
        isOH_insert_AppAccounts = 1;
        isOH_insert_AppAccounts_LookUp=1
        $scope.OH_insert_AppAccounts("Get lookup", "1", "50");
        $scope.OH_insert_AppAccounts("Get", "1", "50");
        $scope.main_model.AppListingID = obj.app_projectid;
        $scope.main_model.MessagePurposeID = obj.messagepurposeid;
        

        setTimeout(function run() {
            if (isOH_insert_AppAccounts == 0) {
                var AppAccount = $scope.AppAccountsList.findIndex(x=>x.AppAccountID == obj.appaccountid);
                if (AppAccount > -1) {
                    AppAccount = $scope.AppAccountsList[AppAccount].Description;
                    $(".Campaign_App_Account").html(AppAccount.trim());
                    $("#CampaignAppAccount").find("option[value='" + obj.appaccountid + "']").attr("selected", "selected");
                }
            }
            else if (isOH_insert_AppAccounts_LookUp == 0) {
                var AppListing = $scope.AppListing_List.findIndex(x=>x.App_ProjectId == obj.app_projectid);
                if (AppListing > -1) {
                    AppListing = $scope.AppListing_List[AppListing].Name;
                    $(".Campaign_App_Listing").html(AppListing.trim());
                    $("#CampaignAppListing").find("option[value='" + obj.app_projectid + "']").attr("selected", "selected");
                }
            }
            else {
                setTimeout(run, 100);
            }
        }, 100)
        isMessagePurpose = 1;
        $scope.crm_Insert_Update_ListCampaignMessages("Get Message Purpose", EntityFeedChannelID, "0",
                     LoginFeedChannelID, "0", "", "", "",
                     "", "", "", "", "", "",
                     "0", "", "", "", "", "", "", "", "", "", "", "",
                     "", "", "", "", "", "", "",
                     "", "", 0, 0, "", "", "", "","0");
        setTimeout(function run1() {
            if (isOH_insert_AppAccounts == 0) {
                var MessagePurpose = $scope.MessagePurposeList.findIndex(x=>x.messagepurposeid == obj.messagepurposeid);
                if (MessagePurpose > -1) {
                    MessagePurpose = $scope.MessagePurposeList[MessagePurpose].messagepurpose;
                    $(".Campaign_Message_Purpose").html(MessagePurpose.trim());
                    $("#CampaignMessagePurpose").find("option[value='" + obj.messagepurposeid + "']").attr("selected", "selected");
                }
            }
            else {
                setTimeout(run1, 100);
            }
        }, 100)


        


        $scope.main_model.HeaderText = obj.headertext;
        $scope.main_model.FooterText = obj.footertext;
        $scope.ListCampaignID = obj.listcampaignid;
        $scope.main_model.CampaignMessageLanguageID = obj.languageid;
        $scope.main_model.CampaignMessage = obj.message;
        $scope.main_model.CampaignMessagesFeedID = obj.messagefeedid;
        $scope.main_model.CampaignURLMessage = obj.urltext;
        $scope.main_model.CampaignURLToOpen = obj.urltoopen.trim();
        $scope.main_model.CampaignCallBackNumber = obj.callbacknumber;
        $scope.main_model.CampaignCallBackNumberText = obj.callbacktext;
        $scope.main_model.vLocation = obj.viewlocationtext;
        $scope.main_model.vlLat = obj.vllat;
        $scope.main_model.vlLng = obj.vllng;
        $scope.main_model.sLocation = obj.sharelocationtext;
        $scope.main_model.slLat = obj.sllat;
        $scope.main_model.slLng = obj.sllng;
        $scope.main_model.MessageActivityID = obj.activityid;
        $scope.main_model.MessageEventText = obj.createcaleventtext;
        $scope.main_model.MessageEventTitle = obj.eventtitle;
        $scope.main_model.MessageEventDescription = obj.eventdescription;
        $scope.main_model.MessageEventStartTime = obj.eventstartdatetime;
        $scope.main_model.MessageEventEndTime = obj.eventenddatetime;

        $scope.main_model.MessageTemplateID = obj.messagetemplateid;
        $scope.main_model.CP_Project_Title = obj.projectname;
        $scope.main_model.CP_Project_Logo = obj.projectlogo;
        $scope.main_model.CP_Project_ID = obj.projectid;
        $scope.main_model.OptionListName = obj.listheader;
        $scope.main_model.LocationButtonName = obj.requestlocationtext;
        $scope.isCampaignForm = false;
        if (obj.projectid > 0) {
            $scope.isCampaignForm = true;
        }

        $scope.QuickReplies = [];
        if (obj.replybuttontext) {
            $scope.QuickReplies = $.parseJSON(obj.replybuttontext);
        }

        if (obj.optionstextlist) {
            $scope.OptionLists = $.parseJSON(obj.optionstextlist);
        }
        $scope.main_model.OptionListButtonName = obj.listheader;
        $scope.main_model.LocationButtonName = obj.requestlocationtext;
       
    }
    var isBotsLoaded = 0;
    $scope.GetBOTLists = function () {
        $http.get(
            "/OxyzenCRM/crm_insert_feed_BOT?ActionType=Get")
            .then(function mySuccess(response) {
                isBotsLoaded = 0;
                $scope.BOT_Lists = $.parseJSON(response.data.ActionResult.result[0]);
            });
    }
    isBotsLoaded = 1;
    $scope.GetBOTLists();

    $scope.BindProjectList = function (PageSize) {
        if (!PageSize) {
            PageSize = "1";
        }
        $scope.OH_get_projects("", "1", "");
    }
    $scope.OH_get_projects = function (ProjectName, PageID, CallingFrom, ProjectID) {
        if (!CallingFrom) {
            CallingFrom = "";
        }
        if (!ProjectID) {
            ProjectID = "0";
        }
        $scope.CallingFrom = CallingFrom;
        CreateTemplateFactory.OH_get_projects(ProjectName, PageID, ProjectID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            if (ProjectID && ProjectID != "0") {
                $scope.ProjDev = obj.table[0];
            }
            else {
                if (PageID == "1") {
                    $scope.ProjectsList = obj.table;
                }
                else {
                    $scope.ProjectsList = $scope.ProjectsList.concat(obj.table);
                }

                refreshsuggested = 0;

                if (obj.table.length > 0) {
                    $scope.oh_project_page_id = PageID;
                }
            }

        });
    }

    var isMessagePurpose = 0;
    $scope.crm_Insert_Update_ListCampaignMessages = function (ActionType, EntityFeedChannelID, ListCampaignID,
         LoginFeedChannelID, LanguageID, Message, MessagesFeedID, URLMessage,
         URLToOpen, CallBackNumber, MediaIDs, ListMemberRecNo, ReplyButtonText, CallBackMessage,
         TemplateID, TemplateStatusID, HeaderText, FooterText, TemplateName,
         ProjectID, MessagePurposeID, AppAccountID, AppListingID, ViewLocationText, vlLat, vlLng,
         ShareLocationText, slLat, slLng, CreateCalEventText, ActivityID, EventTitle, EventDescription,
         EventStartDateTime, EventEndDateTime, ProjectMessageTemplatesOnly, MessageTemplateID, MediaType,
         ActivityChannelID, FormName, ListHeader, OptionsTextList, RequestLocationText, BOTID, ChatSessionID, RequestAddressText, ApplicationID) {


        CreateTemplateFactory.crm_Insert_Update_ListCampaignMessages(ActionType, EntityFeedChannelID, ListCampaignID,
             LoginFeedChannelID, LanguageID, Message, MessagesFeedID, URLMessage,
             URLToOpen, CallBackNumber, MediaIDs, ListMemberRecNo, ReplyButtonText, CallBackMessage,
             TemplateID, TemplateStatusID, HeaderText, FooterText, TemplateName,
             ProjectID, MessagePurposeID, AppAccountID, AppListingID, ViewLocationText, vlLat, vlLng,
             ShareLocationText, slLat, slLng, CreateCalEventText, ActivityID, EventTitle, EventDescription,
             EventStartDateTime, EventEndDateTime, ProjectMessageTemplatesOnly, MessageTemplateID, MediaType,
             ActivityChannelID, FormName, ListHeader, OptionsTextList, RequestLocationText, BOTID, ChatSessionID, RequestAddressText, ApplicationID).then(function mySuccess(response) {
                 var obj = $.parseJSON(response.ActionResult.result[0]);
                  if (ActionType == "Get Message Purpose") {
                     isMessagePurpose = 0;
                     $scope.MessagePurposeList = obj.table;
                 }
                 else if (ActionType == "Get") {
                     if (ProjectMessageTemplatesOnly == 0) {
                         $scope.CampaignMessages = obj.table;
                         $scope.CampaignMessageList = obj.table;
                         var loggedInUserID = $scope.LogUserDetail.ContactID;
                         if (obj.table[0]) {
                             var MessageFeedID = parseInt(obj.table[0].messagefeedid);
                             if (MessageFeedID > 0) {
                                 getMessageFeedByID(MessageFeedID);
                             }
                         }

                     }
                     else {
                         $scope.MessageTemplateProjects = obj.table;
                     }

                 }
                  if (ActionType == "Insert" || ActionType == "Update Template") {
                      ShowToastPopup("Saved Successfully");
                     $("#SaveCampaign").attr("MessageTemplateID", obj.table[obj.table.length - 1].MessageTemplateID);
            //         var ListID = $scope.NewListNameID
            //         var Applicant_ID = $scope.LogUserDetail.ContactID;
            //         $scope.main_model = {};
            //         $scope.OptionLists = [];
            //         $(".Campaign_App_Account,.Campaign_App_Listing,.Campaign_Message_Purpose,.campaign_lang").html("Select");
            //         EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
            //         $scope.Crm_Get_List_Campaigns(EntityFeedChannelID, Applicant_ID, ListID);
            //         $scope.crm_Insert_Update_ListCampaignMessages("Get", EntityFeedChannelID, ListCampaignID,
            //LoginFeedChannelID, LanguageID, "", "0", "",
            //"", "", "", "", "", "",
            //"", "", "", "", "",
            //ProjectID, "", "", "", "", "", "",
            //"", "", "", "", "", "", "",
            //"", "", "0", "0", "", "", "", "");
            //         $scope.crm_Insert_Update_ListCampaignMessages("Get", EntityFeedChannelID, "0",
            // LoginFeedChannelID, "0", "", "", "",
            // "", "", "", "", "", "",
            // "0", "", "", "", "", "", "", "", "", "", "", "",
            // "", "", "", "", "", "", "",
            // "", "", 1, 0, "", "", "", "");
                     if (ActionType == "Update Template") {

                         ShowToastPopup("Template Created.");
                     }
                     
                 }
               //  else if (ActionType == "Insert Activity Channel") {
               //      $("#AddMessageFromChannels_popup").modal("close");
               //  }
               //  else if (ActionType == "GET BOT") {
               //      $scope.ListCampaignBOTList = obj.table;
               //  }
               //  else if (ActionType == "Delete BOT") {
               //      $scope.crm_Insert_Update_ListCampaignMessages("GET BOT", EntityFeedChannelID, ListCampaignID,
               //LoginFeedChannelID, "0", "", "0", "",
               //"", "", "", "", "", "",
               //"", "", "", "", "",
               //"0", "", "", "", "", "", "",
               //"", "", "", "", "", "", "",
               //"", "", "0", "0", "", "");
               //  }
             });
    }

   

    $scope.Create_Campaign = function (ListCampaignID, type) {
        $scope.main_model = {};
        $(".Campaign_App_Account,.Campaign_App_Listing,.Campaign_Message_Purpose,.campaign_lang").html("Select");
        if (type == "ListCampaign") {
            $scope.$apply(function () {
                $scope.isCampaignForm = false;
            });
            $scope.NewListNameID = urlParam("NewListNameID");
            $scope.ListCampaignID = ListCampaignID;
        }
        else if (type == "Projects") {
            $scope.$apply(function () {
                $scope.isCampaignForm = true;
            });
            
            $scope.OptionLists = [];
        }


        //if (ListCampaignID != "0" && !type) {
        //    $scope.ListCampaignID = ListCampaignID;
        //    $scope.CreateCampaign = "Update";
        //    $scope.main_model.Lead_Campaign_Name = this.x.campaign;
        //    $scope.main_model.Lead_PurposeID = this.x.listcampaignpurpose_id;
        //    CampaignStatus_ID = "3";
        //    $scope.main_model.Leads_Campaign_Date = this.x.fromdate_format;
        //    $scope.main_model.Leads_Campaign_Date1 = this.x.todate_format;
        //    $scope.main_model.Lead_Campaign_Project_ID = this.x.tagvalue;
        //    $scope.main_model.Lead_Campaign_Project_Thread_Tag_Type_ID = this.x.tagtypeid;
        //    $scope.main_model.Lead_Campaign_Project_Name = this.x.targettagvalue;
        //    $scope.main_model.Lead_CampaignActivitySubtypeID = this.x.targetactivitysubtype;
        //    $scope.main_model.Lead_CampaignActivityChannelsID = this.x.activitychannel;
        //    $(".ListCampaignPurpose").html(this.x.purpose);
        //    $(".ListCampaignActivitySubtType").html(this.x.activitysubtype);
        //    $(".ListCampaignActivityChannel").html(this.x.activitychanneldescrition);

        //    $scope.GetActivityChannel('Campaign List');
        //    if ($scope.Campaign_ProjectsTargets.length > 0) {
        //        var index = $scope.Campaign_ProjectsTargets.findIndex(x => x.id == this.x.tagvalue);
        //        $scope.Campaign_ProjectsTargets[index].status = true;
        //        $("[name='campgin_tagetvalue']").attr("checked", false);
        //        $("[name='campgin_tagetvalue']").prop("checked", false);
        //        $("[name='campgin_tagetvalue'][targettagvalue='" + this.x.tagvalue + "']").attr("checked", true);
        //    }
        //}
        //else if (type == "Message") {
        //    $scope.SelectedCampaign = this.x;
        //}
        $scope.GetLanguages();
        $scope.OH_insert_AppAccounts("Get", "1", "50");
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        $scope.crm_Insert_Update_ListCampaignMessages("Get Message Purpose", EntityFeedChannelID, "0",
             LoginFeedChannelID, "0", "", "", "",
             "", "", "", "", "", "",
             "0", "", "", "", "", "", "", "", "", "", "", "",
             "", "", "", "", "", "", "",
             "", "", 0, 0, "", "", "", "","0");

    }

    var language_loaded = 0;
    $scope.GetLanguages = function () {
        CreateTemplateFactory.bind_LanguageID().then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            language_loaded = 0;
            $scope.LanguageList = obj;
        });
    }

    $(document).on("change", ".MessageFormType", function () {
        var chkType = $(this).attr("chkType");
        $(".tab_div").addClass("hide");

        if (chkType == "BOT") {
            $(".tab_div[divType='Project']").removeClass("hide");
            $(".tab_div[divType='BOT']").removeClass("hide");
            $(".divFormName").removeClass("hide");
        }
        else if (chkType == "Project") {
            $(".tab_div[divType='Project']").removeClass("hide");
            $(".divFormName").addClass("hide");
        }
        else {
            $(".divFormName").removeClass("hide");
            $(".tab_div[divType='Application']").removeClass("hide");
        }
    });

    var isOH_insert_AppAccounts = 0;
    var isOH_insert_AppAccounts_LookUp = 0;
    $scope.OH_insert_AppAccounts = function (ActionType, PageID, PageSize) {
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var App_ID = "0";
        var Description = "";
        var AccountNumber = "";
        var login = "";
        var Password = "";
        var AccessToken = "";
        var FrequencyInMinutes = "";
        var Active = "";
        var ProjectID = "";
        var AppProjectID = "";
        var AssociateFeedChannelID = "";
        var SearchString = "";
        var AppAccountID = $scope.main_model.AppAccountID;
        if (!AppAccountID) {
            AppAccountID = "0";
        }
        var ConversionAPIAccessToken = "";
        var PixelID = "";
        CreateTemplateFactory.OH_insert_AppAccounts(ActionType, EntityFeedChannelID,
             App_ID, Description, AccountNumber, login,
             Password, AccessToken, FrequencyInMinutes, Active,
             ProjectID, AppProjectID, AssociateFeedChannelID, SearchString,
             PageID, PageSize, AppAccountID, ConversionAPIAccessToken, PixelID).then(function mySuccess(response) {
                 isOH_insert_AppAccounts = 0;
                 if (ActionType == "Get") {
                     $scope.AppAccountsList = response._APP_Details;
                 }
                 else if (ActionType == "Get lookup") {
                     isOH_insert_AppAccounts_LookUp = 0;
                     $scope.AppListing_List = response._APP_Details;
                 }
             });
    }

    $scope.QuickReplies = [];
    $scope.AddQuickReplies = function () {
        var txtQuickReplies = $scope.main_model.txtQuickReply;


        var txtOptiontext = $scope.main_model.ActionButtonTitle;
        var OptionListID = $scope.main_model.ActionButtonID;

        var i = $scope.QuickReplies.findIndex(x=>x.reply.id == OptionListID);
        if (i == -1 || $scope.ActionButtonMode) {
            var obj = { "type": "reply", "reply": { "id": OptionListID, "title": txtOptiontext } };
            if ($scope.ActionButtonMode) {
                var opt_obj = $scope.SelectedActionButton.reply.id;
                var opt_ind = $scope.QuickReplies.findIndex(x=>x.reply.id == opt_obj);
                $scope.QuickReplies[opt_ind].reply.id = obj.reply.id;
                $scope.QuickReplies[opt_ind].reply.title = obj.reply.title;

            }
            else {
                $scope.QuickReplies.push(obj);
            }

        }
        else {
            ShowToastPopup("Option List Title is already there.");
        }


        //var json = angular.toJson($scope.OptionLists);
        $scope.main_model.ActionButtonTitle = "";
        $scope.main_model.ActionButtonID = "";
        $("#AddReplyActionButton_bottom_popup").modal("close");

    }
    $scope.RemoveQuickReplies = function () {

        var option_id = this.y.reply.id;
        var ind = $scope.QuickReplies.findIndex(x=>x.reply.id == option_id);
        if (ind > -1) {
            $scope.QuickReplies.splice(ind, 1);
        }

    }
    $scope.OptionLists = [];
    $scope.AddOptionList = function () {
        var txtOptiontext = $scope.main_model.OptionListTitle;
        var OptionListID = $scope.main_model.OptionListID;
        var OptionListDescription = $scope.main_model.OptionListDescription;

        var OptionListName = $scope.SelectedOptionListName.title;
        var ind = $scope.OptionLists.findIndex(x=>x.title == OptionListName);
        if (ind > -1) {

            var i = $scope.OptionLists[ind].rows.findIndex(x=>x.id == OptionListID);
            if (i == -1 || $scope.OptionListMode) {
                var obj = { "id": OptionListID, "title": txtOptiontext, "description": OptionListDescription };
                if ($scope.OptionListMode) {
                    var opt_obj = $scope.SelectedOptionList.id;
                    var opt_ind = $scope.OptionLists[ind].rows.findIndex(x=>x.id == opt_obj);
                    $scope.OptionLists[ind].rows[opt_ind].id = obj.id;
                    $scope.OptionLists[ind].rows[opt_ind].title = obj.title;
                    $scope.OptionLists[ind].rows[opt_ind].description = obj.description;
                }
                else {
                    $scope.OptionLists[ind].rows.push(obj);
                }

            }
            else {
                ShowToastPopup("Option List Title is already there.");
            }
        }

        //var json = angular.toJson($scope.OptionLists);
        $scope.main_model.OptionListTitle = "";
        $scope.main_model.OptionListID = "";
        $scope.main_model.OptionListDescription = "";
        $("#AddOptionList_bottom_popup").modal("close");
    }

    $scope.RemoveOptionList = function (type) {
        var id = "";
        if (type == "ListName") {
            id = this.x.title;
            var ind = $scope.OptionLists.findIndex(x=>x.title == id);
            if (ind > -1) {
                $scope.OptionLists.splice(ind, 1);
            }
        }

        else {
            id = this.x.title;
            var option_id = this.y.id;
            var ind = $scope.OptionLists.findIndex(x=>x.title == id);
            if (ind > -1) {
                var i = $scope.OptionLists[ind].rows.findIndex(x=>x.id == option_id);
                $scope.OptionLists[ind].rows.splice(i, 1);
            }
        }
    }
    $scope.OptionLists = [];
    $scope.AddNewOptionList = function () {
        var ListName = $scope.main_model.OptionListName;
        var ind = $scope.OptionLists.findIndex(x=>x.title == ListName);
        if (ind == -1 || $scope.OptionListNameMode) {
            var obj = { "title": ListName, "rows": [] };
            if ($scope.OptionListNameMode) {
                var val = $scope.SelectedOptionListName.title;
                var obj_ind = $scope.OptionLists.findIndex(x=>x.title == val);
                $scope.OptionLists[obj_ind].title = obj.title;
            }
            else {
                $scope.OptionLists.push(obj);
            }

        }

        else {
            ShowToastPopup("Option List Title is already there.");
        }
        $("#AddOptionListName_bottom_popup").modal("close");
    }
    $scope.OptionListNameMode = false;
    $scope.OptionListMode = false;
    $scope.CreateOptionList = function (type, mode) {
        if (type == "ListName") {
            $scope.OptionListNameMode = mode;
            if (mode) {
                $scope.SelectedOptionListName = this.x;
                $scope.main_model.OptionListName = this.x.title;
            }
            else {
                $scope.main_model.OptionListName = "";
            }

        }
        else {
            $scope.OptionListMode = mode;
            $scope.SelectedOptionListName = this.x;
            if (mode) {
                $scope.SelectedOptionList = this.y;
                $scope.main_model.OptionListID = this.y.id;
                $scope.main_model.OptionListTitle = this.y.title;
                $scope.main_model.OptionListDescription = this.y.description;
            }
            else {
                $scope.main_model.OptionListID = "";
                $scope.main_model.OptionListTitle = "";
                $scope.main_model.OptionListDescription = "";
            }


        }

    }

    $scope.CreateActionButton = function (mode) {
        $scope.ActionButtonMode = mode;

        if (mode) {
            $scope.SelectedActionButton = this.y;
            $scope.main_model.ActionButtonID = this.y.reply.id;
            $scope.main_model.ActionButtonTitle = this.y.reply.title;
        }
        else {
            $scope.main_model.ActionButtonID = "";
            $scope.main_model.ActionButtonTitle = "";
        }
    }
    function UploadFileToFacebook(FeedObjectFilePath) {
        var result = ""
        $.ajax({
            type: "GET",
            url: "/workplace/UploadFileToFacebook",
            data: { FeedObjectFilePath: FeedObjectFilePath },
            async: false,
            success: function (response) {
                result = response;
            }
        });
        return result;
    }

    function CreateMessagetemplate(template_name, language_code, category, components, EntityFeedChannelID,
        PageFeedChannelID, MessageToFeedChannelID, CRMActivityChannelID, ListCampaignID) {
        var result = "";
        $.ajax({
            type: "GET",
            url: "/workplace/CreateWhatsappMessageTemplate",
            async: false,
            data: {
                name: template_name, language: language_code,
                category: category, components: components,
                EntityFeedChannelID: EntityFeedChannelID, PageFeedChannelID: PageFeedChannelID,
                MessageToFeedChannelID: MessageToFeedChannelID, CRMActivityChannelID: CRMActivityChannelID,
                ListCampaignID: ListCampaignID
            },
            success: function (response) {
                try {
                    result = $.parseJSON(response).id;
                } catch (e) {
                    result = "-1";
                }

            }
        });
        return result;
    }

    function UpdateWhatsappMessageTemplate(template_name, components, EntityFeedChannelID, PageFeedChannelID, MessageToFeedChannelID, CRMActivityChannelID, ListCampaignID) {
        var result = "";
        $.ajax({
            type: "GET",
            url: "/workplace/UpdateWhatsappMessageTemplate",
            async: false,
            data: {
                name: template_name, components: components,
                EntityFeedChannelID: EntityFeedChannelID, PageFeedChannelID: PageFeedChannelID,
                MessageToFeedChannelID: MessageToFeedChannelID, CRMActivityChannelID: CRMActivityChannelID,
                ListCampaignID: ListCampaignID
            },
            success: function (response) {
                try {
                    result = $.parseJSON(response).id;
                } catch (e) {
                    result = "-1";
                }

            }
        });
        return result;
    }

    function ShowToastPopup(lable) {
        $("#toast-container").show();
        $("#toast-container").html("");
        M.toast({ html: lable }, 1000);
        setTimeout(function () {
            $("#toast-container").hide();
        }, 1000)
    }

    $(document).on("keyup", ".ProjectSearchText", function () {
        var value = $(this).val();
        if (value.length > 3) {
            var CallingFrom = $scope.CallingFrom;
            $scope.OH_get_projects(value, "1", CallingFrom);
        }
    });

    $scope.SaveCampaignMessages = function (action) {
        debugger
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        var ListCampaignID = $scope.ListCampaignID;
        var ListMemberRecNo = 0;
        var LanguageID = $scope.main_model.CampaignMessageLanguageID;
        var Message = $scope.main_model.CampaignMessage;

        var MessagesFeedID = $scope.main_model.CampaignMessagesFeedID;
        if (!MessagesFeedID) {
            MessagesFeedID = 0;
        }
        var URLMessage = $scope.main_model.CampaignURLMessage;
        var URLToOpen = $scope.main_model.CampaignURLToOpen;
        var CallBackNumber = $scope.main_model.CampaignCallBackNumber;
        var CampaignCallBackNumberText = $scope.main_model.CampaignCallBackNumberText;
        var MediaIDs = "";
        //LanguageID = "4";
        var ReplyButtonText = $scope.main_model.ReplyButtonText;
        var CallBackMessage = "";
        var HeaderText = $scope.main_model.HeaderText;
        var FooterText = $scope.main_model.FooterText;
        var LangInd = $scope.LanguageList.findIndex(x=>x.languageid == LanguageID);
        var LanguageDescription = $scope.LanguageList[LangInd].description.trim();
        var language_code = $scope.LanguageList[LangInd].shortcode.replace(/-/g, '_');
        var ContactID = $scope.LogUserDetail.ContactID;
        var template_name = "";
        var TemplateID = "";
        var TemplateStatusID = 0;
        var ReplyButtonText = "";
        var ReplyButtons = [];
        var ProjectID = $scope.main_model.CP_Project_ID;
        var PageFeedChannelID = $scope.main_model.pagefeedchannelid;
        var ActivityChannelID = $scope.main_model.ActivityChannelID;
        if (!ActivityChannelID) {
            ActivityChannelID = "CHN-4";
        }
        if (!ProjectID || !$scope.isCampaignForm) {
            ProjectID = "0";
        }
        if ($scope.QuickReplies.length > 0) {
            $.each($scope.QuickReplies, function (i) {
                var obj = { "type": "QUICK_REPLY", "text": $scope.QuickReplies[i].reply.title };
                ReplyButtons.push(obj);

            });
            ReplyButtonText = angular.toJson($scope.QuickReplies);
        }
        // if (!$scope.isCampaignForm) {
        //template_name = $scope.Selected_Lists.namedescription.replace(/ /g, '_') + "_" + $scope.SelectedCampaign.campaign.replace(/ /g, '_') + "_" + LanguageDescription;
        if (action == "Update Template") {
            if (!$scope.main_model.TemplateName) {
                template_name = EntityFeedChannelID + "_" + $scope.main_model.MessageTemplateID;
            }
            else {
                template_name = $scope.main_model.TemplateName;
            }

        }
        var message_examples = [];
        var url_examples = [];
        //var category = "TRANSACTIONAL";
        var category = "MARKETING";
        var MediaType = "";
        if (action == "Update Template") {
            var formatted_obj = GetFormattedMessageObjects("Get Whatsapp data json", EntityFeedChannelID, "0", "0", "0", "0", $scope.main_model.MessageTemplateID, "25");
            var url_data = [];
            if (formatted_obj[0].urldata) {
                url_data = $.parseJSON(formatted_obj[0].urldata);
            }

            if (formatted_obj[0].messagedata) {
                formatted_obj = $.parseJSON(formatted_obj[0].messagedata);
            }
            $.each(formatted_obj, function (i) {
                if (formatted_obj[i].text) {
                    message_examples.push(formatted_obj[i].text);
                }
            });


            $.each(url_data, function (i) {
                if (url_data[i].text) {
                    url_examples.push(url_data[i].text);
                }
            });
        }
        if (CallBackNumber) {
            var obj = { "type": "PHONE_NUMBER", "text": CampaignCallBackNumberText, "phone_number": CallBackNumber };
            ReplyButtons = [];
            ReplyButtons.push(obj);
        }
        if (URLToOpen) {
            var obj = { "type": "URL", "text": URLMessage, "url": URLToOpen };
            if (url_examples.length > 0) {
                obj = { "type": "URL", "text": URLMessage, "url": URLToOpen, "example": url_examples };
            }
            ReplyButtons.push(obj);
        }
        var HeaderType = "TEXT";
        var HeaderObj = "";

        if (parseInt(MessagesFeedID) > 0 && action == "Update Template") {
            var obj = $scope.GetAllFeedsDetailsForJsonFeeds(ContactID, MessagesFeedID);
            obj = obj._AllFeeds[0];
            var FeedObjectType = "";
            var MediaLink = "";
            if (obj.FeedObjectType == "Location") {
                FeedObjectType = "LOCATION";
            }
            else {
                FeedObjectType = obj._FeedObjectFilePath[0].FeedObjectType;
                MediaLink = obj._FeedObjectFilePath[0].FeedObjectFilePath;
            }


            if (FeedObjectType == "Photo") {
                MediaType = "IMAGE";
            }
            else if (FeedObjectType == "Video Clip" || FeedObjectType == "Short Videos") {
                MediaType = "VIDEO";
                if (FeedObjectType == "Short Videos") {
                    MediaLink = obj._FeedObjectFilePath[0].OriginalFeedObjectFilePath;
                }
            }
            else if (FeedObjectType == "Audio Clip") {
                MediaType = "AUDIO";
            }
            else if (FeedObjectType == "Doc") {
                MediaType = "DOCUMENT";
            }
            HeaderType = "MEDIA";
            if (MediaLink) {
                MediaIDs = UploadFileToFacebook(MediaLink);
            }


            //MediaLink="4:SU1HLTE2MDIyMDIzXzE4XzIxXzI1XzMzMjU3OC5qcGc=:aW1hZ2UvanBlZw==:ARb1eoZpq70NJSPgkn-PgCckLC2JELikN5vXzuZC-LN7uZ7XLvZIRVD2N7okEIorUrKv-bfffEJY0U2JTJhkb-AZPkF9HaTsEIiyM2-cKKRCWA:e:1678209192:3108498066106796:100085566399198:ARYRRRlKqcbWBatNslc";
            if (FeedObjectType == "LOCATION") {
                HeaderObj = {
                    "type": "HEADER",
                    "format": FeedObjectType,
                }

            }
            else {
                HeaderObj = {
                    "type": "HEADER",
                    "format": MediaType,
                    "example": {
                        "header_handle": [MediaIDs]
                    }
                }
            }

        }

        else {
            HeaderObj = {
                "type": "HEADER",
                "format": HeaderType,
                "text": HeaderText
            }
        }

        if (action == "Update Template") {
            Message = Message.replace(/#/g, "");
        }



        var components = [{
            "type": "BODY",
            //"text": "Hi {{1}}, This is a testing template.",
            "text": Message,
            "example": { "body_text": message_examples }
            //"example": { "body_text": [["Grapevine"]] }
        },
         HeaderObj,
         {
             "type": "FOOTER",
             "text": FooterText
         },
         {
             "type": "BUTTONS",
             "buttons": ReplyButtons,
         }

        ];
        components = JSON.stringify(components);

        //var TemplateID = CreateMessagetemplate(template_name.toLowerCase(), language_code, category, components);


        if (action == "Update Template") {
            if (!$scope.main_model.TemplateName) {
                template_name = template_name.toLowerCase() + "_" + Date.now();
                TemplateID = CreateMessagetemplate(template_name, language_code, category, components, EntityFeedChannelID, PageFeedChannelID,
                "0", ActivityChannelID, ListCampaignID);
            }
            else {
                TemplateID = $scope.main_model.TemplateID;
                UpdateWhatsappMessageTemplate(TemplateID, components, EntityFeedChannelID, PageFeedChannelID,
                "0", ActivityChannelID, ListCampaignID);
            }


            if (TemplateID == "-1") {
                return false;
            }
            else {
                TemplateStatusID = "2";
            }
        }
        //}

        if (!action) {
            action = "Insert";
        }

        var MessagePurposeID = $scope.main_model.MessagePurposeID;
        var AppAccountID = $scope.main_model.AppAccountID;
        var AppListingID = $scope.main_model.AppListingID;

        var ViewLocationText = $scope.main_model.vLocation;
        if (!ViewLocationText) {
            ViewLocationText = "";
        }
        var vlLat = $scope.main_model.vlLat;
        if (!vlLat) {
            vlLat = "";
        }
        var vlLng = $scope.main_model.vlLng;
        if (!vlLng) {
            vlLng = "";
        }
        var ShareLocationText = $scope.main_model.sLocation;
        if (!ShareLocationText) {
            ShareLocationText = "";
        }
        var slLat = $scope.main_model.slLat;
        if (!slLat) {
            slLat = "";
        }
        var slLng = $scope.main_model.slLng;
        if (!slLng) {
            slLng = "";
        }
        var CreateCalEventText = $scope.main_model.MessageEventText;
        if (!CreateCalEventText) {
            CreateCalEventText = "";
        }
        var ActivityID = $scope.main_model.MessageActivityID;
        if (!ActivityID) {
            ActivityID = "";
        }
        var EventTitle = $scope.main_model.MessageEventTitle;
        if (!EventTitle) {
            EventTitle = "";
        }
        var EventDescription = $scope.main_model.MessageEventDescription;
        if (!EventDescription) {
            EventDescription = "";
        }
        var EventStartDateTime = $scope.main_model.MessageEventStartTime;
        if (!EventStartDateTime) {
            EventStartDateTime = "";
        }
        var EventEndDateTime = $scope.main_model.MessageEventEndTime;
        if (!EventEndDateTime) {
            EventEndDateTime = "";
        }
        var actionBtn = $(".Campaign_AddMessages_btn:checked").attr("chktype");
        if (action == "Insert" && actionBtn == "Buttons" && $scope.QuickReplies.length == 0) {
            //ShowToastPopup("Please add action buttons.");
            //return false;
        }
        if (action == "Insert" && actionBtn == "CallToAction")
        {
            //var isPhoneChecked = $("input[name='CallToAction_Campaign_AddMessages_btn'][chktype='Phone']").prop("checked");
            //var isURLChecked = $("input[name='CallToAction_Campaign_AddMessages_btn'][chktype='URL']").prop("checked");
            //if((!$scope.main_model.CampaignCallBackNumberText
            //|| !$scope.main_model.CampaignCallBackNumber) && isPhoneChecked) {
            //    ShowToastPopup("Please fill call number details.");
            //    return false;
            //}
            //else if((!$scope.main_model.CampaignURLMessage
            //|| !$scope.main_model.CampaignURLToOpen) && isURLChecked) {
            //    ShowToastPopup("Please fill call number details.");
            //    return false;
            //}
        }
          
        else if (action == "Insert" && !FooterText) {

            //ShowToastPopup("Please add footer text.");
            //return false;
        }
            
        else if (action == "Insert" && !LanguageID) {
            ShowToastPopup("Please select language.");

            return false;
        }
        else if (action == "Insert" && !ProjectID && $scope.isCampaignForm) {
            ShowToastPopup("Please select project.");
            return false;
        }
        var MessageTemplateID = $scope.main_model.MessageTemplateID;
        if (!MessageTemplateID) {
            MessageTemplateID = 0;
        }

        Message = Message.replace(/'/g, "''");
        var OptionsTextList = "";
        if ($scope.OptionLists) {
            OptionsTextList = angular.toJson($scope.OptionLists);
        }


        //$.each($scope.OptionLists, function (i) {
        //    if (i == 0) {
        //        OptionsTextList = $scope.OptionLists[i].Optiontext;
        //    }
        //    else {
        //        OptionsTextList = OptionsTextList + "," + $scope.OptionLists[i].Optiontext;
        //    }
        //});

        var OptionListName = $scope.main_model.OptionListButtonName;

        //if (action == "Insert" && actionBtn == "OptionList" && $scope.OptionLists.length == 0) {

        //   ShowToastPopup("Please add option lists.");
        //    return false;
        //}
        //else if (action == "Insert" && actionBtn == "OptionList" && !OptionListName) {

        // ShowToastPopup("Please add option lists.");
        //    return false;
        //}
        var RequestLocationText = $scope.main_model.LocationButtonName;
        var FormName = $scope.main_model.MessageFormName;
        var BOTID = $scope.main_model.MessageBOT_ID;
        var chktype = $(".MessageFormType:checked").attr("chkType");
        if (chktype != "BOT") {
            BOTID = "0";
        }
        else if (!BOTID && chktype == "BOT") {
            ShowToastPopup("Please Select BOT.");
            return false;
        }
        var RequestAddressText = $scope.main_model.RequestAddressText;
        var ApplicationID = $scope.main_model.ApplicationID;
        if (chktype != "Application") {
            ApplicationID = "0";
        }
        else if (!ApplicationID && chktype == "Application") {
            ShowToastPopup("Please Select Application.");
            return false;
        }

        if ((chktype == "BOT" || chktype == "Application") && !FormName) {
            ShowToastPopup("Please Enter Form Name.");
            return false;
        }

        $scope.crm_Insert_Update_ListCampaignMessages(action, EntityFeedChannelID, ListCampaignID,
             LoginFeedChannelID, LanguageID, Message, MessagesFeedID, URLMessage,
             URLToOpen, CallBackNumber, MediaIDs, ListMemberRecNo, ReplyButtonText, CampaignCallBackNumberText,
             TemplateID, TemplateStatusID, HeaderText, FooterText, template_name,
              ProjectID, MessagePurposeID, AppAccountID, AppListingID, ViewLocationText, vlLat, vlLng,
             ShareLocationText, slLat, slLng, CreateCalEventText, ActivityID, EventTitle, EventDescription,
             EventStartDateTime, EventEndDateTime, 0, MessageTemplateID, MediaType,
             ActivityChannelID, FormName, OptionListName, OptionsTextList, RequestLocationText, BOTID, "0", RequestAddressText, ApplicationID);

    }

    function GetFormattedMessageObjects(ActionType, EntityFeedChannelID, ListCampaignID, LoginFeedChannelID, LanguageID, ListMemberRecNo, MessageTemplateID, MessageToFeedChannelID) {
        var result = "";
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/crm_Insert_Update_ListCampaignMessages",
            data: {
                ActionType: ActionType, EntityFeedChannelID: EntityFeedChannelID,
                ListCampaignID: ListCampaignID, LoginFeedChannelID: LoginFeedChannelID,
                LanguageID: LanguageID, ListMemberRecNo: ListMemberRecNo, MessageTemplateID: MessageTemplateID,
                MessageToFeedChannelID: MessageToFeedChannelID
            },
            async: false,
            success: function (response) {
                result = $.parseJSON(response.ActionResult.result[0]);
                if (response.ActionResult.Length == 2) {
                    result = result.table[0];
                }
                else {
                    var table = "table" + (response.ActionResult.Length - 2);
                    result = result[table][0];
                }

                //}

            }
        });
        return result;
    }

    $scope.GetAllFeedsDetailsForJsonFeeds = function (ContactID, FeedID) {
        var result = "";
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllFeedsDetailsForJson",
            data: { SearchID: "0", WebsiteID: "9", LoginContactID: ContactID, PageNo: "1", FeedID: FeedID, Isposted: "1" },
            async: false,
            success: function (response) {
                result = response;

            }

        });
        return result;
    }

    
});


app.factory('CreateTemplateFactory', function ($http, $timeout, $q) {
    return {
        OH_insert_AppAccounts: function (ActionType, EntityFeedChannelID,
             App_ID, Description, AccountNumber, login,
             Password, AccessToken, FrequencyInMinutes, Active,
             ProjectID, AppProjectID, AssociateFeedChannelID, SearchString,
             PageID, PageSize, AppAccountID, ConversionAPIAccessToken, PixelID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'ActionType': ActionType, 'EntityFeedChannelID': EntityFeedChannelID,
                'App_ID': App_ID, 'Description': Description, 'AccountNumber': AccountNumber, 'login': login,
                'Password': Password, 'AccessToken': AccessToken, 'FrequencyInMinutes': FrequencyInMinutes, 'Active': Active,
                'ProjectID': ProjectID, 'AppProjectID': AppProjectID, 'AssociateFeedChannelID': AssociateFeedChannelID, 'SearchString': SearchString,
                'PageID': PageID, 'PageSize': PageSize, 'AppAccountID': AppAccountID, 'ConversionAPIAccessToken': ConversionAPIAccessToken, 'PixelID': PixelID
            });
            $http({ method: 'POST', url: '/OxyzenCRM/OH_insert_AppAccounts', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        OH_get_projects: function (ProjectName, PageID, ProjectID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'ProjectName': ProjectName, 'PageID': PageID, 'ProjectID': ProjectID });
            $http({ method: 'POST', url: '/workplace/OH_get_projects', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_Insert_Update_ListCampaignMessages: function (ActionType, EntityFeedChannelID, ListCampaignID,
             LoginFeedChannelID, LanguageID, Message, MessagesFeedID, URLMessage,
             URLToOpen, CallBackNumber, MediaIDs, ListMemberRecNo, ReplyButtonText, CallBackMessage,
             TemplateID, TemplateStatusID, HeaderText, FooterText, TemplateName,
              ProjectID, MessagePurposeID, AppAccountID, AppListingID, ViewLocationText, vlLat, vlLng,
             ShareLocationText, slLat, slLng, CreateCalEventText, ActivityID, EventTitle, EventDescription,
             EventStartDateTime, EventEndDateTime, ProjectMessageTemplatesOnly, MessageTemplateID, MediaType,
             ActivityChannelID, FormName, ListHeader, OptionsTextList, RequestLocationText, BOTID, ChatSessionID,
             RequestAddressText, ApplicationID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'ActionType': ActionType, 'EntityFeedChannelID': EntityFeedChannelID, 'ListCampaignID': ListCampaignID,
                'LoginFeedChannelID': LoginFeedChannelID, 'LanguageID': LanguageID, 'Message': Message,
                'MessagesFeedID': MessagesFeedID, 'URLMessage': URLMessage,
                'URLToOpen': URLToOpen, 'CallBackNumber': CallBackNumber, 'MediaIDs': MediaIDs, 'ListMemberRecNo': ListMemberRecNo,
                'ReplyButtonText': ReplyButtonText, 'CallBackMessage': CallBackMessage,
                'TemplateID': TemplateID, 'TemplateStatusID': TemplateStatusID, 'HeaderText': HeaderText, 'FooterText': FooterText, 'TemplateName': TemplateName,
                'ProjectID': ProjectID, 'MessagePurposeID': MessagePurposeID, 'AppAccountID': AppAccountID, 'AppListingID': AppListingID,
                'ViewLocationText': ViewLocationText, 'vlLat': vlLat, 'vlLng': vlLng,
                'ShareLocationText': ShareLocationText, 'slLat': slLat, 'slLng': slLng, 'CreateCalEventText': CreateCalEventText,
                'ActivityID': ActivityID, 'EventTitle': EventTitle, 'EventDescription': EventDescription,
                'EventStartDateTime': EventStartDateTime, 'EventEndDateTime': EventEndDateTime,
                'ProjectMessageTemplatesOnly': ProjectMessageTemplatesOnly, 'MessageTemplateID': MessageTemplateID, 'MediaType': MediaType,
                'ActivityChannelID': ActivityChannelID, 'FormName': FormName, 'ListHeader': ListHeader, 'OptionsTextList': OptionsTextList,
                'RequestLocationText': RequestLocationText, 'BOTID': BOTID, 'ChatSessionID': ChatSessionID, 'RequestAddressText': RequestAddressText,
                'ApplicationID': ApplicationID
            });
            $http({ method: 'POST', url: '/OxyzenCRM/crm_Insert_Update_ListCampaignMessages', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        bind_LanguageID: function () {
            var deferred = $q.defer();
            var dataValue = "";
            $http({ method: 'POST', url: '/workplace/bind_LanguageID', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_insert_feed_application: function (ActionType) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'ActionType': ActionType
            });
            $http({ method: 'POST', url: '/workplace/crm_insert_feed_application', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },

    }
});