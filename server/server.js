const express = require("express");
const path = require("path");
const http = require("http");
const db = require("./database/database")

const app = express();

process.on("SIGTERM", function () {
    console.log("Forced Shutdown");
    db.destroy();
});

process.on("SIGINT", function () {
    console.log("Server shuting down...");
    db.destroy();
});

// Start the HTTP server
const PORT = process.env.PORT || 5500; // $PORT env. variable, or 5500
let server = app.listen(PORT, function () {
    console.log("Server running on port:", PORT);
});

server.keepAliveTimeout = 12000;

db.init();

// Serve the public directory
app.use(express.static(path.join(__dirname, "..", "public"), {
    extensions: ["html"],
}));

//***************
//* GET methods *
//***************

app.get("/events", function (req, res) {
    // Event list for a user
    events = db.getUserEvents(req)
    res.json(events);
});

app.get("/events/:id", function (req, res) {
    // The details for an event
    const events = db.getUserEvents(req)
    const event = events.find(c => c.id === Number(req.params.id));
    if (!event) {
        console.log(`Error: event not found`);
        return res.status(404).json({ error: "No event with id " + req.params.id });
    }
    res.json({ event });
})

app.get("/days", function (req, res) {
    // List of days marked for available to an event
    res.json({});
});


//****************
//* POST methods *
//****************


app.post("/register", function (req, res) {
    // A user wants to register
    const newUser = req.body; //{username:"", password:"", confirmPassword:"", nickname:"", email:"", visibility:""}
        if (isValidData(newUser)) {
        db.createUser(newUser)
        res.json("User profile created succesfully");
    }
    res.json("User profile creation failed");
});


app.post("/login", function (req, res) {
    // A user wants to login
    let Username = req.body

    const user = db.getUserByUsername(Username)



    res.status(404).json({ error: `Login failed` });
});


app.post("/create-event", function (req, res) {
    // New event creation form
    const newEvent = req.body; //{title:"", description:"", start:"", end:"", expires:"", visibility:"", username:[""]}
    if (validator.isValidData(newEvent,validator.FORM.event)) {
        db.createEvent(newEvent)
        res.json("Event created succesfully");
    }
    res.json("Event creation failed");
});


app.post("/set-date", function (req, res) {
    // A user marked a date so it is available for them
    let request = req.body // TODO sanitization
    for (const element of request) {
        
    }
    db.setDate(request.day.date, request.day.status, request.event_id, request.user_id);
    res.json({});
});
