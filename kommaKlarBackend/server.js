var express = require('./config/express');
var mongoose = require('./config/mongoose');
// var swagger = require('./config/swagger');
const https = require("https");
const fs = require('fs');
const {swaggerDocs, swaggerUI} = require("./config/swagger");

// load environment variables from .env file and load port
require('dotenv').config();
var port = process.env.PORT;


// execute config files
var db = mongoose();
var app = express();

// app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(swaggerDocs));

// load certificates
const sslOptions = {
    key: fs.readFileSync('./ssl/server.key'),
    cert: fs.readFileSync('./ssl/server.crt'),
};


// run server
// app.listen(port);
var httpsServer = https.createServer(sslOptions, app);
httpsServer.listen(3000);
module.exports = app;

console.log('Server is running at https://localhost:' + port + '/');