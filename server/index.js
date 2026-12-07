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

// Setup express.js
app.set("views", "./public");
app.use(express.static("public"));

//***************
//* GET methods *
//***************

// Pages

app.get("/", function (req, res) {
    res.redirect("/index");
});


app.get("/index", function (req, res) {
    res.render("index");
});


app.get("/register", function (req, res) {
    res.render("register");
});


app.get("/login", function (req, res) {
    res.render("login");
});


app.get("/dashboard", function (req, res) {
    res.render("dashboard");
});


app.get("/event-creation", function (req, res) {
    res.render("event-creation");
});

// Data endpoints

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


app.post("/new-event", function (req, res) {
    // New event creation form
    res.json({});
});


app.post("/set-date", function (req, res) {
    // A user marked a date so it is available for them
    res.json({});
});

