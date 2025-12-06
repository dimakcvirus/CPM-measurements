import { ACTION_TYPE } from "../actions";
import { ROLE } from "../../constanst";

const initialState = {
    id: null,
    login: null,
    roleId: null,
    session: null,
};

export const userReducer = (state = initialState, action) => {
    console.log(action.payload);
    switch (action.type) {
        case ACTION_TYPE.SET_USER: {
            return {
                ...state,
                ...action.payload,
            };
        }
        case ACTION_TYPE.LOGOUT: {
            return initialState;
        }
        default:
            return state;
    }
};
