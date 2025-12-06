import { request } from "../utils/request";
import { useState } from "react";
import { useNavigate } from "react-router";

export const useRegistr = () => {
    const [serverError, setServerError] = useState(null);
    const [successMessage, setSuccessMesage] = useState(null);
    const navigate = useNavigate();

    const registrHandler = async ({ login, password, reset }) => {
        console.log(login, password);
        try {
            const result = await request("/register", "POST", {
                login,
                password,
            });
            setServerError(null);
            setSuccessMesage(result.message);
            reset();
            setTimeout(navigate("/"), 20000);
        } catch (err) {
            setServerError(err.message);
        }
    };
    return { registrHandler, serverError, successMessage };
};
