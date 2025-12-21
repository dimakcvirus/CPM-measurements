import { useDispatch, useSelector } from "react-redux";
import { loginUserThunk } from "../store/thunks/authThunks";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export const useLogin = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    // Получаем состояние из Redux
    const {
        isLoading,
        error,
        login: userLogin,
    } = useSelector((state) => state.user);

    const loginHandler = ({ login, password }) => {
        // Просто диспатчим thunk
        dispatch(loginUserThunk(login, password));
    };

    // Эффект для редиректа после успешного логина
    useEffect(() => {
        if (userLogin) {
            navigate("/todos");
        }
    }, [userLogin, navigate]);

    return { loginHandler, isLoading, serverError: error };
};
