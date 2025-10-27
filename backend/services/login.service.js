//import db connection
const connection = require('../config/db.config.js');
// a function to handle the login request
async function logIn(employeeData) {
    try {
        const sql = 'SELECT * FROM employee_test WHERE email = `${employeeData.email}` AND password = `${employeeData.password}`';
        const result = await connection.query(sql);
        if (result.length > 0) {
            return result[0];
        } else {
            return null;
        }
        
    } catch (error) {
        console.log(error);
        
    }
}

module.exports = {
    logIn
}