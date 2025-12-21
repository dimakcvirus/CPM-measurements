import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { Loader } from "../../components/loader/loader";
import { useAuth } from "../../hooks/useAuth"; // Импортируем хук

export const PrivateRoute = ({ children }) => {
    const { authFinished } = useAuth();
    const user = useSelector((state) => state.user);

    // Если авторизация не завершена или пользователь не авторизован - редиректим на логин
    if (!authFinished || !user.login) {
        return <Navigate to="/" />;
    }

    return children;
};
