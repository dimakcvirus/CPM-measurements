const bcrypt = require("bcrypt");
const { generate } = require("../helpers/token");
const User = require("../models/User");
const mapUser = require("../helpers/mapUser");

async function register(login, password) {
  const existingUser = await User.findOne({ login });
  if (existingUser) {
    throw new Error("такой пользователь уже существует");
  }
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ login, password: passwordHash });
  return { user };
}

async function authorize(login, password) {
  const user = await User.findOne({ login });
  if (!user) {
    throw new Error("Такова пользователя не существует");
  }
  const resPaswd = await bcrypt.compare(password, user.password);
  if (!resPaswd) {
    throw new Error("Не верный пароль");
  }

  const token = generate({ id: user.id });
  return { token, user };
  //const passwordHash = await bcrypt.hash(password, 10);
}

// получение всех пользователей
async function getAllUsers() {
  const users = await User.find().select("-password");
  return users;
}

//изменение роли пользователя
async function changingTheUserRole(id, newRole) {
  const user = await User.findByIdAndUpdate(
    id,
    { role: newRole },
    { new: true }
  );
  return user;
}

async function deleteUser(id) {
  const deleted = await User.findByIdAndDelete(id);
  return deleted;
}
module.exports = {
  register,
  authorize,
  getAllUsers,
  changingTheUserRole,
  deleteUser,
};
