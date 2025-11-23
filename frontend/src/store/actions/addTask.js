import { ACTION_TYPE } from "./action-type"; //импортируем модель

//создаем функцию которая будет передовать в редакс данные

export const addTodos = (task) => ({
    type: ACTION_TYPE.ADD_TASK,
    payload: task,
});
