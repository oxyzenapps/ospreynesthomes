<%@ WebHandler Language="C#" Class="FileUploadHandler" %>

using System;
using System.Web;

public class FileUploadHandler : IHttpHandler {
    
     string file_name = "";
        string myfile = "";
        string tempfile = "";
        public void ProcessRequest(HttpContext context)
        {

            if (context.Request.Files.Count > 0)
            {

                string guis = Guid.NewGuid().ToString().Substring(0, 4);
                HttpFileCollection files = context.Request.Files;
                string foldername = System.Convert.ToString(context.Request.QueryString["type"]);
                //string schoolid = context.Session["school_id"].ToString();
                string fname = "";

                //     for(int i = 0; i < files.Count; i++)
                //{
                //    HttpPostedFile file = files[i];
                //    fname = context.Server.MapPath("uploads/" + guis + schoolid + file.FileName.Replace(" ",""));
                //    str = file.FileName;
                //    file.SaveAs(fname);
                //}
                //context.Response.ContentType = "text/plain";
                //context.Response.Write("uploads/" + guis + schoolid + str.Replace(" ","") );





                for (int i = 0; i < files.Count; i++)
                {
                    HttpPostedFile file = files[i];

                    fname = context.Server.MapPath("/images/" + foldername + "/" + guis + file.FileName.Replace(" ", ""));
                    myfile = fname;
                    file.SaveAs(fname);
                    file_name = file.FileName.Replace(" ", "");
                    context.Response.ContentType = "text/plain";
                    tempfile = tempfile + "," + "/images/" + foldername + "/" + guis + file_name;
                }
                context.Response.ContentType = "text/plain";
                context.Response.Write(myfile);
                //context.Response.Write(tempfile.Substring(1));
            }
            else
            {
                context.Response.ContentType = "text/plain";
                context.Response.Write("Select A File");
            }
        }

        public bool IsReusable
        {
            get
            {
                return false;
            }
        }

}