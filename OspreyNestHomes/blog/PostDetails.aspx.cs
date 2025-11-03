using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Text;
using System.Web;
using System.Web.UI;
using System.Web.UI.HtmlControls;
using System.Web.UI.WebControls;

namespace Kanhwizz.blog
{
    public partial class PostDetails : System.Web.UI.Page
    {
        protected void Page_Load(object sender, EventArgs e)
        {
            string keyword = string.Empty;
            if (Request.QueryString["id"] != null)
            {
                //keyword = Request.QueryString["id"].ToString();
                DataTable dt = GetRecord("select slug from be_Posts with(nolock) where PostRowID='" + Request.QueryString["id"].ToString() + "'");


                if (dt.Rows.Count > 0)
                {
                    keyword = dt.Rows[0][0].ToString();
                }
            }
            else
            {
                Response.Redirect("/");
            }
            if (!IsPostBack)
            {

            }
            bindpost(keyword);
            HtmlGenericControl divheadersearch = (HtmlGenericControl)Page.Master.FindControl("header_search");
            divheadersearch.Visible = false;
            HtmlGenericControl mainsearch = (HtmlGenericControl)Page.Master.FindControl("main_search");
            mainsearch.Visible = false;
        }
        public void bindpost(string keyword)
        {
            
            DataSet ds = GetSetRecord("exec GetBlogPost_Detail @keyword=N'" + keyword.Replace("/", "") + "' ");
            if (ds.Tables[0].Rows.Count > 0)
            {
                posttitle.InnerHtml = ds.Tables[0].Rows[0]["Title"].ToString();
                postdata.InnerHtml = ds.Tables[0].Rows[0]["DateCreated"].ToString() + "&nbsp;&nbsp;&nbsp;" + ds.Tables[0].Rows[0]["Author"].ToString() + "&nbsp;&nbsp;&nbsp;";
                postcontent.InnerHtml = ds.Tables[0].Rows[0]["PostContent"].ToString();
                postcontent.Style.Add("display", "none");


                DataTable dt_websiteUrl = GetRecord("select dbo.GetwebsiteUrl() as websiteUrl");
                //--------sharemedia---------------
                if (dt_websiteUrl.Rows.Count > 0)
                {
                    sharemedia.InnerHtml = @"<li>
                                                     <a href='http://www.facebook.com/sharer.php?u=" + dt_websiteUrl.Rows[0]["websiteUrl"].ToString() + "/blog/" + keyword + @"' onclick = 'window.open('http://www.facebook.com/sharer.php?u=" + dt_websiteUrl.Rows[0]["websiteUrl"].ToString() + "/blog/" + keyword + @"' target = '_blank'><i class='fa fa-facebook' aria-hidden='true'></i></a>
                                                 </li>
                                                 <li><a href='https://twitter.com/intent/tweet?text=" + dt_websiteUrl.Rows[0]["websiteUrl"].ToString() + "/blog/" + keyword + @"' onclick = 'window.open('https://twitter.com/intent/tweet?text=" + dt_websiteUrl.Rows[0]["websiteUrl"].ToString() + "/blog/" + keyword + @"' target = '_blank' ><i class='fa fa-twitter' aria-hidden='true'></i></a></li>
                                                 <li><a href='https://www.addtoany.com/add_to/whatsapp?linkurl=" + dt_websiteUrl.Rows[0]["websiteUrl"].ToString() + "/blog/" + keyword + @"' onclick = 'window.open('https://www.addtoany.com/add_to/whatsapp?linkurl=" + dt_websiteUrl.Rows[0]["websiteUrl"].ToString() + "/blog/" + keyword + @"' target='_blank' ><i class='fa fa-whatsapp' aria-hidden='true'></i></a></li>
                                                 ";
                }
                //--------sharemedia---------------
            }

            if (ds.Tables[1].Rows.Count > 0) //all categories for post
            {
                postUnderlist.InnerHtml = "";
                postUnder.Visible = true;
                postUnderlist.Visible = true;
                StringBuilder sb = new StringBuilder();
                postUnder.InnerHtml = "Posted Under";
                for (int i = 0; i < ds.Tables[1].Rows.Count; i++)
                {
                    sb.Append("<a href='" + ds.Tables[1].Rows[i]["slug"].ToString() + "' rel=" + ds.Tables[1].Rows[i]["CategoryName"].ToString() + ">" + ds.Tables[1].Rows[i]["CategoryName"].ToString() + "</a> ");
                }
                postUnderlist.InnerHtml = sb.ToString();

            }

            if (ds.Tables[2].Rows.Count > 0) //#previousPostsdata
            {
                previousnavigation.InnerHtml = "";
                postnavigation.Visible = true;
                previousnavigation.InnerHtml = "<a href='"+ ds.Tables[2].Rows[0]["slug"].ToString()+ @"' rel='prev'>" + ds.Tables[2].Rows[0]["Title"].ToString() + " </a>";
            }
            if (ds.Tables[3].Rows.Count > 0) //#nextPostsdata
            {
                nextnavigation.InnerHtml = "";
                postnavigation.Visible = true;
                nextnavigation.InnerHtml = "<a href='" + ds.Tables[3].Rows[0]["slug"].ToString() + @"' rel='next'>" + ds.Tables[3].Rows[0]["Title"].ToString() + " </a>";
            }
            if (ds.Tables[4].Rows.Count > 0) //#tag
            {
                TaggedList.InnerHtml = "";
                StringBuilder sb = new StringBuilder();
                Tagged.Visible = true;
                TaggedList.Visible = true;
                for (int i = 0; i < ds.Tables[4].Rows.Count; i++)
                {
                    sb.Append("<a href='" + ds.Tables[4].Rows[i]["slug"].ToString() + "' rel='tag'>" + ds.Tables[4].Rows[i]["tag"].ToString() + "</a>");
                }
                TaggedList.InnerHtml = sb.ToString();
            }
        }
        public static DataTable GetRecord(string query)
        {
            SqlConnection connection = new SqlConnection(ConfigurationManager.ConnectionStrings["blog"].ConnectionString);
            SqlDataAdapter adapter = new SqlDataAdapter(query, connection);
            DataTable datatable = new DataTable();
            adapter.Fill(datatable);
            return datatable;
        }
        public static DataSet GetSetRecord(string query)
        {
            SqlConnection connection = new SqlConnection(ConfigurationManager.ConnectionStrings["blog"].ConnectionString);
            SqlDataAdapter adapter = new SqlDataAdapter(query, connection);
            DataSet dataset = new DataSet();
            adapter.Fill(dataset);
            return dataset;
        }
    }
}