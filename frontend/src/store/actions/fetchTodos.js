import { ACTION_TYPE } from "./action-type"; //импортируем модель

//создаем функцию которая будет передовать в редакс данные

export const fetchTodos = (todos) => ({
    type: ACTION_TYPE.FETCH_TASKS,
    payload: todos,
});
