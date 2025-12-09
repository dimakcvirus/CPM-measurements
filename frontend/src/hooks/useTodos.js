import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { request } from "../utils/request";
import { fetchTodos } from "../store/actions/fetchTodos";
import { logout } from "../store/actions/logout";

/**
 * Кастомный хук для загрузки и работы со списком задач
 * @returns {Object} Объект с задачами и состоянием загрузки
 */
export const useTodos = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const todos = useSelector((state) => state.todo);
    const currentUser = useSelector((state) => state.user);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Проверяем авторизацию пользователя
        if (!currentUser?.login) {
            // Пользователь еще не восстановлен, ждем
            return;
        }

        const fetchData = async () => {
            try {
                setLoading(true);
                setError(null);
                const result = await request("/todos", "GET");
                dispatch(fetchTodos(result));
            } catch (err) {
                console.error("Ошибка запроса:", err.message);
                setError(err.message);

                // Если ошибка авторизации - разлогиниваем и перенаправляем
                if (err.status === 401) {
                    dispatch(logout());
                    sessionStorage.removeItem("userData");
                    navigate("/");
                }
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [dispatch, navigate, currentUser?.login]);

    return { todos, loading, error };
};


