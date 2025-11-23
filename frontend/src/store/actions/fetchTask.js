import { ACTION_TYPE } from "./action-type"; //импортируем модель

//создаем функцию которая будет передовать в редакс данные

export const fetchTask = (task) => ({
    type: ACTION_TYPE.FETCH_TASK,
    payload: task,
});
