import {
    FETCH_USERS_START,
    FETCH_USERS_SUCCESS,
    FETCH_USERS_FAILURE,
    UPDATE_USER_ROLE_START,
    UPDATE_USER_ROLE_SUCCESS,
    UPDATE_USER_ROLE_FAILURE,
    DELETE_USER_START,
    DELETE_USER_SUCCESS,
    DELETE_USER_FAILURE,
} from "../actions/action-type";

// ИСПРАВЛЕНО: Меняем стейт на объект
const initialState = {
    users: [],
    isLoading: false,
    error: null,
};

export const usersReducers = (state = initialState, action) => {
    switch (action.type) {
        // --- Загрузка пользователей ---
        case FETCH_USERS_START:
            return { ...state, isLoading: true, error: null };
        case FETCH_USERS_SUCCESS:
            return { ...state, isLoading: false, users: action.payload };
        case FETCH_USERS_FAILURE:
            return { ...state, isLoading: false, error: action.payload };

        // --- Обновление роли ---
        case UPDATE_USER_ROLE_START:
            return { ...state, isLoading: true, error: null };
        case UPDATE_USER_ROLE_SUCCESS:
            return {
                ...state,
                isLoading: false,
                users: state.users.map((user) =>
                    user._id === action.payload._id ? action.payload : user,
                ),
            };
        case UPDATE_USER_ROLE_FAILURE:
            return { ...state, isLoading: false, error: action.payload };

        // --- Удаление пользователя ---
        case DELETE_USER_START:
            return { ...state, isLoading: true, error: null };
        case DELETE_USER_SUCCESS:
            return {
                ...state,
                isLoading: false,
                // ИСПРАВЛЕНО: Правильная логика удаления по ID
                users: state.users.filter(
                    (user) => user._id !== action.payload.userId,
                ),
            };
        case DELETE_USER_FAILURE:
            return { ...state, isLoading: false, error: action.payload };

        default:
            return state;
    }
};
