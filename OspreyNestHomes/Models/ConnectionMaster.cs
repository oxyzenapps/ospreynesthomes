using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.IO;
using System.Linq;
using System.Net;
using System.Threading.Tasks;
using System.Web;

namespace OspreyNestHomes
{
    public class ConnectionMaster
    {
        private const string Url = "http://www.smslane.com/vendorsms/pushsms.aspx";
        //SqlConnection con = new SqlConnection(ConfigurationManager.ConnectionStrings["dbconnection"].ConnectionString);
        //SqlConnection conOXY = new SqlConnection(ConfigurationManager.ConnectionStrings["dbconnectionOXY"].ConnectionString);
        SqlConnection con = new SqlConnection("Data Source=36.255.3.214; Initial Catalog=oxyzen_homes;user id=com_ode; password=comYO#@R!zz1I#R");
        SqlConnection conOXY = new SqlConnection("Data Source=36.255.3.214; Initial Catalog=oxyzen_homes;user id=com_ode; password=comYO#@R!zz1I#R");
        //SqlConnection con = new SqlConnection("Data Source=INEVNTIVE-PC;Initial Catalog=oxyzen_homes;Integrated Security=true;");
        SqlCommand cmd = new SqlCommand();
        SqlDataAdapter da = new SqlDataAdapter();


        public void OpenCoonection()
        {
            if (con.State == ConnectionState.Closed)
            {
                con.Open();
            }

        }
        public void CloseCoonection()
        {
            con.Close();
        }
        public void OpenConnectionOXY()
        {
            if (conOXY.State == ConnectionState.Closed)
            {
                conOXY.Open();
            }

        }
        public void CloseConnectionOXY()
        {
            conOXY.Close();
        }
        public int InsertUpdateCommand(string Query)
        {
            int i = 0;
            try
            {
                OpenCoonection();
                SqlCommand cmd = new SqlCommand(Query, con);
                i = Convert.ToInt32(cmd.ExecuteScalar());
                con.Close();
            }
            catch (Exception ex)
            {
                con.Close();
                i = 0;
            }
            return i;
        }
        public async Task<DataTable> ExcecuteProcedure(string ProcedureName, object[] ParameterList)
        {
            string s = "";
            string query = "";
            int i = 0;
            if (ParameterList != null)
            {
                if (ParameterList.Count() > 0)
                {
                    foreach (var item in ParameterList)
                    {
                        Type data = item.GetType();
                        if (i == 0)
                        {
                            s = data.FullName == "System.String" || data.FullName == "System.DateTime" ? "'" + item.ToString() + "'" : item.ToString();
                            i = i + 1;
                        }
                        else
                        {
                            s = s + "," + (data.FullName == "System.String" || data.FullName == "System.DateTime" ? "'" + item.ToString() + "'" : item.ToString());
                            i = i + 1;
                        }

                    }
                }
            }
            if (ParameterList != null)
            {
                if (ParameterList.Count() > 0)
                {
                    query = "exec " + ProcedureName + " " + s;
                }
                else
                {
                    query = "exec " + ProcedureName;
                }
            }
            else
            {
                query = "exec " + ProcedureName;
            }


            return await GetRecord(query);
        }
        public async Task<DataTable> GetRecord(string query)
        {
            DataTable dt = new DataTable();
            try
            {

                OpenCoonection();
                SqlCommand cmd = new SqlCommand(query, con);
                cmd.CommandTimeout = 0;
                SqlDataAdapter da = new SqlDataAdapter(cmd);
                da.Fill(dt);
                con.Close();


            }
            catch (Exception ex)
            {
                con.Close();
            }
            return dt;
        }

        public DataTable GetRecordWithDataTable(string query)
        {
            DataTable dt = new DataTable();
            try
            {
                string SetArithAbort = "SET ARITHABORT ON;";
                query = SetArithAbort + " " + query;
                OpenCoonection();
                SqlCommand cmd = new SqlCommand(query, con);
                cmd.CommandTimeout = 0;
                SqlDataAdapter da = new SqlDataAdapter(cmd);
                da.Fill(dt);
                con.Close();


            }
            catch (Exception ex)
            {
                con.Close();
            }
            return dt;
        }

