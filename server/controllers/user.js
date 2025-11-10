const bcrypt = require("bcrypt");
const {generate} = require("../helpers/token")
const User = require("../models/User");

async function register(login, password) {
    const existingUser = await User.findOne({login});
    if (existingUser) {
        throw new Error("такой пользователь уже существует");
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({login, password: passwordHash});
    return {user};
}

async function authorize(login, password) {
    const user = await User.findOne({login});
    if (!user) {
        throw new Error("Такова пользователя не существует");
    }
    const resPaswd = await bcrypt.compare(password, user.password);
    if (!resPaswd) {
        throw new Error("Не верный пароль");

    }

    const token = generate({id: user.id})
    return {token,user}
    //const passwordHash = await bcrypt.hash(password, 10);
}

module.exports = {
    register,
    authorize,
};
