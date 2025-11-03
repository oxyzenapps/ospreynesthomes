using OspreyNestHomes.Models;
using OspreyNestHomes;
using OspreyNestHomes.Framework;
using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Web;

namespace OxyzenHomes.Framework
{
    public class CustomerEntity : HttpContextBase
    {
        private const string CustomerCookieName = "Common.customer";
        private readonly HttpContextBase _httpContext = new System.Web.HttpContextWrapper(System.Web.HttpContext.Current);
        private login_master _cachedCustomer;
        public ConnectionMaster con = new ConnectionMaster();
        private cookies _cookies = new cookies();
        public const string Oxyzenapplicant_id = "Oxyzen.Applicant_id";
        public const string OxyzenUserType = "Oxyzen.UserType";
        public const string OxyzenUserTypeID = "Oxyzen.UserTypeID";
        public HttpCookie GetCustomerCookie()
        {
            if (_httpContext == null || _httpContext.Request == null)
                return null;




            return _httpContext.Request.Cookies[CustomerCookieName];
        }


        public void SetCustomerCookie(string customerGuid)
        {
            if (_httpContext != null && _httpContext.Response != null)
            {
                var cookie = new HttpCookie(CustomerCookieName);

                cookie.HttpOnly = true;
                cookie.Value = customerGuid.ToString();
                if (customerGuid == null)
                {
                    cookie.Expires = DateTime.Now.AddMonths(-1);
                }
                else
                {
                    int cookieExpires = 24 * 365; //TODO make configurable
                    cookie.Expires = DateTime.Now.AddHours(cookieExpires);
                }

                _httpContext.Response.Cookies.Remove(CustomerCookieName);
                _httpContext.Response.Cookies.Add(cookie);
            }
        }

        public void Logout()
        {
            _cachedCustomer = null;
            HttpCookie httpcookie = _httpContext.Request.Cookies[CustomerCookieName];
            httpcookie.HttpOnly = true;
            httpcookie.Value = null;
            _httpContext.Response.Cookies.Remove(CustomerCookieName);
            _httpContext.Response.Cookies.Add(httpcookie);

        }
        public void Sign_in(string CustomeriD)
        {
            var customer = GetGuestCustomer(CustomeriD);




            SetCustomerCookie(customer.applicant_id);
            _cachedCustomer = customer;
        }
        //public List<loginInfo> retrivelogininfo()
        //{
        //    var ssn = "";
        //    var usertype = "";
        //    var usertypeid = "";
        //    string AgencyID = "";
        //    string DeveloeprID = "";
        //    ssn = cookies.StringEncryptor.Decrypt(_cookies.GetCookies(Oxyzenapplicant_id));
        //    usertype= cookies.StringEncryptor.Decrypt(_cookies.GetCookies(OxyzenUserType));
        //    usertypeid = cookies.StringEncryptor.Decrypt(_cookies.GetCookies(OxyzenUserTypeID));
        //    if (usertypeid == "2")
        //    {
        //        AgencyID = usertypeid;
        //    }
        //    else
        //    {
        //        DeveloeprID = usertypeid;
        //    }
        //    List<loginInfo> login = new List<loginInfo>();
        //    if (ssn != null)
        //    {
        //        string DeviceID = "";

        //        //DataTable dt = con.GetRecordWithDataTable(" exec PROPFOLIO.dbo.loginprofile  '" + ssn + "','" + AgencyID + "','" + DeveloeprID + "',@WebsiteID=9");
        //        DataSet dt = con.GetRecordWithDataset("exec glivebooks.dbo.crm_get_feed_login_details  '" + ssn + "';exec ode.dbo.Get_Contact_AlertKey '" + ssn + "','9'");
        //        if (dt.Tables.Count > 0)
        //        {
        //            string EducationalDetail = "";
        //            if (dt.Tables.Count >1)
        //            {
        //                //if (dt.Tables[1].Rows.Count > 0)
        //                //{
        //                //    EducationalDetail = dt.Tables[1].Rows[0]["EducationQualification"].ToString();
        //                //}
        //                if (dt.Tables.Count > 0)
        //                {

