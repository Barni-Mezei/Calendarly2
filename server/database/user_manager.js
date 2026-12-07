const crypto = require("crypto");

module.exports.getPasswordHash = function(password) {
    const salt = crypto.randomBytes(4).toString("hex");
    const hash = crypto.createHmac("sha512", salt).update(password).digest("hex");

    return {
        hash: hash,
        salt: salt,
    }
}

module.exports.heckPassword = function(password, hash) {
    let passwordHash = this.getPasswordHash(password);

    return password.trim() === passwordHash.trim();
}