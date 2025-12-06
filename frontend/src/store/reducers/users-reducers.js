import { ACTION_TYPE } from "../actions";
import { ROLE } from "../../constanst";

const initialState = [];

export const usersReducers = (state = initialState, action) => {
    switch (action.type) {
        // получаем всех пользователей
        case ACTION_TYPE.FETCH_USERS:
            return action.payload;

        case ACTION_TYPE.UPDATE_USER_ROLE:
            // Обновляем роль текущего пользователя, не массив
            return state.map((u) => {
                if (u._id === action.payload.id) {
                    return {
                        ...u,
                        role: action.payload.role,
                    };
                }
                return u;
            });
        case ACTION_TYPE.DELETE_USER: {
            const newState = [...state];
            newState.splice(action.payload.id, 1);
            return newState;
        }
        default:
            return state;
    }
};
