//import .env file
require('dotenv').config();
//import express module
const express = require('express');
//import cors module
const cors = require('cors');
//create an express app
const app = express();
//use cors middleware
app.use(cors());
//create a middleware to parse the request body
app.use(express.json());
//import routes
const routes = require('./routes');
//create a port from the .env file
const port = process.env.PORT;  
//set up listener
app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});