        public DataTable SelectREcord(string query)
        {
            DataTable dt = new DataTable();
            try
            {
                OpenCoonection();
                SqlCommand cmd = new SqlCommand(query, con);
                cmd.CommandTimeout = 0;
                SqlDataAdapter da = new SqlDataAdapter(cmd);
                da.Fill(dt);
                CloseCoonection();

            }
            catch (Exception ex)
            {
                CloseCoonection();
            }
            return dt;
        }
        public int ExecuteLeads(DataTable dataTable)
        {
            int i = 0;
            try
            {
                OpenConnectionOXY();
                SqlCommand cmd = new SqlCommand("AddLeads", conOXY);
                //SqlCommand cmd = new SqlCommand(query, con);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Connection = conOXY;
                cmd.CommandTimeout = 0;
                cmd.Parameters.AddWithValue("@TVP", dataTable);
                cmd.ExecuteNonQuery();
                i = 1;
                CloseConnectionOXY();
            }
            catch (Exception ex)
            {
                i = 0;
            }
            return i;
        }
        public DataSet ExcecuteProcedureWithDataset(string ProcedureName, object[] ParameterList)
        {
            string s = "";
            string query = "";
            int i = 0;
            try
            {

                if (ParameterList != null)
                {
                    if (ParameterList.Count() > 0)
                    {
                        foreach (var item in ParameterList)
                        {
                            Type data = item.GetType();
                            if (i == 0)
                            {
                                s = data.FullName == "System.String" || data.FullName == "System.DateTime" ? "'" + item.ToString() + "'" : item.ToString();
                                i = i + 1;
                            }
                            else
                            {
                                s = s + "," + (data.FullName == "System.String" || data.FullName == "System.DateTime" ? "'" + item.ToString() + "'" : item.ToString());
                                i = i + 1;
                            }

                        }
                    }
                }
                if (ParameterList != null)
                {
                    if (ParameterList.Count() > 0)
                    {
                        query = "exec " + ProcedureName + " " + s;
                    }
                    else
                    {
                        query = "exec " + ProcedureName;
                    }
                }
                else
                {
                    query = "exec " + ProcedureName;
                }
            }
            catch (Exception ex)
            {
                con.Close();
            }


            return GetRecordWithDataset(query);
        }

        public DataSet GetRecordWithDataset(string query)
        {
            DataSet dt = new DataSet();
            try
            {

                OpenCoonection();
                SqlCommand cmd = new SqlCommand(query, con);
                SqlDataAdapter da = new SqlDataAdapter(cmd);
                //da.SelectCommand.CommandTimeout = 0;
                da.Fill(dt);
                con.Close();
            }
            catch (Exception ex)
            {
                con.Close();
            }
            return dt;
        }


        public string Sendsms(SMSMessage message)//here we pass a structure variable
        {
            try
            {

                WebClient wc = new WebClient();

                wc.QueryString.Add("user", "uloyal1");
                wc.QueryString.Add("password", "382322");
                wc.QueryString.Add("msisdn", message.recipient);
                wc.QueryString.Add("msg", message.message);
                wc.QueryString.Add("sid", "OXYZEN");
                wc.QueryString.Add("fl", "0");
                wc.QueryString.Add("gwid", "2");
                Stream responseStream = wc.OpenRead(Url);
                StreamReader sr = new StreamReader(responseStream);
                string responseString = sr.ReadToEnd();

                sr.Close();
                responseStream.Close();
                //"Messages Sent Successfully"
                if (responseString == "True")
                {
                    return "Message Sent";
                }
                else
                {
                    return responseString;
                }
            }
            catch (WebException wx)
            {

                return "Message sending failed!!";
            }
        }
        public void send_sms(string message, string mobileno, string sms_id)
        {
            SMSMessage msg = new SMSMessage();
            msg.message = message;
            msg.from = "s";
            msg.recipient = mobileno;
            msg.Type = "N";
            msg.sms_id = sms_id;
            try
            {
                string chk = Sendsms(msg);
            }
            catch
            {
            }
        }
        public struct SMSMessage
        {

            public string recipient;
            public string message;
            public string Type;
            public string from;// = string.Empty;
            public string sms_id;
        }

    }

}