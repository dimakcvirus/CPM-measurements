import { ACTION_TYPE} from "../actions/action-type"; //импортируем модель


const initialState = [];

export const todosReducer = (state = initialState, action) => {
    console.log('todosResucer',action.payload)
    switch (action.type) {
        case ACTION_TYPE.FETCH_TASK:
            return action.payload;   // payload = массив задач
        case ACTION_TYPE.ADD_TASK:
            return [...state, action.payload];
        default:
            return state;            // обязательно!
    }
};
