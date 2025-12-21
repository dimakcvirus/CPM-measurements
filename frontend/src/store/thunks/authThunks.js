import { request } from "../../utils/request";
import {
    AUTH_START,
    AUTH_SUCCESS,
    AUTH_FAILURE,
    LOGOUT_SUCCESS,
} from "../actions/action-type";
import { store } from "../store";

// Thunk для входа пользователя
export const loginUserThunk = (login, password) => async (dispatch) => {
    dispatch({ type: AUTH_START });
    try {
        const { user } = await request("/login", "POST", { login, password });

        sessionStorage.setItem("userData", JSON.stringify(user));
        dispatch({ type: AUTH_SUCCESS, payload: user });
    } catch (error) {
        dispatch({ type: AUTH_FAILURE, payload: error.message });
        // Прокидываем ошибку дальше, чтобы компонент мог ее обработать
        throw error;
    }
};

// Thunk для регистрации пользователя
export const registerUserThunk = (login, password) => async (dispatch) => {
    dispatch({ type: AUTH_START });
    try {
        await request("/register", "POST", { login, password });
        // После успешной регистрации сразу логиним пользователя
        await dispatch(loginUserThunk(login, password));
    } catch (error) {
        dispatch({ type: AUTH_FAILURE, payload: error.message });
        throw error;
    }
};

// Thunk для выхода
export const logoutUserThunk = () => async (dispatch) => {
    await request("/logout", "POST");
    sessionStorage.removeItem("userData");
    dispatch({ type: LOGOUT_SUCCESS });
};
