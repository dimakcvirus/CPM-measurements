const User =  require('../models/User')
const {verify} = require("../helpers/token")



module.exports= async function (request,response,next){
    try {
        const token = request.cookies.token; // получаю токен из куков
       // if (!token) return response.redirect('/'); // если ткане нет то перекидывать на страницу авторизации

        const tokenData = verify(token); // проверка  токена   через сикрет пароль который в утилитах
        const user = await User.findOne({ _id: tokenData.id }); // тут сравнивается ид из куков с  сервером

        if (!user) return response.status(401).json({ error: "User not found" });

        request.user = user; // теперь пользователь добавлен в req
        next(); // пропускаем запрос дальше
    } catch (err) {
        response.status(401).json({ error: "Invalid token" });

    }
}
