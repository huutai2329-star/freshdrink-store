// Kết nối MySQL/MariaDB (hỗ trợ cả XAMPP local và biến môi trường Railway / Render / Cloud)
const mysql = require("mysql2/promise");

const connUrl = process.env.MYSQL_URL || process.env.DATABASE_URL;
const sslOpt = process.env.DB_SSL === "true" ? { rejectUnauthorized: false } : undefined;

const pool = connUrl
  ? mysql.createPool({
      uri: connUrl,
      charset: "utf8mb4",
      waitForConnections: true,
      connectionLimit: 10,
      dateStrings: false,
      ...(sslOpt ? { ssl: sslOpt } : {})
    })
  : mysql.createPool({
      host: process.env.DB_HOST || process.env.MYSQLHOST || "127.0.0.1",
      port: Number(process.env.DB_PORT || process.env.MYSQLPORT || 3306),
      user: process.env.DB_USER || process.env.MYSQLUSER || "root",
      password: process.env.DB_PASSWORD ?? process.env.MYSQLPASSWORD ?? "",
      database: process.env.DB_NAME || process.env.MYSQLDATABASE || "freshdrink_store",
      charset: "utf8mb4",
      waitForConnections: true,
      connectionLimit: 10,
      dateStrings: false,
      ...(sslOpt ? { ssl: sslOpt } : {})
    });

module.exports = pool;
