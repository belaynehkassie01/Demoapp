//import express module
const express = require('express');
//import routes
const routes = require('./');
//import installer controller
const installerController = require('../controllers/installer.controller');
//create a get route to handle the install request
routes.get('/install', installerController.installDirectFromApi);

//export the router object
module.exports = routes;