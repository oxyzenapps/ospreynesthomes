using OspreyNestHomes.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Data;
using System.Text;
using System.Web.Mvc;
using System.Configuration;

namespace OspreyNestHomes.Framework
{
    public class ModuleFramework
    {
        ConnnectionMaster con = new ConnnectionMaster();

        public const string OxyzenCity = "Oxyzen.City";
        public const string OxyzenRegion = "Oxyzen.Region";
        public const string Oxyzenlocality = "Oxyzen.Locality";
        private cookies _cookies = new cookies();
        public List<CityModel> RetriveCityList()
        {

            DataTable dt = con.GetRecordWithDataTable(" exec show_districtname_oxyzenwebsite");
            List<CityModel> list = new List<CityModel>();
            for (int i = 0; i < dt.Rows.Count; i++)
            {
                list.Add(new CityModel() { CityID = int.Parse(dt.Rows[i][0].ToString()), CityName = dt.Rows[i][1].ToString() });
            }
            return list;
        }

        public List<regionModel> RetriveRegionList(int city_id)
        {
            object[] parameter = { city_id };
            DataTable dt = con.GetRecordWithDataTable("exec oxyzen_homes.dbo.showregion_oxyzenwebsite @city_id ='" + city_id + "' ");
            List<regionModel> regionlist = new List<regionModel>();
            for (int i = 0; i < dt.Rows.Count; i++)
            {
                regionlist.Add(new Models.regionModel() { region_id = int.Parse(dt.Rows[i]["region_id"].ToString()), region_name = dt.Rows[i]["region_name"].ToString() });
            }
            return regionlist;
        }
        public string RetriveRegionname(int RegionID)
        {
            string regionname = "";
            DataTable dt = con.GetRecordWithDataTable(" select region_name from ode.dbo.config_region where region_id='" + RegionID + "'");
            List<regionModel> regionlist = new List<regionModel>();
            if (dt.Rows.Count > 0)
            {
                regionname = dt.Rows[0]["region_name"].ToString();
            }
            else
            {
                regionname = "";

            }
            return regionname;
        }

        public List<LocalityModel> RetriveLocalityList(int? city_id, int? region_id)
        {
            object[] parameter = { city_id, region_id };
            DataTable dt = con.GetRecordWithDataTable("exec showlocality_oxyzenwebsite @city_id='"+ city_id + "',@region_id='"+ region_id + "'");
            List<LocalityModel> regionlist = new List<LocalityModel>();
            for (int i = 0; i < dt.Rows.Count; i++)
            {
                regionlist.Add(new Models.LocalityModel() { locality_id = int.Parse(dt.Rows[i]["locality_id"].ToString()), locality_name = dt.Rows[i]["locality_name"].ToString() });
            }
            return regionlist;
        }

        public string RetriveLocalityname(int LocalityId)
        {
            string localityname = "";
            DataTable dt = con.SelectREcord(" select locality_name from ode.dbo.config_locality where locality_id='" + LocalityId + "'");
            List<regionModel> regionlist = new List<regionModel>();
            if (dt.Rows.Count > 0)
            {
                localityname = dt.Rows[0]["locality_name"].ToString();
            }
            else
            {
                localityname = "";

            }
            return localityname;
        }

        public List<loginInfo1> retrivelogininfo(string customerid)
        {
            List<loginInfo1> login = new List<loginInfo1>();
            if (customerid != null)
            {
                DataTable dt = con.SelectREcord(" exec  oxyzen_homes.dbo.getname'" + customerid + "'");

                if (dt.Rows.Count > 0)
                {
                    login.Add(new Models.loginInfo1() { name = dt.Rows[0]["full_name"].ToString(), image = dt.Rows[0]["profile_pic"].ToString(), mobile_verified = dt.Rows[0]["mobile_verified"].ToString(), email_verified = dt.Rows[0]["email_verified"].ToString(), mobile = dt.Rows[0]["mobile"].ToString(), email = dt.Rows[0]["email"].ToString(), wishlistcount = dt.Rows[0]["wishlistcount"].ToString(), dob_verified = dt.Rows[0]["dob_verified"].ToString() });
                }

                DataTable dts = con.SelectREcord("select Website_Support_Number from ode.dbo.websites where website_id=3");
                if (dts.Rows.Count > 0)
                {
                    login.Add(new Models.loginInfo1()
                    {
                        supportno = dts.Rows[0]["Website_Support_Number"].ToString()                        
                    });

                }

            }
            else
            {
                login.Add(new Models.loginInfo1() { name = "", image = "", mobile_verified = "", email_verified = "", mobile = "", email = "", dob_verified = "" });
            }         
           
          
            return login;
        }

