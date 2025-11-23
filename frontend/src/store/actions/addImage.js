import { ACTION_TYPE } from "./action-type"; //импортируем модель

//создаем функцию которая будет передовать в редакс данные

export const addImage = (id,imageUrl) => ({
    type: ACTION_TYPE.ADD_IMAGE,
    payload: { id, imageUrl },

});

