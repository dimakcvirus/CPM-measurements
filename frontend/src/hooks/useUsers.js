import { useDispatch, useSelector } from "react-redux";
import {
    fetchUsersFromServer,
    updateUserRoleThunk,
    deleteUserThunk,
} from "../store/thunks/userThunks";

/**
 * Кастомный хук для работы со списком пользователей через Redux
 * @returns {Object} Объект с пользователями из Redux store и функциями для операций
 */
export const useUsers = () => {
    const dispatch = useDispatch();

    // Получаем данные из Redux store
    const usersState = useSelector((state) => state.users);
    const { users, isLoading, error } = usersState;

    // Функция для загрузки пользователей
    const loadUsers = () => {
        dispatch(fetchUsersFromServer());
    };

    // Функция для удаления пользователя
    const deleteUser = async (userId) => {
        try {
            await dispatch(deleteUserThunk(userId));
            return true;
        } catch (error) {
            console.error("Ошибка при удалении пользователя:", error);
            return false;
        }
    };

    // Функция для обновления пользователя
    const updateUser = async (userId, userData) => {
        try {
            const updatedUser = await dispatch(
                updateUserRoleThunk(userId, userData.role),
            );
            return updatedUser;
        } catch (error) {
            console.error("Ошибка при обновлении пользователя:", error);
            return null;
        }
    };

    return {
        users,
        loading: isLoading,
        error,
        loadUsers,
        deleteUser,
        updateUser,
    };
};
