import { request } from "../utils/request";
import { useState } from "react";
import { useNavigate } from "react-router";
//import { setUser } from "../store/actions/setUser";
import { setUser } from "../store/actions/set-user";
import { useDispatch } from "react-redux";

export const useRegistr = () => {
    const [serverError, setServerError] = useState(null);
    const [successMessage, setSuccessMesage] = useState(null);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const registrHandler = async ({ login, password, reset }) => {
        try {
            const result = await request("/register", "POST", {
                login,
                password,
            });

            setServerError(null);
            setSuccessMesage(result.message);
            reset();

            const { user } = await request("/login", "POST", {
                login,
                password,
            });
            dispatch(setUser(user));
            sessionStorage.setItem("userData", JSON.stringify(user));
            navigate("/todos");
        } catch (err) {
            setServerError(err.message);
            setSuccessMesage(null);
        }
    };
    return { registrHandler, serverError, successMessage };
};
