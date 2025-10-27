//import express module
const express = require('express');
//create a router object
const routes = express.Router();
//import the employee controller
const employeeController = require('../controllers/employee.controller');
//create a route to handle the add employee request
routes.post('/add-employee', employeeController.addEmployee);
//export the router object
module.exports = routes;