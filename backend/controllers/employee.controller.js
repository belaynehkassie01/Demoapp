// import employee service
const employeeService = require('../services/employee.service');
// a function to handle the add employee request
async function addEmployee(req, res) {
    const employeeAdded = await employeeService.addEmployee(req.body);
    
    if (employeeAdded) {
        const response = {
            status: 'success',
            message: 'Employee added successfully'
        };
        res.status(200).json(response);
    } else {
        const response = {
            status: 'error',
            message: 'Employee already exists'
        };
        res.status(403).json(response);
    }

}

module.exports = { addEmployee };