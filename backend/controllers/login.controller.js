//import the login service
const loginService = require('../services/login.service');
//a function to handle the login request
async function logIn(req, res, next) {
   const employee = await loginService.logIn(req.body);
    if (employee) {
        const response = {
            status: 'success',
            message: 'Employee logged in successfully'
        };
       res.status(200).json(response);
    } else {
        const response = {
            status: 'error',
            message: 'Invalid email or password'
        };
        res.status(403).json(response);
   }
}
//export the login controller
module.exports = {
    logIn
}