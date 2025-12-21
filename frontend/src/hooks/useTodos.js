import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { request } from "../utils/request";
import { fetchTodos } from "../store/actions/fetchTodos";
import { logout } from "../store/actions/logout";
import { fetchTodosThunk } from "../store/thunks/todosThunks";

/**
 * Кастомный хук для загрузки и работы со списком задач
 * @returns {Object} Объект с задачами и состоянием загрузки
 */
export const useTodos = () => {
    const dispatch = useDispatch();

    const { todos, isLoading, error } = useSelector((state) => state.todo); // <-- state.todo теперь объект
    const currentUser = useSelector((state) => state.user);

    useEffect(() => {
        // Если пользователь авторизован, запускаем thunk
        if (currentUser?.login) {
            dispatch(fetchTodosThunk());
        }
    }, [dispatch, currentUser?.login]); // Зависимость от логина пользователя

    return { todos, loading: isLoading, error };
};
