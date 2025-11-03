using Newtonsoft.Json;
using OspreyNestHomes.Models;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace OspreyNestHomes.Controllers
{
    public class BlogController : Controller
    {
       // GET: Blog
        [Route("blog")]
        public ActionResult blogpost()
        {
            

            string page = "1";
            string type = "";
            string searchkeyword = "";
            Blog _model = new Blog();


            DataTable dt_slider = BusinessLogic.GetRecordBlog("exec BindSlider");
            string json_slider = JsonConvert.SerializeObject(dt_slider);
            List<sliderlist> sliderlist = new List<sliderlist>();
            sliderlist = JsonConvert.DeserializeObject<List<sliderlist>>(json_slider);
            _model._sliderlist = sliderlist;

            DataTable dt_monthwise = BusinessLogic.GetRecordBlog("exec BindMonthWisePost");
            string json_monthwise = JsonConvert.SerializeObject(dt_monthwise);
            List<monthwiselist> _monthwiselist = new List<monthwiselist>();
            _monthwiselist = JsonConvert.DeserializeObject<List<monthwiselist>>(json_monthwise);
            _model._monthwiselist = _monthwiselist;

            DataTable dt = BusinessLogic.GetRecordBlog("exec sp_getposts " + page + ",'" + type + "','" + searchkeyword + "'");
            string json = JsonConvert.SerializeObject(dt);
            List<postslist> postslist = new List<postslist>();
            postslist = JsonConvert.DeserializeObject<List<postslist>>(json);
            _model._postslist = postslist;


            return View(_model);
        }
        [Route("blog/{pageurl}")]
        public ActionResult blogpostdetails(string pageurl)
        {
            Blog _model = new Blog();
            DataTable dt_monthwise = BusinessLogic.GetRecordBlog("exec BindMonthWisePost");
            string json_monthwise = JsonConvert.SerializeObject(dt_monthwise);
            List<monthwiselist> _monthwiselist = new List<monthwiselist>();
            _monthwiselist = JsonConvert.DeserializeObject<List<monthwiselist>>(json_monthwise);
            _model._monthwiselist = _monthwiselist;

            DataTable dt_slider = BusinessLogic.GetRecordBlog("exec BindSlider");
            string json_slider = JsonConvert.SerializeObject(dt_slider);
            List<sliderlist> sliderlist = new List<sliderlist>();
            sliderlist = JsonConvert.DeserializeObject<List<sliderlist>>(json_slider);
            _model._sliderlist = sliderlist;


            DataSet dt_BlogPost = BusinessLogic.GetSetRecordBlog("exec GetBlogPost_Detail @keyword=N'" + pageurl.Replace("/", "") + "'");


            

            List<BlogPostDetail> _BlogPostDetail = new List<BlogPostDetail>();

            List<BlogPostList> _BlogPostList = new List<BlogPostList>();
            string json_BlogPost = JsonConvert.SerializeObject(dt_BlogPost.Tables[0]);
            _BlogPostList = JsonConvert.DeserializeObject<List<BlogPostList>>(json_BlogPost);


            List<BlogPostCategory> _BlogPostCategory = new List<BlogPostCategory>();
            string json_BlogPostCategory = JsonConvert.SerializeObject(dt_BlogPost.Tables[1]);
            _BlogPostCategory = JsonConvert.DeserializeObject<List<BlogPostCategory>>(json_BlogPostCategory);


            List<BlogPreviousPost> _BlogPreviousPost = new List<BlogPreviousPost>();
            string json_BlogPreviousPost = JsonConvert.SerializeObject(dt_BlogPost.Tables[2]);
            _BlogPreviousPost = JsonConvert.DeserializeObject<List<BlogPreviousPost>>(json_BlogPreviousPost);

            List<BlogNextPost> _BlogNextPost = new List<BlogNextPost>();
            string json_BlogNextPost = JsonConvert.SerializeObject(dt_BlogPost.Tables[3]);
            _BlogNextPost = JsonConvert.DeserializeObject<List<BlogNextPost>>(json_BlogNextPost);

            List<BlogPostTag> _BlogPostTag = new List<BlogPostTag>();
            string json_BlogPostTag = JsonConvert.SerializeObject(dt_BlogPost.Tables[4]);
            _BlogPostTag = JsonConvert.DeserializeObject<List<BlogPostTag>>(json_BlogPostTag);


            _BlogPostDetail.Add(new BlogPostDetail()
            {
                _BlogNextPost = _BlogNextPost,
                _BlogPostCategory = _BlogPostCategory,
                _BlogPostList = _BlogPostList,
                _BlogPostTag = _BlogPostTag,
                _BlogPreviousPost = _BlogPreviousPost
            });

            _model._BlogPostDetail = _BlogPostDetail;
            


            //DataSet ds = GetSetRecord("exec GetBlogPost_Detail @keyword=N'" + keyword.Replace("/", "") + "' ");
            return View(_model);
        }
    }
}