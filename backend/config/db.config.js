//import sql module
const mysql = require('mysql2/promise');
//create a connection object with .env file
const connection = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME
});
//create the connection pool
const pool = mysql.createPool(dgConfig);
//create an async function to connect to the database
async function query(sql, params) {
    const [rows] = await pool.execute(sql, params);
    return rows;
    
}

//export the connection object
module.exports={
    query}


