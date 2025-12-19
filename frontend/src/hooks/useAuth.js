import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "../store/actions/set-user";

/**
 * Кастомный хук для работы с авторизацией
 * Восстанавливает пользователя из sessionStorage при загрузке приложения
 * @returns {Object} Объект с данными пользователя
 */
export const useAuth = () => {
    const [authFinished, setAuthFinished] = useState(false);
    const dispatch = useDispatch();
    const user = useSelector((state) => state.user);

    // Восстановление пользователя из sessionStorage при монтировании
    useEffect(() => {
        const userData = sessionStorage.getItem("userData");
        if (userData) {
            try {
                const user = JSON.parse(userData);
                dispatch(setUser(user));
            } catch (error) {
                console.error("Ошибка при восстановлении пользователя:", error);
                sessionStorage.removeItem("userData");
            }
        } else {
            console.log("useAuth - userData не найден в sessionStorage");
        }
        setAuthFinished(true);
    }, [dispatch]);

    return { user, authFinished };
};
