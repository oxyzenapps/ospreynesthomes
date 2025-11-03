using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Data;
using System.Configuration;
using System.Data.Common;
using System.Data.SqlClient;
using System.Collections;
using System.ComponentModel;
//using Newtonsoft.Json.Linq;
//using Newtonsoft.Json;
using System.Text.RegularExpressions;
namespace OspreyNestHomes
{
    public class MSSQL
    {
        /******************************************************************************************************************************************************************/
        string strConnString;
        string ConnectionStringsKey;
        public MSSQL(string ConnectionKey)
        {
            ConnectionStringsKey = ConnectionKey;
        }
        public MSSQL()
        {

        }

        private string GetConnectionString()
        {
            ConnectionStringsKey = "dbconnection";
            //strConnString = ConfigurationManager.AppSettings[ConnectionStringsKey];
            strConnString = ConfigurationManager.ConnectionStrings["dbconnectionode"].ConnectionString.ToString();
            return strConnString;
        }
        public SqlConnection GetConnection()
        {
            SqlConnection cnDB = default(SqlConnection);
            cnDB = new SqlConnection(GetConnectionString());
            return cnDB;
        }

        public DataTable GetDataTableSchemaInfoOnly(string SQL)
        {
            String constr = GetConnectionString();
            SqlConnection cnDB = default(SqlConnection);
            SqlCommand NgCmd = new SqlCommand();
            DataTable schemaTable;
            SqlDataReader myReader;

            try
            {
                cnDB = new SqlConnection(constr);
                cnDB.Open();
                NgCmd.Connection = cnDB;
                NgCmd.CommandText = SQL;
                NgCmd.CommandType = CommandType.Text;

                myReader = NgCmd.ExecuteReader(CommandBehavior.KeyInfo);
                schemaTable = myReader.GetSchemaTable();

                myReader.Close();
                cnDB.Close();
                return schemaTable;
            }
            catch (SqlException ex)
            {
                throw new Exception(ex.Message);
            }
            finally
            {
                if (cnDB.State == ConnectionState.Open)
                {
                    cnDB.Close();

                }
                NgCmd.Dispose();
                cnDB.Dispose();
            }
        }
        public DataTable GetDataTableSchemaOnly(string SQL)
        {
            DataSet dsTemp = new DataSet();

            dsTemp = GetDataSetSchemaOnly(SQL);

            if (dsTemp != null && dsTemp.Tables.Count > 0)
            {
                return dsTemp.Tables[0];
            }
            else
            {
                return null;
            }
        }
        public DataTable GetDataTable(string SQL)
        {
            DataSet dsTemp = new DataSet();
            //String constr = "DATABASE=DemoBuyerHouse;Port=5433;SERVER=localhost;User Id=rdpl;Password=rdpl@2014;Timeout=15;Encoding=UNICODE;";

            dsTemp = GetDataSet(SQL);
            if (dsTemp.Tables.Count > 0)
            {
                return dsTemp.Tables[0];
            }
            else
            {
                throw new Exception("No Table or record found for Query: " + SQL + ".");
            }
        }
        public DataSet GetDataSetSchemaOnly(string SQL)
        {
            try
            {
                //String constr = "DATABASE=DemoBuyerHouse;Port=5433;SERVER=localhost;User Id=rdpl;Password=rdpl@2014;Timeout=15;Encoding=UNICODE;";
                String constr = GetConnectionString();
                SqlConnection cnDB = default(SqlConnection);
                DataSet dsTemp = null;
                SqlDataAdapter dsAdp = default(SqlDataAdapter);
                cnDB = new SqlConnection(constr);
                cnDB.Open();
                dsAdp = new SqlDataAdapter(SQL, cnDB);
                dsTemp = new DataSet();
                dsAdp.FillSchema(dsTemp, SchemaType.Source);
                cnDB.Close();
                if (dsTemp.Tables.Count > 0)
                {
                    return dsTemp;
                }
                else
                {
                    return null;
                }
            }
            catch (Exception ex)
            {
                return null;
            }

        }
        public DataSet GetDataSet(string SQL)
        {
            //String constr = "DATABASE=DemoBuyerHouse;Port=5433;SERVER=localhost;User Id=rdpl;Password=rdpl@2014;Timeout=15;Encoding=UNICODE;";
            String constr = GetConnectionString();
            SqlConnection cnDB = default(SqlConnection);
            DataSet dsTemp = null;
            SqlDataAdapter dsAdp = default(SqlDataAdapter);
            cnDB = new SqlConnection(constr);
            cnDB.Open();
            dsAdp = new SqlDataAdapter(SQL, cnDB);
            dsTemp = new DataSet();
            dsAdp.Fill(dsTemp);
            cnDB.Close();
            if (dsTemp.Tables.Count > 0)
            {
                return dsTemp;
            }
            else
            {
                throw new Exception("No Table or record found for Query: " + SQL + ".");
            }
        }

