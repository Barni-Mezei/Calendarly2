
const databaseSync = require("node:sqlite");
const readFileSync = require("node:fs");

const userManager = require("./user_manager")




//
// Connection management
//

module.exports.init = function () {
    const db = new DatabaseSync("database.sqlite");

    const databaseStructure = readFileSync("./database_structure.sql", "utf-8");
    db.exec(databaseStructure);
}

module.exports.destroy = function () {
    // Close the database connection
    db.close();
}


//
// User data management
//


module.exports.createUser = function(username, password) {
    // Check if user exists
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

module.exports.getUserById = function(userId) {
    // Get user form table
}

module.exports.getUserByUsername = function(username) {
    // Get user form table
}


//
// Event data management
//


module.exports.createEvent = function(username) {
    // Check if user exists
    // hash password
    // insert
    //return ststus
}