        //                }
        //                DeviceID = dt.Tables[2].Rows[0][0].ToString();
        //                if(DeviceID == null || DeviceID == "null" || DeviceID == "undefined")
        //                {
        //                    DeviceID = "";
        //                }
        //            }
        //            if (dt.Tables[0].Rows.Count > 0)
        //            {
        //                login.Add(new loginInfo()
        //                {
        //                    name = dt.Tables[0].Rows[0]["LoginName"].ToString(),
        //                    image = dt.Tables[0].Rows[0]["ProfilePic"].ToString(),
        //                    gender = dt.Tables[0].Rows[0]["gender"].ToString(),
        //                    //email_verified = dt.Rows[0]["email_verified"].ToString(),
        //                    mobile = dt.Tables[0].Rows[0]["mobile"].ToString(),
        //                    email = dt.Tables[0].Rows[0]["email"].ToString(),
        //                    Latitude = dt.Tables[0].Rows[0]["Latitude"].ToString(),
        //                    Longitude = dt.Tables[0].Rows[0]["Longitude"].ToString(),
        //                    Address = dt.Tables[0].Rows[0]["Address"].ToString(),
        //                    FeedChannelID = dt.Tables[0].Rows[0]["FeedChannel_ID"].ToString(),
        //                    StatusText = dt.Tables[0].Rows[0]["StatusText"].ToString(),
        //                    GoogleApiKey = dt.Tables[0].Rows[0]["GoogleApiKey"].ToString(),
        //                    CDN_ROOT_PATH=dt.Tables[0].Rows[0]["CDN_ROOT_PATH"].ToString(),
        //                    ffmpegpath = dt.Tables[0].Rows[0]["ffmpegpath"].ToString(),
        //                    AndroidDeviceTokens = dt.Tables[0].Rows[0]["AndroidDeviceTokens"].ToString(),
        //                    AppleDeviceTokens = dt.Tables[0].Rows[0]["AppleDeviceTokens"].ToString(),
        //                    FeedChannelStatusText = dt.Tables[0].Rows[0]["FeedChannelStatusText"].ToString(),
        //                    EducationalDetail = EducationalDetail,
        //                    DeviceID = DeviceID,
        //                    ContactID = ssn,
        //                    //wishlistcount = dt.Rows[0]["wishlistcount"].ToString(),
        //                    //dob_verified = dt.Rows[0]["dob_verified"].ToString()
        //                });
        //            }
        //            if (dt.Tables.Count > 0)
        //            {
        //                if (dt.Tables[1].Rows.Count > 0)
        //                {
        //                    login.Add(new loginInfo()
        //                    {
        //                        CityID = dt.Tables[1].Rows[0]["CityID"].ToString(),
        //                    });
        //                }
        //            }
        //        }
        //    }
        //    else
        //    {
        //        DataSet dt = con.GetRecordWithDataset("exec glivebooks.dbo.crm_get_feed_login_details '' ");
        //        if (dt.Tables.Count > 0)
        //        {
        //            if (dt.Tables[0].Rows.Count > 0)
        //            {
        //                login.Add(new loginInfo()
        //                {
        //                    name = "",
        //                    image = "",
        //                    mobile_verified = "",
        //                    email_verified = "",
        //                    mobile = "",
        //                    email = "",
        //                    wishlistcount = "0",
        //                    dob_verified = "",
        //                    gender = "",
        //                    Latitude = "",
        //                    Longitude = "",
        //                    Address = "",
        //                    FeedChannelID = "",
        //                    StatusText = "",
        //                    GoogleApiKey = dt.Tables[0].Rows[0]["GoogleApiKey"].ToString(),
        //                    CDN_ROOT_PATH = "",
        //                    ffmpegpath = "",
        //                    EducationalDetail = "",
        //                    DeviceID = "",
        //                    ContactID = ""
        //                });
        //            }
        //        }                
        //    }
        //    return login;
        //}

