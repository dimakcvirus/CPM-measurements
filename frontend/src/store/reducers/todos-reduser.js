import {
    ACTION_TYPE,
    FETCH_TODOS_SUCCESS,
    FETCH_TODOS_START,
    FETCH_TODOS_FAILURE,
    DELETE_IMAGE_START,
    DELETE_IMAGE_SUCCESS,
    DELETE_IMAGE_FAILURE,
    UPLOAD_CONTENT_START,
    UPLOAD_CONTENT_SUCCESS,
    UPLOAD_CONTENT_FAILURE,
    ADD_TODO_START,
    ADD_TODO_FAILURE,
} from "../actions/action-type"; //импортируем модель

const initialState = {
    todos: [],
    isLoading: false,
    error: null,
};

export const todosReducer = (state = initialState, action) => {
    switch (action.type) {
        case FETCH_TODOS_START:
            return {
                ...state,
                isLoading: true,
                error: null,
            };
        case FETCH_TODOS_SUCCESS:
            return {
                ...state,
                isLoading: false,
                todos: action.payload, // Записываем задачи в поле todos
            };
        case FETCH_TODOS_FAILURE:
            return {
                ...state,
                isLoading: false,
                error: action.payload,
            };

        case ACTION_TYPE.FETCH_TASKS:
            return {
                ...state,
                todos: action.payload, // payload = массив задач
            };
        case ACTION_TYPE.ADD_IMAGE:
            return {
                ...state,
                todos: state.todos.map((task) => {
                    if (task._id === action.payload.id) {
                        return {
                            ...task,
                            images: [...task.images, action.payload.imageUrl],
                        };
                    }
                    return task;
                }),
            };
        case DELETE_IMAGE_START:
            return {
                ...state,
                isLoading: true,
            };
        case DELETE_IMAGE_SUCCESS:
            return {
                ...state,
                isLoading: false,
            };
        case ACTION_TYPE.DELETE_IMAGE:
            return {
                ...state,
                todos: state.todos.map((task) => {
                    if (task._id === action.payload.id) {
                        return {
                            ...task,
                            images: task.images.filter(
                                (img) => img !== action.payload.imageUrl,
                            ),
                        };
                    }
                    return task;
                }),
            };
        case DELETE_IMAGE_FAILURE:
            return {
                ...state,
                isLoading: false,
                error: action.payload,
            };
        case ACTION_TYPE.ADD_COMMENTS: {
            return {
                ...state,
                todos: state.todos.map((task) => {
                    if (task._id === action.payload.id) {
                        return {
                            ...task,
                            comments: [
                                ...task.comments,
                                action.payload.comment,
                            ],
                        };
                    }
                    return task;
                }),
            };
        }
        case ACTION_TYPE.DELETE_COMMENT: {
            return {
                ...state,
                todos: state.todos.map((task) => {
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
                }),
            };
        }
        case ACTION_TYPE.UPDATE_TODO:
            return {
                ...state,
                todos: state.todos.map((item) =>
                    item._id === action.payload._id ? action.payload : item,
                ),
            };
        case ACTION_TYPE.DELETE_TASK:
            return {
                ...state,
                todos: state.todos.filter(
                    (item) => item._id !== action.payload,
                ),
            };

        case UPLOAD_CONTENT_START:
            return { ...state, isLoading: true, error: null };
        case UPLOAD_CONTENT_SUCCESS:
            return { ...state, isLoading: false };
        case UPLOAD_CONTENT_FAILURE:
            return { ...state, isLoading: false, error: action.payload };
        case ADD_TODO_START:
            return { ...state, isLoading: true, error: null };

        case ACTION_TYPE.ADD_TASK:
            return {
                ...state,
                isLoading: false,
                todos: [...state.todos, action.payload],
            };

        case ADD_TODO_FAILURE:
            return { ...state, isLoading: false, error: action.payload };

        default:
            return state; // обязательно!
    }
};
