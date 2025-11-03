using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Web;
using OxyzenHomes.Models;

namespace OxyzenHomes.Framework
{
    public class SearchFilter
    {
        ConnnectionMaster con = new ConnnectionMaster();
        public async System.Threading.Tasks.Task<List<searchmodel>> RetrivesearchList(string keyword, string City_Id, string Region_Id, string Locality_Id)
        {

            DataTable dt = await con.GetRecord(" exec show_searchitem_website @search='" + keyword + "', @City_Id ='" + City_Id + "',	@Region_Id ='',@Locality_Id=''");
            List<searchmodel> list = new List<searchmodel>();
            for (int i = 0; i < dt.Rows.Count; i++)
            {
                list.Add(new searchmodel() { Search_ID = int.Parse(dt.Rows[i]["Search_ID"].ToString()), Name = dt.Rows[i]["Name"].ToString(), type = dt.Rows[i]["type"].ToString(), typename = dt.Rows[i]["typename"].ToString() });
            }
            return list;
        }
    }

}