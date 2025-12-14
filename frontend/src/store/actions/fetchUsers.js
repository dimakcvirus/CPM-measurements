import { ACTION_TYPE } from "./action-type"; //импортируем модель

//создаем функцию которая будет передовать в редакс данные

export const fetchUsers = (users) => ({
    type: ACTION_TYPE.FETCH_USERS,
    payload: users,
});
