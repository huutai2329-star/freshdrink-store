const fs = require("fs");
const path = require("path");
const mysql = require("mysql2/promise");

async function main() {
  const uri = process.argv[2] || process.env.MYSQL_PUBLIC_URL || process.env.MYSQL_URL;
  if (!uri) {
    console.error("Vui lòng truyền MYSQL_PUBLIC_URL. Ví dụ: node init-db.js \"mysql://root:pass@host:port/railway\"");
    process.exit(1);
  }

  const sqlPath = path.join(__dirname, "freshdrink_store.sql");
  let sql = fs.readFileSync(sqlPath, "utf8");
  sql = sql
    .replace(/^\s*DROP\s+DATABASE\s+IF\s+EXISTS\s+freshdrink_store\s*;\s*$/gim, "")
    .replace(/^\s*CREATE\s+DATABASE\s+.*?;\s*$/gim, "")
    .replace(/^\s*USE\s+freshdrink_store\s*;\s*$/gim, "");

  const conn = await mysql.createConnection({
    uri,
    multipleStatements: true,
    charset: "utf8mb4"
  });

  try {
    await conn.query(sql);
    const [tables] = await conn.query("SHOW TABLES");
    console.log("Nạp database thành công! Các bảng đã tạo:", tables.map(t => Object.values(t)[0]).join(", "));
  } finally {
    await conn.end();
  }
}

main().catch(err => {
  console.error("Lỗi nạp database:", err.message);
  process.exit(1);
});
