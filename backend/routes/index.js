//import express
const express = require('express');
//create a router object
const router = express.Router();
//import the login route
const loginRoute = require('./login.routes');
//import the employee route
const employeeRoute = require('./employee.routes');
//add the login route to the middleware
router.use( loginRoute);
//add the employee route to the middleware
router.use(employeeRoute);
//import installer route
const installerRoute = require('./installer.routes');
//add the installer route to the middleware
router.use(installerRoute);
//export the router object
module.exports = router;