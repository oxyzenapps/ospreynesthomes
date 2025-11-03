//using Microsoft.AspNetCore.Mvc.ViewFeatures;
using OspreyNestHomes.Framework;
using OspreyNestHomes.Helpers;
using OspreyNestHomes.Models;
using oxyzenapp.Framework;
using OxyzenHomes.Framework;
using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Drawing;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Mail;
using System.Security.Cryptography;
using System.Text;
using System.Web;
using System.Web.Mvc;
using System.Web.Security;
namespace OspreyNestHomes.Controllers
{
    public class HomeController : Controller
    {
        //private TestClass obj = new TestClass();
        public const string Oxyzenapplicant_id = "Oxyzen.Applicant_id";
        public const string OxyzenUserType = "Oxyzen.UserType";
        public const string OxyzenUserTypeID = "Oxyzen.UserTypeID";
        public const string OxyzenUserEntityFeedChannelID = "Oxyzen.UserEntityFeedChannelID";
        public const string OxyzenUserSearchId = "Oxyzen.OxyzenUserSearchId";
        private cookies _cookies = new cookies();
        public ConnectionMaster conn = new ConnectionMaster();
        private string school_id = "Osprey123";
        CustomerEntity obj = new CustomerEntity();   

        private MSSQL p = new MSSQL();

        public string ConnectionString { get; private set; }

        // GET: Home
        public ActionResult Index()
        {

            return View();
        }
        public ActionResult SingleProjectFrame()
        {
            return View();
        }
        // GET: Home
        public ActionResult topdevelopers()
        {
            return View();   
        }
        public ActionResult AllProject()
        {
            return View();
        }
        public ActionResult Aboutus()
        {
            return View();
        }

        public ActionResult AllProjectList()
        {
            return View();
        }
        public ActionResult AllProjectFrame()
        {
            return View();
        }
        public ActionResult ourstory()
        {
            return View();
        }
        public ActionResult Bungalow()
        {
            return View();
        }
        public ActionResult Contactus()
        {
            return View();
        }
        public ActionResult profile()
        {
            return View();
        }
        public ActionResult MyTransactions()
        {
            return View();
        }

        public ActionResult Current_Opening()
        {

            MotherAthenaModels model = new MotherAthenaModels();
            DataTable dt = new DataTable();
            List<Jobs> _jobs = new List<Jobs>();
            try
            {
                //SqlDataAdapter ds = new SqlDataAdapter("bind_jobs'" + school_id + "'", _connectionMaster);
                //ds.Fill(dt);
                dt = conn.GetRecordWithDataTable("exec bind_jobs '" + school_id + "' ");


                if (dt.Rows.Count > 0)
                {
                    for (int i = 0; i < dt.Rows.Count; i++)
                    {
                        _jobs.Add(new Jobs()
                        {
                            id = dt.Rows[i]["id"].ToString(),
                            designation = dt.Rows[i]["designation"].ToString(),
                            department_name = dt.Rows[i]["department_name"].ToString(),
                            description = dt.Rows[i]["description"].ToString(),
                            from_date = dt.Rows[i]["from_date"].ToString(),
                            experience = dt.Rows[i]["experience"].ToString(),
                            location = dt.Rows[i]["location"].ToString(),
                            Salary_rng = dt.Rows[i]["Salary_rng"].ToString(),
                            to_date = dt.Rows[i]["to_date"].ToString(),
                            No_vacancy = dt.Rows[i]["No_vacancy"].ToString(),
                            pageurl = dt.Rows[i]["pageurl"].ToString(),
                        });
                    }
                }
                model._jobs = _jobs;
            }
            catch (Exception ex)
            {

            }
            return View(model);
            //return View();
        }
        
        public ActionResult View_Current_Opening(string id)
        {
            //SqlConnection connection = new SqlConnection(ConnectionString);
            MotherAthenaModels model = new MotherAthenaModels();
            DataTable dt = new DataTable();
            DataTable dt1 = new DataTable();
            List<Jobs> _jobs = new List<Jobs>();
            List<AllJobs> _AllJobs = new List<AllJobs>();
            try
            {
                //SqlDataAdapter ds = new SqlDataAdapter("bind_job_on_role '" + school_id + "','" + id + "'", con);
                dt = conn.GetRecordWithDataTable("exec bind_job_on_role '" + school_id + "','" + id + "' ");

                //ds.Fill(dt);
                if (dt.Rows.Count > 0)
                {
                    for (int i = 0; i < dt.Rows.Count; i++)
                    {
                        _jobs.Add(new Jobs()
                        {
                            id = dt.Rows[i]["id"].ToString(),
                            designation = dt.Rows[i]["designation"].ToString(),
                            department_name = dt.Rows[i]["department_name"].ToString(),
                            description = dt.Rows[i]["description"].ToString(),
                            from_date = dt.Rows[i]["from_date"].ToString(),
                            experience = dt.Rows[i]["experience"].ToString(),
                            location = dt.Rows[i]["location"].ToString(),
                            Salary_rng = dt.Rows[i]["Salary_rng"].ToString(),
                            to_date = dt.Rows[i]["to_date"].ToString(),
                            No_vacancy = dt.Rows[i]["No_vacancy"].ToString(),

                        });
                    }
                }
                model._jobs = _jobs;
                //SqlDataAdapter ds1 = new SqlDataAdapter("bind_jobs'" + school_id + "'", con);
                dt1 = conn.GetRecordWithDataTable("exec bind_jobs '" + school_id + "' ");

                //ds1.Fill(dt1);
                if (dt1.Rows.Count > 0)
                {
                    for (int i = 0; i < dt1.Rows.Count; i++)
                    {
                        _AllJobs.Add(new AllJobs()
                        {
                            id = dt1.Rows[i]["id"].ToString(),
                            designation = dt1.Rows[i]["designation"].ToString(),
                            department_name = dt1.Rows[i]["department_name"].ToString(),
                            description = dt1.Rows[i]["description"].ToString(),
                            from_date = dt1.Rows[i]["from_date"].ToString(),
                            experience = dt1.Rows[i]["experience"].ToString(),
                            location = dt1.Rows[i]["location"].ToString(),
                            Salary_rng = dt1.Rows[i]["Salary_rng"].ToString(),
                            to_date = dt1.Rows[i]["to_date"].ToString(),
                            No_vacancy = dt1.Rows[i]["No_vacancy"].ToString(),
                            created_date = Convert.ToDateTime(dt1.Rows[i]["created_date"]).ToString("dd MMM yyyy"),
                            pageurl = dt1.Rows[i]["pageurl"].ToString(),
                        });
                    }
                }
                model._AllJobs = _AllJobs;
            }
            catch (Exception ex)
            {

            }
            return View(model);
        }
        
        public ActionResult Submit_Resume()
        {
            return View();
        }
        public ActionResult Testimonials()
        {
            return View();
        }
        public ActionResult Flats()
        {
            return View();
        }
        
        public ActionResult flatsinglepage(int? Project_id)
        {
            // If old style is hit, 301 to pretty route
            if (Project_id.HasValue &&
                !(Request.Url.AbsolutePath ?? "").StartsWith("/LandingPages/Flats/", StringComparison.OrdinalIgnoreCase))
            {
                return RedirectToRoutePermanent("FlatsLanding", new { Project_id = Project_id.Value });
            }

            return View();
        }

        public ActionResult bungalowsinglepage(int? Project_id)
        {
            if (Project_id.HasValue &&
                !(Request.Url.AbsolutePath ?? "").StartsWith("/LandingPages/Bungalows/", StringComparison.OrdinalIgnoreCase))
            {
                return RedirectToRoutePermanent("BungalowsLanding", new { Project_id = Project_id.Value });
            }

            return View();
        }
        public ActionResult Corporate_Information()
        {
            return View();
        }
        public ActionResult Apartment()
        {
            return View();
        }
        public ActionResult Plots()
        {
            return View();
        }
        public ActionResult Services()
        {
            return View();
        }
        public ActionResult login()
        {
            return View();
        }
        public ActionResult InsightsReport()
        {
            return View();
        }

        public ActionResult Worli_LowerParelReport()
        {
            return View();
        }

        public ActionResult Mahim_MatungReport()
        {
            return View();
        }
        public ActionResult privacy_policy()
        {
            return View();
        }
        public ActionResult terms_of_service()
        {
            return View();
        }
        public ActionResult acceptable_use_policy()
        {
            return View();
        }
        public ActionResult cookie_policy()
        {
            return View();
        }

