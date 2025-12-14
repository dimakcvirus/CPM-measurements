const mongoose = require("mongoose");
const roles = require("../constanst/roles.js");

const UserSchema = new mongoose.Schema(
  {
    login: { type: String, required: true },
    password: { type: String, required: true },
    role: { type: String, default: roles.MANAGER },
  },
  { timestamps: true }
);

const User = mongoose.model("User", UserSchema);
module.exports = User;
