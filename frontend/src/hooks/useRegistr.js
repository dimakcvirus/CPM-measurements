import { useDispatch, useSelector } from "react-redux";
import { registerUserThunk } from "../store/thunks/authThunks";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export const useRegistr = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    // Получаем состояние из Redux
    const {
        isLoading,
        error,
        login: userLogin,
    } = useSelector((state) => state.user);

    const registrHandler = ({ login, password }) => {
        dispatch(registerUserThunk(login, password));
    };

    useEffect(() => {
        if (userLogin) {
            navigate("/todos");
        }
    }, [userLogin, navigate]);

    return {
        registrHandler,
        isLoading,
        serverError: error,
        successMessage: userLogin ? "Регистрация успешна!" : null,
    };
};
