import { Link, useNavigate } from "react-router";
import { request } from "../../utils/request";
import { Navigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useState } from "react";
import * as yup from "yup";
import styled from "styled-components";
import { yupResolver } from "@hookform/resolvers/yup";
import { useDispatch } from "react-redux";
import { AuthFormError } from "../../components/auth-form-error/auth-form-error";
import { setUser } from "../../store/actions/set-user";
import { useAuth } from "../../hooks/useAuth";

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
    const { user } = useAuth(); // Используем кастомный хук для получения пользователя
    const role = user?.id;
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
    align-items: center;
    min-height: calc(100vh - 200px);
    padding: 20px;
`;

const Form = styled.form`
    display: flex;
    flex-direction: column;
    gap: 15px;
    width: 100%;
    max-width: 400px;
    padding: 30px;
    background-color: white;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    
    input {
        padding: 12px;
        border: 1px solid #ddd;
        border-radius: 6px;
        font-size: 14px;
        transition: border-color 0.2s;
        
        &:focus {
            outline: none;
            border-color: #007bff;
        }
    }
    
    button {
        padding: 12px;
        background-color: #007bff;
        color: white;
        border: none;
        border-radius: 6px;
        font-size: 16px;
        font-weight: 500;
        cursor: pointer;
        transition: background-color 0.2s;
        
        &:hover {
            background-color: #0056b3;
        }
    }
    
    a {
        text-align: center;
        color: #007bff;
        text-decoration: none;
        margin-top: 10px;
        
        &:hover {
            text-decoration: underline;
        }
    }
`;
