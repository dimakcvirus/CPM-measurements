import moment from "moment";
import { useNavigate } from "react-router";
import { request } from "../../utils/request";
import { useDispatch } from "react-redux";
import { removeTodo } from "../../store/actions/removeTodo";
import styled from "styled-components";

const TodoItemContainer = ({ item, className }) => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const onClick = (item) => {
        navigate(`/todo/${item._id}`);
    };
    const handleEdit = (e, item) => {
        e.stopPropagation(); // Останавливаем всплытие события
        navigate(`/todo/${item._id}/edit`);
    };
    const handleDelete = async (e, id) => {
        e.stopPropagation(); // Останавливаем всплытие события
        if (window.confirm("Вы уверены, что хотите удалить эту задачу?")) {
            try {
                await request(`/todo/${id}`, "DELETE");
                dispatch(removeTodo(id));
            } catch (error) {
                console.error("Ошибка при удалении:", error);
                alert("Не удалось удалить задачу");
            }
        }
    };
    return (
        <tr className={className} onClick={() => onClick(item)}>
            <td>{moment(item.createdAt).format("DD.MM.YYYY")}</td>
            <td>{item.counterparty || "-"}</td>
            <td>{item.surveyor || "-"}</td>
            <td>{item.comment || "-"}</td>
            <td>{item.manager || "-"}</td>
            <td>{item.phone || "-"}</td>
            <td>{item.address || "-"}</td>
            <td>{moment(item.measurementDate).format("DD.MM.YYYY") || "-"}</td>
            <td onClick={(e) => e.stopPropagation()}>
                <ButtonGroup>
                    <EditButton onClick={(e) => handleEdit(e, item)}>
                        ✏️
                    </EditButton>
                    <DeleteButton onClick={(e) => handleDelete(e, item._id)}>
                        🗑️
                    </DeleteButton>
                </ButtonGroup>
            </td>
        </tr>
    );
};

const ButtonGroup = styled.div`
    display: flex;
    gap: 4px;
    justify-content: center;
    align-items: center;
`;

const Button = styled.button`
    width: 32px;
    height: 32px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s;

    &:hover {
        transform: translateY(-1px);
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    &:active {
        transform: translateY(0);
    }
`;

const EditButton = styled(Button)`
    background-color: #007bff;
    color: white;

    &:hover {
        background-color: #0056b3;
    }
`;

const DeleteButton = styled(Button)`
    background-color: #dc3545;
    color: white;

    &:hover {
        background-color: #c82333;
    }
`;

export const TodoItem = styled(TodoItemContainer)`
    td:last-child {
        padding: 4px;
        text-align: center;
        min-width: 80px;
    }

    @media (max-width: 1200px) {
        td:last-child {
            min-width: 70px;
        }
    }

    @media (max-width: 900px) {
        td:last-child {
            min-width: 60px;
        }
    }
`;