        public List<loginInfo> retrivelogininfo()
        {
            // 1) SESSION FIRST
            var ssn = _httpContext?.Session?["Oxyzen.Applicant_id"] as string;
            var usertype = _httpContext?.Session?["Oxyzen.UserType"] as string;
            var usertypeid = _httpContext?.Session?["Oxyzen.UserTypeID"] as string;

            // 2) LEGACY COOKIE FALLBACK (keeps older flows working)
            if (string.IsNullOrWhiteSpace(ssn))
                ssn = cookies.StringEncryptor.Decrypt(_cookies.GetCookies(Oxyzenapplicant_id));
            if (string.IsNullOrWhiteSpace(usertype))
                usertype = cookies.StringEncryptor.Decrypt(_cookies.GetCookies(OxyzenUserType));
            if (string.IsNullOrWhiteSpace(usertypeid))
                usertypeid = cookies.StringEncryptor.Decrypt(_cookies.GetCookies(OxyzenUserTypeID));

            string AgencyID = "";
            string DeveloeprID = "";
            if (usertypeid == "2") AgencyID = usertypeid; else DeveloeprID = usertypeid;

            var login = new List<loginInfo>();

            if (!string.IsNullOrWhiteSpace(ssn))
            {
                string DeviceID = "";

                // NOTE: Only 'ssn' is actually used in this query today.
                DataSet dt = con.GetRecordWithDataset(
                    "exec glivebooks.dbo.crm_get_feed_login_details  '" + ssn + "';" +
                    "exec ode.dbo.Get_Contact_AlertKey '" + ssn + "','9'");

                if (dt.Tables.Count > 0)
                {
                    string EducationalDetail = "";

                    if (dt.Tables.Count > 2 && dt.Tables[2].Rows.Count > 0)
                    {
                        DeviceID = Convert.ToString(dt.Tables[2].Rows[0][0]);
                        if (string.IsNullOrEmpty(DeviceID) || DeviceID == "null" || DeviceID == "undefined")
                            DeviceID = "";
                    }

                    if (dt.Tables[0].Rows.Count > 0)
                    {
                        login.Add(new loginInfo()
                        {
                            name = Convert.ToString(dt.Tables[0].Rows[0]["LoginName"]),
                            image = Convert.ToString(dt.Tables[0].Rows[0]["ProfilePic"]),
                            gender = Convert.ToString(dt.Tables[0].Rows[0]["gender"]),
                            mobile = Convert.ToString(dt.Tables[0].Rows[0]["mobile"]),
                            email = Convert.ToString(dt.Tables[0].Rows[0]["email"]),
                            Latitude = Convert.ToString(dt.Tables[0].Rows[0]["Latitude"]),
                            Longitude = Convert.ToString(dt.Tables[0].Rows[0]["Longitude"]),
                            Address = Convert.ToString(dt.Tables[0].Rows[0]["Address"]),
                            FeedChannelID = Convert.ToString(dt.Tables[0].Rows[0]["FeedChannel_ID"]),
                            StatusText = Convert.ToString(dt.Tables[0].Rows[0]["StatusText"]),
                            GoogleApiKey = Convert.ToString(dt.Tables[0].Rows[0]["GoogleApiKey"]),
                            CDN_ROOT_PATH = Convert.ToString(dt.Tables[0].Rows[0]["CDN_ROOT_PATH"]),
                            ffmpegpath = Convert.ToString(dt.Tables[0].Rows[0]["ffmpegpath"]),
                            AndroidDeviceTokens = Convert.ToString(dt.Tables[0].Rows[0]["AndroidDeviceTokens"]),
                            AppleDeviceTokens = Convert.ToString(dt.Tables[0].Rows[0]["AppleDeviceTokens"]),
                            FeedChannelStatusText = Convert.ToString(dt.Tables[0].Rows[0]["FeedChannelStatusText"]),
                            EducationalDetail = EducationalDetail,
                            DeviceID = DeviceID,
                            ContactID = ssn
                        });
                    }

                    if (dt.Tables.Count > 1 && dt.Tables[1].Rows.Count > 0)
                    {
                        login.Add(new loginInfo()
                        {
                            CityID = Convert.ToString(dt.Tables[1].Rows[0]["CityID"])
                        });
                    }
                }
            }
            else
            {
                // Anonymous fallback
                DataSet dt = con.GetRecordWithDataset("exec glivebooks.dbo.crm_get_feed_login_details '' ");
                if (dt.Tables.Count > 0 && dt.Tables[0].Rows.Count > 0)
                {
                    login.Add(new loginInfo()
                    {
                        name = "",
                        image = "",
                        mobile_verified = "",
                        email_verified = "",
                        mobile = "",
                        email = "",
                        wishlistcount = "0",
                        dob_verified = "",
                        gender = "",
                        Latitude = "",
                        Longitude = "",
                        Address = "",
                        FeedChannelID = "",
                        StatusText = "",
                        GoogleApiKey = Convert.ToString(dt.Tables[0].Rows[0]["GoogleApiKey"]),
                        CDN_ROOT_PATH = "",
                        ffmpegpath = "",
                        EducationalDetail = "",
                        DeviceID = "",
                        ContactID = ""
                    });
                }
            }
            return login;
        }


