import { request } from "../utils/request";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { setUser } from "../store/actions/set-user";

export const useLogin = () => {
    const [serverError, setServerError] = useState(null);
    const dispatch = useDispatch();

    const loginHandler = async ({ login, password }) => {
        try {
            console.log("123", login, password);
            const { user } = await request("/login", "POST", {
                login,
                password,
            });

            dispatch(setUser(user));
            sessionStorage.setItem("userData", JSON.stringify(user));
        } catch (e) {
            setServerError(`Ошибка сервера:${e}`);
        }
    };

    return { loginHandler, serverError };
};
