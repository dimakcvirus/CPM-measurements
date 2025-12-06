import styled from "styled-components";
import { useEffect } from "react";
import { fetchUsersFromServer } from "../../store/thunks/userThunks";
import { useDispatch, useSelector } from "react-redux";
import { updateUserRole, deleteUser } from "../../store/actions";
import { request } from "../../utils/request";

const UserListContainer = ({ className }) => {
    const dispatch = useDispatch();
    const users = useSelector((state) => state.users);

    useEffect(() => {
        dispatch(fetchUsersFromServer());

        //console.log("testUsers", users.splice(()));
    }, [dispatch]);

    const handleChanhe = async (id, e) => {
        const newRole = e.target.value;
        dispatch(updateUserRole(id, newRole));

        const response = await request(`/users/${id}`, "PUT", {
            role: newRole,
        });
    };
    const handleDelete = async (id) => {
        console.log("handleDelete", typeof id, id);
        const index = users.findIndex((item) => {
            return item._id === id;
        });
        dispatch(deleteUser(index));
        console.log("удаление", users.splice(index, 1));

        await request(`/users/${id}`, "DELETE");
    };

    return (
        <UsersWrapper className={className}>
            <PageHeader>
                <h1>Управление пользователями</h1>
            </PageHeader>

            <UsersContainer>
                {users.map((u) => (
                    <UserCard key={u._id}>
                        <UserInfo>
                            <UserLogin>{u.login}</UserLogin>
                            <UserRole>
                                <RoleSelect
                                    name="city"
                                    id="city-select"
                                    value={u.role}
                                    onChange={(e) => handleChanhe(u._id, e)}
                                >
                                    <option value="admin">Админ</option>
                                    <option value="manager">Менеджер</option>
                                    <option value="measuring">Замерщик</option>
                                </RoleSelect>
                                <button onClick={() => handleDelete(u._id)}>
                                    X
                                </button>
                            </UserRole>
                        </UserInfo>
                    </UserCard>
                ))}
            </UsersContainer>
        </UsersWrapper>
    );
};

const UsersWrapper = styled.div`
    padding: 20px;
    min-height: calc(100vh - 200px);
`;

const PageHeader = styled.div`
    margin-bottom: 30px;

    h1 {
        margin: 0;
        color: #333;
        font-size: 24px;
        font-weight: 600;
    }
`;

const UsersContainer = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 20px;
`;

const UserCard = styled.div`
    background-color: white;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    padding: 20px;
    transition:
        transform 0.2s,
        box-shadow 0.2s;

    &:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
    }
`;

const UserInfo = styled.div`
    display: flex;
    flex-direction: column;
    gap: 15px;
`;

const UserLogin = styled.div`
    font-size: 18px;
    font-weight: 600;
    color: #333;
    padding-bottom: 10px;
    border-bottom: 1px solid #eee;
`;

const UserRole = styled.div`
    display: flex;
    align-items: center;
    gap: 10px;
`;

const RoleSelect = styled.select`
    flex: 1;
    padding: 10px;
    border: 1px solid #ddd;
    border-radius: 6px;
    font-size: 14px;
    background-color: white;
    cursor: pointer;
    transition: border-color 0.2s;

    &:focus {
        outline: none;
        border-color: #007bff;
    }

    option {
        padding: 8px;
    }
`;

export const UserList = styled(UserListContainer)`
    @media (max-width: 768px) {
        ${UsersContainer} {
            grid-template-columns: 1fr;
        }
    }
`;