        //public string GetFeedChannelID()
        //{
        //    var ssn =  cookies.StringEncryptor.Decrypt(_cookies.GetCookies(Oxyzenapplicant_id));
        //    string FeedChannelID = "";
        //    DataTable ds = con.GetRecordWithDataTable("select * from glivebooks.dbo.crm_FeedChannels where FeedChannelParticipantGroupID='" + ssn + "'");
        //    if (ds.Rows.Count > 0)
        //    {
        //        FeedChannelID = ds.Rows[0][0].ToString();
        //    }
        //    return FeedChannelID;
        //}

        public string GetFeedChannelID()
        {
            // SESSION first
            var ssn = _httpContext?.Session?["Oxyzen.Applicant_id"] as string;
            // cookie fallback
            if (string.IsNullOrWhiteSpace(ssn))
                ssn = cookies.StringEncryptor.Decrypt(_cookies.GetCookies(Oxyzenapplicant_id));

            string FeedChannelID = "";
            if (!string.IsNullOrWhiteSpace(ssn))
            {
                DataTable ds = con.GetRecordWithDataTable(
                    "select top 1 * from glivebooks.dbo.crm_FeedChannels where FeedChannelParticipantGroupID='" + ssn + "'");
                if (ds.Rows.Count > 0)
                    FeedChannelID = Convert.ToString(ds.Rows[0][0]);
            }
            return FeedChannelID;
        }


        public login_master GetGuestCustomer(string applicantid)
        {

            var data = new login_master();
            try
            {
                SqlConnection con = new SqlConnection("data source=43.242.212.17;initial catalog=apnaweekend_com;user id=apnaweekend_com;password=apnaweekend@#1234;MultipleActiveResultSets=True;");
                con.Open();
               
                SqlDataAdapter da = new SqlDataAdapter("select id,applicant_id,email,mobile_no,name,password,medium,status,created_date,gender,dob,country_code,isnull((select Social_Media_Token from ode.dbo.Social_Media_Login_ID_tokens where contact_id='" + applicantid + "' and Social_Media_ID=1 and Website_ID=1),'') as fb_id,lastname,firstname,isnull((select Social_Media_Token from ode.dbo.Social_Media_Login_ID_tokens where contact_id='" + applicantid + "' and Social_Media_ID=1 and Website_ID=2),'') as fb_idapnaweekedn from [ode].dbo.login_master where applicant_id='" + applicantid + "'", con);
                DataTable dt = new DataTable();
                da.Fill(dt);
                con.Close();
                if(dt.Rows.Count>0)
                {
                    data.applicant_id = dt.Rows[0]["applicant_id"].ToString();
                    data.id = int.Parse(dt.Rows[0]["id"].ToString());
                    data.mobile_no = dt.Rows[0]["mobile_no"].ToString();
                    data.status = dt.Rows[0]["status"].ToString();
                    data.created_date = DateTime.Now;
                }

                return data;
               
              
            }
            catch(Exception ex)
            {
                return data;

            }
            
         
        }