        public FooterModel getfooterdetail()
        {
            var footerdetail = new FooterModel();

            DataTable dt = new DataTable();
            DataTable dt_loc;
            dt = con.SelectREcord(" exec show_subtypefooter_website");
            if (dt.Rows.Count > 0)
            {
                for (int n = 0; n < dt.Rows.Count; n++)
                {
                    var footer_sub = new FooterSubtype()
                    {
                        Project_subtypeid = int.Parse(dt.Rows[n]["Project_subtypeid"].ToString()),
                        Sub_Type_Name = dt.Rows[n]["Sub_Type_Name"].ToString()
                    };
                    dt_loc = con.SelectREcord(" exec show_localityfooter_website @project_subtypeid='" + dt.Rows[n]["Project_subtypeid"].ToString() + "'");
                    if (dt_loc.Rows.Count > 0)
                    {
                        for (int m = 0; m < dt_loc.Rows.Count; m++)
                        {
                            var footlocality = new Footerlocality()
                            {
                                Locality_Id = int.Parse(dt_loc.Rows[m]["Locality_Id"].ToString()),
                                locality_name = dt_loc.Rows[m]["locality_name"].ToString()

                            };
                            footer_sub.footloc.Add(footlocality);

                        }
                    }
                    footerdetail.footsubtype.Add(footer_sub);
                }
            }

            DataTable dt1 = new DataTable();
            dt1 = con.SelectREcord(" exec show_subtypefooter_socialmedia @website_id=3");
            if (dt1.Rows.Count > 0)
            {

                footerdetail.Facebook = dt1.Rows[0]["Facebook"].ToString();
                footerdetail.Twitter = dt1.Rows[0]["Twitter"].ToString();
                footerdetail.Instagram = dt1.Rows[0]["Instagram"].ToString();
                footerdetail.Yahoo = dt1.Rows[0]["Yahoo"].ToString();
                footerdetail.Google = dt1.Rows[0]["Google"].ToString();
                footerdetail.Pinterest = dt1.Rows[0]["Pinterest"].ToString();
                footerdetail.Linkdin = dt1.Rows[0]["Linkdin"].ToString();
                footerdetail.Website_Support_Number = dt1.Rows[0]["Website_Support_Number"].ToString();
                footerdetail.Website_Support_EmailId = dt1.Rows[0]["Website_Support_EmailId"].ToString();
                footerdetail.Copyright_Message = dt1.Rows[0]["Copyright_Message"].ToString();
            }

            DataTable dtmapkey = new DataTable();
            dtmapkey = con.SelectREcord(" select GoogleMapsApi from ode.dbo.websites where website_id=3");
            if (dtmapkey.Rows.Count > 0)
            {
                footerdetail.gooleMapsApi = dtmapkey.Rows[0]["GoogleMapsApi"].ToString();
            }

            return footerdetail;
        }