        public void ExecSql(string SQL)
        {
            String constr = GetConnectionString();
            SqlConnection cnDB = default(SqlConnection);
            SqlCommand NgCmd = new SqlCommand();
            try
            {
                cnDB = new SqlConnection(constr);
                cnDB.Open();
                NgCmd.Connection = cnDB;
                NgCmd.CommandText = SQL;
                NgCmd.CommandType = CommandType.Text;
                NgCmd.ExecuteNonQuery();
                cnDB.Close();
            }
            catch (SqlException ex)
            {
                throw new Exception(ex.Message);
            }
            finally
            {
                if (cnDB.State == ConnectionState.Open)
                {
                    cnDB.Close();

                }
                NgCmd.Dispose();
                cnDB.Dispose();
            }
        }
        public int ExecSql(string SQL, ref SqlParameter[] Parameters)
        {
            String constr = GetConnectionString();
            SqlConnection conn = new SqlConnection(constr);
            try
            {
                conn.Open();
                // Start a transaction as it is required to work with cursors in PostgreSQL
                //SqlTransaction tran = conn.BeginTransaction();
                // Define a command to call stored procedure show_cities_multiple
                SqlCommand command = new SqlCommand(SQL, conn);
                command.CommandType = CommandType.Text;
                // Parameter
                if (Parameters != null)
                {
                    AddParameter(command, Parameters);//add parameters to command
                }
                // Execute the stored procedure and obtain the first result set
                command.ExecuteNonQuery();
                // tran.Commit();
                conn.Close();
                return 1;
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message);
            }
            finally
            {
                if (conn.State == ConnectionState.Open)
                {
                    conn.Close();
                }
                conn.Dispose();
            }
        }
        public int ExecSql(string SQL, SqlParameter[] Parameters)
        {
            String constr = GetConnectionString();
            SqlConnection conn = new SqlConnection(constr);
            try
            {
                conn.Open();
                // Start a transaction as it is required to work with cursors in PostgreSQL
                //SqlTransaction tran = conn.BeginTransaction();
                // Define a command to call stored procedure show_cities_multiple
                SqlCommand command = new SqlCommand(SQL, conn);
                command.CommandType = CommandType.Text;
                // Parameter
                if (Parameters != null)
                {
                    AddParameter(command, Parameters);//add parameters to command
                }
                // Execute the stored procedure and obtain the first result set
                command.ExecuteNonQuery();
                // tran.Commit();
                conn.Close();
                return 1;
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message);
            }
            finally
            {
                if (conn.State == ConnectionState.Open)
                {
                    conn.Close();
                }
                conn.Dispose();
            }
        }

        public int ExecSql(string SQL, SqlParameter[] Parameters, bool IsTransaction, out string ErrorMsg)
        {
            ErrorMsg = "";
            string TranName = "";
            int result = 0;
            String constr = GetConnectionString();
            using (SqlConnection connection = new SqlConnection(constr))
            {
                connection.Open();
                SqlCommand command = connection.CreateCommand();
                SqlTransaction transaction;
                if (IsTransaction)
                    TranName = "DBCORE_MSSQL_Transaction";

                transaction = connection.BeginTransaction(TranName);
                command.Connection = connection;
                command.Transaction = transaction;
                command.CommandType = CommandType.Text;
                try
                {
                    command.CommandText = SQL;
                    // Parameter
                    if (Parameters != null)
                    {
                        AddParameter(command, Parameters);
                    }
                    command.ExecuteNonQuery();
                    transaction.Commit();
                    result = 1;
                }
                catch (Exception ex)
                {
                    try
                    {
                        transaction.Rollback();
                        ErrorMsg = ex.Message;
                    }
                    catch (Exception ex2)
                    {
                        ErrorMsg = ex2.Message;
                    }
                }
            }
            return result;
        }
        public int ExecSql(string SQL, ref SqlParameter[] Parameters, bool IsTransaction, out string ErrorMsg)
        {
            ErrorMsg = "";
            string TranName = "";
            int result = 0;
            String constr = GetConnectionString();
            using (SqlConnection connection = new SqlConnection(constr))
            {
                connection.Open();
                SqlCommand command = connection.CreateCommand();
                SqlTransaction transaction;
                if (IsTransaction)
                    TranName = "DBCORE_MSSQL_Transaction";

                transaction = connection.BeginTransaction(TranName);
                command.Connection = connection;
                command.Transaction = transaction;
                command.CommandType = CommandType.Text;
                try
                {
                    command.CommandText = SQL;
                    // Parameter
                    if (Parameters != null)
                    {
                        AddParameter(command, Parameters);
                    }
                    command.ExecuteNonQuery();
                    transaction.Commit();
                    result = 1;
                }
                catch (Exception ex)
                {
                    try
                    {
                        transaction.Rollback();
                        ErrorMsg = ex.Message;
                    }
                    catch (Exception ex2)
                    {
                        ErrorMsg = ex2.Message;
                    }
                }
            }
            return result;
        }

        //public bool ExecMultipleSqls(List<SQL_STATEMENT> SqlList, string TranName, out string ErrorMsg)
        //{
        //    ErrorMsg = "";
        //    bool Status = false;
        //    bool ExecAll = false;
        //    String constr = GetConnectionString();
        //    try
        //    {
        //        using (SqlConnection connection = new SqlConnection(constr))
        //        {
        //            connection.Open();
        //            SqlTransaction transaction;
        //            // Start a local transaction.
        //            if (TranName == null || TranName.Length > 0)
        //                TranName = "DBCORE_MSSQL_ExecMultipleSqls";

        //            transaction = connection.BeginTransaction(TranName);
        //            // Must assign both transaction object and connection 
        //            // to Command object for a pending local transaction
        //            foreach (SQL_STATEMENT sq in SqlList)
        //            {
        //                SqlCommand command = connection.CreateCommand();
        //                command.Connection = connection;
        //                command.Transaction = transaction;
        //                command.CommandType = CommandType.Text;
        //                command.CommandText = sq.sql;
        //                if (sq.Parameters != null)
        //                {
        //                    AddParameter(command, sq.Parameters.ToArray());//add parameters to command
        //                }

        //                try
        //                {
        //                    int i = command.ExecuteNonQuery();
        //                    ExecAll = true;
        //                }
        //                catch (Exception ex)
        //                {
        //                    ExecAll = false;
        //                    try
        //                    {
        //                        transaction.Rollback();
        //                        ErrorMsg = ex.Message;
        //                    }
        //                    catch (Exception ex2)
        //                    {
        //                        ErrorMsg = ex2.Message;
        //                    }
        //                    break;
        //                }
        //            }

        //            if (ExecAll)
        //            {
        //                transaction.Commit();
        //                Status = true;
        //            }
        //        }
        //    }
        //    catch (Exception ex)
        //    {
        //        ErrorMsg = ex.Message;
        //        Status = false;
        //    }
        //    return Status;
        //}
        public bool ExecuteSqlTransaction(string SQL, string TranName, SqlParameter[] Parameters, out string ErrorMsg)
        {
            ErrorMsg = "";
            bool Status = false;
            String constr = GetConnectionString();
            using (SqlConnection connection = new SqlConnection(constr))
            {
                connection.Open();
                SqlCommand command = connection.CreateCommand();
                SqlTransaction transaction;
                // Start a local transaction.
                if (TranName == null || TranName.Length > 0)
                    TranName = "DBCORE_MSSQL_Transaction";

                transaction = connection.BeginTransaction(TranName);
                // Must assign both transaction object and connection 
                // to Command object for a pending local transaction
                command.Connection = connection;
                command.Transaction = transaction;
                command.CommandType = CommandType.Text;
                try
                {
                    command.CommandText = SQL;
                    // Parameter
                    if (Parameters != null)
                    {
                        AddParameter(command, Parameters);//add parameters to command
                    }
                    int i = command.ExecuteNonQuery();
                    // Attempt to commit the transaction.
                    transaction.Commit();
                    Status = true;
                }
                catch (Exception ex)
                {
                    // Attempt to roll back the transaction. 
                    try
                    {
                        transaction.Rollback();
                        ErrorMsg = ex.Message;
                    }
                    catch (Exception ex2)
                    {
                        // This catch block will handle any errors that may have occurred 
                        // on the server that would cause the rollback to fail, such as 
                        // a closed connection.
                        ErrorMsg = ex2.Message;
                    }
                }
            }

            return Status;
        }


        public int ExecSp(string ProcName, ref SqlParameter[] Parameters)
        {
            String constr = GetConnectionString();
            SqlConnection conn = new SqlConnection(constr);
            try
            {
                conn.Open();
                // Start a transaction as it is required to work with cursors in PostgreSQL
                //SqlTransaction tran = conn.BeginTransaction();
                // Define a command to call stored procedure show_cities_multiple
                SqlCommand command = new SqlCommand(ProcName, conn);
                command.CommandType = CommandType.StoredProcedure;
                // Parameter
                if (Parameters != null)
                {
                    AddParameter(command, Parameters);//add parameters to command
                }
                // Execute the stored procedure and obtain the first result set
                int t = command.ExecuteNonQuery();
                // tran.Commit();
                conn.Close();
                return t;
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message);
            }
            finally
            {
                if (conn.State == ConnectionState.Open)
                {
                    conn.Close();
                }
                conn.Dispose();
            }
        }

        public ArrayList ExecSQLGetArray(string SQL, SqlParameter[] Parameters)
        {
            ArrayList Result = new ArrayList();
            String constr = GetConnectionString();
            SqlConnection conn = new SqlConnection(constr);
            try
            {
                conn.Open();

                // Define a command to call stored procedure show_cities_multiple
                SqlCommand command = new SqlCommand(SQL, conn);
                command.CommandType = CommandType.Text;

                // Parameter
                if (Parameters != null)
                {
                    AddParameter(command, Parameters);//add parameters to command
                }

                using (SqlDataReader reader = command.ExecuteReader(CommandBehavior.SingleRow))
                {
                    if (reader.HasRows)
                    {
                        int count = reader.FieldCount;
                        while (reader.Read())
                        {
                            for (int i = 0; i < count; i++)
                            {
                                Result.Add(Convert.ToString(reader.GetValue(i)));
                            }
                        }
                    }
                }
                conn.Close();
                return Result;
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message);
            }
            finally
            {
                if (conn.State == ConnectionState.Open)
                {
                    conn.Close();
                }
                conn.Dispose();
            }
        }

        public string ExecProcSingleValue(string ProcName, ref SqlParameter[] Parameters)
        {
            string Result = string.Empty;
            String constr = GetConnectionString();
            SqlConnection conn = new SqlConnection(constr);
            try
            {
                conn.Open();

                // Define a command to call stored procedure show_cities_multiple
                SqlCommand command = new SqlCommand(ProcName, conn);
                command.CommandType = CommandType.StoredProcedure;

                // Parameter
                if (Parameters != null)
                {
                    AddParameter(command, Parameters);//add parameters to command
                }

                // Execute the stored procedure and obtain the first result set
                SqlDataReader dr = command.ExecuteReader();

                // Output the rows of the first result set
                while (dr.Read())
                    Result = dr[0].ToString();

                conn.Close();
                return Result;
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message);
            }
            finally
            {
                if (conn.State == ConnectionState.Open)
                {
                    conn.Close();
                }
                conn.Dispose();
            }
        }


        public string ExecStrSingleValue(string sqlStr, ref SqlParameter[] Parameters)
        {
            string Result = string.Empty;
            String constr = GetConnectionString();
            SqlConnection conn = new SqlConnection(constr);
            try
            {
                conn.Open();
                // Define a command to call stored procedure show_cities_multiple
                SqlCommand command = new SqlCommand(sqlStr, conn);
                command.CommandType = CommandType.Text;
                // Parameter
                if (Parameters != null)
                {
                    AddParameter(command, Parameters);//add parameters to command
                }
                // Execute the stored procedure and obtain the first result set
                SqlDataReader dr = command.ExecuteReader();
                // Output the rows of the first result set
                while (dr.Read())
                    Result = dr[0].ToString();

                conn.Close();
                return Result;
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message);
            }
            finally
            {
                if (conn.State == ConnectionState.Open)
                {
                    conn.Close();
                }
                conn.Dispose();
            }
        }
        public string ExecStrSingleValue(string sqlStr)
        {
            string Result = string.Empty;
            String constr = GetConnectionString();
            SqlConnection conn = new SqlConnection(constr);
            try
            {
                conn.Open();

                // Define a command to call stored procedure show_cities_multiple
                SqlCommand command = new SqlCommand(sqlStr, conn);
                command.CommandType = CommandType.Text;
                // Execute the stored procedure and obtain the first result set
                SqlDataReader dr = command.ExecuteReader();
                // Output the rows of the first result set
                while (dr.Read())
                    Result = dr[0].ToString();

                conn.Close();
                return Result;
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message);
            }
            finally
            {
                if (conn.State == ConnectionState.Open)
                {
                    conn.Close();
                }
                conn.Dispose();
            }
        }

        public DataTable ExecProcDataTable(string ProcName, ref SqlParameter[] Parameters)
        {
            DataTable Result = new DataTable();
            String constr = GetConnectionString();
            SqlConnection conn = new SqlConnection(constr);
            try
            {

                conn.Open();
                // Start a transaction as it is required to work with cursors in PostgreSQL
                //SqlTransaction tran = conn.BeginTransaction();
                // Define a command to call stored procedure show_cities_multiple
                SqlCommand command = new SqlCommand(ProcName, conn);
                command.CommandType = CommandType.StoredProcedure;
                command.CommandTimeout = 0;
                // Parameter
                if (Parameters != null)
                {
                    AddParameter(command, Parameters);//add parameters to command
                }
                // Output the rows of the first result set
                SqlDataAdapter dsAdp = default(SqlDataAdapter);
                dsAdp = new SqlDataAdapter(command);
                DataSet ds = new DataSet();

                dsAdp.Fill(ds);

                if (ds.Tables.Count > 0)
                {
                    Result = ds.Tables[0];
                }
                //tran.Commit();
                conn.Close();
                return Result;
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message);
            }
            finally
            {
                if (conn.State == ConnectionState.Open)
                {
                    conn.Close();
                }
                conn.Dispose();
            }
        }


        public DataTable Convert_Datatable(DataTable dt)
        {


            for (int i = 0; i < dt.Rows.Count; i++)
            {

                for (int j = 0; j < dt.Columns.Count; j++)
                {
                    try
                    {
                        dt.Rows[i][j] = Convert.ToInt32(dt.Rows[i][j].ToString());

                    }
                    catch
                    {
                        try
                        {
                            dt.Rows[i][j] = Convert.ToDecimal(dt.Rows[i][j].ToString());
                        }
                        catch
                        {

                            try
                            {
                                dt.Rows[i][j] = Convert.ToDateTime(dt.Rows[i][j].ToString());
                            }

                            catch
                            {
                                dt.Rows[i][j] = dt.Rows[i][j].ToString();

                            }

                        }




                    }



                }
            }
            return dt;
        }
        public DataSet ExecProcDataSet(string ProcName, ref SqlParameter[] Parameters)
        {
            DataSet Result = new DataSet();
            String constr = GetConnectionString();
            SqlConnection conn = new SqlConnection(constr);
            try
            {
                conn.Open();
                // Start a transaction as it is required to work with cursors in PostgreSQL
                SqlCommand command = new SqlCommand(ProcName, conn);
                command.CommandType = CommandType.StoredProcedure;
                command.CommandTimeout = 0;
                // Parameter
                if (Parameters != null)
                {
                    AddParameter(command, Parameters);//add parameters to command
                }
                // Output the rows of the first result set
                SqlDataAdapter dsAdp = default(SqlDataAdapter);
                dsAdp = new SqlDataAdapter(command);
                dsAdp.Fill(Result);
                conn.Close();
                return Result;
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message);
            }
            finally
            {
                if (conn.State == ConnectionState.Open)
                {
                    conn.Close();
                }

                conn.Dispose();
            }
        }

        public DataTable GetDataTable(string SQL, ref SqlParameter[] Parameters)
        {
            DataTable Result = new DataTable();
            String constr = GetConnectionString();
            SqlConnection conn = new SqlConnection(constr);
            try
            {
                conn.Open();
                // Start a transaction as it is required to work with cursors in PostgreSQL
                //SqlTransaction tran = conn.BeginTransaction();
                // Define a command to call stored procedure show_cities_multiple
                SqlCommand command = new SqlCommand(SQL, conn);
                command.CommandType = CommandType.Text;
                // Parameter
                if (Parameters != null)
                {
                    AddParameter(command, Parameters);//add parameters to command
                }
                // Output the rows of the first result set
                SqlDataAdapter dsAdp = default(SqlDataAdapter);
                dsAdp = new SqlDataAdapter(command);
                DataSet ds = new DataSet();
                dsAdp.Fill(ds);

                if (ds.Tables.Count > 0)
                {
                    Result = ds.Tables[0];
                }
                //tran.Commit();
                conn.Close();
                return Result;
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message);
            }
            finally
            {
                if (conn.State == ConnectionState.Open)
                {
                    conn.Close();
                }

                conn.Dispose();
            }
        }
        public DataTable GetDataTable(string SQL, SqlParameter[] Parameters)
        {
            DataTable Result = new DataTable();
            String constr = GetConnectionString();
            SqlConnection conn = new SqlConnection(constr);
            try
            {
                conn.Open();
                // Start a transaction as it is required to work with cursors in PostgreSQL
                //SqlTransaction tran = conn.BeginTransaction();
                // Define a command to call stored procedure show_cities_multiple
                SqlCommand command = new SqlCommand(SQL, conn);
                command.CommandType = CommandType.Text;
                // Parameter
                if (Parameters != null)
                {
                    AddParameter(command, Parameters);//add parameters to command
                }
                // Output the rows of the first result set
                SqlDataAdapter dsAdp = default(SqlDataAdapter);
                dsAdp = new SqlDataAdapter(command);
                DataSet ds = new DataSet();
                dsAdp.Fill(ds);

                if (ds.Tables.Count > 0)
                {
                    Result = ds.Tables[0];
                }
                //tran.Commit();
                conn.Close();
                return Result;
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message);
            }
            finally
            {
                if (conn.State == ConnectionState.Open)
                {
                    conn.Close();

                }
                conn.Dispose();
            }
        }
        public DataSet GetDataSet(string SQL, ref SqlParameter[] Parameters)
        {
            DataSet Result = new DataSet();
            String constr = GetConnectionString();
            SqlConnection conn = new SqlConnection(constr);
            try
            {
                conn.Open();
                // Define a command to call stored procedure show_cities_multiple
                SqlCommand command = new SqlCommand(SQL, conn);
                command.CommandType = CommandType.Text;
                command.CommandTimeout = 0;
                // Parameter
                if (Parameters != null)
                {
                    AddParameter(command, Parameters);//add parameters to command
                }
                // Output the rows of the first result set
                SqlDataAdapter dsAdp = default(SqlDataAdapter);
                dsAdp = new SqlDataAdapter(command);
                dsAdp.Fill(Result);
                conn.Close();
                return Result;
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message);
            }
            finally
            {
                if (conn.State == ConnectionState.Open)
                {
                    conn.Close();

                }
                conn.Dispose();
            }
        }

        public DataSet GetDataSetSqLAdapter(string SQL, SqlParameter[] Parameters)
        {
            DataSet ds = new DataSet();
            String constr = GetConnectionString();
            SqlConnection dbconn = new SqlConnection(constr);
            try
            {
                dbconn.ConnectionString = constr;
                dbconn.Open();
                SqlDataAdapter da = new SqlDataAdapter(SQL, dbconn);
                for (int i = 0; i < Parameters.Length; i++)//add parameters to command
                {
                    da.SelectCommand.Parameters.Add(Parameters[i]);
                }
                da.Fill(ds, "Table");
                dbconn.Close();
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message);
            }
            finally
            {
                if (dbconn.State == ConnectionState.Open)
                {
                    dbconn.Close();

                }
                dbconn.Dispose();
            }
            return ds;
        }

        //Add Parameter to command        
        public SqlCommand AddParameter(SqlCommand Command, SqlParameter[] Parameters)
        {
            List<SqlParameter> distinctParm = Parameters.GroupBy(x => x.ParameterName).Select(g => g.First()).ToList();
            for (int i = 0; i < distinctParm.Count; i++)//add parameters to command
            {
                Command.Parameters.Add(distinctParm[i]);
            }
            return Command;
        }
        public SqlParameter CreateParameter(string Name, SqlDbType Type, int Size, ParameterDirection Direction, object Value)
        {
            SqlParameter Parameter = new SqlParameter(Name, Type, Size, Direction, true, 2, 2, "", DataRowVersion.Default, Value);//SqlParameter Represents a parameter to a SqlCommand and optionally its mapping to DataSet columns. This class cannot be inherited. 
            return Parameter;
        }

        public DataTable GetSql(string Sql_id, out string Errormsg, ref string SQL)
        {
            Errormsg = "";
            try
            {
                DataTable dt = new DataTable();
                string sql = "Select mt.sql,param_name col_name,param_value col_value,param_type col_value_type,param_data_type,COALESCE(param_allow_null,0)param_allow_null , 0 select_param_count from config_sql_statement mt " +
                                " LEFT JOIN config_sql_parameters dt ON mt.config_sql_statement_id = dt.sql_id " +
                                " WHERE mt.config_sql_statement_id = @psql_id AND COALESCE(mt.client_id,0) = 0";// + cln.client_id.ToString();

                SqlParameter[] Parameters = new SqlParameter[1];
                SqlParameter psqlid = new SqlParameter("@psql_id", SqlDbType.Int, 10);
                psqlid.Direction = ParameterDirection.Input;
                Parameters[0].Value = Sql_id;
                Parameters[0] = psqlid;
                dt = GetDataTable(sql, ref Parameters);
                if (dt != null)
                {
                    if (dt.Rows.Count > 0)
                    {
                        SQL = Convert.ToString(dt.Rows[0]["sql"]);
                        dt.Columns.Remove("sql");
                    }
                }
                return dt;
            }
            catch (Exception ex)
            {
                Errormsg = ex.Message;
                return null;
            }

        }

        public DataTable ToDataTable(string jsonString)
        {
            DataTable dt = new DataTable();
            if (jsonString != "[]")
            {


                string[] jsonStringArray = Regex.Split(jsonString.Replace("[", "").Replace("]", ""), "},{");
                List<string> ColumnsName = new List<string>();
                foreach (string jSA in jsonStringArray)
                {
                    string[] jsonStringData = Regex.Split(jSA.Replace("{", "").Replace("}", ""), ",");
                    foreach (string ColumnsNameData in jsonStringData)
                    {
                        try
                        {
                            int idx = ColumnsNameData.IndexOf(":");
                            string ColumnsNameString = ColumnsNameData.Substring(0, idx - 1).Replace("\"", "");
                            if (!ColumnsName.Contains(ColumnsNameString))
                            {
                                ColumnsName.Add(ColumnsNameString);
                            }
                        }
                        catch (Exception ex)
                        {
                            throw new Exception(string.Format("Error Parsing Column Name : {0}", ColumnsNameData));
                        }
                    }
                    break;
                }
                foreach (string AddColumnName in ColumnsName)
                {
                    dt.Columns.Add(AddColumnName);
                }
                foreach (string jSA in jsonStringArray)
                {
                    string[] RowData = Regex.Split(jSA.Replace("{", "").Replace("}", ""), ",");
                    DataRow nr = dt.NewRow();
                    foreach (string rowData in RowData)
                    {
                        try
                        {
                            int idx = rowData.IndexOf(":");
                            string RowColumns = rowData.Substring(0, idx - 1).Replace("\"", "");
                            string RowDataString = rowData.Substring(idx + 1).Replace("\"", "");
                            nr[RowColumns] = RowDataString;
                        }
                        catch (Exception ex)
                        {
                            continue;
                        }
                    }
                    dt.Rows.Add(nr);
                }
            }
            return dt;

        }

        //public DataSet ExecSql(string SQL, List<QUERY_PARAM> ParamsList, out bool status, out string ErrorMsg)
        //{
        //    DataSet Result = new DataSet();
        //    String constr = GetConnectionString();
        //    SqlConnection conn = new SqlConnection(constr);
        //    try
        //    {
        //        conn.Open();
        //        // Start a transaction as it is required to work with cursors in PostgreSQL
        //        SqlCommand command = new SqlCommand(SQL, conn);
        //        command.CommandType = CommandType.Text;
        //        command.CommandTimeout = 0;
        //        // Parameter
        //        if (ParamsList != null && ParamsList.Count > 0)
        //        {
        //            for (int i = 0; i < ParamsList.Count;i++ )
        //            {
        //                if (ParamsList[i].col_value==null)
        //                {
        //                    ParamsList[i].col_value = "";
        //                }
        //                command.Parameters.AddWithValue(ParamsList[i].col_name, ParamsList[i].col_value);
        //            }
        //               // command.Parameters.Add(ParamsList);
        //        }
        //        // Output the rows of the first result set
        //        SqlDataAdapter dsAdp = default(SqlDataAdapter);
        //        dsAdp = new SqlDataAdapter(command);

        //        dsAdp.Fill(Result);
        //        conn.Close();
        //        status = true;
        //        ErrorMsg = "Success";
        //        //return Result;
        //    }
        //    catch (Exception ex)
        //    {
        //        try
        //        {
        //            // transaction.Rollback();
        //            ErrorMsg = ex.Message;
        //            status = false;
        //        }
        //        catch (Exception ex2)
        //        {
        //            ErrorMsg = ex2.Message;
        //            status = false;
        //        }
        //    }

        //    return Result;
        //}
    }



}