        public ActionResult Projects(string ProjectID)
        {
            Feed_Channel_List Feed_Channel_List = new Feed_Channel_List();
            Feed_Channel_List._List_Crm_FeedVisiblity = Get_Crm_FeedVisiblity();
            CustomerEntity obj = new CustomerEntity();
            List<Framework.loginInfo> loginInfo = new List<Framework.loginInfo>();
            loginInfo = obj.retrivelogininfo();
            string _Meta_Details = Get_MetaDetails("5", ProjectID, "RealStateProject");
            Feed_Channel_List.MetaDetail = _Meta_Details;
            Feed_Channel_List.loginInfo = loginInfo;
            return View(Feed_Channel_List);
        }
        public List<Crm_FeedVisiblity> Get_Crm_FeedVisiblity()
        {
            List<Crm_FeedVisiblity> _Crm_FeedVisibility = new List<Crm_FeedVisiblity>();
            DataTable dt = conn.GetRecordWithDataTable("exec glivebooks.dbo.BindFeedVisibility");
            if (dt.Rows.Count > 0)
            {
                for (int i = 0; i < dt.Rows.Count; i++)
                {
                    _Crm_FeedVisibility.Add(new Crm_FeedVisiblity()
                    {
                        FeedVisibilityID = dt.Rows[i]["FeedVisibilityID"].ToString(),
                        FeedVisibility = dt.Rows[i]["FeedVisibility"].ToString(),
                        FeedVisibilityIcon = dt.Rows[i]["FeedVisibilityIcon"].ToString(),
                    });
                }
            }
            return _Crm_FeedVisibility;
        }
        public string Get_MetaDetails(string MetaTageTypeID, string FeedChannelID, string From = "")
        {
            //1  Feed Channels
            //2  Feed
            //3  Activity
            //4  List
            Feed_Channel_List _Feed_Channel_List = new Feed_Channel_List();
            DataTable dt = conn.GetRecordWithDataTable("SELECT * FROM glivebooks.[dbo].[crm_feed_Get_MetaTag_Details] (" + MetaTageTypeID + "," + FeedChannelID + ") ");
            if (dt.Rows.Count > 0)
            {
                _Feed_Channel_List.FeedChannelParticiapntTypeID = dt.Rows[0]["FeedChannelParticiapntTypeID"].ToString();
                _Feed_Channel_List.FeedChannelLogo = dt.Rows[0]["Banner"].ToString();
                _Feed_Channel_List.FeedChannelTitle = dt.Rows[0]["Title"].ToString();
                _Feed_Channel_List.FeedText = dt.Rows[0]["Details"].ToString();
                _Feed_Channel_List.Locality = dt.Rows[0]["Locality"].ToString();
                _Feed_Channel_List.city = dt.Rows[0]["city"].ToString();
                _Feed_Channel_List.Age = dt.Rows[0]["Age"].ToString();
                _Feed_Channel_List.OtherCanSeeMyage = dt.Rows[0]["OtherCanSeeMyage"].ToString();
                _Feed_Channel_List.Vehicle_Model = dt.Rows[0]["Vehicle_Model"].ToString();
                _Feed_Channel_List.TravelledDistance = dt.Rows[0]["TravelledDistance"].ToString();
                _Feed_Channel_List.Currency = dt.Rows[0]["Currency"].ToString();
                _Feed_Channel_List.ExpectedPrice = dt.Rows[0]["ExpectedPrice"].ToString();
                _Feed_Channel_List.ListingvalueTo = dt.Rows[0]["ListingvalueTo"].ToString();
            }

            string Content = "";
            if (_Feed_Channel_List.FeedChannelParticiapntTypeID == "1")
            {
                Content = "https://www.grapevine.work/workplace/User_Profile?Contact_ID=&FeedChannelID=" + FeedChannelID + "&ObjectTypeID=0&FeedTypeID=0&ParticipantTypeID=0&DisplayMode=";
            }
            else if (_Feed_Channel_List.FeedChannelParticiapntTypeID == "7")
            {
                Content = "https://www.grapevine.work/workplace/Feeds_Groups?FeedChannelID=" + FeedChannelID + "&ContactID=&From=Share";
            }
            else if (_Feed_Channel_List.FeedChannelParticiapntTypeID == "9")
            {
                Content = "https://www.grapevine.work/workplace/Feeds_UserGroup?FeedChannelID=" + FeedChannelID + "&ContactID=&From=Share";
            }
            else if (_Feed_Channel_List.FeedChannelParticiapntTypeID == "15")
            {
                Content = "https://www.grapevine.work/workplace/SinglePageUser?FeedChannelID=" + FeedChannelID + "&LoginFeedChannelID=&UrlType=SinglePageUser";
            }
            if (MetaTageTypeID == "2")
            {
                Content = "https://www.grapevine.work/workplace/SingleFeed?FeedID=" + FeedChannelID;
            }
            string Description = _Feed_Channel_List.FeedText;
            if (MetaTageTypeID == "1")
            {
                Description = Description.Replace("\"", "").Replace(">", "").Replace("'", "");
            }
            string Title = _Feed_Channel_List.FeedChannelTitle;
            string Locality = _Feed_Channel_List.Locality;
            string city = _Feed_Channel_List.city;
            if (MetaTageTypeID == "4")
            {
                if (From == "Dating")
                {
                    Content = "https://www.grapevine.work/workplace/Dating?ListingID=" + FeedChannelID;
                    string Age = _Feed_Channel_List.Age;
                    string OtherCanSeeMyage = _Feed_Channel_List.OtherCanSeeMyage;

                    if (OtherCanSeeMyage == "0")
                    {
                        Description = Title + "," + Locality + "," + city;
                    }
                    else
                    {
                        Description = Title + "," + Age + "," + Locality + "," + city;
                    }

                }
                else if (From == "Vehicles")
                {
                    Content = "https://www.grapevine.work/workplace/Vehicles?ListingID=" + FeedChannelID;
                    string Vehicle_Model = _Feed_Channel_List.Vehicle_Model;
                    string TravelledDistance = _Feed_Channel_List.TravelledDistance;
                    string Currency = _Feed_Channel_List.Currency;
                    string ExpectedPrice = _Feed_Channel_List.ExpectedPrice;
                    Description = Vehicle_Model + "," + TravelledDistance + " Km" + "," + Locality + "," + city + "," + Currency + " " + ExpectedPrice;
                }
                else if (From == "Jobs")
                {
                    Content = "https://www.grapevine.work/workplace/JobsPage?ListingID=" + FeedChannelID;
                    string FeedChannelTitle = _Feed_Channel_List.FeedChannelTitle;
                    string Currency = _Feed_Channel_List.Currency;
                    string ExpectedPrice = _Feed_Channel_List.ExpectedPrice;
                    string ExpectedPriceTo = _Feed_Channel_List.ListingvalueTo;
                    Description = "Job for" + FeedChannelTitle + "," + " in " + "," + Locality + "," + city + "," + Currency + " " + ExpectedPrice + "-" + ExpectedPriceTo;
                }
                else if (From == "Offers")
                {
                    Content = "https://www.grapevine.work/workplace/OffersPage?ListingID=" + FeedChannelID;
                    string FeedChannelTitle = _Feed_Channel_List.FeedChannelTitle;
                    Description = "Grab the offer on " + FeedChannelTitle + "," + " in " + "," + Locality + "," + city;
                }
                else if (From == "RealState")
                {
                    Content = "https://www.grapevine.work/workplace/RealState?ListingID=" + FeedChannelID;
                    string FeedChannelTitle = _Feed_Channel_List.FeedChannelTitle;
                    Description = "A suitable Property, by " + FeedChannelTitle + ", in " + "," + Locality + "," + city;
                }
            }
            else if (MetaTageTypeID == "5")
            {
                Content = "https://www.grapevine.work/Home/Projects?ProjectID=" + FeedChannelID + "&From=ProjectPage&ListingCategoryID=0";
            }
            string ImageLink = _Feed_Channel_List.FeedChannelLogo;
            StringBuilder sbMetaTags = new StringBuilder();
            sbMetaTags.Append("<meta itemprop=\"name\" content = \"" + Title + "\">");
            sbMetaTags.Append(System.Environment.NewLine);
            sbMetaTags.Append("<meta itemprop=\"description\" content = \"" + Description + "\">");
            sbMetaTags.Append(System.Environment.NewLine);
            sbMetaTags.Append("<meta itemprop=\"image\" content = \"" + ImageLink + "\">");
            sbMetaTags.Append(System.Environment.NewLine);

            sbMetaTags.Append("<meta name=\"title\" content = \"" + Title + "\">");
            sbMetaTags.Append(System.Environment.NewLine);
            sbMetaTags.Append("<meta name=\"description\" content = \"" + Description + "\">");
            sbMetaTags.Append(System.Environment.NewLine);
            sbMetaTags.Append("<meta name=\"image\" content = \"" + ImageLink + "\">");
            sbMetaTags.Append(System.Environment.NewLine);

            sbMetaTags.Append("<meta property=\"og:url\" content = \"" + Content + "\">");
            sbMetaTags.Append(System.Environment.NewLine);
            sbMetaTags.Append("<meta property=\"og:title\" content = \"" + Title + "\">");
            sbMetaTags.Append(System.Environment.NewLine);
            sbMetaTags.Append("<meta property=\"og:image:secure_url\" content = \"" + ImageLink + "\">");
            sbMetaTags.Append(System.Environment.NewLine);
            sbMetaTags.Append("<meta property=\"og:image\" content = \"" + ImageLink + "\">");
            sbMetaTags.Append(System.Environment.NewLine);

            sbMetaTags.Append("<meta property=\"og:image:type\" content=\"image/jpeg\">");
            sbMetaTags.Append(System.Environment.NewLine);
            
            sbMetaTags.Append("<meta property=\"og:description\" content = \"" + Description + "\">");
            sbMetaTags.Append(System.Environment.NewLine);
            sbMetaTags.Append("<meta property=\"og:type\" content = \"Website\">");
            sbMetaTags.Append(System.Environment.NewLine);
            sbMetaTags.Append("<meta property=\"og:site_name\" content = \"Grapevine\">");
            sbMetaTags.Append(System.Environment.NewLine);
            sbMetaTags.Append("<meta name=\"twitter:url\" content = \"" + Content + "\">");
            sbMetaTags.Append(System.Environment.NewLine);

            sbMetaTags.Append("<meta name=\"twitter:title\" content = \"" + Title + "\">");
            sbMetaTags.Append(System.Environment.NewLine);
            sbMetaTags.Append("<meta property=\"url\" content = \"" + Content + "\">");
            sbMetaTags.Append(System.Environment.NewLine);
            sbMetaTags.Append("<meta itemprop=\"image\" content = \"" + ImageLink + "\">");
            sbMetaTags.Append(System.Environment.NewLine);

            sbMetaTags.Append("<meta name=\"twitter:image:src\" content = \"" + ImageLink + "\">");
            sbMetaTags.Append(System.Environment.NewLine);
            sbMetaTags.Append("<meta name=\"twitter:card\" content = \"Summary\">");
            sbMetaTags.Append(System.Environment.NewLine);

            sbMetaTags.Append("<meta name=\"description\" content = \"" + Description + "\">");
            sbMetaTags.Append(System.Environment.NewLine);

            sbMetaTags.Append("<meta name=\"description\" content = \"" + Description + "\">");
            sbMetaTags.Append(System.Environment.NewLine);
            sbMetaTags.Append("<meta name=\"twitter:description\" content = \"" + Description + "\">");
            sbMetaTags.Append(System.Environment.NewLine);

            sbMetaTags.Append("<meta property=\"fb:app_id\" content = \"1221589527961578\">");
            sbMetaTags.Append(System.Environment.NewLine);
            sbMetaTags.Append("<meta property=\"al:android:package\" content = \"com.oxyzenhomes.grapevine\">");
            sbMetaTags.Append(System.Environment.NewLine);
            sbMetaTags.Append("<meta property=\"al:android:url\" content = \"" + Content + "\">");
            sbMetaTags.Append(System.Environment.NewLine);
            sbMetaTags.Append("<meta property=\"al:android:app_name\" content = \"Grapevine\">");
            sbMetaTags.Append(System.Environment.NewLine);
            return sbMetaTags.ToString();

        }
        public ActionResult OH_Insert_Top_Developers(string ActionType, string Developer_FeedChannelID = "0", string CityID = "0", string LocalityID = "0")
        {
            UI_ACTION_RESULT actionResult = new UI_ACTION_RESULT();
            DataTable dt = conn.GetRecordWithDataTable("exec oxyzen_homes.dbo.OH_Insert_Top_Developers @Action='" + ActionType + "', @Developer_FeedChannelID='" + Developer_FeedChannelID + @"',
                        @CityID='" + CityID + "',@LocalityID='" + LocalityID + "'");
            var jsondata = JsonHelper.ConvertDataTableToJsonString(dt);
            actionResult.result.Add(jsondata);

            var result = new { ActionResult = actionResult };
            return Json(result, JsonRequestBehavior.AllowGet);
        }

        public ActionResult OH_get_search_Developers_List(string page_no, string OldSearchID = "0",string sort="", string listing_status_id = "0", string feed_channel_id = "0", string my_feed_channel_id="0")
        {
            string Search_ID = cookies.StringEncryptor.Decrypt(_cookies.GetCookies((OxyzenUserSearchId.ToString())));
            
             Search_ID = OldSearchID;
             _cookies.SetCookies(Search_ID, OxyzenUserSearchId);
            
            UI_ACTION_RESULT actionResult = new UI_ACTION_RESULT();
            DataTable dt = conn.GetRecordWithDataTable("exec oxyzen_homes.dbo.OH_get_search_Developers_List @PageNo='" + page_no + "', @search_id='" + Search_ID + @"',
            @sort='" +sort + " ', @ListingStatusID='" + listing_status_id + "',@FeedChannelID='" + feed_channel_id + "', @MyFeedChannelID='" + my_feed_channel_id + "'");
            var jsondata = JsonHelper.ConvertDataTableToJsonString(dt);
            actionResult.result.Add(jsondata);

            var result = new { ActionResult = actionResult };
            return Json(result, JsonRequestBehavior.AllowGet);
        }

        public ActionResult OH_get_search_Channel_Partners_List(string page_no, string OldSearchID = "0", string sort = "", string listing_status_id = "0", string feed_channel_id = "0", string my_feed_channel_id = "0")
        {
            string Search_ID = cookies.StringEncryptor.Decrypt(_cookies.GetCookies((OxyzenUserSearchId.ToString())));

            Search_ID = OldSearchID;
            _cookies.SetCookies(Search_ID, OxyzenUserSearchId);

            UI_ACTION_RESULT actionResult = new UI_ACTION_RESULT();
            DataTable dt = conn.GetRecordWithDataTable("exec oxyzen_homes.dbo.OH_get_search_Agencies_List @PageNo='" + page_no + "', @search_id='" + Search_ID + @"',
            @sort='" + sort + " ', @ListingStatusID='" + listing_status_id + "',@FeedChannelID='" + feed_channel_id + "', @MyFeedChannelID='" + my_feed_channel_id + "'");
            var jsondata = JsonHelper.ConvertDataTableToJsonString(dt);
            actionResult.result.Add(jsondata);

            var result = new { ActionResult = actionResult };
            return Json(result, JsonRequestBehavior.AllowGet);
        }

        public ActionResult OH_Insert_Project_Display_List(string ActionType, string DisplayType_ID, string TargetID, string ListingID, string SearchIntentID,
            string CityID, string RegionID, string LocalityID)
        {
            UI_ACTION_RESULT actionResult = new UI_ACTION_RESULT();
            DataSet ds = conn.GetRecordWithDataset(@"exec oxyzen_homes.dbo.[OH_Insert_Project_Display_List] @Action='" + ActionType + "',@DisplayType_ID='" + DisplayType_ID + @"',
                            @TargetID ='" + TargetID + "',@ListingID  = '" + ListingID + "',@SearchIntentID  = '" + SearchIntentID + @"',
                            @CityID='" + CityID + "',@RegionID  = '" + RegionID + "',@LocalityID  = '" + LocalityID + @"'");
            var jsondata = JsonHelper.ConvertDataSetToJsonString(ds);
            actionResult.result.Add(jsondata);

            var result = new { ActionResult = actionResult };
            return Json(result, JsonRequestBehavior.AllowGet);
        }
        public ActionResult OH_get_search_project_List(string pageno, string sort = "", string Mode = "", string OldSearchID = "0", string MyFeedChannelID = "0")
        {
            //string Search_ID = "";
            string Search_ID = cookies.StringEncryptor.Decrypt(_cookies.GetCookies((OxyzenUserSearchId.ToString())));
            if (Mode == "SearchAgain")
            {
                Search_ID = OldSearchID;
                _cookies.SetCookies(Search_ID, OxyzenUserSearchId);
            }
            UI_ACTION_RESULT actionResult = new UI_ACTION_RESULT();
            DataSet dt = conn.GetRecordWithDataset("exec oxyzen_homes.dbo.OH_get_search_project_List @MyfeedChannelID='" + MyFeedChannelID + "', @pageno='" + pageno + "',@search_id='" + Search_ID + "',@sort='" + sort + "'");
            var jsondata = JsonHelper.ConvertDataSetToJsonString(dt);
            actionResult.result.Add(jsondata);
            actionResult.result.Add(Search_ID);
            actionResult.result.Add(pageno);

            var result = new { ActionResult = actionResult };
            return Json(result, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        [OutputCache(NoStore = true, Duration = 0, VaryByParam = "*")]
        public ActionResult SsoReturn(string applicant_id = "",string contactid = "",string contact_id = "",string feedchannelid = "",string fcid = "",string token = "",string access_token = "",string state = "")
        {
            try
            {
                // Prefer applicant/contact ID the SSO sends back
                var contact = (applicant_id ?? "").Trim();
                if (string.IsNullOrEmpty(contact)) contact = (contactid ?? "").Trim();
                if (string.IsNullOrEmpty(contact)) contact = (contact_id ?? "").Trim();

                if (!string.IsNullOrWhiteSpace(contact))
                {
                    // Establish session
                    Session["Oxyzenapplicant_id"] = contact;
                    Session["Oxyzen.UserType"] = Session["Oxyzen.UserType"] ?? "0";
                    Session["Oxyzen.UserTypeID"] = Session["Oxyzen.UserTypeID"] ?? "0";

                    // Write the encrypted cookies your site expects
                    HydrateCookiesFromSession();

                    // Optional: keep/persist an access token if SSO sends it
                    var t = !string.IsNullOrWhiteSpace(token) ? token : access_token;
                    if (!string.IsNullOrWhiteSpace(t))
                    {
                        Session["AccessToken"] = t;
                        SaveAccessTokenToDatabase(t);
                    }
                }
            }
            catch { /* ignore, fall through to redirect */ }

            // Go back to wherever user started (if same-site), otherwise home
            var target = "/";
            Uri u;
            if (!string.IsNullOrWhiteSpace(state) &&
                Uri.TryCreate(state, UriKind.Absolute, out u) &&
                (u.Host.Contains("localhost") || u.Host.EndsWith("ospreynesthomes.com")))
            {
                target = state;
            }

            // Cache-bust the landing page so header re-queries /Home/GetLoginUserDetail
            var sep = target.Contains("?") ? "&" : "?";
            return Redirect(target + sep + "_r=" + DateTimeOffset.UtcNow.ToUnixTimeMilliseconds());
        }

        public ActionResult SendOtp(string MobileNo)
        {

            UI_ACTION_RESULT actionResult = new UI_ACTION_RESULT();
            var otp = new Random().Next(100000, 999999).ToString();
            if (
                MobileNo == "+919634496542" || MobileNo.Contains("6396911076")
                || MobileNo.Contains("9082399986")
                || MobileNo.Contains("8532005043")
                || MobileNo.Contains("+918532005043")
                || MobileNo.Contains("8097259503") || MobileNo.Contains("9990336559")
                )
            {
                otp = "123456";
            }

            // Store OTP in session
            Session["OTP"] = otp;

            // Simulate sending OTP (via SMS or Email)
            // Replace this with actual SMS/Email sending logic
            bool isSent = SendOtpToUser(MobileNo, otp);

            //DataSet dt = _connectionMaster.GetRecordWithDataset("exec glivebooks.[dbo].[crm_get_feed_Page_Addresses] @LoginFeedChannelID='" + LoginFeedChannelID + "',@PageFeedChannelID ='" + PageFeedChannelID + "'");
            //var jsondata = JsonHelper.ConvertDataSetToJsonString(dt);
            //actionResult.result.Add(jsondata);
            actionResult.success = isSent;

            var result = new { ActionResult = actionResult };
            return Json(result, JsonRequestBehavior.AllowGet);
        }
        public JsonResult SendOtp2(string MobileNo)
        {
            // Generate a 6-digit OTP
            var otp = new Random().Next(100000, 999999).ToString();
            if (
                MobileNo == "+919634496542" || MobileNo.Contains("6396911076")
                || MobileNo.Contains("9082399986")
                || MobileNo.Contains("8532005043")
                || MobileNo.Contains("+918532005043")
                || MobileNo.Contains("8097259503")
                )
            {
                otp = "123456";
            }

            // Store OTP in session
            Session["OTP"] = otp;

            // Simulate sending OTP (via SMS or Email)
            // Replace this with actual SMS/Email sending logic
            bool isSent = SendOtpToUser(MobileNo, otp);

            if (isSent)
            {
                return Json(new { success = true, message = "OTP sent successfully." });
            }
            else
            {
                return Json(new { success = false, message = "Failed to send OTP." });
            }
        }

        private bool SendOtpToUser(string MobileNo, string otp)
        {

            if (MobileNo.Length < 12 && !MobileNo.Contains("+91"))
            {
                MobileNo = "+91" + MobileNo;
            }
            string html = string.Empty;
            string url = "";
            try
            {
                //Your authentication key
                string authKey = "309610AW1BkNULe5e005d39P1";
                //Multiple mobiles numbers separated by comma
                string mobileNumber = MobileNo;
                ServicePointManager.Expect100Continue = true;
                ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12;
                string template_id = "5fb56b437af4415b117937f9";
                url = @"https://api.msg91.com/api/v5/otp?template_id=" + template_id + "&mobile=" + MobileNo + "&authkey=" + authKey + "&otp_length=6&otp=" + otp;
                HttpWebRequest request = (HttpWebRequest)WebRequest.Create(url);
                request.AutomaticDecompression = DecompressionMethods.GZip;

                using (HttpWebResponse response = (HttpWebResponse)request.GetResponse())
                using (Stream stream = response.GetResponseStream())
                using (StreamReader reader = new StreamReader(stream))
                {
                    html = reader.ReadToEnd();
                }
                return true;
            }
            catch (SystemException ex)
            {
                url = ex.Message;
                return false;
            }
            // Implement SMS/Email sending logic here
            // For now, simulate success
        }

        [HttpPost]
        public JsonResult VerifyOtp(string MobileNo, string otp)
        {
            // Retrieve OTP from session
            var storedOtp = Session["OTP"] as string;

            if (storedOtp == otp)
            {
                // OTP is valid, generate access token
                var accessToken = Guid.NewGuid().ToString();

                var result = LoginWithMobile(MobileNo, otp);
                // Save access token in the database (pseudo-code)
                SaveAccessTokenToDatabase(accessToken);

                return Json(new { success = true, token = accessToken });
            }
            else
            {
                return Json(new { success = false, message = "Invalid OTP." });
            }
        }
        public string GetFeedChannelID(string ssn)
        {
            loginInfo loginInfo = GetloginDetailsOverApplicantID(ssn);
            string FeedChannelID = loginInfo.FeedChannelID;
            return FeedChannelID;
        }
        public loginInfo GetloginDetailsOverApplicantID(string ssn)
        {
            loginInfo loginInfo = new loginInfo();
            string FeedChannelID = "";
            DataSet dt = conn.GetRecordWithDataset("exec glivebooks.[dbo].[crm_get_feed_login_details] '" + ssn + "'");
            if (dt.Tables[0].Rows.Count > 0)
            {

                loginInfo.name = dt.Tables[0].Rows[0]["LoginName"].ToString();
                loginInfo.image = dt.Tables[0].Rows[0]["ProfilePic"].ToString();
                loginInfo.gender = dt.Tables[0].Rows[0]["gender"].ToString();

                loginInfo.mobile = dt.Tables[0].Rows[0]["mobile"].ToString();
                loginInfo.email = dt.Tables[0].Rows[0]["email"].ToString();
                loginInfo.Latitude = dt.Tables[0].Rows[0]["Latitude"].ToString();
                loginInfo.Longitude = dt.Tables[0].Rows[0]["Longitude"].ToString();
                loginInfo.Address = dt.Tables[0].Rows[0]["Address"].ToString();
                loginInfo.FeedChannelID = dt.Tables[0].Rows[0]["FeedChannel_ID"].ToString();
                loginInfo.StatusText = dt.Tables[0].Rows[0]["StatusText"].ToString();
                loginInfo.GoogleApiKey = dt.Tables[0].Rows[0]["GoogleApiKey"].ToString();
                loginInfo.CDN_ROOT_PATH = dt.Tables[0].Rows[0]["CDN_ROOT_PATH"].ToString();
                loginInfo.ffmpegpath = dt.Tables[0].Rows[0]["ffmpegpath"].ToString();
                loginInfo.AndroidDeviceTokens = dt.Tables[0].Rows[0]["AndroidDeviceTokens"].ToString();
                loginInfo.AppleDeviceTokens = dt.Tables[0].Rows[0]["AppleDeviceTokens"].ToString();

                loginInfo.ContactID = ssn;
                //wishlistcount = dt.Rows[0]["wishlistcount"].ToString(),
                //dob_verified = dt.Rows[0]["dob_verified"].ToString()

            }
            return loginInfo;
        }
        
        private void SaveAccessTokenToDatabase(string token)
        {
            var ssn = cookies.StringEncryptor.Decrypt(_cookies.GetCookies(Oxyzenapplicant_id));
            string ResponseFeedChannelID = GetFeedChannelID(ssn) ?? "25";
            conn.InsertUpdateCommand("exec glivebooks.dbo.[t] @Action='Insert_Token',@FeedChannelID='" + ResponseFeedChannelID + @"'
                        ,@APIKey='',@Public_AccessToken='" + token + "',@Private_AccessToken='" + token + "'");

        }

        [HttpGet]
        public JsonResult GetAccessToken()
        {
            try
            {
                // If user is logged in and has a session token, prefer it
                var sessionToken = Session["AccessToken"] as string;
                if (!string.IsNullOrWhiteSpace(sessionToken))
                {
                    return Json(new { token = sessionToken }, JsonRequestBehavior.AllowGet);
                }

                // Otherwise, try to fetch a token from DB for the user's feed channel (if resolvable)
                var ssn = cookies.StringEncryptor.Decrypt(_cookies.GetCookies(Oxyzenapplicant_id));
                var fcStr = GetFeedChannelID(ssn);
                int fcId;
                if (int.TryParse(fcStr, out fcId) && fcId > 0 && fcId != 25)
                {
                    var userToken = GetTokenFromDb("Get", fcId);
                    if (!string.IsNullOrWhiteSpace(userToken))
                        return Json(new { token = userToken }, JsonRequestBehavior.AllowGet);
                }

                // Fallback: guest token for FeedChannelID = 25
                var guestToken = GetTokenFromDb("Get", 25);
                return Json(new { token = guestToken ?? "" }, JsonRequestBehavior.AllowGet);
            }
            catch
            {
                return Json(new { token = "" }, JsonRequestBehavior.AllowGet);
            }
        }

        private string GetTokenFromDb(string actionType, int feedChannelId)
        {
            // Expect your proc to return a row that includes Public_AccessToken (or similar)
            // Adjust column name if your proc returns a different one.
            var sql = @"exec glivebooks.dbo.[crm_Insert_feed_api_key] @Action = '{0}',@FeedChannelID = '{1}',@APIKey = '',@Public_AccessToken = '',@Private_AccessToken = ''";

            var dt = conn.GetRecordWithDataTable(string.Format(sql, actionType, feedChannelId));
            if (dt != null && dt.Rows.Count > 0)
            {
                // Try common column names
                foreach (var colName in new[] { "Public_AccessToken", "AccessToken", "Token", "PublicToken" })
                {
                    if (dt.Columns.Contains(colName))
                        return Convert.ToString(dt.Rows[0][colName]);
                }
            }
            return null;
        }


        public ActionResult GetCityDropdownData()
        {
            UI_ACTION_RESULT actionResult = new UI_ACTION_RESULT();
            DataSet dt = conn.GetRecordWithDataset("exec ODE.dbo.showcity");
            var jsondata = JsonHelper.ConvertDataSetToJsonString(dt);
            actionResult.result.Add(jsondata);
            
            var result = new { ActionResult = actionResult };
            return Json(result, JsonRequestBehavior.AllowGet);
        }
       
        public class LoginModelWorkplace
        {
            public string result { get; set; }
            public string applicant_id { get; set; }
            public MobileModel _Re_Check_mobile { get; set; }
        }
        public class MobileModel
        {
            public string isverified { get; set; }
            public string applicant_id { get; set; }
        }

        string GlobalLoginmessage = "";
        public string CheckRegistration(string name, string password, string email, string mobile, string ProfilePic = "")
        {
            string result = "";
            if (mobile.IndexOf("@") != -1)
            {
                email = mobile;
                mobile = "";
            }

            DataSet ds = new DataSet();
            try
            {
                string StoredProcedureName = "[Appregistration_final]";
                SqlParameter[] parms = new SqlParameter[]
               {
                    //p.CreateParameter("@user_id", SqlDbType.Int, 5, ParameterDirection.Input, name),
                    p.CreateParameter("@Name", SqlDbType.VarChar, -1, ParameterDirection.Input, name),
                    p.CreateParameter("@mobile_no", SqlDbType.VarChar, -1, ParameterDirection.Input, mobile),
                    p.CreateParameter("@Email", SqlDbType.VarChar, -1, ParameterDirection.Input, email),
                    p.CreateParameter("@password", SqlDbType.VarChar, -1, ParameterDirection.Input, password),
                    p.CreateParameter("@ProfilePic", SqlDbType.VarChar, -1, ParameterDirection.Input, ProfilePic),
                    p.CreateParameter("@medium", SqlDbType.VarChar, -1, ParameterDirection.Input, "sys"),
                    //p.CreateParameter("@insp_id", SqlDbType.Int, 8, ParameterDirection.Input, inspection_id),
                    //p.CreateParameter("@response", SqlDbType.Int, 1, ParameterDirection.Output, DBNull.Value),
                    p.CreateParameter("@applicantid", SqlDbType.VarChar, -1, ParameterDirection.Output, DBNull.Value)
               };

                ds = p.ExecProcDataSet(StoredProcedureName, ref parms);
                //status = Convert.ToBoolean(parms[6].Value);
                result = parms[6].Value.ToString();
                //errMsg = parms[7].Value.ToString();
                GlobalLoginmessage = ds.Tables[0].Rows[0][0].ToString();
                Session["Oxyzenapplicant_id"] = result;

            }
            catch (Exception ex)
            {
                //status = false;
                //errMsg = ex.Message;
            }
            return result;
        }

        private void HydrateCookiesFromSession()
        {
            try
            {
                var applId = Session["Oxyzenapplicant_id"] as string;
                var userType = Session["Oxyzen.UserType"] as string ?? "0";
                var userTypeId = Session["Oxyzen.UserTypeID"] as string ?? "0";

                if (!string.IsNullOrWhiteSpace(applId))
                    _cookies.SetCookies(applId, Oxyzenapplicant_id);

                // If you don’t yet set these in session, this still writes a harmless "0"
                _cookies.SetCookies(userType, OxyzenUserType);
                _cookies.SetCookies(userTypeId, OxyzenUserTypeID);
            }
            catch { /* ignore */ }
        }

        public string LoginWithMobile(string usermobile, string OTP, string NoOtp = "")
        {
            bool propertyid = false;
            string message = "";
            List<LoginModelWorkplace> _LoginModel = new List<LoginModelWorkplace>();

            DataTable dt;
            if (usermobile.IndexOf("@") != -1)
            {
                dt = conn.GetRecordWithDataTable("exec ode.dbo.LoginWithEmail @Email='" + usermobile + "'");
            }
            else
            {
                dt = conn.GetRecordWithDataTable("exec ode.dbo.LoginWithOTP @mobile_no='" + usermobile + "'");
            }

            if (dt.Rows.Count > 0)
            {
                for (int i = 0; i < dt.Rows.Count; i++)
                {
                    _LoginModel.Add(new LoginModelWorkplace()
                    {
                        result = dt.Rows[i]["status"].ToString(),
                        applicant_id = dt.Rows[i]["aplid"].ToString(),
                    });
                }

                if (_LoginModel[0].result.Equals("Your Account is Not registered with us."))
                {
                    string msg = CheckRegistration("", "", "", usermobile);
                    if (GlobalLoginmessage != "Mobile No. already exists")
                    {
                        dt = conn.GetRecordWithDataTable("select isnull(fname,'')as fname from ode.dbo.Contact_Information where Applicant_ID='" + msg + "'");
                        if (dt.Rows.Count > 0)
                        {
                            message = dt.Rows[0][0].ToString();
                            if (string.IsNullOrWhiteSpace(message))
                            {
                                message = "No Name";
                            }
                            else
                            {
                                dt = conn.GetRecordWithDataTable("select isnull(profile_pic,'')as Profile_Pic,format(dob,'yyyy-MM-dd')as dob from ode.dbo.Contact_Information where Applicant_ID='" + msg + "'");
                                if (dt.Rows.Count > 0)
                                {
                                    if (dt.Rows[0]["profile_pic"].ToString() == "" || dt.Rows[0]["dob"].ToString() == "1900-01-01")
                                        message = "No Pic or Email";
                                    else
                                        message = "Success";
                                }
                            }
                        }

                        propertyid = true;

                        // SESSION
                        Session["Oxyzenapplicant_id"] = msg;
                        // (optional) also set these if you have values
                        Session["Oxyzen.UserType"] = Session["Oxyzen.UserType"] ?? "0";
                        Session["Oxyzen.UserTypeID"] = Session["Oxyzen.UserTypeID"] ?? "0";

                        // COOKIE hydration (optional but recommended)
                        HydrateCookiesFromSession();
                    }
                    else
                    {
                        propertyid = false;
                        message = GlobalLoginmessage;
                    }
                }
                else
                {
                    if (_LoginModel[0].result == "Success")
                    {
                        dt = conn.GetRecordWithDataTable("select isnull(profile_pic,'')as Profile_Pic,format(dob,'yyyy-MM-dd')as dob from ode.dbo.Contact_Information where Applicant_ID='" + _LoginModel[0].applicant_id + "'");
                        if (dt.Rows.Count > 0)
                        {
                            if (dt.Rows[0]["profile_pic"].ToString() == "" || dt.Rows[0]["dob"].ToString() == "1900-01-01")
                                message = "New User";
                            else
                                message = _LoginModel[0].result;
                        }
                    }

                    propertyid = true;

                    // SESSION
                    Session["Oxyzenapplicant_id"] = _LoginModel[0].applicant_id;
                    // (optional) set defaults if not already set
                    Session["Oxyzen.UserType"] = Session["Oxyzen.UserType"] ?? "0";
                    Session["Oxyzen.UserTypeID"] = Session["Oxyzen.UserTypeID"] ?? "0";

                    // COOKIE hydration (optional but recommended)
                    HydrateCookiesFromSession();
                }

                if (!string.IsNullOrEmpty(OTP) && OTP != "undefined" && OTP != "null")
                {
                    conn.InsertUpdateCommand("exec ODE.dbo.[verify_mobile_otp] @applicant_id='" + _LoginModel[0].applicant_id + "',@MobileNo='" + usermobile + "'");
                }
            }
            return "";
        }

        [HttpPost]
        [Route("BookConsultation")]
        public ActionResult BookConsultation(string name, string email, string mobile, string message, string OthersServices, string AdvisoryServices)
        {
            string body = @"<body class='clean-body' style='margin: 0; padding: 0; -webkit-text-size-adjust: 100%; background-color: #FFFFFF;'>
        <table bgcolor='#FFFFFF' cellpadding='0' cellspacing='0' class='nl-container' role='presentation' style='table-layout: fixed; vertical-align: top; min-width: 320px; Margin: 0 auto; border-spacing: 0; border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; background-color: #FFFFFF; width: 100%;' valign='top' width='100%'>
        <tbody>
        <tr style='vertical-align: top; border-collapse: collapse;'>
        <td style='word-break: break-word; vertical-align: top; border-collapse: collapse;'>
        <div style='background-color:transparent;'>
        <div class='block-grid' style='Margin: 0 auto; min-width: 320px; max-width: 500px; overflow-wrap: break-word; word-wrap: break-word; word-break: break-word; background-color: transparent;'>
        <div style='border-collapse: collapse;display: table;width: 100%;background-color:transparent;'>
        <div class='col num12' style='min-width: 320px; max-width: 500px; display: table-cell; vertical-align: top; width: 500px;'>
        <div style='width:100% !important;'>
        <div style='border-top:0px solid transparent; border-left:0px solid transparent; border-bottom:0px solid transparent; border-right:0px solid transparent; padding-top:5px; padding-bottom:5px; padding-right: 0px; padding-left: 0px;'>
        <div style='font-size:16px;text-align:center;font-family:Arial, Helvetica Neue, Helvetica, sans-serif'>
        <div class='a3s aXjCH' id=':1ui'>
        <table border='0' cellpadding='0' cellspacing='0' width='100%'>
        <tbody>
        <tr>
        <td valign='top'>
        <center>
        <table border='0' cellpadding='0' cellspacing='0' style='border:0' width='600'>
        <tbody>
        <tr>
        <td style='background-color:#393939;height:4px'></td>
        </tr>
        <tr>
        <td style='height:10px'></td>
        </tr>
        <tr>
        <td>
        <center>
        <table border='0' cellpadding='0' cellspacing='0' width='580'>
        <tbody>
        <tr>
        <td style='display: flex;justify-content: center;align-items: center;'><img class='CToWUd' src='https://ospreynesthomes.com/images/logo.png' style='width:250px' /></td>
        <td style='font-family:Calibri;font-size:20px;color:#787878;text-decoration:none;line-height:25px;padding-top:5px;text-align:right' width='233'><span style='text-align:right'></span></td>
        </tr>
        </tbody>
        </table>
        </center>
        </td>
        </tr>
        <tr>
        <td style='height:10px;border-bottom:1px solid #dcdcdc'></td>
        </tr>
        <tr>
        <td style='font-family:Calibri;font-size:18px;color:#404040;text-decoration:none;line-height:25px;padding:10px;text-align:left'>
        </td>
        </tr>
        <tr>
        <td>
        <div class='a6S' dir='ltr' style='opacity: 0.01; left: 727px; top: 395px;'>
        <div aria-label='Download attachment ' class='T-I J-J5-Ji aQv T-I-ax7 L3 a5q' data-tooltip='Download' data-tooltip-class='a1V' id=':2aw' role='button' tabindex='0'>
        <div class='aSK J-J5-Ji aYr'></div>
        </div>
        </div>
        </td>
        </tr>
        <tr>
        <td style='font-family:Calibri;font-size:16px;color:#000;background-color:#f2f2f2;text-decoration:none;line-height:35px;padding:30px;padding-bottom:40px;text-align:left'>
        <table width='580' cellspacing='0' cellpadding='0' border='0'> <tbody>
        <tr> <td><strong> Name</strong></td> <td> <strong>Email</strong></td> </tr> 
        <tr>  <td>" + name + @"</td> <td> " + email + @"</td> </tr>
        <tr> <td><strong>Mobile No. </strong></td><td><strong>Message</strong></td> </tr> 
        <tr>  <td>" + mobile + @"</td>  <td>" + message + @"</td> </tr> 
        <tr> <td><strong> AdvisoryServices </strong></td><td><strong>OthersServices</strong></td> </tr> 
        <tr>  <td>" + AdvisoryServices + @"</td>  <td>" + OthersServices + @"</td> </tr> 
        </tbody> </table>
        </td>
        </tr>
        <tr>
        <td></td>
        </tr>
         <tr>
         <td style='background-color:#da251c;padding:10px;border-top:5px solid #393939;text-align:center;color:white;font-size:15px;font-family:Calibri'>A-412A, Boomerang, Chandivali Farm Road, Andheri (E), Mumbai, Maharashtra, India, 400072 <br/> Website:- <a href='https://ospreynesthomes.com/' style='color:#ffffff;border-bottom:1px dotted #ffffff;text-decoration:none' target='_blank'>ospreynesthomes.com</a> <br/> Email: <a href='mailto:sales@ospreynesthomes.com' style='color:#ffffff;border-bottom:1px dotted #ffffff;text-decoration:none' target='_blank'>sales@ospreynesthomes.com</a><br/> Ph: +91-9876543210 <br/></td>
         </tr>
        </tbody>
        </table>
        </center>
        </td>
        </tr>
        </tbody>
        </table>
        <div class='yj6qo'></div>
        <div class='adL'>
        </div>
        </div>
        </div>
        </div>
        </div>
        </div>
        </div>
        </div>
        </td>
        </tr>
        </tbody>
        </table>
        </body>";
            SendMail("sales@ospreynesthomes.com", "Contact Form", body);
            SendMail("trishna@inventive.in", "Contact Form", body);
            SendMail(email, "Contact Form", @" <body class='clean-body' style='margin: 0; padding: 0; -webkit-text-size-adjust: 100%; background-color: #FFFFFF;'>
                    <table bgcolor='#FFFFFF' cellpadding='0' cellspacing='0' class='nl-container' role='presentation' style='table-layout: fixed; vertical-align: top; min-width: 320px; Margin: 0 auto; border-spacing: 0; border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; background-color: #FFFFFF; width: 100%;' valign='top' width='100%'>
                    <tbody>
                    <tr style='vertical-align: top; border-collapse: collapse;'>
                    <td style='word-break: break-word; vertical-align: top; border-collapse: collapse;'>
                    <div style='background-color:transparent;'>
                    <div class='block-grid' style='Margin: 0 auto; min-width: 320px; max-width: 500px; overflow-wrap: break-word; word-wrap: break-word; word-break: break-word; background-color: transparent;'>
                    <div style='border-collapse: collapse;display: table;width: 100%;background-color:transparent;'>
                    <div class='col num12' style='min-width: 320px; max-width: 500px; display: table-cell; vertical-align: top; width: 500px;'>
                    <div style='width:100% !important;'>
                    <div style='border-top:0px solid transparent; border-left:0px solid transparent; border-bottom:0px solid transparent; border-right:0px solid transparent; padding-top:5px; padding-bottom:5px; padding-right: 0px; padding-left: 0px;'>
                    <div style='font-size:16px;text-align:center;font-family:Arial, Helvetica Neue, Helvetica, sans-serif'>
                    <div class='a3s aXjCH' id=':1ui'>
                    <table border='0' cellpadding='0' cellspacing='0' width='100%'>
                    <tbody>
                    <tr>
                    <td valign='top'>
                    <center>
                    <table border='0' cellpadding='0' cellspacing='0' style='border:0' width='600'>
                    <tbody>
                    <tr>
                    <td style='background-color:#393939;height:4px'></td>
                    </tr>
                    <tr>
                    <td style='height:10px'></td>
                    </tr>
                    <tr>
                    <td>
                    <center>
                    <table border='0' cellpadding='0' cellspacing='0' width='580'>
                    <tbody>
                    <tr>
                    <td  style='display: flex;justify-content: center;align-items: center;'><img class='CToWUd' src='https://ospreynesthomes.com/images/logo.png' style='width: 250px' /></td>

                            </tr>
                    </tbody>
                    </table>
                    </center>
                    </td>
                    </tr>
                    <tr>
                    <td style='height:10px;border-bottom:1px solid #dcdcdc'></td>
                    </tr>
                    <tr>
                    <td style='font-family:Calibri;font-size:18px;color:#404040;text-decoration:none;line-height:25px;padding:10px;text-align:left'>
                    </td>
                    </tr>
                    <tr>
                    <td>
                    <div class='a6S' dir='ltr' style='opacity: 0.01; left: 727px; top: 395px;'>
                    <div aria-label='Download attachment ' class='T-I J-J5-Ji aQv T-I-ax7 L3 a5q' data-tooltip='Download' data-tooltip-class='a1V' id=':2aw' role='button' tabindex='0'>
                    <div class='aSK J-J5-Ji aYr'></div>
                    </div>
                    </div>
                    </td>
                    </tr>
                    <tr>
                    <td style='font-family:Calibri;font-size:20px;color:#000;background-color:#f2f2f2;text-decoration:none;line-height:35px;padding:30px;padding-bottom:40px;text-align:center'>
                    <table width='580' cellspacing='0' cellpadding='0' border='0'> <tbody> <tr>  
                    <td>Thank you!</br>
                     Enquiry Submitted Successfully.</br>
                     Our support team will get in touch with you shortly.</td></tr> 
                    </tbody> </table>
                    </td>
                    </tr>
                    <tr>
                    <td></td>
                    </tr>
                    <tr>
                    <td style='background-color:#da251c;padding:10px;border-top:5px solid #393939;text-align:center;color:white;font-size:15px;font-family:Calibri'>A-412A, Boomerang, Chandivali Farm Road, Andheri (E), Mumbai, Maharashtra, India, 400072 <br/> Website:- <a href='https://ospreynesthomes.com/' style='color:#ffffff;border-bottom:1px dotted #ffffff;text-decoration:none' target='_blank'>ospreynesthomes.com</a> <br/> Email: <a href='mailto:sales@ospreynesthomes.com' style='color:#ffffff;border-bottom:1px dotted #ffffff;text-decoration:none' target='_blank'>sales@ospreynesthomes.com</a><br/> Ph: +91-9876543210 <br/></td>
                    </tr>
                    </tbody>
                    </table>
                    </center>
                    </td>
                    </tr>
                    </tbody>
                    </table>
                    <div class='yj6qo'></div>
                    <div class='adL'>
                    </div>
                    </div>
                    </div>
                    </div>
                    </div>
                    </div>
                    </div>
                    </div>
                    </div>
                    </td>
                    </tr>
                    </tbody>
                    </table>
                    </body>");
            return Json(1, JsonRequestBehavior.AllowGet);
            // return Json(flag, JsonRequestBehavior.AllowGet);
        }

        public static void SendMail(string to, string subject, string body)
        {
            try
            {
                //const String SMTP_USERNAME = "AKIAQ4VQODSVFIOV7TGX";
                //const String SMTP_PASSWORD = "BEy1yRirGWTzfY0XSaqYVB4KHuplMrIgPema49W826ig";
                //const String HOST = "email-smtp.ap-south-1.amazonaws.com";
                const String SMTP_USERNAME = "AKIATPGXPWHQZZPVRKTA";
                const String SMTP_PASSWORD = "BBdMfqK0o2Gd7NuOd1qkWjyDyroHdjoDS3L6TU0o2t9M";
                const String HOST = "email-smtp.ap-south-1.amazonaws.com";
                const int PORT = 587;
                MailMessage message_new = new MailMessage();
                message_new.IsBodyHtml = true;
                ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12 | SecurityProtocolType.Tls11 | SecurityProtocolType.Tls;
                message_new.From = new MailAddress("donotreply4thisemail@gmail.com", "Osprey Nest LLP, Real Estate Advisors");
                message_new.To.Add(new MailAddress(to));
                message_new.Subject = subject;
                message_new.Body = body;
                SmtpClient client = new SmtpClient(HOST, PORT);
                // Pass SMTP credentials
                client.Credentials = new NetworkCredential(SMTP_USERNAME, SMTP_PASSWORD);
                // Enable SSL encryption
                client.EnableSsl = true;
                // Send the email. 
                try
                {
                    client.Send(message_new);
                }
                catch (Exception ex)
                {
                    //throw;
                }
            }
            catch (Exception)
            {
                // throw;
            }
        }

        [HttpPost]
        [Route("Enquiryform")]
        public ActionResult Enquiryform(string fullname, string txtemail, string txtmobile, string city, string jobrole, string grosssalary, string experience, string company, string currentemployer, string salaryinhand, string expectedsalary, string Remark, string currentdesignation, string ddlgender, string myFile, string other_jobrole)
        {
            string data = string.Empty;

            string body = @"<body class='clean-body' style='margin: 0; padding: 0; -webkit-text-size-adjust: 100%; background-color: #FFFFFF;'>
        <table border='0' cellpadding='0' cellspacing='0' style='border:0;margin:auto;' width='600'>
    <tbody>
        <tr>
            <td colspan='2' style='background-color:#ed4c21;height:4px'></td>
        </tr>
        <tr>
            <td colspan='2' style='height:10px'></td>
        </tr>
        <tr>
            <td colspan='2'>
                <center>
                    <table border='0' cellpadding='0' cellspacing='0' width='580'>
                        <tbody>
                            <tr>
                                <td>
                                    <img class='CToWUd' src='https://ospreynesthomes.com/images/logo.png' width='100%' >
                                </td>
                                <td style='font-family:Calibri;font-size:20px;color:#787878;text-decoration:none;line-height:25px;padding-top:5px;text-align:right' width='233'>
                                    <span style='text-align:right'></span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </center>
            </td>
        </tr>
        <tr>
            <td colspan='2' style='height:10px;border-bottom:1px solid #dcdcdc'></td>
        </tr>
        <tr>
            <td colspan='2' style='font-family:Calibri;font-size:18px;color:#404040;text-decoration:none;line-height:25px;padding:10px;text-align:left'></td>
        </tr>
        <tr>
            <td colspan='2'>
                <div class='a6S' dir='ltr' style='opacity: 0.01; left: 727px; top: 395px;'>
                    <div aria-label='Download attachment' class='T-I J-J5-Ji aQv T-I-ax7 L3 a5q' data-tooltip='Download' data-tooltip-class='a1V' id=':2aw' role='button' tabindex='0'>
                        <div class='aSK J-J5-Ji aYr'></div>
                    </div>
                </div>
            </td>
        </tr>
        <tr>
            <td colspan='2' style='font-family:Calibri;font-size:16px;color:#000;background-color:#f2f2f2;text-decoration:none;line-height:35px;padding:30px;padding-bottom:40px;text-align:left'>
                <table width='580' cellspacing='0' cellpadding='0' border='0'>
                    <tbody>
                        <tr>
                            <td>
                                <strong>Name</strong>
                            </td>
                            <td>
                                <strong>Email</strong>
                            </td>
                        </tr>
                        <tr>
                            <td>" + fullname + @"</td>
                            <td> " + txtemail + @"</td>
                        </tr>
                        <tr>
                            <td>
                               <strong>Mobile Number</strong>
                            </td>
                            <td>
                                <strong>City</strong>
                            </td>
                        </tr>
                        <tr>
                            <td> " + txtmobile + @"</td>
                            <td>" + city + @"</td>
                        </tr>
                        <tr>
                            <td>
                                <strong>Current Designation</strong>
                            </td>
                            <td>
                                <strong>Current Employer</strong>
                            </td>
                        </tr>
                        <tr>
                            <td> " + currentdesignation + @" </td>
                            <td> " + currentemployer + @"</td>
                        </tr>
                        <tr>
                            <td>
                                <strong>Gross Salary</strong>
                            </td>
                            <td>
                                <strong>Salary In Hand</strong>
                            </td>
                        </tr>
                        <tr>
                            <td>  " + grosssalary + @" </td>
                            <td>  " + salaryinhand + @" </td>
                        </tr>
                          <tr> 
                            <td>
                                <strong>Expected Salary</strong>
                            </td>
                            <td>
                                <strong>Experience</strong>
                            </td>

                        </tr>
                        <tr>
                            <td> " + expectedsalary + @"</td>
                            <td> " + experience + @"</td>
                        </tr>

                          <tr>
                            <td>
                                <strong>Job Role</strong>
                            </td>
                           <td>
                                <strong>Others Job Role</strong>
                            </td>
                        </tr>
                        <tr>
                            <td> " + jobrole + @"</td>
                            <td> " + other_jobrole + @"</td>
                        </tr>
                        <tr>
                            <td>
                                <strong>Gender</strong>
                            </td>
                            <td>
                                <strong>Remark</strong>
                            </td>
                        </tr>
                         <tr>
                            <td> " + ddlgender + @"</td>
                            <td>  " + Remark + @" </td>
                        </tr>
                           
                    </tbody>
                </table>
            </td>
        </tr>
         <tr>
         <td style='background-color:#da251c;padding:10px;border-top:5px solid #393939;text-align:center;color:white;font-size:15px;font-family:Calibri'>A-412A, Boomerang, Chandivali Farm Road, Andheri (E), Mumbai, Maharashtra, India, 400072 <br/> Website:- <a href='https://ospreynesthomes.com/' style='color:#ffffff;border-bottom:1px dotted #ffffff;text-decoration:none' target='_blank'>ospreynesthomes.com</a> <br/> Email: <a href='mailto:sales@ospreynesthomes.com' style='color:#ffffff;border-bottom:1px dotted #ffffff;text-decoration:none' target='_blank'>sales@ospreynesthomes.com</a><br/> Ph: +91-9876543210 <br/></td>
         </tr>
    </tbody>
</table>
        </body>";
            SendMail1("hr@ospreynesthomes.com", "Contact Form", body, myFile);
            SendMail1("trishna@inventive.in", "Contact Form", body, myFile);
            SendMail(txtemail, "Contact Form", @"<body class='clean-body' style='margin: 0; padding: 0; -webkit-text-size-adjust: 100%; background-color: #FFFFFF;'>

<table bgcolor='#FFFFFF' cellpadding='0' cellspacing='0' class='nl-container' role='presentation' style='table-layout: fixed; vertical-align: top; min-width: 320px; Margin: 0 auto; border-spacing: 0; border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; background-color: #FFFFFF; width: 100%;' valign='top' width='100%'>
<tbody>
<tr style='vertical-align: top; border-collapse: collapse;'>
<td style='word-break: break-word; vertical-align: top; border-collapse: collapse;'>

<div style='background-color:transparent;'>
<div class='block-grid' style='Margin: 0 auto; min-width: 320px; max-width: 500px; overflow-wrap: break-word; word-wrap: break-word; word-break: break-word; background-color: transparent;'>
<div style='border-collapse: collapse;display: table;width: 100%;background-color:transparent;'>

<div class='col num12' style='min-width: 320px; max-width: 500px; display: table-cell; vertical-align: top; width: 500px;'>
<div style='width:100% !important;'>

<div style='border-top:0px solid transparent; border-left:0px solid transparent; border-bottom:0px solid transparent; border-right:0px solid transparent; padding-top:5px; padding-bottom:5px; padding-right: 0px; padding-left: 0px;'>

<div style='font-size:16px;text-align:center;font-family:Arial, Helvetica Neue, Helvetica, sans-serif'>
<div class='a3s aXjCH' id=':1ui'>
<table border='0' cellpadding='0' cellspacing='0' width='100%'>
<tbody>
<tr>
<td valign='top'>
<center>
<table border='0' cellpadding='0' cellspacing='0' style='border:0' width='600'>
<tbody>
<tr>
<td style='background-color:#ed4c21;height:4px'></td>
</tr>
<tr>
<td style='height:10px'></td>
</tr>
<tr>
<td>
<center>
<table border='0' cellpadding='0' cellspacing='0' width='580'>
<tbody>
<tr>
        <td style='display: flex;justify-content: center;align-items: center;'><img class='CToWUd' src='https://ospreynesthomes.com/images/logo.png' style='width:250px' /></td>
        <td style='font-family:Calibri;font-size:20px;color:#787878;text-decoration:none;line-height:25px;padding-top:5px;text-align:right' width='233'><span style='text-align:right'></span></td>
        </tr>
</tbody>
</table>
</center>
</td>
</tr>
<tr>
<td style='height:10px;border-bottom:1px solid #dcdcdc'></td>
</tr>
<tr>
<td style='font-family:Calibri;font-size:18px;color:#404040;text-decoration:none;line-height:25px;padding:10px;text-align:left'>
</td>
</tr>
<tr>
<td>
<div class='a6S' dir='ltr' style='opacity: 0.01; left: 727px; top: 395px;'>
<div aria-label='Download attachment ' class='T-I J-J5-Ji aQv T-I-ax7 L3 a5q' data-tooltip='Download' data-tooltip-class='a1V' id=':2aw' role='button' tabindex='0'>
<div class='aSK J-J5-Ji aYr'></div>
</div>
</div>
</td>
</tr>
<tr>
<td style='font-family:Calibri;font-size:20px;color:#000;background-color:#f2f2f2;text-decoration:none;line-height:35px;padding:30px;padding-bottom:40px;text-align:center'>
<table width='580' cellspacing='0' cellpadding='0' border='0'> <tbody> <tr>  
<td>Thanks for contacting us! We will be in touch with you shortly.</td></tr> 
</tbody> </table>
</td>
</tr>
<tr>
<td></td>
</tr>
  <tr>
         <td style='background-color:#da251c;padding:10px;border-top:5px solid #393939;text-align:center;color:white;font-size:15px;font-family:Calibri'>A-412A, Boomerang, Chandivali Farm Road, Andheri (E), Mumbai, Maharashtra, India, 400072 <br/> Website:- <a href='https://ospreynesthomes.com/' style='color:#ffffff;border-bottom:1px dotted #ffffff;text-decoration:none' target='_blank'>ospreynesthomes.com</a> <br/> Email: <a href='mailto:sales@ospreynesthomes.com' style='color:#ffffff;border-bottom:1px dotted #ffffff;text-decoration:none' target='_blank'>sales@ospreynesthomes.com</a><br/> Ph: +91-9876543210 <br/></td>
         </tr>
</tbody>
</table>
</center>
</td>
</tr>
</tbody>
</table>
<div class='yj6qo'></div>
<div class='adL'>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</td>
</tr>
</tbody>
</table>
</body>");



            data = "1";
            return Json(data, JsonRequestBehavior.AllowGet);
        }


        public static void SendMail1(string to, string subject, string body, string myfile1 = "")
        {
            try
            {
                const String SMTP_USERNAME = "UdaiGoyal";
                const String SMTP_PASSWORD = "Aug1965Sep1966#$@";
                const String HOST = "email-smtp.ap-south-1.amazonaws.com";

                const int PORT = 587;
                // MailMessage mail = new MailMessage();
                MailMessage message_new = new MailMessage();
                message_new.IsBodyHtml = true;
                message_new.From = new MailAddress("donotreply4thisemail@gmail.com", "Osprey Nest LLP, Real Estate Advisors");
                message_new.To.Add(new MailAddress(to));
                if (myfile1.Length > 0 || myfile1 != "undefined" || myfile1 != "")
                {
                    message_new.Attachments.Add(new Attachment(myfile1));
                }
                message_new.Subject = subject;
                message_new.Body = body;
                ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12 | SecurityProtocolType.Tls11 | SecurityProtocolType.Tls;
                SmtpClient client = new SmtpClient(HOST, PORT);
                // Pass SMTP credentials
                client.Credentials = new NetworkCredential(SMTP_USERNAME, SMTP_PASSWORD);
                // Enable SSL encryption
                client.EnableSsl = true;
                // Send the email. 
                try
                {
                    client.Send(message_new);
                }
                catch (Exception)
                {
                    //throw;
                }
            }
            catch (Exception)
            {
                // throw;
            }
        }

        [HttpGet]
        [OutputCache(NoStore = true, Duration = 0, VaryByParam = "*")]
        public ActionResult GetLoginUserDetail()
        {
            var EntityTypeID = cookies.StringEncryptor.Decrypt(_cookies.GetCookies(OxyzenUserTypeID));
            var EntityID = cookies.StringEncryptor.Decrypt(_cookies.GetCookies(OxyzenUserType));
            var ssn = cookies.StringEncryptor.Decrypt(_cookies.GetCookies(Oxyzenapplicant_id));
            var UserEntityFeedChannelID = cookies.StringEncryptor.Decrypt(_cookies.GetCookies(OxyzenUserEntityFeedChannelID));
            LoginUser _LoginUser = new LoginUser();
            _LoginUser.ContactID = ssn;
            _LoginUser.EntityTypeID = EntityTypeID;
            _LoginUser.EntityID = EntityID;
            _LoginUser.EntityFeedChannelID = UserEntityFeedChannelID;
            //_LoginUser.LoginFeedChannelID = _workplace.GetFeedChannelID(ssn);
            List<Framework.loginInfo> loginInfo = new List<Framework.loginInfo>();
            loginInfo = obj.retrivelogininfo();
            if (loginInfo.Count > 0)
            {
                _LoginUser.LoginFeedChannelID = loginInfo[0].FeedChannelID;
            }
            _LoginUser._ListLoginInfo = loginInfo;
            return Json(_LoginUser, JsonRequestBehavior.AllowGet);
        }


        public ActionResult GrapevineUser_Details()
        {
            FriendUser_detail _FriendUser_Detail = new FriendUser_detail();

            _FriendUser_Detail = GetUser_Details();
            return Json(_FriendUser_Detail, JsonRequestBehavior.AllowGet);
        }
        public FriendUser_detail GetUser_Details()
        {
            FriendUser_detail _FriendUser_detail = new FriendUser_detail();
            var ssn = cookies.StringEncryptor.Decrypt(_cookies.GetCookies(Oxyzenapplicant_id));
            List<User_WorkDetails> _User_WorkDetails = new List<User_WorkDetails>();
            int obj = conn.InsertUpdateCommand("exec glivebooks.[dbo].[crm_feed_SignUp] 9,@LoginID='" + ssn + "'");
            DataSet ds = conn.GetRecordWithDataset("exec glivebooks.dbo.crm_Get_feed_Profile_PageData @loginID='" + ssn + "',@ContactID='" + ssn + "',@FeedChannelID=0");
            if (ds.Tables.Count > 0)
            {
                if (ds.Tables[0].Rows.Count > 0)
                {

                    for (int i = 0; i < ds.Tables[0].Rows.Count; i++)
                    {
                        _FriendUser_detail.FeedChannelID = ds.Tables[0].Rows[i]["FeedChannel_ID"].ToString();
                        _FriendUser_detail.full_name = ds.Tables[0].Rows[i]["full_name"].ToString();
                        _FriendUser_detail.email = ds.Tables[0].Rows[i]["email"].ToString();
                        _FriendUser_detail.mobile = ds.Tables[0].Rows[i]["mobile"].ToString();
                        _FriendUser_detail.User_Language = ds.Tables[0].Rows[i]["language"].ToString();
                        _FriendUser_detail.salutation = ds.Tables[0].Rows[i]["salutation"].ToString();
                        _FriendUser_detail.Profile_Pic = ds.Tables[0].Rows[i]["Logo"].ToString();
                        _FriendUser_detail.Cover_Photo = ds.Tables[0].Rows[i]["Banner"].ToString();
                        _FriendUser_detail.IsFriend = int.Parse(ds.Tables[0].Rows[i]["IsFriend"].ToString());
                        _FriendUser_detail.ICanPost = int.Parse(ds.Tables[0].Rows[i]["ICanPost"].ToString());
                        _FriendUser_detail.isFollowing = int.Parse(ds.Tables[0].Rows[i]["isFollowing"].ToString());
                        _FriendUser_detail.HomeTown = ds.Tables[0].Rows[i]["HomeTown"].ToString();
                        _FriendUser_detail.CurrentCity = ds.Tables[0].Rows[i]["CurrentCity"].ToString();
                        _FriendUser_detail.dob = ds.Tables[0].Rows[i]["dob"].ToString();
                        _FriendUser_detail.formatdob = ds.Tables[0].Rows[i]["formatdob"].ToString();
                        _FriendUser_detail.gender = ds.Tables[0].Rows[i]["gender"].ToString();
                        _FriendUser_detail.university = ds.Tables[0].Rows[i]["graduate"].ToString();

                    }
                }
            }
            return _FriendUser_detail;
        }

        public ActionResult GetContactFeatureImages(string ImageNo, string ContactID = "")
        {
            List<FeaturedPhotos> _List_Featured_Photos = new List<FeaturedPhotos>();
            if (ContactID == "")
            {
                ContactID = cookies.StringEncryptor.Decrypt(_cookies.GetCookies(Oxyzenapplicant_id));
            }
            var LoginFeedChannelID = GetFeedChannelID(ContactID);
            //DataTable dt = con.GetRecordWithDataTable("exec ode.dbo.GetContactFeatureImages @FeedChannelID='" + LoginFeedChannelID + "',@ImageNo='" + ImageNo + "'");
            DataTable dt = conn.GetRecordWithDataTable("exec ode.dbo.[ode_Insert_Contact_Featured_Images] @Action='Get',@FeedChannelID='" + LoginFeedChannelID + "',@ObjectID='0',@OldFeaturedSetTitle='Featured'");
            if (dt.Rows.Count > 0)
            {
                for (int i = 0; i < dt.Rows.Count; i++)
                {
                    _List_Featured_Photos.Add(new FeaturedPhotos()
                    {
                        //ImageNo = dt.Rows[i]["ImageNo"].ToString(), 
                        FeedID = dt.Rows[i]["FeedID"].ToString(),
                        ImagePath = dt.Rows[i]["ImagePath"].ToString(),
                        ObjectID = dt.Rows[i]["ObjectID"].ToString(),
                    });
                }
            }
            return Json(_List_Featured_Photos, JsonRequestBehavior.AllowGet);
        }

        public ActionResult UpdateProfileImagess(string ContactID, string WebsiteID, string type, string ObjectSourceID)
        {
            int i = 0;
            var newapplicantid = ContactID;
            var data = new NewProfileModel();
            string path = "";
            string msg = "";
            //path = Server.MapPath(file.FileName);
            HttpPostedFileBase fileProfile;
            fileProfile = Request.Files[0];
            string ImageFileLength = "";
            string pathdatabase = "";
            string dtaa = "";
            DataTable dt;
            if (fileProfile != null)
            {
                dtaa = Guid.NewGuid() + Path.GetExtension(fileProfile.FileName);
                ImageFileLength = fileProfile.ContentLength.ToString();
                dt = conn.GetRecordWithDataTable("exec glivebooks.dbo.crm_Get_feed_Profile_CoverPagePaths '" + ContactID + "'");
                if (dt.Rows.Count > 0)
                {
                    pathdatabase = dt.Rows[0]["LogoPath"].ToString();
                }
                if (type == "0")
                {
                    dt = conn.GetRecordWithDataTable("exec glivebooks.dbo.[crm_update_feed_coverPhoto_profilePic] @websiteID ='" + WebsiteID + "',@LoginID ='" + ContactID + "',	@FeedChannelID=0 ,@ProfilePic='" + "/" + pathdatabase + "/" + dtaa + "' ,@CoverPhoto='',@FileSize='" + ImageFileLength + "',@ObjectSourceID='2'");
                    //  myUploader.sendMyFileToS3(fileProfile.InputStream, "ode.oxyzen", pathdatabase, dtaa);
                }

            }
            else
            {
                msg = "Error";
            }

            return Json(pathdatabase + "," + dtaa, JsonRequestBehavior.AllowGet);
        }


        // small helper to serialize a DataTable to a plain list
        private static List<Dictionary<string, object>> DataTableToList(DataTable dt)
        {
            var list = new List<Dictionary<string, object>>();
            foreach (DataRow r in dt.Rows)
            {
                var dict = new Dictionary<string, object>();
                foreach (DataColumn c in dt.Columns) dict[c.ColumnName] = r[c];
                list.Add(dict);
            }
            return list;
        }


        public class LoginUser
        {
            public string ContactID { get; set; }
            public string EntityTypeID { get; set; }
            public string EntityID { get; set; }
            public string EntityFeedChannelID { get; set; }
            public string LoginFeedChannelID { get; set; }
            public List<loginInfo> _ListLoginInfo { get; set; }
        }

        [HttpPost]
        public JsonResult SaveDeveloperFilter(FilterDataModel filter)
        {
            SqlParameter[] parms = new SqlParameter[]
            {
                p.CreateParameter("@developerId", SqlDbType.VarChar, -1, ParameterDirection.Input, filter.developerId),
                p.CreateParameter("@brandName", SqlDbType.VarChar, -1, ParameterDirection.Input, filter.brandName),
                p.CreateParameter("@address", SqlDbType.VarChar, -1, ParameterDirection.Input, filter.address),
                p.CreateParameter("@projects", SqlDbType.VarChar, -1, ParameterDirection.Input, filter.projects)
            };

            // Execute the stored procedure
            DataSet ds = p.ExecProcDataSet("save_developer_filter_data", ref parms);

            // You can process ds if you need to return any data
            // For now, just return success
            return Json(new { success = true });
        }

        [HttpGet]
        public JsonResult Logout()
        {
            try
            {
                // sign out if using FormsAuth/Cookie auth
                if (Request.IsAuthenticated)
                {
                    FormsAuthentication.SignOut();
                }

                // nuke session
                Session.Clear();
                Session.RemoveAll();
                Session.Abandon();

                // expire the cookies you use to identify the user
                var namesToKill = new[]
                {
                    OxyzenUserTypeID,
                    OxyzenUserType,
                    Oxyzenapplicant_id,
                    OxyzenUserEntityFeedChannelID,
                    "ASP.NET_SessionId",
                    ".ASPXAUTH",
                    "__RequestVerificationToken"
                };

                foreach (var name in namesToKill)
                {
                    if (Request.Cookies[name] != null)
                    {
                        var dead = new HttpCookie(name) { Expires = DateTime.UtcNow.AddDays(-1) };
                        Response.Cookies.Add(dead);
                    }
                }

                // response must not be cached
                Response.Cache.SetCacheability(HttpCacheability.NoCache);
                Response.Cache.SetNoStore();
                Response.Cache.SetExpires(DateTime.UtcNow.AddMinutes(-1));

                return Json(new { success = true }, JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                return Json(new { success = false, error = ex.Message }, JsonRequestBehavior.AllowGet);
            }
        }

        [HttpGet]
        public JsonResult GetOxyzenUserEntityFeedChannelID()
        {
            // Retrieve the value of OxyzenUserEntityFeedChannelID from cookies or session
            var ssn = cookies.StringEncryptor.Decrypt(_cookies.GetCookies(Oxyzenapplicant_id));
            string feedChannelID = GetFeedChannelID(ssn);
            //var feedChannelID = cookies.StringEncryptor.Decrypt(_cookies.GetCookies(OxyzenUserEntityFeedChannelID));
            return Json(feedChannelID, JsonRequestBehavior.AllowGet);
        }

        public JsonResult UpdateFilterparameter(int[] filterparameter, string[] parameter1, string[] parameter2, int searchforid, string SearchID = "0", string CityID = "0", string LocalityID = "0", string DistanceInKm = "0")
        {
            //var ssn = cookies.StringEncryptor.Decrypt(_cookies.GetCookies(Oxyzenapplicant_id));
            var ssn = cookies.StringEncryptor.Decrypt(_cookies.GetCookies(Oxyzenapplicant_id)) ?? "APL-25";

            string FeedChannelID = GetFeedChannelID(ssn);
            if (FeedChannelID==null)
            {
                FeedChannelID = "25";
            }
            var result = true;

            DataTable Dt;
            if (SearchID != "0" && SearchID != null)
            {
                var checkdel = DeleteFiltervalues(SearchID);
                var SearchResult = DeleteSearchResults(SearchID);
            }
            else
            {
                SearchID = SaveFiltervalues(SearchID, "", ssn, searchforid, FeedChannelID, "0", CityID, LocalityID, DistanceInKm);
            }
            int OpType = 1;


            if (SearchID != "0" && SearchID != null)
            {
                if (filterparameter != null)
                {
                    for (int i = 0; i < filterparameter.Length; i++)
                    {
                        bool check = false;
                        try
                        {
                            if (parameter1[i].Contains("undefined") || parameter1[i] == null || parameter2[i] == null || parameter1[i].Length < 1)
                            {
                                check = true;
                            }
                        }
                        catch (Exception ae)
                        {
                            check = true;
                        }


                        if (parameter1[i] != null && parameter1[i] != "" && check != true)
                        {
                            Dt = conn.GetRecordWithDataTable("exec oxyzen_homes.dbo.[OH_Update_Search_Details] @SearchID='" + SearchID + "',@FilterParameterID='" + filterparameter[i] + "', @Parameter1='" + parameter1[i] + "',@Parameter2='" + parameter2[i] + "', @OpType='" + OpType + "'");
                        }

                    }
                }
            }
            return Json(SearchID);
        }
        public string DeleteFiltervalues(string SearchID)
        {
            DataTable Dt;
            string result = "Success";
            if (Int32.Parse(SearchID) > 1)
            {
                Dt = conn.GetRecordWithDataTable("exec oxyzen_homes.dbo.[OH_Delete_Search_Details] @SearchID='" + SearchID + "'");
                //  _cookies.SetCookies("0", OxyzenUserSearchId);
            }

            return result;
        }
        public string DeleteSearchResults(string SearchID)
        {
            
            DataTable Dt;
            string result = "Success";
            if (Int32.Parse(SearchID) > 1)
            {
                Dt = conn.GetRecordWithDataTable("exec oxyzen_homes.dbo.[OH_delete_Search_results] @SearchID='" + SearchID + "'");
                //  _cookies.SetCookies("0", OxyzenUserSearchId);
            }

            return result;
        }

        public string SaveFiltervalues(string SearchID, string SearchName, string ContactID, int SearchForID, string FeedChannelID, string DeveloperAgencyFeedChannelID = "0",
            string CityID = "0", string LocalityID = "0", string DistanceInKm = "0")
        {
            string result = SearchID;
            if (ContactID != "" && ContactID != null)
            {
                if (SearchID == "0")
                {
                    DataSet Ds = conn.GetRecordWithDataset("declare @SearchID int='" + SearchID + "';exec oxyzen_homes.dbo.[OH_Save_Search] @SearchName='" + SearchName + "',@FeedChannelID='" + FeedChannelID + @"',
                            @SearchForID='" + SearchForID + "',@DeveloperAgencyFeedChannelID='" + DeveloperAgencyFeedChannelID + "',@CityID='" + CityID + @"',
                            @LocalityID='" + LocalityID + "',@DistnaceInKm='" + DistanceInKm + "',@SearchID = @SearchID output;select @SearchID as SearchID");
                    if (Ds.Tables.Count > 0)
                    {
                        if (Ds.Tables[Ds.Tables.Count - 1].Rows.Count > 0)
                        {
                            result = Ds.Tables[Ds.Tables.Count - 1].Rows[0]["SearchID"].ToString();
                            _cookies.SetCookies(result, OxyzenUserSearchId);
                        }

                    }
                }
            }
            return result;
        }

        public ActionResult GetAllListingJobs(string ListingByFeedChannelID, string ListingCategoryID, string ListingID, string ListingTopicID = "0", string IgnoreMyListings = "1",
            string ListingValueFrom = "0", string ListingValueTo = "100000000000000", string GlobalLocation = "1", string RadiusKm = "0", string Lat = "", string Lng = "", string FilterOnPreferences = "0",
            string OnlyNonExpiredListingID = "1", string IsPosted = "1", string ListingContractTypeID = "0", string ListingTopicPreferences = "", string PreferredBrandFeedChannelIDs = "",
            string ListingTitlePreferences = "", string PreferredGender = "0", string PreferredAgeFrom = "0", string PreferredAgeTo = "200", string SortOption = "0", string SearchString = "",
            string PageID = "1")
        {
            FeedChannelPages _FeedChannelPages = new FeedChannelPages();
            List<FeedChannelPages> _TopicsList = new List<FeedChannelPages>();
            List<BindJobListingValueUnit> _BindJobListingValueUnit = new List<BindJobListingValueUnit>();
            List<BindJobFeedIDTable1> _BindJobFeedIDTable1 = new List<BindJobFeedIDTable1>();
            List<BindJobFeedIDTable2> _BindJobFeedIDTable2 = new List<BindJobFeedIDTable2>();
            List<BindJobFeedIDLocation> _BindJobFeedIDLocation = new List<BindJobFeedIDLocation>();
            List<BindJobFeedIDTable3> _BindJobFeedIDTable3 = new List<BindJobFeedIDTable3>();
            List<BindJobFeedIDTable4> _BindJobFeedIDTable4 = new List<BindJobFeedIDTable4>();

            //var ssn = cookies.StringEncryptor.Decrypt(_cookies.GetCookies(Oxyzenapplicant_id));
            var ssn = "APL-5";
            if (ListingByFeedChannelID == null)
            {
                ListingByFeedChannelID = GetFeedChannelID(ssn);
            }
            
            DataSet dt = conn.GetRecordWithDataset("exec glivebooks.[dbo].[crm_get_feed_lists] @LoginID='" + ssn + "',@FeedChannelID='" + ListingByFeedChannelID + @"',@FeedID='0',
            @ListingID='" + ListingID + "',@ListingCategoryID='" + ListingCategoryID + "',@ListingTopicID='" + ListingTopicID + "',@ListingTopicPreferences='" + ListingTopicPreferences + @"',
            @PreferredBrandFeedChannelIDs='" + PreferredBrandFeedChannelIDs + "',@ListingContractTypeID='" + ListingContractTypeID + "',@ListingValueFrom='" + ListingValueFrom + @"',
            @ListingValueTo='" + ListingValueTo + "',@GlobalLocation='" + GlobalLocation + "',@RadiusKm='" + RadiusKm + "',@Lat='" + Lat + "',@Lng='" + Lng + "',@FilterOnPreferences='" + FilterOnPreferences + @"',
            @Option =0,@IgnoreMyListings='" + IgnoreMyListings + "',@OnlyNonExpiredListingID='" + OnlyNonExpiredListingID + "',@IsPosted='" + IsPosted + "',@ListingTitlePreferences='" + ListingTitlePreferences + @"',
            @ListingGenderID='" + PreferredGender + "',@ListingAgeFrom='" + PreferredAgeFrom + "',@ListingAgeTo='" + PreferredAgeTo + "',@SortOption='" + SortOption + @"',
            @SearchString='" + SearchString + "',@PageID='" + PageID + "',@PageSize='20'");

            if (dt.Tables.Count > 0)
            {
                if (dt.Tables[0].Rows.Count > 0)
                {
                    for (int j = 0; j < dt.Tables[0].Rows.Count; j++)
                    {
                        _BindJobListingValueUnit.Add(new BindJobListingValueUnit()
                        {
                            ListingValueUnit = dt.Tables[0].Rows[j]["ListingValueUnit"].ToString(),
                            ListingByFeedChannelID = dt.Tables[0].Rows[j]["ListingByFeedChannelID"].ToString(),
                            ListingTitle = dt.Tables[0].Rows[j]["ListingTitle"].ToString(),
                            FeedID = dt.Tables[0].Rows[j]["FeedID"].ToString(),
                            ListingCategoryID = dt.Tables[0].Rows[j]["ListingCategoryID"].ToString(),
                            ListingHeadLine = dt.Tables[0].Rows[j]["ListingHeadLine"].ToString(),
                            ListingDescription = dt.Tables[0].Rows[j]["ListingDescription"].ToString(),
                            //CreationUpdationDate = dt.Tables[0].Rows[j]["CreationUpdationDate"].ToString(),
                            AllowResponseDocument = dt.Tables[0].Rows[j]["AllowResponseDocument"].ToString(),
                            ScheduleDate = dt.Tables[0].Rows[j]["FormattedScheduledDate"].ToString(),
                            Expires = Convert.ToInt32(dt.Tables[0].Rows[j]["Expires"]),
                            ScheduleDateNormal = dt.Tables[0].Rows[j]["ScheduleDate"].ToString(),
                            ExpiryDateNormal = dt.Tables[0].Rows[j]["ExpiryDate"].ToString(),
                            //ListingContractTypeId = dt.Tables[0].Rows[j]["ListingContractTypeId"].ToString(),
                            ExpiryDate = dt.Tables[0].Rows[j]["FormattedExpiryDate"].ToString(),
                            Active = dt.Tables[0].Rows[j]["Active"].ToString(),
                            //Currency = dt.Tables[0].Rows[j]["Currency"].ToString(),
                            ListingValueFrom = dt.Tables[0].Rows[j]["ListingValueFrom"].ToString(),
                            ListingValueTo = dt.Tables[0].Rows[j]["ListingValueTo"].ToString(),
                            ListingValueUnitID = dt.Tables[0].Rows[j]["ListingValueUnitID"].ToString(),
                            //FromDate = dt.Tables[0].Rows[j]["FromDate"].ToString(),
                            //ToDate = dt.Tables[0].Rows[j]["ToDate"].ToString(),
                            FeedChannelID = dt.Tables[0].Rows[j]["FeedChannel_ID"].ToString(),
                            FeedByContactID = dt.Tables[0].Rows[j]["FeedByContactID"].ToString(),
                            FeedChannelTitle = dt.Tables[0].Rows[j]["FeedChannelTitle"].ToString(),
                            ListingCategory = dt.Tables[0].Rows[j]["ListingCategory"].ToString(),
                            IsPastListing = dt.Tables[0].Rows[j]["IsPastListing"].ToString(),
                            ListingContractType = dt.Tables[0].Rows[j]["ListingContractType"].ToString(),
                            ListingID = dt.Tables[0].Rows[j]["ListingID"].ToString(),
                            //Duration = dt.Tables[0].Rows[j]["Duration"].ToString(),
                            DurationforSinglePage = dt.Tables[0].Rows[j]["DurationforSinglePage"].ToString(),
                            ButtonColor = dt.Tables[0].Rows[j]["ButtonColor"].ToString(),
                            FullWide = dt.Tables[0].Rows[j]["FullWide"].ToString(),
                            ButtonName = dt.Tables[0].Rows[j]["ButtonName"].ToString(),
                            ButtonIcon = dt.Tables[0].Rows[j]["ButtonIcon"].ToString(),
                            PageCategory = dt.Tables[0].Rows[j]["PageCategory"].ToString(),
                            FeedChannelParticiapntTypeID = dt.Tables[0].Rows[j]["FeedChannelParticiapntTypeID"].ToString(),
                            Members = dt.Tables[0].Rows[j]["Members"].ToString(),
                            ChannelCreationDateTime = dt.Tables[0].Rows[j]["ChannelCreationDateTime"].ToString(),
                            FeedChannellogo = dt.Tables[0].Rows[j]["FeedChannelProfileImage"].ToString(),
                            Newviews = dt.Tables[0].Rows[j]["Newviews"].ToString(),
                            NewApplicationCount = dt.Tables[0].Rows[j]["NewApplicationCount"].ToString(),
                            ListingCommercial = dt.Tables[0].Rows[j]["ListingCommercial"].ToString(),
                            Isposted = Convert.ToInt32(dt.Tables[0].Rows[j]["Isposted"]),
                            //SellerNote = dt.Tables[0].Rows[j]["SellerNote"].ToString(),
                            //CancellationPolicy = dt.Tables[0].Rows[j]["CancellationPolicy"].ToString(),
                            //CustomInt1 = dt.Tables[0].Rows[j]["CustomInt1"].ToString(),
                            JobBrandbyFeedChannelID = dt.Tables[0].Rows[j]["BrandbyFeedChannelID"].ToString(),
                            JobBrandByFeedChannelLogo = dt.Tables[0].Rows[j]["CflcBrandByFeedChannelLogo"].ToString(),
                            JobBrandByFeedChannelTitle = dt.Tables[0].Rows[j]["CflcBrandByFeedChannelTitle"].ToString(),
                            //CustomNvarchar1 = dt.Tables[0].Rows[j]["CustomNvarchar1"].ToString(),
                            //Websitelink = dt.Tables[0].Rows[j]["Websitelink"].ToString(),
                            //PromoCode = dt.Tables[0].Rows[j]["PromoCode"].ToString(),
                            FeedChannelProfileImage = dt.Tables[0].Rows[j]["FeedChannelProfileImage"].ToString(),
                            FeedChannelParticipantGroupID = dt.Tables[0].Rows[j]["FeedByContactID"].ToString(),
                            Age = dt.Tables[0].Rows[j]["Age"].ToString(),
                            DistanceInKM = Convert.ToInt32(dt.Tables[0].Rows[j]["DistanceInKM"]),
                            StockUnitID = dt.Tables[0].Rows[j]["StockUnitID"].ToString(),
                            //StockUnitVariantID = dt.Tables[0].Rows[j]["StockUnitVariantID"].ToString(),
                            ListingStatus = dt.Tables[0].Rows[j]["ListingStatus"].ToString(),
                            _BindJobFeedIDLocation = GetVehicleListingLocation(dt.Tables[3], Convert.ToInt32(dt.Tables[0].Rows[j]["ListingID"].ToString())),
                            //_BindImages = GetImagesDating(dt.Tables[2], Convert.ToInt32(dt.Tables[0].Rows[j]["ListingID"].ToString())),
                            _BindImages = Get_Feed_FileObjectPath("9", dt.Tables[0].Rows[j]["FeedId"].ToString(), "0", "0"),
                            _Feed_Like_Reactions = GetReactions(dt.Tables[0].Rows[j]["FeedID"].ToString(), "0"),
                            _BindJobFeedIDTable4 = JobContactFriend(dt.Tables[5], Convert.ToInt32(dt.Tables[0].Rows[j]["ListingID"].ToString())),
                            _BindJobFeedIDTable3 = FeedListTopicJob(dt.Tables[4], Convert.ToInt32(dt.Tables[0].Rows[j]["ListingID"].ToString())),
                        });
                    }
                }
            }
            _FeedChannelPages._TopicsList = _TopicsList;
            _FeedChannelPages._BindJobListingValueUnit = _BindJobListingValueUnit;
            _FeedChannelPages._BindJobFeedIDTable1 = _BindJobFeedIDTable1;
            _FeedChannelPages._BindJobFeedIDTable2 = _BindJobFeedIDTable2;
            _FeedChannelPages._BindJobFeedIDLocation = _BindJobFeedIDLocation;
            _FeedChannelPages._BindJobFeedIDTable3 = _BindJobFeedIDTable3;
            _FeedChannelPages._BindJobFeedIDTable4 = _BindJobFeedIDTable4;
            _FeedChannelPages.PageID = PageID;

            return Json(_FeedChannelPages, JsonRequestBehavior.AllowGet);

        }

        public ActionResult crm_feed_Get_FeedChannel_Details_Landing(string EntityFeedChannelID)
        {
            
            List<Output> _Output = new List<Output>();
            DataTable dt = conn.GetRecordWithDataTable("SELECT * FROM glivebooks.[dbo].[crm_feed_Get_FeedChannel_Details] (" + EntityFeedChannelID + ")");
            if (dt.Rows.Count > 0)
            {
                _Output.Add(new Output()
                {
                    Logo = dt.Rows[0]["Logo"].ToString(),
                    Applicant_ID = dt.Rows[0]["Applicant_ID"].ToString(),
                    FeedChannelID = dt.Rows[0]["FeedChannelID"].ToString(),
                    Title = dt.Rows[0]["Title"].ToString(),
                    Followers = dt.Rows[0]["Followers"].ToString(),
                    Following = dt.Rows[0]["Following"].ToString(),
                    Banner = dt.Rows[0]["Banner"].ToString(),
                    BioOrSlogan = dt.Rows[0]["BioOrSlogan"].ToString(),
                    Views = dt.Rows[0]["Views"].ToString(),
                    age = dt.Rows[0]["age"].ToString(),
                    LegalEntityID = dt.Rows[0]["LegalEntityID"].ToString(),
                    mobile = dt.Rows[0]["mobile"].ToString(),
                    email = dt.Rows[0]["email"].ToString(),
                    name = dt.Rows[0]["fname"].ToString()
                });
            }

            return Json(_Output, JsonRequestBehavior.AllowGet);
        }
        public ActionResult crm_feed_Get_FeedChannel_Details(string ContactID)
        {
            if (ContactID == "")
            {
                ContactID = cookies.StringEncryptor.Decrypt(_cookies.GetCookies(Oxyzenapplicant_id));
            }
            var EntityFeedChannelID = GetFeedChannelID(ContactID);
            List<Output> _Output = new List<Output>();
            DataTable dt = conn.GetRecordWithDataTable("SELECT * FROM glivebooks.[dbo].[crm_feed_Get_FeedChannel_Details] (" + EntityFeedChannelID + ")");
            if (dt.Rows.Count > 0)
            {
                _Output.Add(new Output()
                {
                    Logo = dt.Rows[0]["Logo"].ToString(),
                    Applicant_ID = dt.Rows[0]["Applicant_ID"].ToString(),
                    FeedChannelID = dt.Rows[0]["FeedChannelID"].ToString(),
                    Title = dt.Rows[0]["Title"].ToString(),
                    Followers = dt.Rows[0]["Followers"].ToString(),
                    Following = dt.Rows[0]["Following"].ToString(),
                    Banner = dt.Rows[0]["Banner"].ToString(),
                    BioOrSlogan = dt.Rows[0]["BioOrSlogan"].ToString(),
                    Views = dt.Rows[0]["Views"].ToString(),
                    age = dt.Rows[0]["age"].ToString(),
                    LegalEntityID = dt.Rows[0]["LegalEntityID"].ToString(),
                    mobile = dt.Rows[0]["mobile"].ToString(),
                    email = dt.Rows[0]["email"].ToString(),
                    name = dt.Rows[0]["fname"].ToString()
                });
            }

            return Json(_Output, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetFeedChannelIdFromPhoneEmail(string countryCode = "", string PhoneNumber = "", string Email = "")
        {
            try
            {
                // null-safe + basic quote escaping since we must inline values
                string cc = (countryCode ?? string.Empty).Replace("'", "''");
                string ph = (PhoneNumber ?? string.Empty).Replace("'", "''");
                string em = (Email ?? string.Empty).Replace("'", "''");

                // If your function lives in the default DB, you can drop "glivebooks."
                string sql = "SELECT ode.[dbo].[ode_get_feedchannelID_from_Phone_email]('" + cc + "','" + ph + "','" + em + "') AS FeedChannelID";

                DataTable dt = conn.GetRecordWithDataTable(sql);

                string id = (dt != null && dt.Rows.Count > 0)
                    ? Convert.ToString(dt.Rows[0]["FeedChannelID"])
                    : string.Empty;

                return Json(new { FeedChannelID = id }, JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                // log ex if you have logging
                return Json(new { FeedChannelID = "", error = true, message = ex.Message }, JsonRequestBehavior.AllowGet);
            }
        }

        public BindJobFeedIDTable3 FeedListTopicJob(DataTable dt, int ListingID)
        {
            BindJobFeedIDTable3 _BindJobFeedIDTable3 = new BindJobFeedIDTable3();
            if (dt.Rows.Count > 0)
            {
                try
                {
                    dt = dt.AsEnumerable().Where(x => x.Field<Int32>("ListingID") == ListingID).CopyToDataTable();
                    if (dt.Rows.Count > 0)
                    {
                        for (int i = 0; i < dt.Rows.Count; i++)
                        {
                            _BindJobFeedIDTable3.ListingID = dt.Rows[i]["ListingID"].ToString();
                            _BindJobFeedIDTable3.ListingTopicID = dt.Rows[i]["ListingTopicID"].ToString();
                            _BindJobFeedIDTable3.FeedChannelID = dt.Rows[i]["FeedChannelID"].ToString();
                            _BindJobFeedIDTable3.ListingCategoryID = dt.Rows[i]["ListingCategoryID"].ToString();
                            //_BindJobFeedIDTable3.ListingTopicsID = dt.Rows[i]["ListingTopicsID"].ToString();
                            _BindJobFeedIDTable3.FeedID = dt.Rows[i]["FeedID"].ToString();
                            _BindJobFeedIDTable3.FeedListTopic = dt.Rows[i]["FeedListTopic"].ToString();
                        }
                    }
                }
                catch (Exception ex)
                {
                    return _BindJobFeedIDTable3;
                }

            }

            return _BindJobFeedIDTable3;
        }
        public BindJobFeedIDTable4 JobContactFriend(DataTable dt, int ListingID)
        {
            BindJobFeedIDTable4 _BindJobFeedIDTable4 = new BindJobFeedIDTable4();

            if (dt.Rows.Count > 0)
            {
                dt = dt.AsEnumerable().Where(x => x.Field<Int32>("ListingID") == ListingID).CopyToDataTable();
                for (int i = 0; i < dt.Rows.Count; i++)
                {
                    _BindJobFeedIDTable4.FeedChannelID = dt.Rows[i]["FeedChannelID"].ToString();
                    //_BindJobFeedIDTable4.FeedChannelDigitalContactID = dt.Rows[i]["FeedChannelDigitalContactID"].ToString();
                    _BindJobFeedIDTable4.ListingCategoryID = dt.Rows[i]["ListingCategoryID"].ToString();
                    //_BindJobFeedIDTable4.ListingTopicsID = dt.Rows[i]["ListingTopicsID"].ToString();
                    _BindJobFeedIDTable4.ListingID = dt.Rows[i]["ListingID"].ToString();
                    _BindJobFeedIDTable4.FeedID = dt.Rows[i]["FeedID"].ToString();
                    _BindJobFeedIDTable4.name = dt.Rows[i]["name"].ToString();
                    _BindJobFeedIDTable4.email = dt.Rows[i]["email"].ToString();
                    _BindJobFeedIDTable4.mobile = dt.Rows[i]["mobile"].ToString();

                }
            }
            return _BindJobFeedIDTable4;
        }
        public Feed_Like_Reactions GetReactions(string FeedID, string ObjectID)
        {
            var ssn = cookies.StringEncryptor.Decrypt(_cookies.GetCookies(Oxyzenapplicant_id));
            string LoginFeedChannelID = GetFeedChannelID(ssn);
            Feed_Like_Reactions _Feed_Like_Reactions = new Feed_Like_Reactions();
            DataSet dt = conn.GetRecordWithDataset("exec glivebooks.dbo.crm_get_feed_lscs @WebsiteID=9,@FeedID='" + FeedID + "',@ObjectID='" + ObjectID + "',@LoginID='" + ssn + "',@LoginFeedChannelID ='" + LoginFeedChannelID + "'");
            if (dt.Tables.Count > 0)
            {
                if (dt.Tables[0].Rows.Count > 0)
                {
                    _Feed_Like_Reactions.vCommentsCount = dt.Tables[0].Rows[0]["vCommentsCount"].ToString();
                    _Feed_Like_Reactions.vLikeCount = dt.Tables[0].Rows[0]["vLikeCount"].ToString();
                    _Feed_Like_Reactions.vSeenCount = dt.Tables[0].Rows[0]["vSeenCount"].ToString();
                    _Feed_Like_Reactions.vShareCount = dt.Tables[0].Rows[0]["vShareCount"].ToString();
                    _Feed_Like_Reactions.LikeCount = int.Parse(dt.Tables[0].Rows[0]["LikeCount"].ToString());
                    _Feed_Like_Reactions.Viewcount = int.Parse(dt.Tables[0].Rows[0]["Viewcount"].ToString());
                    _Feed_Like_Reactions.CommentsCount = int.Parse(dt.Tables[0].Rows[0]["CommentsCount"].ToString());
                    _Feed_Like_Reactions.SeenCount = int.Parse(dt.Tables[0].Rows[0]["SeenCount"].ToString());
                    _Feed_Like_Reactions.ShareCount = int.Parse(dt.Tables[0].Rows[0]["ShareCount"].ToString());

                    _Feed_Like_Reactions.ShortLikeCount = dt.Tables[0].Rows[0]["ShortLikeCount"].ToString();
                    _Feed_Like_Reactions.ShortCommentsCount = dt.Tables[0].Rows[0]["ShortCommentsCount"].ToString();
                    _Feed_Like_Reactions.ShortShareCount = dt.Tables[0].Rows[0]["ShortShareCount"].ToString();
                    _Feed_Like_Reactions.ShortSeenCount = dt.Tables[0].Rows[0]["ShortSeenCount"].ToString();

                    _Feed_Like_Reactions.MyLikeTypeID = dt.Tables[0].Rows[0]["MyLikeTypeID"].ToString();
                    _Feed_Like_Reactions.MyLiketypeDescription = dt.Tables[0].Rows[0]["MyLiketypeDescription"].ToString();
                    _Feed_Like_Reactions.MyLiketypeIcon = dt.Tables[0].Rows[0]["MyLiketypeIcon"].ToString();
                    _Feed_Like_Reactions._FeedLikeTypes = GetAllLikeIcons(dt.Tables[0].Rows[0]["LikeIconImages"].ToString());
                }

                _Feed_Like_Reactions.ObjectID = ObjectID;
                _Feed_Like_Reactions.FeedID = FeedID;
                if (dt.Tables[1].Rows.Count > 0)
                {
                    _Feed_Like_Reactions.ExceptFriendList = dt.Tables[1].Rows[0]["ExceptFriendList"].ToString();
                    _Feed_Like_Reactions.SpecificFriendList = dt.Tables[1].Rows[0]["SpecificFriendList"].ToString();
                    _Feed_Like_Reactions.CustomListID = dt.Tables[1].Rows[0]["CustomFriendListID"].ToString();
                }

            }
            return _Feed_Like_Reactions;
        }
        public List<Feed_ObjectFilePath> Get_Feed_FileObjectPath(string WebsiteID, string FeedID, string ObjectID, string ActivityID = "0", string FeedObjectTypeID = "0")
        {
            List<Feed_ObjectFilePath> _Feed_ObjectFilePath = new List<Feed_ObjectFilePath>();
            var ssn = cookies.StringEncryptor.Decrypt(_cookies.GetCookies(Oxyzenapplicant_id));
            DataTable dt = conn.GetRecordWithDataTable("exec glivebooks.dbo.crm_get_feed_objects @WebsiteID='" + WebsiteID + "',@loginID='" + ssn + "',@ObjectID='" + ObjectID + "',@FeedID='" + FeedID + "',@ActivityID='" + ActivityID + "',@FeedObjectTypeID='" + FeedObjectTypeID + "'");
            if (dt.Rows.Count > 0)
            {
                for (int i = 0; i < dt.Rows.Count; i++)
                {
                    string[] value = dt.Rows[i]["FeedObjectFilePath"].ToString().Split('/');
                    string FilePath = dt.Rows[i]["FeedObjectFilePathFull"].ToString();
                    if (FilePath != "")
                    {
                        _Feed_ObjectFilePath.Add(new Feed_ObjectFilePath()
                        {
                            FeedID = dt.Rows[i]["FeedID"].ToString(),
                            WebsiteID = dt.Rows[i]["WebsiteID"].ToString(),
                            FeedObjectFilePath = dt.Rows[i]["FeedObjectFilePathFull"].ToString(),
                            OriginalFeedObjectFilePath = dt.Rows[i]["FeedObjectFilePath"].ToString(),
                            VideoImagePath = dt.Rows[i]["VideoImagePath"].ToString(),
                            //HLSObjectFilePathFull = dt.Rows[i]["HLSObjectFilePathFull"].ToString(),
                            //MPDObjectFilePathFull = dt.Rows[i]["MPDObjectFilePathFull"].ToString(),
                            FeedObjectAccessTypeiD = dt.Rows[i]["FeedObjectAccessTypeiD"].ToString(),
                            AudioReference = dt.Rows[i]["AudioReference"].ToString(),
                            //FileName = value[value.Length - 1].ToString(),
                            FileName = dt.Rows[i]["FileName"].ToString(),
                            Extension = dt.Rows[i]["Extension"].ToString(),
                            FileSize = dt.Rows[i]["FileSize"].ToString(),
                            ObjectID = dt.Rows[i]["ObjectID"].ToString(),
                            CommentID = dt.Rows[i]["CommentID"].ToString(),
                            MyLikeTypeID = dt.Rows[i]["MyLikeTypeID"].ToString(),
                            MyLiketypeDescription = dt.Rows[i]["MyLiketypeDescription"].ToString(),
                            MyLiketypeIcon = dt.Rows[i]["MyLiketypeIcon"].ToString(),
                            LikeIcons = dt.Rows[i]["LikeIcons"].ToString(),
                            PDuration = dt.Rows[i]["PDuration"].ToString(),
                            vLikeCount = dt.Rows[i]["vLikeCount"].ToString(),
                            vCommentsCount = dt.Rows[i]["vCommentsCount"].ToString(),
                            vSeenCount = dt.Rows[i]["vSeenCount"].ToString(),
                            FeedObjectTypeID = int.Parse(dt.Rows[i]["FeedObjectTypeID"].ToString()),
                            FeedObjectType = dt.Rows[i]["FeedObjectType"].ToString(),
                            LikeCount = int.Parse(dt.Rows[i]["LikeCount"].ToString()),
                            CommentCount = int.Parse(dt.Rows[i]["CommentCount"].ToString()),
                            ShortLikeCount = dt.Rows[i]["ShortLikeCount"].ToString(),
                            ShortCommentsCount = dt.Rows[i]["ShortCommentsCount"].ToString(),
                            ShortShareCount = dt.Rows[i]["ShortShareCount"].ToString(),
                            ShortSeenCount = dt.Rows[i]["ShortSeenCount"].ToString(),
                            FeedText = dt.Rows[i]["FeedText"].ToString(),
                            ObjectText = dt.Rows[i]["ObjectText"].ToString(),

                            _PhotosLikes = GetLikesPhoto(FeedID, dt.Rows[i]["ObjectID"].ToString()),
                        });

                    }
                }
            }
            return _Feed_ObjectFilePath;
        }
        public List<Feed_Likes> GetLikesPhoto(string FeedID, string ObjectID)
        {
            var ssn = cookies.StringEncryptor.Decrypt(_cookies.GetCookies(Oxyzenapplicant_id));
            List<Feed_Likes> _Like = new List<Feed_Likes>();
            DataTable dt = conn.GetRecordWithDataTable("exec glivebooks.dbo.[crm_get_Feed_Details] @WebsiteID='9',@FeedID='" + FeedID + "',@LoginID='" + ssn + "',@vParentCommentID='',@ObjectID='" + ObjectID + "',@OptioniD='1'");
            if (dt.Rows.Count > 0)
            {
                for (int i = 0; i < dt.Rows.Count; i++)
                {
                    _Like.Add(new Feed_Likes()
                    {
                        //WebsiteID = dt.Rows[i]["WebsiteID"].ToString(),
                        //FeedID = dt.Rows[i]["FeedID"].ToString(),
                        CommentID = dt.Rows[i]["CommentID"].ToString(),
                        FeedLikeTypeID = dt.Rows[i]["FeedLikeTypeID"].ToString(),
                        FeedLikedbyContactID = dt.Rows[i]["FeedLikedbyContactID"].ToString(),
                        //FeedLikedbyEnitytTyoeID = dt.Rows[i]["FeedLikedbyEnitytTyoeID"].ToString(),
                        //FeedLikedbyEnitytID = dt.Rows[i]["FeedLikedbyEnitytID"].ToString(),
                        Likedatetime = dt.Rows[i]["Likedatetime"].ToString(),
                        Contact_ProfilePic = dt.Rows[i]["Contact_ProfilePic"].ToString(),
                        Contact_Name = dt.Rows[i]["Contact_Name"].ToString(),
                        FeedLikeIcon = dt.Rows[i]["FeedLikeIcon"].ToString(),
                        //FeedLikeDescription = dt.Rows[i]["FeedLikeDescription"].ToString(),
                    });
                }
            }
            return _Like;
        }
        public BindJobFeedIDLocation GetVehicleListingLocation(DataTable dt, int ListingID)
        {
            BindJobFeedIDLocation _BindJobFeedIDLocation = new BindJobFeedIDLocation();
            if (dt.Rows.Count > 0)
            {
                dt = dt.AsEnumerable().Where(x => x.Field<Int32>("ListingID") == ListingID).CopyToDataTable();
                for (int i = 0; i < dt.Rows.Count; i++)
                {
                    _BindJobFeedIDLocation.FeedChannelID = dt.Rows[i]["FeedChannelID"].ToString();
                    //_BindJobFeedIDLocation.ListingTopicsID = dt.Rows[i]["ListingTopicsID"].ToString();
                    _BindJobFeedIDLocation.Longitude = dt.Rows[i]["Longitude"].ToString();
                    _BindJobFeedIDLocation.Latitude = dt.Rows[i]["Latitude"].ToString();
                    _BindJobFeedIDLocation.LocalityID = dt.Rows[i]["LocalityID"].ToString();
                    _BindJobFeedIDLocation.Place = dt.Rows[i]["Place"].ToString();
                    _BindJobFeedIDLocation.PlaceID = dt.Rows[i]["PlaceID"].ToString();
                    _BindJobFeedIDLocation.ListingCategoryID = dt.Rows[i]["ListingCategoryID"].ToString();
                    _BindJobFeedIDLocation.PlaceName = dt.Rows[i]["PlaceName"].ToString();
                    _BindJobFeedIDLocation.FeedID = dt.Rows[i]["FeedID"].ToString();
                    _BindJobFeedIDLocation.CheckedIn = dt.Rows[i]["CheckedIn"].ToString();
                    _BindJobFeedIDLocation.Locality = dt.Rows[i]["Locality"].ToString();
                    _BindJobFeedIDLocation.City = dt.Rows[i]["City"].ToString();

                }
            }
            return _BindJobFeedIDLocation;
        }

        [HttpGet]
        public ActionResult SaveUserResponse(string ListingID, string ResponseByFeedChannelID, string ResponseButtonID, string ResponseStatusID, string Starred, string LabelID,
            string ResponseText, string ResponseName, string ResponseEmail, string ResponseMobile, string ResponseByResponseStatusID = "0", string ResponsebyListingID = "0",
            string ResponseOfferValue = "", string ResponseID = "0")
        {
            var ssn = cookies.StringEncryptor.Decrypt(_cookies.GetCookies(Oxyzenapplicant_id));
            //ResponseByFeedChannelID = GetFeedChannelID(ssn);
            int Response = 0;
            
            DataSet dt = conn.GetRecordWithDataset("declare @ResponseID int='" + ResponseID + "';exec glivebooks.dbo.[crm_update_feed_listing_response] @ListingID='" + ListingID + @"',
                    @ResponseByFeedChannelID='" + ResponseByFeedChannelID + "',@ResponsebyListingID='" + ResponsebyListingID + "',@ResponseButtonID='" + ResponseButtonID + @"',
                    @ResponseStatusID='" + ResponseStatusID + "',@Starred='" + Starred + "',@LabelID='" + LabelID + "',@ResponseText='" + ResponseText + @"',
                    @ResponseName='" + ResponseName + "',@ResponseEmail='" + ResponseEmail + "',@ResponseMobile='" + ResponseMobile + @"',
                    @ResponseByResponseStatusID='" + ResponseByResponseStatusID + "',@ResponseOfferValue='" + ResponseOfferValue + "',@ResponseOfferCurrency='INR', @ResponseID=@ResponseID output;select @ResponseID");
            if (dt.Tables.Count > 0)
            {
                ResponseID = dt.Tables[dt.Tables.Count - 1].Rows[0][0].ToString();
            }
            return Json(ResponseID, JsonRequestBehavior.AllowGet);
        }

        public ActionResult Show_Insert_SocialMediaContact(string FeedChannelID)
        {
            UI_ACTION_RESULT actionResult = new UI_ACTION_RESULT();
            DataTable dt = conn.GetRecordWithDataTable("exec ode.dbo.[ode_Insert_SocialMediaContact] @Action = 'Get', @FeedChannelID = '" + FeedChannelID + "', @SocialMediaSystemID = '',@Social_Media_Id=''");
            var jsondata = JsonHelper.ConvertDataTableToJsonString(dt);
            actionResult.result.Add(jsondata);

            var result = new { ActionResult = actionResult };
            return Json(result, JsonRequestBehavior.AllowGet);
        }

        //[HttpPost]
        //[ValidateInput(false)]
        //public ActionResult SendResumeEmail(string name, string email, string mobile, string jobTitle)
        //{
        //    // Also accept alternate key used earlier
        //    jobTitle = jobTitle ?? Request["jobPosition"] ?? "Job Application";

        //    // Build a simple HTML body. Tweak as you like.
        //    var safe = new Func<string, string>(s => System.Web.HttpUtility.HtmlEncode(s ?? string.Empty));
        //    string to = "mishra11031996@gmail.com"; // test recipient
        //    string subject = $"Application for {jobTitle} - {name}";
        //    string body = $@"
        //    <div style='font-family:Segoe UI,Arial,sans-serif;font-size:14px'>
        //      <h2 style='margin:0 0 10px'>New Job Application</h2>
        //      <p><b>Job Position:</b> {safe(jobTitle)}</p>
        //      <p><b>Name:</b> {safe(name)}</p>
        //      <p><b>Email:</b> {safe(email)}</p>
        //      <p><b>Phone:</b> {safe(mobile)}</p>
        //      <p>The candidate's resume is attached.</p>
        //    </div>";

        //    // ----- Get the uploaded file (field name 'resume' per JS) -----
        //    HttpPostedFileBase resume = null;
        //    try
        //    {
        //        if (Request.Files.Count > 0)
        //            resume = Request.Files["resume"] ?? Request.Files[0];

        //        // If we have a file, save to a temp path so SendMail1 can attach by path
        //        string tempPath = null;
        //        try
        //        {
        //            if (resume != null && resume.ContentLength > 0)
        //            {
        //                // Make sure temp folder exists
        //                var uploadsRoot = Server.MapPath("~/App_Data/Uploads");
        //                if (!System.IO.Directory.Exists(uploadsRoot))
        //                    System.IO.Directory.CreateDirectory(uploadsRoot);

        //                var fileName = System.IO.Path.GetFileName(resume.FileName);
        //                if (string.IsNullOrWhiteSpace(fileName))
        //                    fileName = "resume" + System.IO.Path.GetExtension(resume.FileName ?? ".dat");

        //                tempPath = System.IO.Path.Combine(
        //                    uploadsRoot,
        //                    Guid.NewGuid().ToString("N") + "_" + fileName
        //                );

        //                resume.SaveAs(tempPath);

        //                // Use your existing helper that sends via SES SMTP and attaches by file path
        //                SendMail1(to, subject, body, tempPath);
        //            }
        //            else
        //            {
        //                // No file uploaded; send without attachment
        //                SendMail(to, subject, body);
        //            }
        //        }
        //        finally
        //        {
        //            // Clean up temp file quietly
        //            //if (!string.IsNullOrEmpty(tempPath) && System.IO.File.Exists(tempPath))
        //            //{
        //            //    try { System.IO.File.Delete(tempPath); } catch { /* ignore */ }
        //            //}
        //        }

        //        // Tip: set Reply-To to the candidate so replies go to them.
        //        // Because SendMail/SendMail1 fix From to a verified address for SES,
        //        // we add a light-weight FYI message so you see the reply-to as well:
        //        // (If you want reply-to inside SendMail1, you can extend that helper.)
        //        // SendMail(to, "[Reply-To: " + email + "] " + subject, body);

        //        return Json(new { success = true });
        //    }
        //    catch (Exception ex)
        //    {
        //        // Return concrete error so you can see what happened in DevTools
        //        return Json(new { success = false, error = ex.Message });
        //    }
        //}

        // GET: /Home/GetProjectPhoneNumber
        public ActionResult GetProjectPhoneNumber(
    string ActionType = "Get Project Phone Number",
    int AppAccountID = 0,
    int AppID = 0,
    string AppListingID = "",
    string ADID = "",
    string AppProjectID = "",
    string AppProjectName = "",
    string AppProjectCity = "",
    string AppProjectLocality = "",
    string AssociateEmailID = "",
    string AssociatePhoneNo = "",
    string AssociateName = "",
    string ToDateTime = "",
    string LeadPhoneNo = "",
    long EntityFeedChannelID = 226890,
    long PageFeedChannelID = 0,
    long MessageToFeedChannelID = 0,
    string CRMActivityChannelID = "",
    int ListCampaignID = 0,
    int ProjectID = 0,
    long AssociateFeedchannelID = 0
)
        {
            // EXACT same style as your other actions
            string sql = string.Format(@"
        exec oxyzen_homes.dbo.OH_Get_Lead_App_Project
            @Action                 = '{0}',
            @AppAccountID           = '{1}',
            @AppID                  = '{2}',
            @AppListingID           = '{3}',
            @ADID                   = '{4}',
            @AppProjectID           = '{5}',
            @AppProjectName         = '{6}',
            @AppProjectCity         = '{7}',
            @AppProjectLocality     = '{8}',
            @AssociateEmailID       = '{9}',
            @AssociatePhoneNo       = '{10}',
            @AssociateName          = '{11}',
            @ToDateTime             = '{12}',
            @LeadPhoneNo            = '{13}',
            @EntityFeedChannelID    = '{14}',
            @PageFeedChannelID      = '{15}',
            @MessageToFeedChannelID = '{16}',
            @CRMActivityChannelID   = '{17}',
            @ListCampaignID         = '{18}',
            @ProjectID              = '{19}',
            @AssociateFeedchannelID = '{20}'",
                ActionType, AppAccountID, AppID, AppListingID ?? "", ADID ?? "", AppProjectID ?? "",
                AppProjectName ?? "", AppProjectCity ?? "", AppProjectLocality ?? "",
                AssociateEmailID ?? "", AssociatePhoneNo ?? "", AssociateName ?? "",
                ToDateTime ?? "", LeadPhoneNo ?? "", EntityFeedChannelID,
                PageFeedChannelID, MessageToFeedChannelID, CRMActivityChannelID ?? "",
                ListCampaignID, ProjectID, AssociateFeedchannelID
            );

            UI_ACTION_RESULT actionResult = new UI_ACTION_RESULT();
            DataTable dt = conn.GetRecordWithDataTable(sql);
            var jsondata = JsonHelper.ConvertDataTableToJsonString(dt);
            actionResult.result.Add(jsondata);

            // ---- Pull the two columns you showed: AppMediaAccountID (+91) and AppMediaADID (9321989814)
            //string Digits(string s) => new string((s ?? "").Where(char.IsDigit).ToArray());

            string cc = null, num = null, composed = null;
            if (dt != null && dt.Rows.Count > 0)
            {
                var row = dt.Rows[0];
                // country code (often "+91")
                if (dt.Columns.Contains("AppMediaAccountID")) cc = Digits(Convert.ToString(row["AppMediaAccountID"]));
                // phone number
                if (dt.Columns.Contains("AppMediaADID")) num = Digits(Convert.ToString(row["AppMediaADID"]));

                // fallbacks if your proc ever returns different names
                if (string.IsNullOrEmpty(cc))
                {
                    foreach (var alt in new[] { "CountryCode", "PhoneCode", "DialCode" })
                        if (dt.Columns.Contains(alt)) { cc = Digits(Convert.ToString(row[alt])); if (!string.IsNullOrEmpty(cc)) break; }
                }
                if (string.IsNullOrEmpty(num))
                {
                    foreach (var alt in new[] { "Phone", "Mobile", "WhatsappNo", "WhatsApp", "Contact_Phone" })
                        if (dt.Columns.Contains(alt)) { num = Digits(Convert.ToString(row[alt])); if (!string.IsNullOrEmpty(num)) break; }
                }

                // Build WhatsApp-ready number: digits only, no '+'
                if (!string.IsNullOrEmpty(num))
                {
                    if (string.IsNullOrEmpty(cc)) cc = "91"; // sensible default
                                                             // avoid duplicate leading country code
                    if (num.StartsWith(cc)) composed = num; else composed = cc + num;
                }
            }

            var result = new
            {
                ActionResult = actionResult,
                phone = composed,          // e.g. "919321989814"
                countryCode = cc,          // e.g. "91"
                rawNumber = num            // e.g. "9321989814"
            };

            return Json(result, JsonRequestBehavior.AllowGet);
        }

        private string Digits(string s)
        {
            return new string((s ?? "").Where(char.IsDigit).ToArray());
        }
        public List<FeedLikeTypes> GetAllLikeIcons(string Icons)
        {
            string[] AllIcons = Icons.Split(',');
            List<FeedLikeTypes> _FeedLikeTypes = new List<FeedLikeTypes>();
            if (AllIcons.Length > 0)
            {
                foreach (var item in AllIcons)
                {
                    _FeedLikeTypes.Add(new FeedLikeTypes()
                    {
                        FeedLikeIcon = item.Trim(),
                    });
                }
            }
            return _FeedLikeTypes;
        }

        public class FilterDataModel
        {
            public string developerId { get; set; }
            public string brandName { get; set; }
            public string address { get; set; }
            public string projects { get; set; }
        }

    }


}





