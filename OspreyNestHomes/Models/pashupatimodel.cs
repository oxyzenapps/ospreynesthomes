using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace OspreyNestHomes.Models
{
    public class MotherAthenaModels
    {
        public class loginInfo
        {
            public string name { get; set; }
            public string image { get; set; }
            public string DeviceID { get; set; }
            public string mobile_verified { get; set; }
            public string email_verified { get; set; }
            public string email { get; set; }
            public string mobile { get; set; }
            public string wishlistcount { get; set; }
            public string dob_verified { get; set; }
            public string Latitude { get; set; }
            public string Longitude { get; set; }
            public string Address { get; set; }
            public string FeedChannelID { get; set; }
            public string EducationalDetail { get; set; }
            public string StatusText { get; set; }
            public string GoogleApiKey { get; set; }
            public string ContactID { get; set; }
            public string gender { get; set; }
            public string CDN_ROOT_PATH { get; set; }
            public string ffmpegpath { get; set; }
            public string CityID { get; set; }
            public string AndroidDeviceTokens { get; set; }
            public string AppleDeviceTokens { get; set; }
            public string FeedChannelStatusText { get; set; }

        }

        public MotherAthenaModels()
        {
         
            _photogallery = new List<PhotoGallery>();
            _latestUpcomingEvents_single = new List<LatestModel>();
            _latestUpcomingEvents = new List<LatestModel>();
            _latestNews = new List<LatestModel>();
            //_files = new List<string>();
            _jobs = new List<Jobs>();
            _AllJobs = new List<AllJobs>();
            _ProductType = new List<ProductType>();
            _BlogList = new List<BlogList>();
        }
  
        public List<PhotoGallery> _photogallery { get; set; }
        public List<LatestModel> _latestUpcomingEvents_single { get; set; }
        public List<LatestModel> _latestUpcomingEvents { get; set; }
        public List<LatestModel> _latestNews { get; set; }
        public List<Jobs> _jobs { get; set; }
        public List<AllJobs> _AllJobs { get; set; }
        public List<ProductType> _ProductType { get; set; }
        public List<BlogList> _BlogList { get; set; }
    }

    public class BlogList
    {
        public string title { get; set; }
        public string descriptions { get; set; }
        public string blogdate { get; set; }
        public string blogday { get; set; }
        public string blogmonth { get; set; }
        public string blogyear { get; set; }
        public string imagepath { get; set; }
        public string Slug { get; set; }
    }
        public class ProductType
    {
        public string ProductTypeId { get; set; }
        public string ProductTypeName { get; set; }
        public string ProductUseId { get; set; }
        public string ProductUseName { get; set; }
    }

    public class Jobs
    {
        public string id { get; set; }
        public string designation { get; set; }
        public string from_date { get; set; }
        public string to_date { get; set; }
        public string description { get; set; }
        public string experience { get; set; }
        public string location { get; set; }
        public string Salary_rng { get; set; }
        public string No_vacancy { get; set; }
        public string department_name { get; set; }
        public string pageurl { get; set; }
    }

    public class AllJobs
    {
        public string id { get; set; }
        public string designation { get; set; }
        public string from_date { get; set; }
        public string to_date { get; set; }
        public string description { get; set; }
        public string experience { get; set; }
        public string location { get; set; }
        public string Salary_rng { get; set; }
        public string No_vacancy { get; set; }
        public string created_date { get; set; }
        public string department_name { get; set; }
        public string pageurl { get; set; }
    }
    public class PhotoGallery
    {
        public int id { get; set; }
        public string title_id { get; set; }
        public string title { get; set; }
        public string eventdate { get; set; }
        public string description { get; set; }
        public string images { get; set; }
    }
    public class LatestModel
    {
        public string id { get; set; }
        public string title { get; set; }
        public string imagepath { get; set; }
        public string description { get; set; }
        public string fulldescriptions { get; set; }
        public string posteddate { get; set; }
        public string Catageory { get; set; }
        public string Venue { get; set; }
        public string STALL_DETAILS { get; set; }
        public string month { get; set; }
        public string day { get; set; }
        public string year { get; set; }
        public string month1 { get; set; }
        public string day1 { get; set; }
        public string year1 { get; set; }
        public string month2 { get; set; }
        public string day2 { get; set; }
        public string year2 { get; set; }
        public string upcoming_status { get; set; }
        public string From_date { get; set; }
        public string To_Date { get; set; }
        public string pageurl { get; set; }
        public string DocumentCategory { get; set; }
        public string GoogleForm { get; set; }

    }
    public class Seo
    {
        public string title { get; set; }
        public string keywords { get; set; }
        public string description { get; set; }
        public string canonical { get; set; }
    }

    public class UI_ACTION_RESULT
    {
        internal object errors;

        public UI_ACTION_RESULT(bool isCheckSession = true)
        {
            result = new List<object>();
        }

        public string ErrMsg { get; set; }
        public List<object> result { get; set; }
        public int Length { get; set; }
        public bool success { get; set; }
        public string RoleType { get; set; }
        public string callBackData { get; set; }
        public ErrMsgType ErrMsgType { get; set; }
        public byte[] data { get; set; }
    }
    public enum ErrMsgType
    {
        success = 0,
        danger = 1,
        warning = 2,
        info = 3,
        primary = 4,
    }
}