/**
 * Prepares a string for further processing
 * @param {String} str The string to prepare
 * @returns {String|null} The prepared string or null on error
 */
function prepare(str) {
    if (typeof str !== "string") return null;
    return str.trim();
}

/********************/
/* NUMBER FUNCTIONS */
/********************/

/**
 * Checks if the provided string is an integer
 * @param {String} str A string to check
 * @returns {Boolean}
 */
module.exports.isInteger = function (str) {
    if (typeof str !== "string") return false;
    str = this.prepare(str);
    if (str === "") return false;

    return str.match("^-?[0-9]+$") !== null;
}

/**
 * Checks if the provided string is an float (must have a separator)
 * @param {String} str A string to check
 * @returns {Boolean}
 */
module.exports.isFloat = function (str) {
    if (typeof str !== "string") return false;
    str = this.prepare(str);
    if (str === "") return false;

    return str.match("^-?[0-9]+[\.,][0-9]+$") !== null;
}

/**
 * Checks if the provided string is a number (either an integer or a float)
 * @param {String} str A string to check
 * @returns {Boolean}
 */
module.exports.isNumber = function (str) {
    if (typeof str !== "string") return false;
    str = this.prepare(str);
    if (str === "") return false;

    return str.match("^-?[0-9]+[\.,]?[0-9]+$") !== null;
}

/**
 * Checks if the provided number is in the range: [min;max]
 * @param {Number} num The number to check
 * @param {Number} min The bottom of the range (inclusive)
 * @param {Number} max the top of the range (inclusive)
 * @returns {Boolean}
 */
module.exports.isInRange = function (num, min = -Infinity, max = Infinity) {
    if (typeof num !== "number") return false;
    return num >= min && num <= max;
}

/**
 * Attempts to convert a string into a number. It returns null on failure
 * @param {String} str The string to convert
 * @returns {Number|null} The converted value or null on error
 */
module.exports.convertToNumber = function (str) {
    if (this.isInteger(str)) {
        return parseInt(str);
    }

    if (this.isFloat(str)) {
        return parseFloat(str);
    }

    return null;
}

/********************/
/* STRING FUNCTIONS */
/********************/

/**
 * Checks if the length f the provided string is in the range: [min;max]
 * @param {String} str The string to check
 * @param {Number} min The bottom of the length range (inclusive)
 * @param {Number} max The top of the length range (inclusive)
 * @returns {Boolean}
 */
module.exports.hasLength = function (str, min = 1, max = 512) {
    if (typeof str !== "string") return false;
    return str.length >= min && str.length <= max;
}

/********************/
/* COMPLEX FUNCTIONS */
/********************/

/**
 * Checks if the provided string is a date
 * @param {String} str A string to check
 * @returns {Boolean}
 */
module.exports.isDate = function (str) {
    if (typeof str !== "string") return false;
    str = this.prepare(str);
    if (str === "") return false;

    return str.match("^([0-9]{4,}(?:-[0-9]{2}){2})T((?:[0-9]{2}:){2}[0-9]{2}\.[0-9]{3})Z$") !== null;
}

/**
 * Attempts to convert a string into a date. It returns null on failure
 * @param {String} str The string to convert
 * @returns {Number|null} The converted value or null on error
 */
module.exports.convertToDate = function (str) {
    if (this.isDate(str)) {
        let Date = this.isDate(str);
        let year = Date.split("T")[0].split("-")[0];
        let month = Date.split("T")[0].split("-")[1];
        let day = Date.split("T")[0].split("-")[2];

        let hour = Date.split("T")[1].split(".")[0].split(":")[0];
        let minute = Date.split("T")[1].split(".")[0].split(":")[1];
        let second = Date.split("T")[1].split(".")[0].split(":")[2];

        let jsDate = new Date(year, month, day, hour, minute, second);
        return jsDate;
    }
    return null;
}

/**
 * Checks if the provided string is an email
 * @param {String} str A string to check
 * @returns {Boolean}
 */
module.exports.isEmail = function (str) {
    if (typeof str !== "string") return false;
    str = this.prepare(str);
    if (str === "") return false;

    return str.match("[a-zA-Z][\.+_\w\d]*@[\w\d]+\.[\w\d]{2, 5}") !== null;
}

/*************************************/
/* FORM VALIDATORFUNCTIONS */
/*************************************/

module.exports.FORMS = {
    event: { title: "string", description: "string", start: "date", end: "date", expires: "date", visibility: "string", username: "*string" },
    register: { username: "string", password: "string", confirmPassword: "string", nickname: "string", email: "email", visibility: "string" },
    login: { username: "string", password: "string", email: "email" }
}


module.exports.isValidData = function isValidData(obj, dataFormat) {
    //check obj based on dataFormat

    for (const key in obj) {
        if (typeof (obj[key]) !== dataFormat[key]) { return false }
    }

    return true;
}