import { combineReducers, createStore, applyMiddleware, compose } from "redux";
import { thunk } from "redux-thunk";
import { userReducer, todosReducer, usersReducers } from "./reducers";

// Для Redux DevTools
const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

const reducer = combineReducers({
    user: userReducer,
    todo: todosReducer,
    users: usersReducers,
});

export const store = createStore(
    reducer,
    composeEnhancers(applyMiddleware(thunk)),
);
