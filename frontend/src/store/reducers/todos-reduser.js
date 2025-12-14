import { ACTION_TYPE } from "../actions/action-type"; //импортируем модель

const initialState = [];

export const todosReducer = (state = initialState, action) => {
    console.log("todosResucer", action.payload);
    switch (action.type) {
        case ACTION_TYPE.FETCH_TASKS:
            return action.payload; // payload = массив задач
        case ACTION_TYPE.ADD_TASK:
            return [...state, action.payload];
        case ACTION_TYPE.ADD_IMAGE:
            return state.map((task) => {
                if (task._id === action.payload.id) {
                    return {
                        ...task,
                        images: [...task.images, action.payload.imageUrl],
                    };
                }
                return task;
            });
        case ACTION_TYPE.DELETE_IMAGE:
            return state.map((task) => {
                if (task._id === action.payload.id) {
                    // ← вот здесь обновляешь только НУЖНУЮ задачу
                    return {
                        ...task,
                        images: task.images.filter(
                            (img) => img !== action.payload.imageUrl,
                        ),
                    };
                }

                // ← все остальные задачи должны вернуться без изменения
                return task;
            });
        case ACTION_TYPE.ADD_COMMENTS: {
            return state.map((task) => {
                if (task._id === action.payload.id) {
                    return {
                        ...task,
                        comments: [...task.comments, action.payload.comment],
                    };
                }
                return task;
            });
        }
        case ACTION_TYPE.DELETE_COMMENT: {
            return state.map((task) => {
                if (task._id === action.payload.taskId) {
                    return {
                        ...task,
                        comments: task.comments.filter(
                            (comment) =>
                                comment._id !== action.payload.commentId,
                        ),
                    };
                }
                return task;
            });
        }
        case ACTION_TYPE.UPDATE_TODO:
            return state.map((item) =>
                item._id === action.payload._id ? action.payload : item,
            );
        case ACTION_TYPE.DELETE_TASK:
            return state.filter((item) => item._id !== action.payload);

        default:
            return state; // обязательно!
    }
};
