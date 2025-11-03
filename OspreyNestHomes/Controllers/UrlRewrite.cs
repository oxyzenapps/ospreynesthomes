using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Text.RegularExpressions;
using System.Web;
using System.Configuration;
namespace OspreyNestHomes.Controllers
{
    public class UrlRewrite : IHttpModule
    { 
        public void Dispose()
        {
            
        }

        public void Init(HttpApplication context)
        {
            context.BeginRequest += ContextBeginRequest;
        }
        private static void ContextBeginRequest(object sender, EventArgs e)
        {
            var context = ((HttpApplication)sender).Context;
            var path = context.Request.Path.ToUpperInvariant();
            path = path.Replace(".ASPX.CS", string.Empty);
            if (path.ToLowerInvariant().Contains("/blog/category/"))
            {
                string[] splitstring = path.Replace("?", "").Split('/');
                string result = splitstring[3];
                context.RewritePath("~/blog/default.aspx?category=" + result, false);
            }
            else if (ArchivesExpression(path.Replace("?", "").ToLowerInvariant()))
            {
                string result = path.Replace("?", "");
                context.RewritePath("~/blog/default.aspx?archives=" + result, false);
            }
            else if (path.ToLowerInvariant().Contains("/blog/?s="))
            {
                context.RewritePath("~/blog/default.aspx?s=" + path.Replace("?", ""), false);
            }
            else if (path.ToLowerInvariant().Contains("/blog/"))
            {
                SqlConnection connection = new SqlConnection(ConfigurationManager.ConnectionStrings["blog"].ConnectionString);
                SqlDataAdapter sda = new SqlDataAdapter("select PostRowID from be_Posts with(nolock) where slug=N'" + path.Replace("BLOG", "").Replace("/", "") + "'", connection);
                DataTable dt = new DataTable();
                sda.Fill(dt);
                if (dt.Rows.Count > 0)
                {
                    context.RewritePath("~/blog/postdetails.aspx?id=" + dt.Rows[0][0].ToString(), false);
                }
            }
            else if (path.ToLowerInvariant().Contains("/blog"))
            {
                context.RewritePath("~/blog/default.aspx", false);
            }
        }
        private static bool ArchivesExpression(String strNumber)
        {
            Regex ownpattern = new Regex("/[0-9]{4}/[0-9]{2}");
            return ownpattern.IsMatch(strNumber);
        }
        private static bool PostDetailsExpression(String strNumber)
        {
            Regex ownpattern = new Regex("/[0-9]{4}/[0-9]{2}");
            return ownpattern.IsMatch(strNumber);
        }
    }
}