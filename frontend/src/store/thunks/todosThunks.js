import { request } from "../../utils/request";
import { deleteImage } from "../actions/deleteImage";
import { addImage } from "../actions/addImage";
import { addComments } from "../actions/addComments";
import { updateTodo } from "../actions/updateTodo";
import { addTodos } from "../actions/addTask";
import { deleteComment } from "../actions/deleteComment";
import { removeTodo } from "../actions/removeTodo";

import {
    FETCH_TODOS_START,
    FETCH_TODOS_SUCCESS,
    FETCH_TODOS_FAILURE,
    DELETE_IMAGE_START,
    DELETE_IMAGE_SUCCESS,
    DELETE_IMAGE_FAILURE,
    UPLOAD_CONTENT_START,
    UPLOAD_CONTENT_SUCCESS,
    UPLOAD_CONTENT_FAILURE,
    UPDATE_TODO_START,
    UPDATE_TODO_FAILURE,
    ADD_TODO_START,
    ADD_TODO_FAILURE,
} from "../actions/action-type";

export const fetchTodosThunk = () => async (dispatch) => {
    dispatch({ type: FETCH_TODOS_START });

    try {
        const todos = await request("/todos", "GET");

        dispatch({ type: FETCH_TODOS_SUCCESS, payload: todos });
    } catch (error) {
        dispatch({ type: FETCH_TODOS_FAILURE, payload: error.message });
    }
};

export const deleteImageThunk = (taskId, imageUrl) => async (dispatch) => {
    dispatch({ type: DELETE_IMAGE_START });
    try {
        await request(`/todo/${taskId}/image`, "DELETE", { imageUrl });
        // Диспатчим старый action, который удаляет картинку из стейта
        dispatch(deleteImage(taskId, imageUrl));
        dispatch({ type: DELETE_IMAGE_SUCCESS });
    } catch (error) {
        dispatch({ type: DELETE_IMAGE_FAILURE, payload: error.message });
    }
};

export const uploadCommentAndImageThunk =
    ({ taskId, comment, image }) =>
    async (dispatch) => {
        dispatch({ type: UPLOAD_CONTENT_START });

        try {
            const formData = new FormData();
            if (image) formData.append("file", image);
            if (comment) formData.append("comment", comment);

            const data = await request(
                `/todo/${taskId}/upload`,
                "POST",
                formData,
            );

            if (data.fileUrl) {
                dispatch(addImage(taskId, data.fileUrl));
            }
            if (data.updatedTodo && data.updatedTodo.comments) {
                const comments = data.updatedTodo.comments;
                const lastComment = comments[comments.length - 1];
                if (lastComment) {
                    dispatch(addComments(taskId, lastComment));
                }
            }

            dispatch({ type: UPLOAD_CONTENT_SUCCESS });

            return true;
        } catch (error) {
            dispatch({ type: UPLOAD_CONTENT_FAILURE, payload: error.message });

            return false;
        }
    };
export const updateTodoThunk = (taskId, formData) => async (dispatch) => {
    dispatch({ type: UPDATE_TODO_START });
    try {
        const updatedTodo = await request(
            `/todo/${taskId}/edit`,
            "PUT",
            formData,
        );

        dispatch(updateTodo(updatedTodo));
        return true;
    } catch (error) {
        dispatch({ type: UPDATE_TODO_FAILURE, payload: error.message });
        return false;
    }
};

export const addTodoThunk = (newTaskData) => async (dispatch) => {
    dispatch({ type: ADD_TODO_START });
    try {
        const newTodo = await request("/todos", "POST", newTaskData);

        dispatch(addTodos(newTodo));
        return true;
    } catch (error) {
        dispatch({ type: ADD_TODO_FAILURE, payload: error.message });
        return false;
    }
};

export const deleteTodoThunk = (taskId) => async (dispatch) => {
    try {
        await request(`/todo/${taskId}`, "DELETE");
        dispatch(removeTodo(taskId));
        return true;
    } catch (error) {
        console.error("Ошибка при удалении задачи:", error);
        throw error; // Пробрасываем ошибку для обработки в компоненте
    }
};

export const deleteCommentThunk = (taskId, commentId) => async (dispatch) => {
    try {
        await request(`/todo/${taskId}/comment/${commentId}`, "DELETE");
        dispatch(deleteComment(taskId, commentId));
        return true;
    } catch (error) {
        console.error("Ошибка при удалении комментария:", error);
        throw error;
    }
};
