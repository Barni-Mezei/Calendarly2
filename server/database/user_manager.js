const crypto = require("crypto");

/**
 * Returns with the hash of the provided password
 * @param {String} password The password to hash
 * @param {String} salt An optional salt for the hashing algorithm
 * @returns {Object} The hash and salt of the password
 */
module.exports.getPasswordHash = function(password, salt = null) {
    const slt = salt ?? crypto.randomBytes(4).toString("hex");
    const hash = crypto.createHmac("sha512", slt).update(password).digest("hex");

    return {
        hash: hash,
        salt: slt,
    }
}

/**
 * Compares a plain text password and it's coresponging hash 
 * @param {String} password A password in plain text
 * @param {String} hash The hashed version of the password
 * @returns {Boolean} Does the hash belong to this password
 */
module.exports.checkPassword = function(password, hash) {
    let passwordHash = this.getPasswordHash(password);

    return password.trim() === passwordHash.trim();
}