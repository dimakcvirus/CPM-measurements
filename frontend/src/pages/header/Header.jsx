import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import styled from "styled-components";
import { logout, setUser } from "../../store/actions";
import { request } from "../../utils/request";
import { useState } from "react";
import { Link } from "react-router-dom";

export const Header = ({ onOpenAddTask, buttonBlock }) => {
    const user = useSelector((state) => state.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        request("/logout", "POST");
        dispatch(logout()); // очищаем пользователя в Redux
        sessionStorage.clear();
        navigate("/"); // перенаправление на страницу входа
    };
    // const handleBacl = () => {
    //     console.log("lol");
    // };
    const handleUser = () => {
        navigate("/users");
    };
    console.log("user", user, buttonBlock);
    return (
        <Container>
            <LogoBlock>
                <Link to="/">
                    <Logo src="../../../logo2 (1).png" alt="logo" />
                </Link>
                <LogoText>
                    Замер <br />-<br />
                    Task
                </LogoText>
            </LogoBlock>
            <div>Технология замеров</div>
            {user.login ? (
                <RightContent>
                    <button disabled={buttonBlock} onClick={onOpenAddTask}>
                        Создать
                    </button>
                    <NameGroup>
                        <div>{user.login}</div>
                    </NameGroup>
                    <button onClick={handleLogout}>выйти</button>
                    {user.roleId !== "admin" ? (
                        <div></div>
                    ) : (
                        <button onClick={handleUser}>Пользователи</button>
                    )}

                    <button onClick={() => navigate(-1)}>back</button>
                </RightContent>
            ) : null}
        </Container>
    );
};

const Container = styled.div`
    display: flex;
    justify-content: space-between; /* центрируем по горизонтали */
    align-items: center;
    height: 100px;
    padding: 0 20px;
`;

const LogoBlock = styled.div`
    display: flex;
    align-items: center;
    gap: 40px; /* отступ между картинкой и текстом */
`;

const Logo = styled.img`
    width: 100px;
    height: 100px;
`;

const LogoText = styled.div`
    font-size: 22px;
    line-height: 1.2;
    text-align: center;
`;

const RightContent = styled.div`
    display: flex;
`;

const NameGroup = styled.div`
    padding: 0 20px;
    text-align: center;
`;
