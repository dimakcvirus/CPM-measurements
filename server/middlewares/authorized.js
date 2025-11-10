const User =  require('../models/User')
const {verify} = require("../helpers/token")



module.exports= async function (request,response,next){
    try {
        const token = request.cookies.token;
        if (!token) return res.redirect('/');

        const tokenData = verify(token);
        const user = await User.findOne({ _id: tokenData.id });

        if (!user) return response.status(401).json({ error: "User not found" });

        request.user = user; // теперь пользователь добавлен в req
        next(); // пропускаем запрос дальше
    } catch (err) {
        response.status(401).json({ error: "Invalid token" });
    }
}
