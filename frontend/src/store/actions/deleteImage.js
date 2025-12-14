import { ACTION_TYPE } from "./action-type"; //импортируем модель

//создаем функцию которая будет передовать в редакс данные

export const deleteImage = (id, imageUrl) => ({
    type: ACTION_TYPE.DELETE_IMAGE,
    payload: { id, imageUrl },
});
