using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Web;
using System.Web.Services;
using System.Web.UI;
using System.Web.UI.HtmlControls;
using System.Web.UI.WebControls;

namespace Kanhwizz.blog
{
    public partial class _default : System.Web.UI.Page
    {
        private string action = string.Empty;
        private string keyword = string.Empty;
        protected void Page_Load(object sender, EventArgs e)
        {
            string url = Request.RawUrl;
            if (Request.QueryString["category"] != null)
            {
                action = "category";
                keyword = Request.QueryString["category"].ToString();
                keyword = HttpUtility.UrlDecode(keyword);
            }
            else if (Request.QueryString["archives"] != null)
            {
                action = "archives";
                keyword = Request.QueryString["archives"].ToString();
                keyword = keyword.ToLower().Replace("/blog", "");
                keyword = HttpUtility.UrlDecode(keyword);
            }
            else if (url.Contains("/?s="))
            {
                action = "search";
                string decodeurl = HttpUtility.UrlDecode(url);
                keyword = decodeurl.Split('=')[1];
            }
            if (!IsPostBack)
            {
                ViewState["action"] = action;
                ViewState["keyword"] = keyword;
                bindPosts(1, ViewState["action"].ToString(), ViewState["keyword"].ToString());
            }
            bindSlider();
            
        }
        
        
        public void bindPosts(int page = 1, string type = "", string searchkeyword = "")
        {
            DataTable dt = GetRecord("exec sp_getposts " + page + ",'" + type + "','" + searchkeyword + "'");
            DataListPosts.DataSource = dt;
            DataListPosts.DataBind();
            if (dt.Rows.Count > 0)
            {
                int recordCount = Convert.ToInt32(dt.Rows[0]["totalpages"].ToString());
                this.PopulatePager(recordCount, page);
            }
        }
        public void bindSlider()
        {
            DataTable dt = GetRecord("select top 5 title,(select dbo.GetadminpanelUrl())+Image as Image,Slug,(select dbo.GetwebsiteUrl()) as websiteUrl from be_Posts with(nolock) where IsDeleted=0 and (Image!='' or Image is not null)");
            RepeaterSlider.DataSource = dt;
            RepeaterSlider.DataBind();
        }

        
        protected void RepeaterSlider_ItemDataBound(object sender, RepeaterItemEventArgs e)
        {
            if (e.Item.ItemType == ListItemType.Item || e.Item.ItemType == ListItemType.AlternatingItem)
            {
                int index = e.Item.ItemIndex;
                if (index == 0)
                {
                    HtmlGenericControl itemDiv = (HtmlGenericControl)e.Item.FindControl("divslider");
                    itemDiv.Attributes.Add("class", "item active");
                }
            }
        }
        private void PopulatePager(int totalPages, int currentPage)
        {
            List<ListItem> pages = new List<ListItem>();
            int startIndex, endIndex;
            int pagerSpan = 5;
            //Calculate the Start and End Index of pages to be displayed.
            // double dblPageCount = (double)((decimal)recordCount / Convert.ToDecimal(PageSize));
            //  int pageCount = (int)Math.Ceiling(dblPageCount);
            int pageCount = totalPages;
            startIndex = currentPage > 1 && currentPage + pagerSpan - 1 < pagerSpan ? currentPage : 1;
            endIndex = pageCount > pagerSpan ? pagerSpan : pageCount;
            if (currentPage > pagerSpan % 2)
            {
                if (currentPage == 2)
                {
                    endIndex = 5;
                }
                else
                {
                    endIndex = currentPage + 2;
                }
            }
            else
            {
                endIndex = (pagerSpan - currentPage) + 1;
            }

            if (endIndex - (pagerSpan - 1) > startIndex)
            {
                startIndex = endIndex - (pagerSpan - 1);
            }

            if (endIndex > pageCount)
            {
                endIndex = pageCount;
                startIndex = ((endIndex - pagerSpan) + 1) > 0 ? (endIndex - pagerSpan) + 1 : 1;
            }

            //Add the First Page Button.
            if (currentPage > 1)
            {
                pages.Add(new ListItem("First", "1"));
            }

            //Add the Previous Button.
            if (currentPage > 1)
            {
                pages.Add(new ListItem("<<", (currentPage - 1).ToString()));
            }

            for (int i = startIndex; i <= endIndex; i++)
            {
                pages.Add(new ListItem(i.ToString(), i.ToString(), i != currentPage));
            }

            //Add the Next Button.
            if (currentPage < pageCount)
            {
                pages.Add(new ListItem(">>", (currentPage + 1).ToString()));
            }

            //Add the Last Button.
            if (currentPage != pageCount)
            {
                pages.Add(new ListItem("Last", pageCount.ToString()));
            }
            rptPager.DataSource = pages;
            rptPager.DataBind();
        }
        protected void Page_Changed(object sender, EventArgs e)
        {
            int pageIndex = int.Parse((sender as LinkButton).CommandArgument);
            this.bindPosts(pageIndex, ViewState["action"].ToString(), ViewState["keyword"].ToString());
        }
        public static DataTable GetRecord(string query)
        {
            SqlConnection connection = new SqlConnection(ConfigurationManager.ConnectionStrings["blog"].ConnectionString);
            SqlDataAdapter adapter = new SqlDataAdapter(query, connection);
            DataTable datatable = new DataTable();
            adapter.Fill(datatable);
            return datatable;
        }

        [WebMethod]
        public static string BindMenu()
        {
            string str = "";
            return str;

        }

    }
}