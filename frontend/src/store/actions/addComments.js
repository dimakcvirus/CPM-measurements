import { ACTION_TYPE } from "./action-type"; //импортируем модель

//создаем функцию которая будет передовать в редакс данные

export const addComments = (id,comments) => ({
    type: ACTION_TYPE.ADD_COMMENTS,
    payload: { id, comments },

});

