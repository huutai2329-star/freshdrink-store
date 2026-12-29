// Kết nối MySQL/MariaDB (XAMPP mặc định: user root, mật khẩu rỗng, port 3306)
const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: process.env.DB_HOST || "127.0.0.1",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "freshdrink_store",
  charset: "utf8mb4",
  waitForConnections: true,
  connectionLimit: 10,
  dateStrings: false
});

module.exports = pool;
