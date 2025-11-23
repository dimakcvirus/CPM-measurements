import { Input } from "../../components/input/input";
import { AuthFormError } from "../../components/auth-form-error/auth-form-error";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import styled from "styled-components";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useState } from "react";
import { request } from "../../utils/request";

const regFormSchema = yup.object().shape({
    login: yup
        .string()
        .required("Заполните логин")
        .matches(/^\w+$/, "Не верный логин. Допускаются только буквы и цифры")
        .min(3, "Не верный логин. Минимум 3 символа")
        .max(15, "Не верный логин. Максимум 15 символов"),
    password: yup
        .string()
        .required("Заполните пароль")
        .matches(
            /^[\w#%]+$/,
            "Неверно заполнен пароль. Допускаются буквы цифры и знаки # % ",
        )
        .min(6, "Не верный пароль. Минимум 6 символа")
        .max(30, "Не верный пароль. Максимум 15 символов"),
    passcheck: yup
        .string()
        .required("Заполните повтор пароля")
        .oneOf([yup.ref("password"), null], "Пароль не совпадает"),
});

const RegistrationComponent = ({ className }) => {
    const {
        register,
        reset,
        handleSubmit,
        formState: { errors },
    } = useForm({
        defaultValues: {
            login: "",
            password: "",
            passcheck: "",
        },
        resolver: yupResolver(regFormSchema),
    });
    const [serverError, setServerError] = useState(null);
    const [successMessage, setSuccessMesage] = useState(null);
    const navigate = useNavigate();
    const onSubmit = async ({ login, password }) => {
        try {
            const result = await request("/register", "POST", {
                login,
                password,
            });
            setServerError(null);
            setSuccessMesage(result.message);
            reset();
            setTimeout(navigate("/"), 20000);
        } catch (err) {
            setServerError(err.message);
        }
    };
    const formError =
        errors?.login?.message ||
        errors?.password?.message ||
        errors?.passcheck?.message;
    const errorMessage = formError || serverError;
    return (
        <div className={className}>
            <h2>Регистрация</h2>
            <form onSubmit={handleSubmit(onSubmit)}>
                <Input type="text" placeholder="Логин" {...register("login")} />
                <input
                    type="password"
                    placeholder="Пароль"
                    {...register("password")}
                />
                <input
                    type="password"
                    placeholder="Проверка пароля"
                    {...register("passcheck")}
                />
                <button type="submit">Зарегестрировать</button>
                {errorMessage && (
                    <AuthFormError style={{ color: "red" }}>
                        {errorMessage}
                    </AuthFormError>
                )}
                {successMessage && (
                    <AuthFormError style={{ color: "green" }}>
                        {successMessage}
                    </AuthFormError>
                )}
            </form>
        </div>
    );
};

export const Registration = styled(RegistrationComponent)`
    display: flex;
    flex-direction: column;
    align-items: center;

    form {
        display: flex;
        flex-direction: column;
        gap: 10px;
    }
`;
