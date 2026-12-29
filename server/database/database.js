
const Database = require("better-sqlite3");
const path = require("path");
const fs = require("fs");

const userManager = require("./user_manager")


/**
 * Stores the error message of the last function call
 */
module.exports.errorMessage = "";


/** @enum {number} */
module.exports.UserRoles = Object.freeze({
    OWNER: 1,
    VIEWER: 2,
});



//
// Connection management
//

let DB;
let isInHarness = false;

/**
 * Initialises the database connection
 * **It must be called before any database operations**
 */
module.exports.init = async function () {
    module.exports.errorMessage = "";

    // Get command line arguments
    const args = process.argv.slice(2);

    // Database starts fresh
    if (args.includes("--fresh")) {
        try {
            fs.unlinkSync(path.join(__dirname, "database.sqlite"));
        } catch (err) {
            if (err.code !== 'ENOENT') throw err;
        }
    }

    DB = new Database(path.join(__dirname, "database.sqlite"));

    DB.pragma("foreign_keys = ON");
    DB.pragma("synchronous = NORMAL");

    // Initialise tables
    const databaseStructure = fs.readFileSync(path.join(__dirname, "database_structure.sql"), "utf-8");

    try {
        DB.exec(`BEGIN IMMEDIATE`);
        DB.exec(databaseStructure);
        DB.exec(`COMMIT`);
    } catch (err) {
        DB.exec(`ROLLBACK`);
        console.log("Unable to setup the database", err);
    }

    if (args.includes("--demo-user")) {
        module.exports.call(module.exports.createUser, "demouser", "123456");
    }
}

/**
 * Closes the database connection
 */
module.exports.destroy = function () {
    DB.close();
}

/**
 * NOTE: The `call` method should have been a decorator...
 */

/**
 * Executes a database function and handles database errors
 * Any error messages will be stored in `db.errorMessage`
 * @param {function} fn A db function to execute
 * @param  {...any} args Arguments for the specified db function
 * @returns {any} Returns what the db function would return.
 * If NULL is returned, it means there was an error
 */
module.exports.call = function (fn, ...args) {
    isInHarness = true;

    module.exports.errorMessage = "";

    try {
        DB.exec(`BEGIN IMMEDIATE`);

        const result = fn(...args);

        if (result === null) {
            DB.exec(`ROLLBACK`);
        } else if (result === undefined) {
            console.log(`Function '${fn.name}()' is not implemented yet!`);
            DB.exec(`ROLLBACK`);
        } else {
            DB.exec(`COMMIT`);
        }

        return result;

    } catch (err) {
        module.exports.errorMessage = `Database error: ${err}`;

        if (DB.inTransaction) {
            DB.exec(`ROLLBACK`);
        }

        return null;

    } finally {
        isInHarness = false;
    }
}



//
// User data management
//

/**
 * Registers a new user
 * @param {string} username The new user's username
 * @param {string} password  The new user's plain text password
 * @returns {number|null} The new user's ID or NULL on error
 */
module.exports.createUser = function createUser(username, password) {
    if (!isInHarness) {
        console.error("Use call() instead of calling directly!")
        return null;
    }

    const user = DB.prepare(`SELECT id FROM users WHERE username = ?`).get(username);

    if (user !== undefined) {
        module.exports.errorMessage = "Username already taken!";
        return null;
    }

    const {hash, salt} = userManager.getPasswordHash(password);

    const result = DB.prepare(`
        INSERT INTO users (
            username, password_hash, password_salt
        ) VALUES (
            ?, ?, ?
        )
    `).run(username, hash, salt);

    return result?.lastInsertRowid ?? null;
}

/**
 * Returns with all data in the `user` table for the specified user
 * @param {number} userId The ID of a user
 * @returns {object|null} User data, or NULL on error
 */
module.exports.getUserById = function getUserById(userId) {
    if (!isInHarness) {
        console.error("Use call() instead of calling directly!")
        return null;
    }

    return DB.prepare(`SELECT * FROM users WHERE id = ?`).get(userId) ?? null;
}

/**
 * Returns with all data in the `user` table for the specified user
 * @param {string} username The username of a user
 * @returns {object|null} User data, or NULL on error
 */
module.exports.getUserByUsername = function getUserByUsername(username) {
    if (!isInHarness) {
        console.error("Use call() instead of calling directly!")
        return null;
    }

    return DB.prepare(`SELECT * FROM users WHERE username = ?`).get(username) ?? null;
}

/**
 * Returns with a list of user IDs representing this user's friends
 * @param {number} userId The ID of a user to get the firends list
 * @returns {array|null} Firends list, or NULL on error
 */
module.exports.getUserFriends = function getUserFriends(userId) {
    if (!isInHarness) {
        console.error("Use call() instead of calling directly!")
        return null;
    }
    // Join firends, return IDs
}


//
// Event data management
//

/**
 * Creates a new event
 * @param {string} title The name of the event
 * @param {string} description The description of the event
 * @param {string} description The description of the event
 * @returns {number|null} The ID of the newly created event, or NULL on error
 */
module.exports.createEvent = function createEvent(title, rangeStart, rangeEnd, expiresAt, description = "") {
    if (!isInHarness) {
        console.error("Use call() instead of calling directly!")
        return null;
    }

    const result = DB.prepare(`
        INSERT INTO events (
            title, description,
            date_range_start, date_range_end, expires_at
        ) VALUES (
            ?, ?, ?, ?, ?
        )
    `).run(title, description, rangeStart, rangeEnd, expiresAt);

    return result?.lastInsertRowid ?? null;
}

/**
 * Connects a user to an event
 * @param {number} userId The ID of a suser to ocnnect to the event
 * @param {number} eventId The ID of the event to connect 
 * @param {UserRoles} role Role of this user (The `UserRoles` enum contains accepted values)
 */
module.exports.addUserToEvent = function addUserToEvent(userId, eventId, role = module.exports.UserRoles.VIEWER) {
    if (!isInHarness) {
        console.error("Use call() instead of calling directly!")
        return null;
    }

    // Check if connection already exists
    // Add conenction
}



/**
 * Updates
 * @param {string} date The date to mark (YYY-MM-DD ISO-8601)
 * @param {boolean} status The status of the date (marked, or unmarked)
 * @param {number} eventId The event to mark at
 * @returns {true|null} The ID of the newly created event, or NULL on error
 */
module.exports.setDate = function setDate(date, status, eventId, userId) {
    if (!isInHarness) {
        console.error("Use call() instead of calling directly!")
        return null;
    }

    // status == true: insert, otherwise delete
}



//
// Debug functions
//

module.exports.DEBUG_getUserFriends = function DEBUG_getUserFriends() {
    // Later getUserFriends will be used

    return require("./data.json");
}
