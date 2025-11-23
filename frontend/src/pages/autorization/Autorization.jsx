import { Link, useNavigate } from "react-router";
import { request } from "../../utils/request";
import { Navigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useState } from "react";
import * as yup from "yup";
import styled from "styled-components";
import { yupResolver } from "@hookform/resolvers/yup";
import { useDispatch, useSelector } from "react-redux";
import { AuthFormError } from "../../components/auth-form-error/auth-form-error";
import { setUser } from "../../store/actions/set-user";

const autorizeShema = yup.object({
    login: yup.string().required("Заполните логин"),
    password: yup.string().required("Заполните пароль"),
});

export const Autorization = () => {
    //хук для UseForm функции register, reset, handleSubmit из UseForm по другому называть нельзя
    const {
        register, //Регистрирует поля формы
        reset, // функция для сбрасывания инпутов
        handleSubmit, //функция для отправки формы
        formState: { errors },
    } = useForm({
        defaultValues: {
            login: "",
            password: "",
        },
        resolver: yupResolver(autorizeShema),
    });
    const navigate = useNavigate();
    const click = () => {
        navigate("/register");
    };
    const [serverError, setServerError] = useState(null);
    const dispatch = useDispatch();
    const role = useSelector((state) => state.user.id);
    const onSubmit = async ({ login, password }) => {
        console.log("123", login, password);
        const result = await request("/", "POST", { login, password }).then(
            ({ error, user }) => {
                if (error) {
                    setServerError(`Ошибка запроса:${error}`);
                    return;
                }
                dispatch(setUser(user));
                sessionStorage.setItem("userData", JSON.stringify(user));
            },
        );
        console.log(result);
    };
    const formError = errors?.login?.message || errors?.password?.message;
    const errorMessage = formError || serverError;
    if (role !== null) {
        console.log("1", role);
        return <Navigate to="/todos" />;
    }
    return (
        <Component>
            <Form onSubmit={handleSubmit(onSubmit)}>
                <input type="text" placeholder="Логин" {...register("login")} />
                <input
                    type="password"
                    placeholder="Пароль"
                    {...register("password")}
                />
                <button type="submit">Авторизация</button>
                <a href="/register">Регистрация</a>
                {errorMessage && <AuthFormError>{errorMessage}</AuthFormError>}
            </Form>
        </Component>
    );
};
const Component = styled.div`
    display: flex;
    justify-content: center;
`;
const Form = styled.form`
    display: flex;
    flex-direction: column;
`;
