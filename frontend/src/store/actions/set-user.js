import { ACTION_TYPE } from "./action-type"; //импортируем модель

//создаем функцию которая будет передовать в редакс данные

export const setUser = (user) => ({
    type: ACTION_TYPE.SET_USER,
    payload: user,
});
