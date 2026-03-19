const mysql = require("mysql2");

const mysqlConnection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Nizam@17",
  database: "admin_nizam"
}).promise();


mysqlConnection.connect((err) => {
  if (err) {
    console.log(`error in db connection ${err.message}`);
  }

  console.log("Mysql connected")
})


module.exports = mysqlConnection;