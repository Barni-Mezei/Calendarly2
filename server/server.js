const express = require("express");
const path = require("path");
const http = require("http");
const db = require("./database/database")

const app = express();

// Start the HTTP server
const PORT = process.env.PORT || 5500; // $PORT env. variable, or 5500

let server = app.listen(PORT, function () {
    console.log("Server running on port:", PORT);
});

server.on("error", (err) => {
    console.error("Server failed to start:", err);
});

server.keepAliveTimeout = 12000;


// TODO: Error check db call
db.init();


// Handle server stops
process.on("SIGTERM", function () {
    db.destroy();
    process.exit(0);
});

process.on("SIGINT", function () {
    console.log("\b\bServer shutting down...");
    db.destroy();
    process.exit(0);
});



// Serve the public directory
app.use(express.static(path.join(__dirname, "..", "public"), {
    extensions: ["html"],
}));

//***************
//* GET methods *
//***************

app.get("/api/friendslist", function (req, res) {
    // Event list for a user
    friends = db.call(db.getUserFriends, req);
    res.json(friends);
});

app.get("/api/events", function (req, res) {
    // Event list for a user
    events = db.call(db.getUserEvents, req);
    res.json(events);
});

app.get("/api/events/:id", function (req, res) {
    // The details for an event
    // TODO: Error check db call
    const event = db.call(db.getEventById, Number(req.params.id));
    if (event === null) {
        console.log(`Error: event not found`);
        return res.status(404).json({ error: db.errorMessage });
    }
    res.json({ event });
})

app.get("/api/events/:id/days", function (req, res) {
    // List of days marked for available to an event
    let markedDays = [];
    const event = db.call(db.getEventById, Number(req.params.id));
    const eventDates = db.call(db.getDatesByEventId, Number(req.params.id));
    for (const element of eventDates) {
        if(!markedDays.date.includes) {
            markedDays.push(element.date);
        }
    }
    res.json({markedDays});
});

app.get("/api/friendslist/:id", function (req, res) {
    // List of the user's friends
    const friends = db.call(db.DEBUG_getUserFriends, Number(req.params.id)); //the :id here is the User's id who's friends we are searching

    res.json({friends});
});


//****************
//* POST methods *
//****************


app.post("/api/register", function (req, res) {
    // A user wants to register
    const newUser = req.body; //{username:"", password:"", confirmPassword:"", nickname:"", email:"", visibility:""}
    if (isValidData(newUser)) {
        // TODO: Error check db call
        let id = db.call(db.createUser, newUser.username, newUser.password);
        if(id === null){res.json("User profile creation failed")}
        res.json("User profile created succesfully");
    }
    res.json("User profile creation failed");
});


app.post("/api/login", function (req, res) {
    // A user wants to login
    let Username = req.body; //{ username: "", password: "", email: "" }

    // TODO: Error check db call
    const user = db.call(db.getUserByUsername, Username);
    const UserLogin = req.body
    if (user.hash === db.getHash(UserLogin.password))


        res.status(404).json({ error: `Login failed` });
});


app.post("/api/create-event", function (req, res) {
    // New event creation form
    const newEvent = req.body; //{title:"", description:"", start:"", end:"", expires:"", visibility:"", username:[""]}
    if (validator.isValidData(newEvent, validator.FORM.event)) {
        // TODO: Error check db call
        db.call(createEvent, newEvent);
        res.json("Event created succesfully");
    }
    res.json("Event creation failed");
});


app.post("/api/set-date", function (req, res) {
    // A user marked a date so it is available for them
    let request = req.body // TODO sanitization
    for (const element of request) {

    }
    // TODO: Error check db call
    db.call(setDate, request.day.date, request.day.status, request.event_id, request.user_id);
    res.json({});
});