        public virtual login_master CurrentCustomer
        {
            get
            {
                if (_cachedCustomer != null)
                    return _cachedCustomer;

                login_master customer = null;



                var customerCookie = GetCustomerCookie();
                //load guest customer
                if (customerCookie != null)
                {

                    if (customerCookie != null && !String.IsNullOrEmpty(customerCookie.Value))
                    {
                        // Guid customerGuid;
                        if (!customerCookie.Value.Equals("0"))
                        {
                            var customerByCookie = GetGuestCustomer(customerCookie.Value);
                            if (customerByCookie != null)
                                customer = customerByCookie;
                        }
                    }
                }

              

                //validation
                if (customer != null)
                {
                    SetCustomerCookie(customer.applicant_id);
                    _cachedCustomer = customer;
                }

                return _cachedCustomer;
            }
            set
            {
                SetCustomerCookie(value.applicant_id);
                _cachedCustomer = value;
            }
        }

        //public ContactModel Contact_information(string applicant_id)
        //{
        //    var entity = new ContactModel();
        //    try
        //    {
        //        SqlConnection con = new SqlConnection("data source=43.242.212.17;initial catalog=apnaweekend_com;user id=apnaweekend_com;password=apnaweekend@#1234;MultipleActiveResultSets=True;");
        //        con.Open();
        //        SqlDataAdapter da = new SqlDataAdapter("select * from [ode].dbo.contact_information where applicant_id='" + applicant_id + "'", con);
        //        DataTable dt = new DataTable();
        //        da.Fill(dt);
        //        con.Close();
        //        if (dt.Rows.Count > 0)
        //        {
        //            entity = new ContactModel()
        //            {
        //                contact_id = int.Parse(dt.Rows[0][0].ToString()),
        //                contact_typeid = dt.Rows[0][1].ToString(),
        //                salutation = dt.Rows[0][2].ToString(),
        //                fname = dt.Rows[0][3].ToString(),
        //                mname = dt.Rows[0][4].ToString(),
        //                lname = dt.Rows[0][5].ToString(),
        //                full_name = dt.Rows[0][6].ToString(),
        //                gender = dt.Rows[0][7].ToString(),
        //                profile_pic = dt.Rows[0][8].ToString(),
        //                address1 = dt.Rows[0][9].ToString(),
        //                address2 = dt.Rows[0][10].ToString(),
        //                country_id = dt.Rows[0][11].ToString(),
        //                state_id = dt.Rows[0][12].ToString(),
        //                district_id = dt.Rows[0][13].ToString(),
        //                pincode = dt.Rows[0][14].ToString(),
        //                email = dt.Rows[0][15].ToString(),
        //                mobile_country_code = dt.Rows[0][16].ToString(),
        //                mobile = dt.Rows[0][17].ToString(),
        //                country_code = dt.Rows[0][18].ToString(),
        //                city_code = dt.Rows[0][19].ToString(),
        //                Alt_ph_no = dt.Rows[0][20].ToString(),
        //                ph_no = dt.Rows[0][21].ToString(),
        //                dob = dt.Rows[0][22].ToString(),
        //                doa = dt.Rows[0][23].ToString(),


        //            };
        //        }

        //        return entity;
        //    }
        //    catch(Exception ex)
        //    {
        //        return null;
        //    }
        //}



    }
}