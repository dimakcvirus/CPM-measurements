import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { Loader } from "../../components/loader/loader";

export const PrivateRoute = ({ children }) => {
    const user = useSelector((state) => state.user);

    // Только если user полностью отсутствует - редирект
    if (!user) {
        return <Loader />;
    }

    // Если user есть, но login null - тоже ждем
    if (!user.login) {
        return <Loader />;
    }

    return children;
};
