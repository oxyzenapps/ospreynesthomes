using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;
using System.Configuration;
using System.Web.Services;
using System.Text;

namespace Kanhwizz.blog
{
    public partial class postmaster : System.Web.UI.MasterPage
    {
        protected void Page_Load(object sender, EventArgs e)
        {
            if (!IsPostBack)
            {
                DataTable dt = GetRecord("select dbo.GetWebsiteUrl()");
                if (dt.Rows.Count > 0)
                {
                    imagesearch.ImageUrl= imagesearch1.ImageUrl = dt.Rows[0][0].ToString() + "/images/search-interface-symbol.png";
                }
            }
            bindArchives();
            recentposts();
            //bindTopMenu();

            string url = "";
            //string url = HttpContext.Current.Request.Url.AbsoluteUri;
            string href = "";
            //if (url.Contains("default.aspx") == true)
            //{
            //    //href = "blog/default.aspx";
            //    href = "blog";

            //}
            //else
            //{
            //    href ="blog/"+ url.Substring(url.LastIndexOf("?id=") + 4);


            //}

            if (Request.QueryString["id"] != null)
            {
                DataTable dt1 = GetRecord("select slug from be_Posts with(nolock) where PostRowID='" + Request.QueryString["id"].ToString() + "'");


                if (dt1.Rows.Count > 0)
                {
                    url = dt1.Rows[0][0].ToString();
                    href = "blog/" + url;
                }
            }
            else
            {
                href = "blog";
            }
            bindTopMenu();
            //SEOTag_for_Post(url.Substring(url.LastIndexOf("?id=") + 4));
            SEOTag_for_Post(url);

        }

        public void SEOTag_for_Post(string keyword)
        {
            string Keywords = "", Description="", canonical="", Title="";
            DataTable dt = GetRecord("exec SEOTag_for_Post @keyword='" + keyword.Replace("/", "") + "' ");
            if (dt.Rows.Count > 0)
            {
                Keywords = dt.Rows[0]["Keywords"].ToString();
                Title = dt.Rows[0]["Title"].ToString();
                Description = dt.Rows[0]["Description"].ToString();
                canonical = dt.Rows[0]["canonical"].ToString();

                //Literal litMeta = (Literal)Master.FindControl("litMeta");
                

            string websiteurl = "";
                DataSet ds = GetSetRecord("exec GetBlogPost_Detail @keyword='" + keyword.Replace("/", "") + "' ");
                string keyword1 = keyword.Replace("/", "");
                if (ds.Tables[0].Rows.Count > 0)
                {
                DataTable dt_website = GetRecord("select dbo.GetWebsiteUrl()");
                if (dt_website.Rows.Count > 0)
                {
                    websiteurl = dt_website.Rows[0][0].ToString()+"/";
                }
                //Literal1.Text = "<script type =\"application/ld+json\"> { \"@context\": \"https://schema.org\", \"@type\": \"BlogPosting\", \"mainEntityOfPage\": { \"@type\": \"WebPage\", \"@id\": \""+websiteurl+"" + keyword1 + "\" }, \"headline\": \"" + ds.Tables[0].Rows[0]["Title"].ToString() + "\", \"image\": \"" + ds.Tables[0].Rows[0]["ImagePath"].ToString() + "\", \"author\": { \"@type\": \"Organization\", \"name\": \"Kanwhizz\", \"url\": \"" + websiteurl + " }, \"publisher\": { \"@type\": \"Organization\", \"name\": \"Kanhwizz\", \"logo\": { \"@type\": \"ImageObject\", \"url\": \"" + websiteurl + "/images/logo.png\" } }, \"datePublished\": \"" + Convert.ToDateTime(ds.Tables[0].Rows[0]["DateCreated"].ToString()).ToString("dd MMM yyyy") + "\", \"dateModified\": \"" + Convert.ToDateTime(ds.Tables[0].Rows[0]["DateCreated"].ToString()).ToString("dd MMM yyyy") + "\" } </script>";


                }
                
            }
            Literal2.Text = @"
            <title>" + Title + @"</title>
            <meta name='keywords' content='" + Keywords + @"' />
                <meta name='description' content='" + Description + @"' />

            <link rel='canonical' href='" + canonical + @"'>
                <meta property='og:title' content='" + Title + @"' />
                <meta property='og:description' content='" + Description + @"' />
                <meta property='og:url' content='" + canonical + @"' />";
        }

