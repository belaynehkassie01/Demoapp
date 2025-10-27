//import express module
const express = require('express');
//create a router object
const router = express.Router();
//import the login controller
const loginController = require('../controllers/login.controller');
//create a route to handle the login request
router.post('/login', loginController.logIn);
//export the router object
module.exports = router;