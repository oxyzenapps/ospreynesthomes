using OspreyNestHomes.Models;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Mail;
using System.Text;
using System.Web;

namespace OspreyNestHomes.Controllers
{
    public class BusinessLogic
    {
        const string USERNAME = "";
        const string PASSWORD = "";
        const string ServerIP = "";

        static string ConnectionString = ConfigurationManager.ConnectionStrings["nn"].ConnectionString;
        static string ConnectionString1 = ConfigurationManager.ConnectionStrings["blog"].ConnectionString;


        public static DataTable GetRecordBlog(string query)
        {
            SqlConnection connection = new SqlConnection(ConnectionString1);
            SqlDataAdapter adapter = new SqlDataAdapter(query, connection);
            DataTable datatable = new DataTable();
            adapter.Fill(datatable);
            return datatable;
        }

        public static DataSet GetSetRecordBlog(string query)
        {
            SqlConnection connection = new SqlConnection(ConnectionString1);
            SqlDataAdapter adapter = new SqlDataAdapter(query, connection);
            DataSet dataset = new DataSet();
            adapter.Fill(dataset);
            return dataset;
        }

        public static DataTable GetRecord(string query)
        {
            SqlConnection connection = new SqlConnection(ConnectionString);
            SqlDataAdapter adapter = new SqlDataAdapter(query, connection);
            DataTable datatable = new DataTable();
            adapter.Fill(datatable);
            return datatable;
        }
        public static DataSet GetSetRecord(string query)
        {
            SqlConnection connection = new SqlConnection(ConnectionString);
            SqlDataAdapter adapter = new SqlDataAdapter(query, connection);
            DataSet dataset = new DataSet();
            adapter.Fill(dataset);
            return dataset;
        }
        public static int execquery(string query)
        {
            int result = 0;
            SqlConnection connection = new SqlConnection(ConnectionString);
            try
            {
                SqlCommand sqlCommand = new SqlCommand(query, connection);
                connection.Open();
                result = sqlCommand.ExecuteNonQuery();
                sqlCommand.Dispose();
            }
            catch (Exception)
            { }
            finally
            {
                connection.Close();
            }
            return result;
        }
        public static string GenerateOTP(int OTPLength)
        {
            string _allowedChars = "0123456789";
            Random randNum = new Random();
            char[] chars = new char[OTPLength];
            int allowedCharCount = _allowedChars.Length;
            for (int i = 0; i < OTPLength; i++)
            {
                chars[i] = _allowedChars[(int)((_allowedChars.Length) * randNum.NextDouble())];
            }
            return new string(chars);
        }
        public static string SendSMS(string message, string mobileno, string OTP = "", string userid = "0", string type = "")
        {
            try
            {
                WebClient wc = new WebClient();
                Stream responseStream = wc.OpenRead("http://bulksms.inventive.in/rest/services/sendSMS/sendGroupSms?AUTH_KEY=1aef4e3ad142a21314a510041482a&message=" + message + "&senderId=SHRCAB&routeId=1&mobileNos=" + mobileno + "&smsContentType=english");
                StreamReader sr = new StreamReader(responseStream);
                string responseString = sr.ReadToEnd();
                sr.Close();
                responseStream.Close();
                if (responseString == "True")
                {
                    return "Message Sent";
                }
                else
                {
                    return responseString;
                }
                //  return "Message Sent";
            }
            catch (WebException ex)
            {

                return "Message sending failed!!";
            }
        }
        public static void SendMail(string to, string subject, string body)
        {
            try
            {
                const String SMTP_USERNAME = "AKIAID4CTM6TAZP5NX7Q";
                const String SMTP_PASSWORD = "Akx+muLlF5UnPGms8c39Jx/YZapLKvDntPoMR9DCx9TJ";
                const String HOST = "email-smtp.us-east-1.amazonaws.com";
                const int PORT = 587;
                MailMessage message_new = new MailMessage();
                message_new.IsBodyHtml = true;
                message_new.From = new MailAddress("yogesh@inventive.in", "DEMO");
                message_new.To.Add(new MailAddress(to));
                message_new.Subject = subject;
                message_new.Body = body;
                SmtpClient client = new SmtpClient(HOST, PORT);
                // Pass SMTP credentials
                client.Credentials = new NetworkCredential(SMTP_USERNAME, SMTP_PASSWORD);
                // Enable SSL encryption
                client.EnableSsl = true;
                // Send the email. 
                try
                {
                    client.Send(message_new);
                }
                catch (Exception ex)
                {
                    throw;
                }
            }
            catch (Exception)
            {
                throw;
            }
        }
        /// <summary>
        /// Compress Image (.JPG,.JPEG) with actual size
        /// </summary>
        /// <param name="SoucePath">source file physical path with file name</param>
        /// <param name="DestPath">desination file phyical with file name ,after compress save here</param>
        /// <param name="quality">compression quality integer type</param>
        public static void CompressImage(string SoucePath, string DestPath, int quality = 50)
        {
            var FileName = Path.GetFileName(SoucePath);
            using (Bitmap bmp1 = new Bitmap(SoucePath))
            {
                ImageCodecInfo jpgEncoder = GetEncoder(ImageFormat.Jpeg);

                System.Drawing.Imaging.Encoder QualityEncoder = System.Drawing.Imaging.Encoder.Quality;

                EncoderParameters myEncoderParameters = new EncoderParameters(1);

                EncoderParameter myEncoderParameter = new EncoderParameter(QualityEncoder, quality);

                myEncoderParameters.Param[0] = myEncoderParameter;
                bmp1.Save(DestPath, jpgEncoder, myEncoderParameters);

            }
        }
        private static ImageCodecInfo GetEncoder(ImageFormat format)
        {
            ImageCodecInfo[] codecs = ImageCodecInfo.GetImageDecoders();
            foreach (ImageCodecInfo codec in codecs)
            {
                if (codec.FormatID == format.Guid)
                {
                    return codec;
                }
            }
            return null;
        }
        /// <summary>
        /// Html content convert into pdf file, It best for single page pdf file.
        /// </summary>
        /// <param name="htmlcontents">html contents in string</param>
        /// <param name="filelocation">file location  phyical path, create pdf file </param>
        
        
        public static bool FtpDirectoryExists(string directory, string username, string password)
        {
            try
            {
                var request = (FtpWebRequest)WebRequest.Create(directory);
                request.Credentials = new NetworkCredential(username, password);
                request.Method = WebRequestMethods.Ftp.GetDateTimestamp;
                FtpWebResponse response = (FtpWebResponse)request.GetResponse();
            }
            catch (WebException ex)
            {
                FtpWebResponse response = (FtpWebResponse)ex.Response;
                if (response.StatusCode == FtpStatusCode.ActionNotTakenFileUnavailable)
                    return false;
                else
                    return true;
            }
            return true;
        }
        public static bool CheckIfFileExistsOnServer(string fileDirectroy, string username, string password)
        {
            var request = (FtpWebRequest)WebRequest.Create(fileDirectroy);
            request.Credentials = new NetworkCredential(username, password);
            request.Method = WebRequestMethods.Ftp.GetFileSize;
            try
            {
                FtpWebResponse response = (FtpWebResponse)request.GetResponse();
                return true;
            }
            catch (WebException ex)
            {
                FtpWebResponse response = (FtpWebResponse)ex.Response;
                if (response.StatusCode == FtpStatusCode.ActionNotTakenFileUnavailable)
                    return false;
            }
            return false;
        }
        public static string DeleteFileOnFTPServer(string fileDirectroy, string username, string password)
        {
            bool Status = CheckIfFileExistsOnServer(fileDirectroy, username, password);
            if (Status == true)
            {
                FtpWebRequest request = (FtpWebRequest)WebRequest.Create(fileDirectroy);
                request.Method = WebRequestMethods.Ftp.DeleteFile;
                request.Credentials = new NetworkCredential(username, password);
                using (FtpWebResponse response = (FtpWebResponse)request.GetResponse())
                {
                    return response.StatusDescription;
                }
            }
            else
            {

            }
            return "File Not Exist";
        }
        public static void ExportToExcel(DataTable table, string filePath)
        {
            StreamWriter sw = new StreamWriter(filePath, false);
            sw.Write(@"<!DOCTYPE HTML PUBLIC ""-//W3C//DTD HTML 4.0 Transitional//EN"">");
            sw.Write("<font style='font-size:10.0pt; font-family:Calibri;'>");
            sw.Write("<BR><BR><BR>");
            sw.Write("<Table border='1' bgColor='#ffffff' borderColor='#000000' cellSpacing='0' cellPadding='0' style='font-size:10.0pt; font-family:Calibri; background:white;'> <TR>");
            int columnscount = table.Columns.Count;

            for (int j = 0; j < columnscount; j++)
            {
                sw.Write("<Td>");
                sw.Write("<B>");
                sw.Write(table.Columns[j].ToString());
                sw.Write("</B>");
                sw.Write("</Td>");
            }
            sw.Write("</TR>");
            foreach (DataRow row in table.Rows)
            {
                sw.Write("<TR>");
                for (int i = 0; i < table.Columns.Count; i++)
                {
                    sw.Write("<Td>");
                    sw.Write(row[i].ToString());
                    sw.Write("</Td>");
                }
                sw.Write("</TR>");
            }
            sw.Write("</Table>");
            sw.Write("</font>");
            sw.Close();
        }
        public static void UploadFileOnFTP(string filename, string upload_path, string localpath)
        {
            string fullpath = ServerIP + upload_path;
            bool dirstatus = FtpDirectoryExists(fullpath, USERNAME, PASSWORD);
            if (dirstatus == false)
            {
                WebRequest request = WebRequest.Create(fullpath);
                request.Method = WebRequestMethods.Ftp.MakeDirectory;
                request.Credentials = new NetworkCredential(USERNAME, PASSWORD);
                using (var resp = (FtpWebResponse)request.GetResponse())
                {

                }
            }
            WebClient client = new WebClient();
            client.Credentials = new NetworkCredential(USERNAME, PASSWORD);
            client.UploadFile(fullpath + "/" + filename, localpath);
        }
        /// <summary>
        /// This function is used for change size of image
        /// </summary>
        /// <param name="fileToUpload">Image file base </param>
        /// <param name="location">location save file</param>
        /// <param name="filename"></param>
        /// <param name="thumbWidth"></param>
        /// <param name="thumbHeight"></param>
        public static void ResizeImage(HttpPostedFileBase fileToUpload, string location, string filename, float thumbWidth = 1080F, float thumbHeight = 720F)
        {
            try
            {
                using (Image image = Image.FromStream(fileToUpload.InputStream, true, false))
                {
                    var path = HttpContext.Current.Server.MapPath("~/" + location) + filename;
                    try
                    {
                        if (image.Width > image.Height)
                        {
                            thumbHeight = ((float)image.Height / image.Width) * thumbWidth;
                        }
                        else
                        {
                            thumbWidth = ((float)image.Width / image.Height) * thumbHeight;
                        }
                        int actualthumbWidth = Convert.ToInt32(Math.Floor(thumbWidth));
                        int actualthumbHeight = Convert.ToInt32(Math.Floor(thumbHeight));
                        var thumbnailBitmap = new Bitmap(actualthumbWidth, actualthumbHeight);
                        var thumbnailGraph = Graphics.FromImage(thumbnailBitmap);
                        thumbnailGraph.CompositingQuality = CompositingQuality.HighQuality;
                        thumbnailGraph.SmoothingMode = SmoothingMode.HighQuality;
                        thumbnailGraph.InterpolationMode = InterpolationMode.HighQualityBicubic;
                        var imageRectangle = new Rectangle(0, 0, actualthumbWidth, actualthumbHeight);
                        thumbnailGraph.DrawImage(image, imageRectangle);
                        var ms = new MemoryStream();
                        thumbnailBitmap.Save(path, ImageFormat.Jpeg);
                        ms.Position = 0;
                        GC.Collect();
                        thumbnailGraph.Dispose();
                        thumbnailBitmap.Dispose();
                        image.Dispose();
                    }
                    catch (Exception ex)
                    {
                        throw ex;
                    }
                }
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }


        public static bool ValidateEmail(string emailAddress)
        {
            try
            {
                var addr = new System.Net.Mail.MailAddress(emailAddress);
                return addr.Address == emailAddress;
            }
            catch
            {
                return false;
            }
        }
        
        
        
    }
}