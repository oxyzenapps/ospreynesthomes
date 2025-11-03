using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Security.Cryptography;
using System.Text;
using System.Web;
using System.Web.Security;

namespace OxyzenHomes.Framework
{
    public class cookies
    {
        public const string OxyzenCity = "Oxyzen.City";
        public const string OxyzenRegion = "Oxyzen.Region";
        public const string Oxyzenlocality = "Oxyzen.Locality";
        public const string Oxyzenapplicant_id = "Oxyzen.Applicant_id";
        public const string OxyzenUserType = "Oxyzen.UserType";
        public const string OxyzenUserTypeID = "Oxyzen.UserTypeID";
        public const string OxyzenUserEntityFeedChannelID = "Oxyzen.UserEntityFeedChannelID";
        public const string OxyzenUserSearchId = "Oxyzen.OxyzenUserSearchId";
        private HttpContextBase _httpContext = new HttpContextWrapper(HttpContext.Current);
        //ConnnectionMaster con = new ConnnectionMaster();
        public string GetCookies(string cookiesname)
        {
            if (_httpContext == null || _httpContext.Request == null)

                return null;

            var data = _httpContext.Request.Cookies[cookiesname];
            if (data != null)
            {
                return data.Value;
            }
            else
            {
                return null;
            }

        }
        public void SetCookies(string customerGuid, string cookiesname)
        {
            if (_httpContext != null && _httpContext.Response != null)
            {
                customerGuid = StringEncryptor.Encrypt(customerGuid);
                var cookie = new HttpCookie(cookiesname);
                cookie.HttpOnly = true;
                cookie.Value = customerGuid.ToString();
                if (customerGuid == null)
                {
                    cookie.Expires = DateTime.Now.AddMonths(-1);
                }
                else
                {
                    int cookieExpires = 24 * 365; //TODO make configurable
                    cookie.Expires = DateTime.Now.AddHours(cookieExpires);
                }

                _httpContext.Response.Cookies.Remove(cookiesname);
                _httpContext.Response.Cookies.Add(cookie);
            }
        }
        public void Deletecookies(string cookiesname)
        {
            try
            {
                HttpCookie aCookie = HttpContext.Current.Request.Cookies[cookiesname];
                aCookie.Expires = DateTime.Now.AddDays(-10);
                aCookie.Value = "";
                HttpContext.Current.Response.Cookies.Add(aCookie);
            }
            catch
            {

            }
            
        }

        public static class StringEncryptor
        {
            public static string Encrypt(string plaintextValue)
            {

                var plaintextBytes = Encoding.UTF8.GetBytes(plaintextValue);
                return MachineKey.Encode(plaintextBytes, MachineKeyProtection.All);
            }

            public static string Decrypt(string encryptedValue)
            {
                try
                {
                    var decryptedBytes = MachineKey.Decode(encryptedValue, MachineKeyProtection.All);
                    return Encoding.UTF8.GetString(decryptedBytes);
                }
                catch
                {
                    return null;
                }
            }

        }
        public  string Encrypt(string clearText)
        {
            string EncryptionKey = "SOIV2SADEI99212";
            byte[] clearBytes = Encoding.Unicode.GetBytes(clearText);
            using (Aes encryptor = Aes.Create())
            {
                Rfc2898DeriveBytes pdb = new Rfc2898DeriveBytes(EncryptionKey, new byte[] { 0x49, 0x76, 0x61, 0x6e, 0x20, 0x4d, 0x65, 0x64, 0x76, 0x65, 0x64, 0x65, 0x76 });
                encryptor.Key = pdb.GetBytes(32);
                encryptor.IV = pdb.GetBytes(16);
                using (MemoryStream ms = new MemoryStream())
                {
                    using (CryptoStream cs = new CryptoStream(ms, encryptor.CreateEncryptor(), CryptoStreamMode.Write))
                    {
                        cs.Write(clearBytes, 0, clearBytes.Length);
                        cs.Close();
                    }
                    clearText = Convert.ToBase64String(ms.ToArray());
                }
            }
            return clearText;
        }

    }
}