        public string UpdateMetaDetails(string pageUrl, string id)
        {
            //--- StringBuilder object to store MetaTags information.
            StringBuilder sbMetaTags = new StringBuilder();
            var filt = id.Replace("%20", " ").Replace("?", "");
            string[] paramet = filt.Split('&');
            var Project_id = paramet[0].Replace("Project_id=", "");
            if (pageUrl == "SingleProperty" || pageUrl == "SinglePropertys")
            {
                //--Step1 Get data from database.
                DataTable dt = con.GetRecordWithDataTable("exec GetSEO_Details @Project_id='" + Project_id + "',@Action_name='" + pageUrl + "'");

                if (dt.Rows.Count > 0)
                {
                    string subtype = "";
                    DataSet dtdes = con.GetRecordWithDataset("exec GetProjecttypeSEO @Project_id='" + Project_id + "'");
                    if (dtdes.Tables[1].Rows.Count > 0)
                    {
                        for (int i = 0; i < dtdes.Tables[1].Rows.Count; i++)
                        {
                            subtype += dtdes.Tables[1].Rows[i]["Sub_Type_Name"].ToString() + ",";
                            sbMetaTags.Append("<meta name=\"keywords\" content = \" " + dtdes.Tables[1].Rows[i]["Sub_Type_Name"].ToString() + "\">");
                            sbMetaTags.Append(Environment.NewLine);
                        }
                        subtype = subtype.Substring(0, (subtype.Length - 1));
                    }
                    string Keywords = dt.Rows[0]["Locality_name"].ToString() + ',' + dt.Rows[0]["Region_name"].ToString() + ',' + dt.Rows[0]["City_name"].ToString() + ',' + dt.Rows[0]["Name"].ToString() + ',' + dt.Rows[0]["Config_Tag"].ToString() + ',' + dt.Rows[0]["Area_Caption"].ToString() + ',' + dt.Rows[0]["Value_Range"].ToString();

                    sbMetaTags.Append("<title>" + dt.Rows[0]["Name"].ToString() + " - " + dt.Rows[0]["Developer_name"].ToString() + ", " + dt.Rows[0]["Locality_name"].ToString() + ", " + dt.Rows[0]["Region_name"].ToString() + ", " + dt.Rows[0]["City_name"].ToString() + ", " + subtype + ", " + dt.Rows[0]["Config_Tag"].ToString() + ". " + dt.Rows[0]["Value_Range"].ToString() + " - " + dt.Rows[0]["Price_Caption"].ToString() + "</title>");
                    sbMetaTags.Append(Environment.NewLine);

                    sbMetaTags.Append("<meta name=\"keywords\" content = \" " + Keywords + "\">");
                    sbMetaTags.Append(Environment.NewLine);

                    sbMetaTags.Append("<meta name=\"keywords\" content = \" " + dt.Rows[0]["Locality_name"].ToString() + '-' + dt.Rows[0]["Name"].ToString() + ',' + dt.Rows[0]["Config_Tag"].ToString() + "\">");
                    sbMetaTags.Append(Environment.NewLine);

                    sbMetaTags.Append("<meta name=\"keywords\" content = \" " + dt.Rows[0]["Region_name"].ToString() + '-' + dt.Rows[0]["Area_Caption"].ToString() + ',' + dt.Rows[0]["Value_Range"].ToString() + "\">");
                    sbMetaTags.Append(Environment.NewLine);

                    sbMetaTags.Append("<meta name=\"keywords\" content = \" " + dt.Rows[0]["City_name"].ToString() + '-' + dt.Rows[0]["Config_Tag"].ToString() + ',' + dt.Rows[0]["Value_Range"].ToString() + "\">");
                    sbMetaTags.Append(Environment.NewLine);

                    sbMetaTags.Append("<meta name=\"keywords\" content = \" " + dt.Rows[0]["Project_status"].ToString() + ',' + dt.Rows[0]["Locality_name"].ToString() + "\">");
                    sbMetaTags.Append(Environment.NewLine);

                    sbMetaTags.Append("<meta name=\"keywords\" content = \" " + dt.Rows[0]["Project_status"].ToString() + ',' + dt.Rows[0]["Locality_name"].ToString() + ',' + dt.Rows[0]["City_name"].ToString() + ',' + dt.Rows[0]["Config_Tag"].ToString() + "\">");
                    sbMetaTags.Append(Environment.NewLine);

                    sbMetaTags.Append("<meta name=\"keywords\" content = \" " + dt.Rows[0]["Project_status"].ToString() + "\">");
                    sbMetaTags.Append(Environment.NewLine);

                    sbMetaTags.Append("<meta name=\"keywords\" content = \" " + dt.Rows[0]["Locality_name"].ToString() + ',' + dt.Rows[0]["City_name"].ToString() + "\">");
                    sbMetaTags.Append(Environment.NewLine);

                    sbMetaTags.Append("<meta name=\"keywords\" content = \" " + dt.Rows[0]["Locality_name"].ToString() + "\">");
                    sbMetaTags.Append(Environment.NewLine);

                    sbMetaTags.Append("<meta name=\"keywords\" content = \" " + dt.Rows[0]["Value_Tag"].ToString() + "\">");
                    sbMetaTags.Append(Environment.NewLine);


                    if (dtdes.Tables[0].Rows.Count > 0)
                    {
                        for (int i = 0; i < dtdes.Tables[0].Rows.Count; i++)
                        {
                            sbMetaTags.Append("<meta name=\"keywords\" content = \" " + dtdes.Tables[0].Rows[i]["Project_Types"].ToString() + "\">");
                            sbMetaTags.Append(Environment.NewLine);
                        }
                    }
                    sbMetaTags.Append("<meta name=\"og:url\" content = \"http://www.oxyzenhomes.com/SingleProperty/" + Project_id + "/yes\">");
                    sbMetaTags.Append(Environment.NewLine);
                    sbMetaTags.Append("<meta name=\"twitter:url\" content = \"http://www.oxyzenhomes.com/SingleProperty/" + Project_id + "/yes\">");
                    sbMetaTags.Append(Environment.NewLine);
                    sbMetaTags.Append("<meta property=\"og:title\" content = \"" + dt.Rows[0]["Name"].ToString() + " - " + dt.Rows[0]["Developer_name"].ToString() + ", " + dt.Rows[0]["Locality_name"].ToString() + ", " + dt.Rows[0]["Region_name"].ToString() + ", " + dt.Rows[0]["City_name"].ToString() + ", " + subtype + ", " + dt.Rows[0]["Config_Tag"].ToString() + ". " + dt.Rows[0]["Value_Range"].ToString() + " - " + dt.Rows[0]["Price_Caption"].ToString() + "\">");
                    sbMetaTags.Append(Environment.NewLine);
                    sbMetaTags.Append("<meta name=\"twitter:title\" content = \"" + dt.Rows[0]["Name"].ToString() + " - " + dt.Rows[0]["Developer_name"].ToString() + ", " + dt.Rows[0]["Locality_name"].ToString() + ", " + dt.Rows[0]["Region_name"].ToString() + ", " + dt.Rows[0]["City_name"].ToString() + ", " + subtype + ", " + dt.Rows[0]["Config_Tag"].ToString() + ". " + dt.Rows[0]["Value_Range"].ToString() + " - " + dt.Rows[0]["Price_Caption"].ToString() + "\">");
                    sbMetaTags.Append(Environment.NewLine);
                    sbMetaTags.Append("<meta property=\"url\" content = \"http://admin.oxyzen-homes.com/SoftwareImages\">");
                    sbMetaTags.Append(Environment.NewLine);
                    sbMetaTags.Append("<meta itemprop=\"image\" content = \"" + dt.Rows[0]["ProjectImage"].ToString() + "\">");
                    sbMetaTags.Append(Environment.NewLine);
                    sbMetaTags.Append("<meta property=\"og:image\" content = \"https://s3.ap-south-1.amazonaws.com/oxyzenhomes" + dt.Rows[0]["ProjectImage"].ToString() + "\">");
                    sbMetaTags.Append(Environment.NewLine);
                    sbMetaTags.Append("<meta name=\"twitter:image:src\" content = \"" + dt.Rows[0]["ProjectImage"].ToString() + "\">");
                    sbMetaTags.Append(Environment.NewLine);
                    sbMetaTags.Append("<meta name=\"twitter:card\" content = \"Summary\">");
                    sbMetaTags.Append(Environment.NewLine);
                    sbMetaTags.Append("<meta property=\"og:image:width\" content = \"1200\">");
                    sbMetaTags.Append(Environment.NewLine);
                    sbMetaTags.Append("<meta property=\"og:image:height\" content = \"630\">");
                    sbMetaTags.Append(Environment.NewLine);
                    sbMetaTags.Append("<meta name=\"description\" content = \"" + dt.Rows[0]["Short_Desc"].ToString() + "\">");
                    sbMetaTags.Append(Environment.NewLine);
                    sbMetaTags.Append("<meta name=\"og:description\" content = \"" + dt.Rows[0]["Short_Desc"].ToString() + "\">");
                    sbMetaTags.Append(Environment.NewLine);
                    sbMetaTags.Append("<meta name=\"twitter:description\" content = \"" + dt.Rows[0]["Short_Desc"].ToString() + "\">");
                    sbMetaTags.Append(Environment.NewLine);
                    sbMetaTags.Append("<meta property=\"og:type\" content = \"Product\">");
                    sbMetaTags.Append(Environment.NewLine);
                    sbMetaTags.Append("<meta property=\"og:site_name\" content = \"oxyzenhomes\">");
                    sbMetaTags.Append(Environment.NewLine);
                    sbMetaTags.Append("<meta property=\"fb:app_id\" content = \"1221589527961578\">");
                    sbMetaTags.Append(Environment.NewLine);
                }
            }
            else if (pageUrl == "listingpage" || pageUrl == "listingPage")
            {
                var cityid = "";
                string appendtitle = "";
                var RegionID = "0";
                var LocalityID = "0";
                var Project_Subtype = "";
                var Configuration = "";
                var Search_ID = "";
                var Search_Type = "";
                var localtyvertical = "";
                var Min_Price = "";
                var Max_Price = "";
                var filters = id.Replace("%20", " ").Replace("?", "");
                string[] parameter = filters.Split('&');
                //string[] parameter1 = parameter.ToString().Split('=').;

                for (int i = 0; i < parameter.Length; i++)
                {

                    if (parameter[i].Substring(0, parameter[i].IndexOf('=')).Trim().ToString() == "CityID")
                    {
                        cityid = parameter[i].ToString().Replace("CityID=", "");
                        if (cityid != null && cityid != "" && cityid != "0")
                        {
                            DataTable dtcity = con.GetRecordWithDataTable("select district_name from ode.dbo.district where district_id in( " + cityid + ")");
                            appendtitle += dtcity.Rows[0]["district_name"].ToString() + ", ";
                        }
                        else
                        {
                            appendtitle += "";
                        }
                    }
                    else if (parameter[i].Substring(0, parameter[i].IndexOf('=')).Trim().ToString() == "RegionID")
                    {
                        RegionID = parameter[i].ToString().Replace("RegionID=", "");
                        if (RegionID != null && RegionID != "" && RegionID != "0")
                        {
                            DataTable dtregion = con.GetRecordWithDataTable("select region_name from ode.dbo.config_region where region_id in( " + RegionID + ")");
                            appendtitle += dtregion.Rows[0]["region_name"].ToString() + ", ";
                        }
                        else
                        {
                            appendtitle += "";
                        }
                    }
                    else if (parameter[i].Substring(0, parameter[i].IndexOf('=')).Trim().ToString() == "LocalityID")
                    {
                        LocalityID = parameter[i].Replace("LocalityID=", "");
                        if (LocalityID != null && LocalityID != "" && LocalityID != "0")
                        {
                            DataTable dtlocality = con.GetRecordWithDataTable("select locality_name from ode.dbo.config_locality where locality_id in( " + LocalityID + ")");
                            appendtitle += dtlocality.Rows[0]["locality_name"].ToString() + ", ";
                        }
                        else
                        {
                            appendtitle += "";
                        }
                    }
                    else if (parameter[i].Substring(0, parameter[i].IndexOf('=')).Trim().ToString() == "Search_ID")
                    {
                        Search_ID = parameter[i].Replace("Search_ID=", "");
                        if (Search_ID != null && Search_ID != "" && Search_ID != "0")
                        {
                            appendtitle += Search_ID + ", ";
                        }
                        else
                        {
                            appendtitle += "";
                        }
                    }
                    else if (parameter[i].Substring(0, parameter[i].IndexOf('=')).Trim().ToString() == "Project_Subtype")
                    {
                        Project_Subtype = parameter[i].Replace("Project_Subtype=", "");
                        if (Project_Subtype != null && Project_Subtype != "" && Project_Subtype != "0")
                        {
                            appendtitle += Project_Subtype + ", ";
                        }
                        else
                        {
                            appendtitle += "";
                        }
                    }
                    else if (parameter[i].Substring(0, parameter[i].IndexOf('=')).Trim().ToString() == "Configuration")
                    {
                        Configuration = parameter[i].Replace("Configuration=", "");
                        if (Configuration != null && Configuration != "" && Configuration != "0")
                        {
                            appendtitle += Configuration + ", ";
                        }
                        else
                        {
                            appendtitle += "";
                        }
                    }
                    else if (parameter[i].Substring(0, parameter[i].IndexOf('=')).Trim().ToString() == "Min_Price")
                    {
                        Min_Price = parameter[i].Replace("Min_Price=", "");
                        if (Min_Price != null && Min_Price != "" && Min_Price != "0" && Min_Price != "-1.00")
                        {
                            appendtitle += Min_Price + " to ";
                        }
                        else
                        {
                            appendtitle += "";
                        }
                    }
                    else if (parameter[i].Substring(0, parameter[i].IndexOf('=')).Trim().ToString() == "Max_Price")
                    {
                        Max_Price = parameter[i].Replace("Max_Price=", "");
                        if (Max_Price != null && Max_Price != "" && Max_Price != "0" && Max_Price != "0.00")
                        {

                            appendtitle += Max_Price + ", ";
                        }
                        else
                        {
                            appendtitle += "";
                        }
                    }
                    else if (parameter[i].Substring(0, parameter[i].IndexOf('=')).Trim().ToString() == "localtyvertical")
                    {
                        localtyvertical = parameter[i].Replace("localtyvertical=", "");
                        if (localtyvertical != null && localtyvertical != "" && localtyvertical != "0" && localtyvertical != "-Locality-")
                        {

                            appendtitle += localtyvertical + ", ";
                        }
                        else
                        {
                            appendtitle += "";
                        }
                    }
                    else
                    {
                        Search_Type = "blank";
                    }

                }


                if (appendtitle != null && appendtitle != "")
                {

                    sbMetaTags.Append("<title>" + appendtitle + "</title>");
                    sbMetaTags.Append(Environment.NewLine);

                    //sbMetaTags.Append("<meta name=\"keywords\" content = \" " + dtListing.Rows[0]["City_name"].ToString() + ',' + dtListing.Rows[0]["HomeTags"].ToString() + "\">");
                    //sbMetaTags.Append(Environment.NewLine);

                    sbMetaTags.Append("<meta name=\"keywords\" content = \" " + filters + "\">");
                    sbMetaTags.Append(Environment.NewLine);
                    //sbMetaTags.Append("<meta name=\"og:url\" content = \"https://m.oxyzenhomes.com/web/listingpage/" + cityid + "/yes\">");
                    //sbMetaTags.Append(Environment.NewLine);
                    //sbMetaTags.Append("<meta name=\"twitter:url\" content = \"https://m.oxyzenhomes.com/web/listingpage/" + cityid + "/yes\">");
                    //sbMetaTags.Append(Environment.NewLine);
                    //sbMetaTags.Append("<meta property=\"og:title\" content = \"" + dt.Rows[0]["Name"].ToString() + " - " + dt.Rows[0]["Developer_name"].ToString() + ", " + dt.Rows[0]["Locality_name"].ToString() + ", " + dt.Rows[0]["Region_name"].ToString() + ", " + dt.Rows[0]["City_name"].ToString() + ", " + subtype + ", " + dt.Rows[0]["Config_Tag"].ToString() + ". " + dt.Rows[0]["Value_Range"].ToString() + " - " + dt.Rows[0]["Price_Caption"].ToString() + "\">");
                    //sbMetaTags.Append(Environment.NewLine);
                    //sbMetaTags.Append("<meta name=\"twitter:title\" content = \"" + dt.Rows[0]["Name"].ToString() + " - " + dt.Rows[0]["Developer_name"].ToString() + ", " + dt.Rows[0]["Locality_name"].ToString() + ", " + dt.Rows[0]["Region_name"].ToString() + ", " + dt.Rows[0]["City_name"].ToString() + ", " + subtype + ", " + dt.Rows[0]["Config_Tag"].ToString() + ". " + dt.Rows[0]["Value_Range"].ToString() + " - " + dt.Rows[0]["Price_Caption"].ToString() + "\">");
                    //sbMetaTags.Append(Environment.NewLine);
                    //sbMetaTags.Append("<meta property=\"url\" content = \"http://admin.oxyzen-homes.com/SoftwareImages\">");
                    //sbMetaTags.Append(Environment.NewLine);
                    //sbMetaTags.Append("<meta itemprop=\"image\" content = \"" + dt.Rows[0]["ProjectImage"].ToString() + "\">");
                    //sbMetaTags.Append(Environment.NewLine);
                    //sbMetaTags.Append("<meta property=\"og:image\" content = \"https://s3.ap-south-1.amazonaws.com/oxyzenhomes" + dt.Rows[0]["ProjectImage"].ToString() + "\">");
                    //sbMetaTags.Append(Environment.NewLine);
                    //sbMetaTags.Append("<meta name=\"twitter:image:src\" content = \"" + dt.Rows[0]["ProjectImage"].ToString() + "\">");
                    //sbMetaTags.Append(Environment.NewLine);
                    //sbMetaTags.Append("<meta name=\"twitter:card\" content = \"Summary\">");
                    //sbMetaTags.Append(Environment.NewLine);
                    //sbMetaTags.Append("<meta property=\"og:image:width\" content = \"1200\">");
                    //sbMetaTags.Append(Environment.NewLine);
                    //sbMetaTags.Append("<meta property=\"og:image:height\" content = \"630\">");
                    //sbMetaTags.Append(Environment.NewLine);
                    //sbMetaTags.Append("<meta name=\"description\" content = \"" + dt.Rows[0]["Short_Desc"].ToString() + "\">");
                    //sbMetaTags.Append(Environment.NewLine);
                    //sbMetaTags.Append("<meta name=\"og:description\" content = \"" + dt.Rows[0]["Short_Desc"].ToString() + "\">");
                    //sbMetaTags.Append(Environment.NewLine);
                    //sbMetaTags.Append("<meta name=\"twitter:description\" content = \"" + dt.Rows[0]["Short_Desc"].ToString() + "\">");
                    //sbMetaTags.Append(Environment.NewLine);
                    //sbMetaTags.Append("<meta property=\"og:type\" content = \"Product\">");
                    //sbMetaTags.Append(Environment.NewLine);
                    //sbMetaTags.Append("<meta property=\"og:site_name\" content = \"oxyzenhomes\">");
                    //sbMetaTags.Append(Environment.NewLine);
                    //sbMetaTags.Append("<meta property=\"fb:app_id\" content = \"1221589527961578\">");
                    //sbMetaTags.Append(Environment.NewLine);
                }
                else
                {
                    var title = "Search Real Estate Properties in mumbai, India| India Real EstateProperty Site| Buy Sell Rent Properties Portal";
                    sbMetaTags.Append("<title>" + title + "</title>");
                    sbMetaTags.Append(Environment.NewLine);
                }
            }
            else if (pageUrl == "SingleSaleProperty")
            {
                var Propertyid = filt.Replace("PropertyID=", "");
                DataTable dtsale = con.GetRecordWithDataTable("exec propfolio.dbo.get_share_property @property_id='" + Propertyid + "'");
                if (dtsale.Rows.Count > 0)
                {
                    var title = dtsale.Rows[0]["PropertyTitle"].ToString();
                    //var description = dtsale.Rows[0]["locality_name"].ToString() + ", " + dtsale.Rows[0]["City_Name"].ToString() + ", " + dtsale.Rows[0]["Project_subtypeid"].ToString() + ", " + dtsale.Rows[0]["config_type_name"].ToString() + ", " + dtsale.Rows[0]["ProjectName"].ToString() + ", " + dtsale.Rows[0]["chs"].ToString() + ", Area " + dtsale.Rows[0]["SaleableLandArea"].ToString() + dtsale.Rows[0]["LandAreaUnit"].ToString() + " Land, " + dtsale.Rows[0]["SaleableArea"].ToString() + dtsale.Rows[0]["LandAreaUnit"].ToString() + " Saleable for Total " + dtsale.Rows[0]["Price"].ToString() + dtsale.Rows[0]["Currency"].ToString();
                    var description = dtsale.Rows[0]["config_type_name"].ToString() + dtsale.Rows[0]["locality_name"].ToString() + dtsale.Rows[0]["City_Name"].ToString() + "for Rs " + dtsale.Rows[0]["Price"].ToString() + ", available for Sale.";
                    sbMetaTags.Append("<title>" + title + "</title>");

                    sbMetaTags.Append("<meta name=\"og:url\" content = \"http://m.oxyzenhomes.com/Web/SingleSaleProperty?PropertyID=" + Propertyid + "\">");
                    sbMetaTags.Append(Environment.NewLine);
                    sbMetaTags.Append("<meta name=\"twitter:url\" content = \"http://m.oxyzenhomes.com/Web/SingleSaleProperty?PropertyID=" + Propertyid + "\">");
                    sbMetaTags.Append(Environment.NewLine);
                    sbMetaTags.Append("<meta property=\"og:title\" content = \"" + title + "\">");
                    sbMetaTags.Append(Environment.NewLine);
                    sbMetaTags.Append("<meta name=\"twitter:title\" content = \"" + title + "\">");
                    sbMetaTags.Append(Environment.NewLine);
                    sbMetaTags.Append("<meta property=\"url\" content = \"http://m.oxyzenhomes.com/Web/SingleSaleProperty?PropertyID=" + Propertyid + "\">");
                    sbMetaTags.Append(Environment.NewLine);
                    sbMetaTags.Append("<meta itemprop=\"image\" content = \"" + dtsale.Rows[0]["Images"].ToString() + "\">");
                    sbMetaTags.Append(Environment.NewLine);
                    sbMetaTags.Append("<meta property=\"og:image\" content = \"" + dtsale.Rows[0]["Images"].ToString() + "\">");
                    sbMetaTags.Append(Environment.NewLine);
                    sbMetaTags.Append("<meta name=\"twitter:image\" content = \"" + dtsale.Rows[0]["Images"].ToString() + "\">");
                    sbMetaTags.Append(Environment.NewLine);
                    sbMetaTags.Append("<meta name=\"twitter:card\" content = \"Summary\">");
                    sbMetaTags.Append(Environment.NewLine);
                    sbMetaTags.Append("<meta property=\"og:image:width\" content = \"1200\">");
                    sbMetaTags.Append(Environment.NewLine);
                    sbMetaTags.Append("<meta property=\"og:image:height\" content = \"630\">");
                    sbMetaTags.Append(Environment.NewLine);
                    sbMetaTags.Append("<meta name=\"description\" content = \"" + title + ", " + description + "\">");
                    sbMetaTags.Append(Environment.NewLine);
                    sbMetaTags.Append("<meta name=\"og:description\" content = \"" + title + ", " + description + "\">");
                    sbMetaTags.Append(Environment.NewLine);
                    sbMetaTags.Append("<meta name=\"twitter:description\" content = \"" + title + ", " + description + "\">");
                    sbMetaTags.Append(Environment.NewLine);
                    sbMetaTags.Append("<meta property=\"og:type\" content = \"Product\">");
                    sbMetaTags.Append(Environment.NewLine);
                    sbMetaTags.Append("<meta property=\"og:site_name\" content = \"oxyzenhomes\">");
                    sbMetaTags.Append(Environment.NewLine);
                    sbMetaTags.Append("<meta property=\"fb:app_id\" content = \"1221589527961578\">");
                    sbMetaTags.Append(Environment.NewLine);
                }
            }

            else
            {
                //DataTable dthome = con.GetRecordWithDataTable("exec GetSEO_DetailsforHome @city_id='328'");
                //if (dthome.Rows.Count > 0)
                //{
                //    for (int i = 0; i < dthome.Rows.Count; i++)
                //    {
                //        var title = "Search Real Estate Properties in India| India Real Estate Property Site|Buy Sell Rent Properties Portal";
                //        sbMetaTags.Append("<title>" + title + "</title>");
                //        sbMetaTags.Append(Environment.NewLine);

                //        sbMetaTags.Append("<meta name=\"keywords\" content = \" " + dthome.Rows[0]["City_name"].ToString() + ',' + dthome.Rows[0]["HomeTags"].ToString() + "\">");
                //        sbMetaTags.Append(Environment.NewLine);
                //    }
                //}
            }

            return sbMetaTags.ToString();
        }

