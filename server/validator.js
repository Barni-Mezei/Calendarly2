/**
 * Prepares a string for further processing
 * @param {String} str The string to prepare
 * @returns {String|null} The prepared string or null on error
 */
function prepare(str) { //TODO proper sanitizer
    /* TODO LIST
    blacklist every possible mallicius HTML
    when finding one replace it with its whitelisted variant
    */
    const unallowedHTML = ["<", ">", "<script>"];
    const allowedHTML = ["&lt;", "&gt;", ""];
    if (typeof str !== "string") return null;
    let string = str;
    for (let i = 0; i < unallowedHTML.length; i++) {
        string.replaceAll(unallowedHTML[i], allowedHTML[i]);
    }
    return string;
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

    return str.match("^(\d{4,})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})\.\d{3}Z$") !== null;
}

/**
 * Attempts to convert a string into a date. It returns null on failure
 * @param {String} str The string to convert
 * @returns {Number|null} The converted value or null on error
 */
module.exports.convertToDate = function (str) {
    if (this.isDate(str)) {
        let jsDate = new Date(str);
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
    login: { username: "string", password: "string", email: "email" },
    friends: {id: "number", username: "string", friendOf_id: "number"}
}


module.exports.isValidData = function isValidData(obj, dataFormat) {
    //check obj based on dataFormat

    for (const key in obj) {
        if (typeof (obj[key]) !== dataFormat[key]) { return false }
        switch (key) {
            case title: sanitizeString(obj[key])
        }
    }

    return true;
}