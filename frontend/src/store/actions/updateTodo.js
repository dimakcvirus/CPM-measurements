import { ACTION_TYPE } from "./action-type";

export const updateTodo = (todo) => ({
    type: ACTION_TYPE.UPDATE_TODO,
    payload: todo,
});
