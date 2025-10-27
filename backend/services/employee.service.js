//import db connection
const connection = require('../config/db.config.js');

//a function to handle the add employee request
async function addEmployee(employeeData) {
    try {
        const sql = 'SELECT * FROM employee_test WHERE email = ?';
        const result = await connection.query(sql, [employeeData.email]);
        if (result.length > 0) {
            return false;
        } else {
            const sql = 'INSERT INTO employee_test (first_name, last_name, email, password) VALUES( `${employeeData.first_name}`, `${employeeData.last_name}`, `${employeeData.email}`, `${employeeData.password}`) )';

            const result = await connection.query(sql);
            if (result.insertId > 0) {
                const insertedId = result.insertId;
                return insertedId;
            } else {
                return null;
            }
        }
        
    } catch (error) {
        console.log(error);
        
    }
}

module.exports = { addEmployee };
