import { fetchUsers } from "../actions";
import { request } from "../../utils/request";
import {
    DELETE_USER_SUCCESS,
    DELETE_USER_FAILURE,
    UPDATE_USER_ROLE_SUCCESS,
    UPDATE_USER_ROLE_FAILURE,
} from "../actions/action-type";

export const fetchUsersFromServer = () => {
    return async (dispatch) => {
        const response = await request("/users", "GET");
        dispatch(fetchUsers(response));
    };
};

export const deleteUserThunk = (userId) => {
    return async (dispatch) => {
        try {
            await request(`/users/${userId}`, "DELETE");
            // Обновляем Redux store - удаляем пользователя из списка
            dispatch({
                type: DELETE_USER_SUCCESS,
                payload: { userId },
            });
            return true;
        } catch (error) {
            console.error("Ошибка при удалении пользователя:", error);
            dispatch({
                type: DELETE_USER_FAILURE,
                payload: error.message,
            });
            throw error;
        }
    };
};

export const updateUserRoleThunk = (userId, newRole) => {
    return async (dispatch) => {
        try {
            const updatedUser = await request(`/users/${userId}`, "PUT", {
                role: newRole,
            });
            // Обновляем Redux store
            dispatch({
                type: UPDATE_USER_ROLE_SUCCESS,
                payload: updatedUser,
            });
            return updatedUser;
        } catch (error) {
            console.error("Ошибка при обновлении роли:", error);
            dispatch({
                type: UPDATE_USER_ROLE_FAILURE,
                payload: error.message,
            });
            throw error;
        }
    };
};
