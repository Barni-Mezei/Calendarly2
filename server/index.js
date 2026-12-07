const express = require("express");
const path = require("path");
const http = require("http");

const app = express();

// Start the HTTP server
const PORT = process.env.PORT || 5500; // $PORT env. variable, or 5500
let server = app.listen(PORT, function () {
    console.log("Server running on port:", PORT);
});

server.keepAliveTimeout = 12000;

// Serve the public directory
app.use(express.static(path.join(__dirname, "..", "public"), {
    extensions: ["html"],
}));   

//***************
//* GET methods *
//***************

app.get("/events", function (req, res) {
    // Event list for a user
    res.json({});
});

app.get("/days", function (req, res) {
    // List of days marked for available to an event
    res.json({});
});


//****************
//* POST methods *
//****************


app.post("/register", function (req, res) {
    // A user wants to register
    res.json({});
});


app.post("/login", function (req, res) {
    // A user wants to login
    res.json({});
});


app.post("/create-event", function (req, res) {
    // New event creation form
    res.json({});
});


app.post("/set-date", function (req, res) {
    // A user marked a date so it is available for them
    res.json({});
});

