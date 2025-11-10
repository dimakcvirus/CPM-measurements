const jwt = require("jsonwebtoken");

const SECRET_KEY = "testSecret";

const generate = (data) => {
    return jwt.sign(data,SECRET_KEY, { expiresIn: "1d" });

};

const verify = (token) => {
    return jwt.verify(token, SECRET_KEY);
};

module.exports = {
    generate,
    verify,
};
