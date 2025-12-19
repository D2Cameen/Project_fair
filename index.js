// Loads .env file into process.env
require('dotenv').config();

// import express
const express = require('express');

// import cors
const cors = require('cors');

// import DB connection
const db = require('./db/connection');

// import router
const router = require('./Router/route');

// import middleware
const appMiddleware = require("./Middlewares/appMiddleware");

// import jwt middleware
const jwtMiddleware = require("./Middlewares/jwtMiddleware");

// Create backend application
const pfServer = express();

// Middlewares
pfServer.use(cors());
pfServer.use(express.json());  // Parses JSON request body

// Optional application middleware
// pfServer.use(appMiddleware)

// Connect router (all API routes)
pfServer.use(router);

pfServer.use('/Uploads', express.static('./Uploads'))//to export image from server to client

// Default route for server testing
pfServer.get("/", (req, res) => {
    res.send('<h1> Project Fair is Starting...</h1>');
});

// Port creation
const PORT = process.env.PORT || 4000;

// Start backend server
pfServer.listen(PORT, () => {
    console.log('listening on port ' + PORT);
});
