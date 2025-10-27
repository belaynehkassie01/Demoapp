//import db connection
const { resolve } = require('path');
const connection = require('../config/db.config.js');
// import fs module
const fs = require('fs');
//a function to handle the install request
async function installDirectFromApi(installData) {
    let query = [];
    let finalMessage = {};

    //query file
    const queryFile = __dirname + '/install-queries.sql';

    let tempLine = '';
    const lines = await fs.readFileSync(queryFile, 'utf-8').split('\n');
    const executed = await new promise((resolve, reject) => {
        lines.forEach((line) => {
            if (line.trim().startsWith('--') || line.trim() === '') {
                //skip if line is a comment or empty
                return;
            }
            tempLine += line;
            if (tempLine.endsWith(';')) {
                //if it has a ; at the end
                const sqlQuery = tempLine.trim();
                queries.push(sqlQuery);
                tempLine = '';
            }
        });
        resolve("queries are added to list ");
    });

    // loop through the queries
    for (let i = 0; i < queries.length; i++) {
        try {
            const result = await connection.query(queries[i]);
            console.log("crated table");
            
        }catch (error) {
            console.log(error);
            finalMessage.message = "Error occured while creating table " + error;
            
        }
    }
   if(!finalMessage.message){
    finalMessage.status = "all tables created";
   }
    return finalMessage;
};

module.exports = { installDirectFromApi };
