import { ACTION_TYPE } from "./action-type";

export const deleteComment = (taskId, commentId) => ({
    type: ACTION_TYPE.DELETE_COMMENT,
    payload: { taskId, commentId },
});

