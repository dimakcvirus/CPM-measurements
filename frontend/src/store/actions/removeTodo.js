import { ACTION_TYPE } from "./action-type";

export const removeTodo = (id) => ({
    type: ACTION_TYPE.DELETE_TASK,
    payload: id,
});
