import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import styled from "styled-components";
import { logout } from "../../store/actions";
import { request } from "../../utils/request";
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
                    <PrimaryButton
                        disabled={buttonBlock}
                        onClick={onOpenAddTask}
                    >
                        Создать
                    </PrimaryButton>
                    <NameGroup>
                        <UserName>{user.login}</UserName>
                    </NameGroup>
                    <SecondaryButton onClick={handleLogout}>
                        выйти
                    </SecondaryButton>
                    {user.roleId !== "admin" ? (
                        <div></div>
                    ) : (
                        <SecondaryButton onClick={handleUser}>
                            Пользователи
                        </SecondaryButton>
                    )}

                    <BackButton onClick={() => navigate(-1)}>&lt;</BackButton>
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

const PrimaryButton = styled.button`
    padding: 10px 20px;
    background-color: #007bff;
    color: white;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-size: 14px;
    font-weight: 500;
    transition: background-color 0.3s;
    margin-right: 10px;

    &:hover:not(:disabled) {
        background-color: #0056b3;
    }

    &:disabled {
        background-color: #6c757d;
        cursor: not-allowed;
        opacity: 0.6;
    }
`;

const SecondaryButton = styled.button`
    padding: 10px 20px;
    background-color: #6c757d;
    color: white;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-size: 14px;
    font-weight: 500;
    transition: background-color 0.3s;
    margin-right: 10px;

    &:hover {
        background-color: #5a6268;
    }
`;

const BackButton = styled.button`
    padding: 8px 16px;
    background-color: #28a745;
    color: white;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-size: 14px;
    font-weight: 500;
    transition: background-color 0.3s;

    &:hover {
        background-color: #218838;
    }
`;

const UserName = styled.div`
    color: #333;
    font-weight: 600;
    font-size: 16px;
`;