        public void bindTopMenu()
        {
            StringBuilder sb = new StringBuilder();
            DataTable dt = GetRecord("exec Bind_BlogCategories");
            sb.Append(@"<ul class='nav navbar-nav'>");
            sb.Append(@"<li class='active'><a href='/blog'>Home</a></li>");
            if (dt.Rows.Count > 0)
            {
                if (dt.Select("parentid='0'").Length > 0)
                {
                    DataTable dtparent = dt.Select("parentid='0'").CopyToDataTable();
                    
                    for (int i = 0; i < dtparent.Rows.Count; i++)
                    {
                        if (dt.Select("parentid='" + dtparent.Rows[i]["CategoryID"].ToString() + "'").Count() > 0)
                        {
                            DataTable dtcategory = dt.Select("parentid='" + dtparent.Rows[i]["CategoryID"].ToString() + "'").CopyToDataTable();
                            sb.Append(@"<li>
                                        <a href='" + dtparent.Rows[i]["Slug"].ToString() + @"'>" + dtparent.Rows[i]["CategoryName"].ToString() + @" <i class='fa fa-angle-down' aria-hidden='true'></i></a>
                                        <ul class='blog-header-sub-menu'>");
                            for (int j = 0; j < dtcategory.Rows.Count; j++)
                            {
                                sb.Append(@"<li><a href='" + dtcategory.Rows[j]["Slug"].ToString() + @"'>" + dtcategory.Rows[j]["CategoryName"].ToString() + "</a> </li>");
                            }
                            sb.Append(@" </ul></li>");
                        }
                        else
                        {
                            sb.Append(@" <li>
                                        <a href='" + dtparent.Rows[i]["Slug"].ToString() + @"'>" + dtparent.Rows[i]["CategoryName"].ToString() + @"</a>
                                    </li>");
                        }
                    }
                    
                }
            }
            sb.Append(@"</ul>");
            Literal_menu.Text = sb.ToString();
        }

        protected void btnsearch2_Click(object sender, EventArgs e)
        {
            if (!string.IsNullOrEmpty(txt_search_1.Text))
            {
                Response.Redirect("~/blog/?s=" + txt_search_1.Text);
            }
        }

        public void bindArchives()
        {
            DataTable dt = GetRecord(@";with cte as (
select distinct format(cast(DateCreated as date), 'MMMM yyyy') dates
, format(cast(DateCreated as date), 'yyyy/MM') link,(select dbo.GetadminpanelUrl()) as adminpanelUrl, (select dbo.GetwebsiteUrl()) as websiteUrl from be_Posts with(nolock)
 where IsDeleted = 0
) select* from  cte order by cast(dates + ' 01' as date) desc");
            DataListArchives.DataSource = dt;
            DataListArchives.DataBind();
        }

//        public void bindArchives()
//        {
//            DataTable dt = GetRecord(@";with cte as (
//select distinct format(cast(DateCreated as date), 'MMMM yyyy') dates
//, format(cast(DateCreated as date), 'yyyy/MM') link from be_Posts with(nolock)
// where IsDeleted = 0
//) select* from  cte order by cast(dates + ' 01' as date) desc");
//            DataListArchives.DataSource = dt;
//            DataListArchives.DataBind();
//        }
        public void recentposts()
        {
            DataTable dt = GetRecord("select top 5 Title,slug,(select dbo.GetadminpanelUrl()) as adminpanelUrl, (select dbo.GetwebsiteUrl()) as websiteUrl from be_Posts with(nolock) where  IsDeleted=0  and IsPublished=1 order by DateCreated desc");
            datalistRecentPost.DataSource = dt;
            datalistRecentPost.DataBind();
        }
        protected void btnsearchdesk_Click(object sender, EventArgs e)
        {
            if (!string.IsNullOrEmpty(txtsearchdesk.Text))
            {
                Response.Redirect("~/blog/?s=" + txtsearchdesk.Text);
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