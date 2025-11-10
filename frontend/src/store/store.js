import {combineReducers, createStore} from 'redux';


import {
    userReducer
} from "./reducers";

//combineReducers- объеденяет все редюсеры в один 
const reducer = combineReducers({
    user:userReducer,
})
export const store = createStore(
    reducer,
    window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__() // для DevTools
);
