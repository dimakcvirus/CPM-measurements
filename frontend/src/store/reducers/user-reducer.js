import {
    AUTH_START,
    AUTH_SUCCESS,
    AUTH_FAILURE,
    LOGOUT_SUCCESS,
} from "../actions/action-type";
import { ACTION_TYPE } from "../actions/action-type";

const initialState = {
    id: null,
    login: null,
    roleId: null,

    isLoading: false,
    error: null,
};

export const userReducer = (state = initialState, action) => {
    switch (action.type) {
        case ACTION_TYPE.SET_USER:
            return {
                ...state,
                ...action.payload,
            };
        case AUTH_START:
            return {
                ...state,
                isLoading: true,
                error: null,
            };
        case AUTH_SUCCESS:
            return {
                ...state,
                isLoading: false,
                ...action.payload,
            };
        case AUTH_FAILURE:
            return {
                ...state,
                isLoading: false,
                error: action.payload,
            };
        case LOGOUT_SUCCESS:
            return initialState;
        default:
            return state;
    }
};