        public string ShareSocialMetatags()
        {
            //--- StringBuilder object to store MetaTags information.
            StringBuilder sbMetaTags = new StringBuilder();         
          
                sbMetaTags.Append("<meta property=\"fb:app_id\" content = \"302184056577324\">");
                sbMetaTags.Append(Environment.NewLine);

                sbMetaTags.Append("<meta property=\"og:type\" content = \"website\">");
                sbMetaTags.Append(Environment.NewLine);

                sbMetaTags.Append("<meta property=\"og:url\" content = \"https://www.oxyzenhomes.com/SingleProperty/37/yes\">");
                sbMetaTags.Append(Environment.NewLine);

                sbMetaTags.Append("<meta property=\"og:title\" content = \"Sample Website\">");
                sbMetaTags.Append(Environment.NewLine);

                sbMetaTags.Append("<meta property=\"og:image\" content = \"http://admin.oxyzen-homes.com/SoftwareImages/12/37/Main%20Banner/Banner-Day.jpg\">");
                sbMetaTags.Append(Environment.NewLine);                             
               
            
            return sbMetaTags.ToString();

        }

        public FilterModel Retrivefilter()
        {
            var obj = getFilterModel(null, null);
            return obj;
        }

        public FilterModel getFilterModel(string[] type, string[] bhksplit)
        {
            var city_cookie = cookies.StringEncryptor.Decrypt(_cookies.GetCookies(OxyzenCity)) != null ? int.Parse(cookies.StringEncryptor.Decrypt(_cookies.GetCookies(OxyzenCity)).ToString()) : 328;
            var region_cookie = cookies.StringEncryptor.Decrypt(_cookies.GetCookies(OxyzenRegion)) != null ? int.Parse(cookies.StringEncryptor.Decrypt(_cookies.GetCookies(OxyzenRegion)).ToString()) : 0;
            var FilterModel = new FilterModel();
            DataTable dt;
            DataTable dts;
            DataTable dtbhk;
            DataTable dtminprice;
            DataTable dtmaxprice;
            DataTable dtminarea;
            DataTable dtmaxarea;
            DataTable dtSubscriptions;
            DataTable dtProject_Status;
            dt = con.GetRecordWithDataTable(" exec show_projecttype_websites");

            for (int i = 0; i < dt.Rows.Count; i++)
            {
                var project_type = new ProjectType()
                {
                    Project_Typeid = int.Parse(dt.Rows[i]["Project_Typeid"].ToString()),
                    Name = dt.Rows[i]["Name"].ToString()
                };

                dts = con.GetRecordWithDataTable(" exec show_projectsubtype_websites @Project_Typeid='" + dt.Rows[i]["Project_Typeid"].ToString() + "'");
                for (int j = 0; j < dts.Rows.Count; j++)
                {
                    var project_subtype = new Projectsubtype();
                    project_subtype.ischecked = false;
                    if (type != null)
                    {
                        if (type.Where(a => dts.Rows[j]["Project_subtypeid"].ToString().Equals(a)).FirstOrDefault() != null)
                        {
                            project_subtype.ischecked = true;
                        }
                    }

                    project_subtype.Project_subtypeid = int.Parse(dts.Rows[j]["Project_subtypeid"].ToString());
                    project_subtype.Sub_Type_Name = dts.Rows[j]["Sub_Type_Name"].ToString();

                    project_type.Myprojectsubtype.Add(project_subtype);
                };

                FilterModel.ProjectType.Add(project_type);
            }
            dtbhk = con.GetRecordWithDataTable(" exec show_configuration_website");
            for (int k = 0; k < dtbhk.Rows.Count; k++)
            {
                var Bhk_type = new Bhktype();
                Bhk_type.ischecked = false;
                if (bhksplit != null)
                {
                    if (bhksplit.Where(a => dtbhk.Rows[k]["HousingUnit_ConfigID"].ToString().Equals(a)).FirstOrDefault() != null)
                    {
                        Bhk_type.ischecked = true;
                    }
                }

                Bhk_type.HousingUnit_Config = dtbhk.Rows[k]["HousingUnit_ConfigID"].ToString();
                Bhk_type.Basic_Config_Name = dtbhk.Rows[k]["Basic_Config_Name"].ToString();

                FilterModel.Bhktype.Add(Bhk_type);
            };

            dtminprice = con.GetRecordWithDataTable(" exec show_minpricerange_website");
            for (int l = 0; l < dtminprice.Rows.Count; l++)
            {
                FilterModel.MinPriceList.Add(new SelectListItem() { Text = dtminprice.Rows[l]["Name"].ToString(), Value = dtminprice.Rows[l]["value"].ToString() });

                var min_price_vertical = new MinPrice()
                {
                    value = decimal.Parse(dtminprice.Rows[l]["value"].ToString()),
                    Name = dtminprice.Rows[l]["Name"].ToString()
                };
                FilterModel.MinPrice.Add(min_price_vertical);
            };

            dtmaxprice = con.GetRecordWithDataTable(" exec show_maxpricerange_website @value='0'");
            for (int m = 0; m < dtmaxprice.Rows.Count; m++)
            {
                FilterModel.MaxPriceList.Add(new SelectListItem() { Text = dtmaxprice.Rows[m]["Name"].ToString(), Value = dtmaxprice.Rows[m]["value"].ToString() });

                var max_price = new MaxPriceminbasis()
                {
                    value = decimal.Parse(dtmaxprice.Rows[m]["value"].ToString()),
                    Name = dtmaxprice.Rows[m]["Name"].ToString()
                };
                FilterModel.MaxPrice.Add(max_price);
            };

            dtminarea = con.GetRecordWithDataTable(" exec show_minarearange_website");
            for (int n = 0; n < dtminarea.Rows.Count; n++)
            {
                FilterModel.MinAreaList.Add(new SelectListItem() { Text = dtminarea.Rows[n]["Name"].ToString(), Value = dtminarea.Rows[n]["area"].ToString() });

                var Min_area = new Minarea()
                {
                    area = decimal.Parse(dtminarea.Rows[n]["area"].ToString()),
                    Name = dtminarea.Rows[n]["Name"].ToString()
                };
                FilterModel.Minarea.Add(Min_area);
            };
            dtmaxarea = con.GetRecordWithDataTable(" exec show_maxarearange_website @value='0'");
            for (int o = 0; o < dtmaxarea.Rows.Count; o++)
            {
                FilterModel.MaxAreaList.Add(new SelectListItem() { Text = dtmaxarea.Rows[o]["Name"].ToString(), Value = dtmaxarea.Rows[o]["area"].ToString() });

                var max_area = new MaxareaMinbase()
                {
                    area = decimal.Parse(dtmaxarea.Rows[o]["area"].ToString()),
                    Name = dtmaxarea.Rows[o]["Name"].ToString()
                };
                FilterModel.maxarea.Add(max_area);
            };
            dtSubscriptions = con.GetRecordWithDataTable(" exec show_Subscriptions_website");
            for (int p = 0; p < dtSubscriptions.Rows.Count; p++)
            {
                var web_Subscriptions = new Subscriptions()
                {
                    Lead_ThreadID = int.Parse(dtSubscriptions.Rows[p]["Lead_ThreadID"].ToString()),
                    subscription_type = dtSubscriptions.Rows[p]["subscription_type"].ToString()
                };
                FilterModel.Subscriptions.Add(web_Subscriptions);
            };

            dtProject_Status = con.GetRecordWithDataTable(" exec show_Project_Status_websites");
            for (int q = 0; q < dtProject_Status.Rows.Count; q++)
            {
                var project_status = new ProjectStatus()
                {
                    Project_Statusid = int.Parse(dtProject_Status.Rows[q]["Project_Statusid"].ToString()),
                    Status_Description = dtProject_Status.Rows[q]["Status_Description"].ToString()
                };
                FilterModel.ProjectStatus.Add(project_status);
            };
            DataTable dtlocalty;
            List<Localitylist> list = new List<Localitylist>();
            dtlocalty = con.GetRecordWithDataTable(" exec showlocality_oxyzenwebsitefilter '" + city_cookie + "','" + region_cookie + "'");
            for (int q = 0; q < dtlocalty.Rows.Count; q++)
            {
                FilterModel.Localityselect.Add(new SelectListItem() { Text = dtlocalty.Rows[q]["locality_name"].ToString(), Value = dtlocalty.Rows[q]["locality_name"].ToString() });

                var Localitylist = new Localitylist()
                {
                    locality_id = int.Parse(dtlocalty.Rows[q]["locality_id"].ToString()),
                    locality_name = dtlocalty.Rows[q]["locality_name"].ToString()
                };
                FilterModel.locality_list.Add(Localitylist);
            };

            return FilterModel;
        }

        public string RetriveUserType(string UserType, string UserTypeID,string appliid)
        {
            string name = "";
            DataTable dt;
            if (UserType == "Agency")
            {
                dt = con.GetRecordWithDataTable("select Agency_Name from Agencies where Agency_ID='" + UserTypeID + "'");
                if (dt.Rows.Count > 0)
                {
                    name = dt.Rows[0]["Agency_Name"].ToString();
                }
            }
            else if (UserType == "Developer")
            {
                dt = con.GetRecordWithDataTable("select Company_Name from Developers where Developer_Id= '" + UserTypeID + "'");
                if (dt.Rows.Count > 0)
                {
                    name = dt.Rows[0]["Company_Name"].ToString();
                }
            }
            else if (UserType == "Owner")
            {
                dt = con.GetRecordWithDataTable("select full_name from ode.dbo.Contact_Information where applicant_id='" + appliid + "'");
                if (dt.Rows.Count > 0)
                {
                    name = dt.Rows[0]["full_name"].ToString();
                }
            }
            return name;
        }
        public string GetCDN_Path()
        {
            string CDN_link = ConfigurationManager.AppSettings["CDNlink"].ToString();
            return CDN_link;
        }
    }
}