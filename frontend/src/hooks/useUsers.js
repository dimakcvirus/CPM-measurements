import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { request } from "../utils/request";
import { logout } from "../store/actions/logout";

/**
 * Кастомный хук для работы со списком пользователей
 * @returns {Object} Объект с пользователями и состоянием загрузки
 */
export const useUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const dispatch = useDispatch();

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                setLoading(true);
                setError(null);
                const usersData = await request("/users", "GET");
                setUsers(usersData);
            } catch (err) {
                console.error("Ошибка при загрузке пользователей:", err.message);
                setError(err.message);
                
                // Если ошибка авторизации - разлогиниваем и перенаправляем
                if (err.status === 401) {
                    dispatch(logout());
                    sessionStorage.removeItem("userData");
                }
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, [dispatch]);

    // Функция для удаления пользователя
    const deleteUser = async (userId) => {
        try {
            await request(`/users/${userId}`, "DELETE");
            setUsers(users.filter(user => user._id !== userId));
            return true;
        } catch (err) {
            setError(err.message);
            return false;
        }
    };

    // Функция для обновления пользователя
    const updateUser = async (userId, userData) => {
        try {
            const updatedUser = await request(`/users/${userId}`, "PUT", userData);
            setUsers(users.map(user => 
                user._id === userId ? updatedUser : user
            ));
            return updatedUser;
        } catch (err) {
            setError(err.message);
            return null;
        }
    };

    return { users, loading, error, deleteUser, updateUser, setUsers };
};