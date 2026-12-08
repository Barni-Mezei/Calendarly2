
const sqlite3 = require("sqlite3");
const fs = require("fs");

const userManager = require("./user_manager")


/**
 * Stores the error message of the last function call
 */
module.exports.errorMessage = "";


/** @enum {Number} */
module.exports.UserRoles = Object.freeze({
    OWNER: 1,
    VIEWER: 2,
});



//
// Connection management
//

let DB = null;

module.exports.init = function () {
    module.exports.errorMessage = "";

    DB = new sqlite3.Database("database.sqlite");

    // Initialise tables
    const databaseStructure = fs.readFileSync("server/database/database_structure.sql", "utf-8");
    DB.exec(databaseStructure);

    const args = process.argv.slice(2);

    if (args.includes("--demo-user")) {
        console.log("Adding demo user");
    }
}

module.exports.destroy = function () {
    DB.close();
}


//
// User data management
//

/**
 * Registers a new user
 * @param {String} username The new user's username
 * @param {String} password  The new user's plain text password
 * @returns {Integer|null} The new user's ID or NULL on error
 */
module.exports.createUser = function(username, password) {
    module.exports.errorMessage = "";
    // Check if user exists
    // Check username validity
    // hash password
    // insert
    //return ststus
}

/*

// Insert
const insert = db.prepare('INSERT INTO users (name, email) VALUES (?, ?)');
insert.run('Ada', 'ada@example.com');

// Read one row
const user = db.prepare('SELECT * FROM users WHERE id = ?').get(1);

// Read all rows
const all = db.prepare('SELECT id, name FROM users').all();


*/

/**
 * Returns with all data in the `user` table for the specified user
 * @param {Number} userId The ID of a user
 * @returns {Object|null} User data, or NULL on error
 */
module.exports.getUserById = function(userId) {
    module.exports.errorMessage = "";
    // Get user form table
}

/**
 * Returns with all data in the `user` table for the specified user
 * @param {String} username The username of a user
 * @returns {Object|null} User data, or NULL on error
 */
module.exports.getUserByUsername = function(username) {
    module.exports.errorMessage = "";
    // Get user form table
}

/**
 * Returns with a list of user IDs representing this user's friends
 * @param {Number} userId The ID of a user to get the firends list
 * @returns {Array|null} Firends list, or NULL on error
 */
module.exports.getUserFriends = function(userId) {
    module.exports.errorMessage = "";
    // Join firends, return IDs
}


//
// Event data management
//

/**
 * Creates a new event
 * @param {String} title 
 * @param {String} description 
 * @returns {Integer|null} The ID of the newly created event, or NULL on error
 */
module.exports.createEvent = function(title, rangeStart, rangeEnd, description = "") {
    module.exports.errorMessage = "";
}

/**
 * COnnects a user
 * @param {Integer} userId The ID of a suser to ocnnect to the event
 * @param {Integer} eventId The ID of the event to connect 
 * @param {UserRoles} role Role of this user (The `UserRoles` enum contains accepted values)
 */
module.exports.addUserToEvent = function(userId, eventId, role = module.exports.UserRoles.VIEWER) {
    // Check if connection already exists
    // Add conenction
}



/**
 * Updates
 * @param {String} date The date to mark (YYY-MM-DDISO-8601)
 * @param {Boolean} status 
 * @param {Integer} eventId 
 * @returns {Integer|null} The ID of the newly created event, or NULL on error
 */
module.exports.setDate = function(date, status, eventId, userId) {
    module.exports.errorMessage = "";

    // status == true: insert, otherwise delete
}