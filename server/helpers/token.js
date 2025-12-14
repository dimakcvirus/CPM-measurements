const jwt = require("jsonwebtoken");

const SECRET_KEY = process.env.JWT_SECRET;

if (!SECRET_KEY) {
  throw new Error("JWT_SECRET is not defined in the environment variables");
}

const generate = (data) => {
  return jwt.sign(data, SECRET_KEY, { expiresIn: "1d" });
};

const verify = (token) => {
  return jwt.verify(token, SECRET_KEY);
};

module.exports = {
  generate,
  verify,
};
