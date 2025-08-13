// backend/db.js
const mysql = require("mysql2/promise"); // ✅ Use the promise version

const pool = mysql.createPool({
  host: "localhost",
  user: "root",              // use your MySQL username
  password: "",              // your MySQL password (if any)
  database: "futsal_booking" // make sure the DB exists
});

module.exports = pool;
