using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace oxyzenapp.Framework
{
    public class Leads
    {
        // Root myDeserializedClass = JsonConvert.DeserializeObject<Root>(myJsonResponse);


        // Root myDeserializedClass = JsonConvert.DeserializeObject<Root>(myJsonResponse);
        public class CallToAction
        {
            public string type { get; set; }
            public Value value { get; set; }
        }

        public class LinkData
        {
            public string link { get; set; }
            public string message { get; set; }
            public string name { get; set; }
            public string attachment_style { get; set; }
            public string description { get; set; }
            public string image_hash { get; set; }
            public CallToAction call_to_action { get; set; }
        }

        public class ObjectStorySpec
        {
            public string page_id { get; set; }
            public LinkData link_data { get; set; }
        }

        public class DataLeadForm
        {
            public ObjectStorySpec object_story_spec { get; set; }
            public string id { get; set; }
            public string form_id { get; set; }
        }

        public class Value
        {
            public string lead_gen_form_id { get; set; }
        }


        public class DataobjectAccount
        {
            public List<Datum> data { get; set; }
            public Paging paging { get; set; }
        }

        public class DataobjectLeadID
        {
            public string ad_name { get; set; }
            public string ad_id { get; set; }
            public string id { get; set; }
        }
        public class DataobjectAdSpend
        {
            public List<Datum> data { get; set; }
            public Paging paging { get; set; }
        }

        // Root myDeserializedClass = JsonConvert.DeserializeObject<Root>(myJsonResponse);
        public class Cursors
        {
            public string before { get; set; }
            public string after { get; set; }
        }

        public class Datum
        {
            public string account_id { get; set; }
            public string account_name { get; set; }
            public string ad_id { get; set; }
            public string ad_name { get; set; }
            public string campaign_id { get; set; }
            public string campaign_name { get; set; }
            public string adset_id { get; set; }
            public string adset_name { get; set; }
            public string date_start { get; set; }
            public string date_stop { get; set; }
            public string impressions { get; set; }
            public string spend { get; set; }
            public string clicks { get; set; }
            public string reach { get; set; }
            public string cpc { get; set; }
            public string cpm { get; set; }
            public string cpp { get; set; }
            public string ctr { get; set; }
            public string id { get; set; }
            public string objective { get; set; }
            public string frequency { get; set; }

        }

        public class Paging
        {
            public Cursors cursors { get; set; }
        }



        public class Dataobject
        {
            public Dataobject()
            {
                list = new List<LeadRecord>();
                Data = new List<LeadRecord>();
            }

            public List<LeadRecord> list { get; set; }
            public List<LeadRecord> Data { get; set; }
            public FbLeadRecordPaging paging { get; set; }
        }
        public class FbLeadRecordPaging
        {
            public string next { get; set; }
        }
        // Root myDeserializedClass = JsonConvert.DeserializeObject<Root>(myJsonResponse);
        public class AdditionalParameter
        {
            public string ky { get; set; }
            public string vl { get; set; }
        }

        public class Data
        {
            public int total { get; set; }
            public object max_score { get; set; }
            public List<Hit> hits { get; set; }
        }

        public class Hit
        {
            public string _index { get; set; }
            public string _type { get; set; }
            public string user_id { get; set; }
            public double _score { get; set; }
            public Source _source { get; set; }
        }

        public class LogDetail
        {
            public string _rst { get; set; }
            public string _ds { get; set; }
            public string _did { get; set; }
            public List<ReceivedBy> received_by { get; set; }
            public List<object> transfered_to { get; set; }
            public string status { get; set; }
            public int start_time { get; set; }
            public int end_time { get; set; }
            public string duration { get; set; }
            public string action { get; set; }
        }

        public class ReceivedBy
        {
            public string user_id { get; set; }
            public string name { get; set; }
            public object email { get; set; }
            public string extension { get; set; }
            public string contact_number_raw { get; set; }
            public string contact_number { get; set; }
        }

        public class RootJson
        {
            public string status { get; set; }
            public int code { get; set; }
            public Data data { get; set; }
        }

        public class Source
        {
            public string allcaller_id { get; set; }
            public string source { get; set; }
            public string company_id { get; set; }
            public string caller_number_raw { get; set; }
            public string _cm { get; set; }
            public string caller_number { get; set; }
            public string country { get; set; }
            public string state { get; set; }
            public int synced_time { get; set; }
            public int start_time { get; set; }
            public long _ms { get; set; }
            public int seconds { get; set; }
            public int end_time { get; set; }
            public string duration { get; set; }
            public double _drm { get; set; }
            public int type { get; set; }
            public int @event { get; set; }
            public string filename { get; set; }
            public string fileurl { get; set; }
            public string _ns { get; set; }
            public int status { get; set; }
            public string department_name { get; set; }
            public string department_id { get; set; }
            public List<AdditionalParameter> additional_parameters { get; set; }
            public List<object> comments { get; set; }
            public List<LogDetail> log_details { get; set; }
            public int _an { get; set; }
            public List<U> _us { get; set; }
            public List<object> _tc { get; set; }
            public string _ri { get; set; }
            public string _ji { get; set; }
            public string _ivid { get; set; }
            public string _cri { get; set; }
        }

        public class U
        {
            public string ky { get; set; }
            public string vl { get; set; }
        }


        public class LeadMyOperator
        {
            public LeadMyOperator()
            {
                data = new List<field_datalist>();
            }
            public List<field_datalist> data { get; set; }
            public class field_datalist
            {

                public string name { get; set; }
                public object values { get; set; }

            }
        }
        public class housing_datalist
        {
            public int lead_date { get; set; }
            public string apartment_names { get; set; }
            public string country_code { get; set; }
            public string service_type { get; set; }
            public string category_type { get; set; }
            public string locality_name { get; set; }
            public string city_name { get; set; }
            public string lead_name { get; set; }
            public string lead_email { get; set; }
            public string lead_phone { get; set; }
            public int? flat_id { get; set; }
            public string project_name { get; set; }
            public string project_id { get; set; }
            public List<string> property_field { get; set; }
            public string max_area { get; set; }
            public string min_area { get; set; }
            public int? min_price { get; set; }
            public int? max_price { get; set; }

            public string id { get; set; }
            public string created_time { get; set; }

        }
        //public class HousingLeadRecord
        //{
        //    public HousingLeadRecord()
        //    {
        //        data = new List<housing_datalist>();
        //    }
        //    public List<housing_datalist> data { get; set; }

        //    public class housing_datalist
        //    {
        //        public int lead_date { get; set; }
        //        public string apartment_names { get; set; }
        //        public string country_code { get; set; }
        //        public string service_type { get; set; }
        //        public string category_type { get; set; }
        //        public string locality_name { get; set; }
        //        public string city_name { get; set; }
        //        public string lead_name { get; set; }
        //        public string lead_email { get; set; }
        //        public string lead_phone { get; set; }
        //        public int? flat_id { get; set; }
        //        public string project_name { get; set; }
        //        public string project_id { get; set; }
        //        public List<string> property_field { get; set; }
        //        public string max_area { get; set; }
        //        public string min_area { get; set; }
        //        public int? min_price { get; set; }
        //        public int? max_price { get; set; }

        //        public string id { get; set; }
        //        public string created_time { get; set; }

        //    }
        //}
        public class LeadRecord
        {
            public LeadRecord()
            {
                field_data = new List<field_datalist>();
            }
            public int lead_date { get; set; }
            public string apartment_names { get; set; }
            public string country_code { get; set; }
            public string service_type { get; set; }
            public string category_type { get; set; }
            public string locality_name { get; set; }
            public string city_name { get; set; }
            public string lead_name { get; set; }
            public string lead_email { get; set; }
            public string lead_phone { get; set; }
            public int? flat_id { get; set; }
            public string project_name { get; set; }
            public string project_id { get; set; }
            public List<string> property_field { get; set; }
            public string max_area { get; set; }
            public string min_area { get; set; }
            public int? min_price { get; set; }
            public int? max_price { get; set; }

            public string id { get; set; }
            public string created_time { get; set; }

            public List<field_datalist> field_data { get; set; }
            public class field_datalist
            {

                public string name { get; set; }
                public object values { get; set; }

            }
        }
        public class Metadata
        {
            public string Total { get; set; }
            public string PageSize { get; set; }
            public string FirstPageUri { get; set; }
            public string PrevPageUri { get; set; }
            public string NextPageUri { get; set; }
        }

        public class Call
        {
            public string Sid { get; set; }
            public string ParentCallSid { get; set; }
            public string DateCreated { get; set; }
            public string DateUpdated { get; set; }
            public string AccountSid { get; set; }
            public string To { get; set; }
            public string From { get; set; }
            public string PhoneNumber { get; set; }
            public string PhoneNumberSid { get; set; }
            public string Status { get; set; }
            public string StartTime { get; set; }
            public string EndTime { get; set; }
            public string Duration { get; set; }
            public string Price { get; set; }
            public string Direction { get; set; }
            public string AnsweredBy { get; set; }
            public string ForwardedFrom { get; set; }
            public string CallerName { get; set; }
            public string Uri { get; set; }
            public string CustomField { get; set; }
            public string RecordingUrl { get; set; }
        }

        public class ExotelModel
        {
            public Metadata Metadata { get; set; }
            public List<Call> Calls { get; set; }
        }
    }
}