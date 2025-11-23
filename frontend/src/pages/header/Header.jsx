import { useSelector } from "react-redux";
import styled from "styled-components";
import { useState } from "react";

export const Header = ({ onOpenAddTask, buttonBlock }) => {
    const user = useSelector((state) => state.user);

    console.log("user", user, buttonBlock);
    return (
        <Container>
            <LogoBlock>
                <Logo src="../../../i.jpeg" alt="logo" />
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
                    <button>выйти</button>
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
    border: solid 1px red;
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
