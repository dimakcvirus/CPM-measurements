import { TodoItem } from "./TodoItem";
import styled from "styled-components";
import { AddTask } from "../addTask/addTask";
import { useTodos } from "../../hooks/useTodos";
import { Loader } from "../../components/loader/loader";

const TodosContainer = ({ className, onOpenAddTask, isAddTaskState }) => {
    // Используем кастомный хук для загрузки задач
    const { todos, loading, error } = useTodos();

    // Показываем Loader во время загрузки
    if (loading) {
        return <Loader text="Загрузка задач..." />;
    }

    // Показываем ошибку, если она есть
    if (error) {
        return (
            <ErrorContainer>
                <ErrorText>Ошибка: {error}</ErrorText>
            </ErrorContainer>
        );
    }

    return (
        <TodosWrapper>
            <table className={className}>
                <thead>
                    <tr>
                        <th>Дата</th>
                        <th>Контрагент</th>
                        <th>Замерщик</th>
                        <th>Комментарий</th>
                        <th>Менеджер</th>
                        <th>Телефон</th>
                        <th>Адрес</th>
                        <th>Дата замера</th>
                        <th>Действия</th>
                    </tr>
                    <tr>
                        <td>
                            <input />
                        </td>
                        <td>
                            <input />
                        </td>
                        <td>
                            <input />
                        </td>
                        <td>
                            <input />
                        </td>
                        <td>
                            <input />
                        </td>
                        <td>
                            <input />
                        </td>
                        <td>
                            <input />
                        </td>
                        <td>
                            <input />
                        </td>
                    </tr>
                </thead>
                <tbody>
                    {todos.length === 0 ? (
                        <tr>
                            <td
                                colSpan="9"
                                style={{ textAlign: "center", padding: "20px" }}
                            >
                                Нет задач
                            </td>
                        </tr>
                    ) : (
                        todos.map((item) => (
                            <TodoItem key={item._id} item={item} />
                        ))
                    )}
                </tbody>
            </table>
            {isAddTaskState && (
                <AddTask
                    /*setTasks={setTasks}*/ onOpenAddTask={onOpenAddTask}
                />
            )}
        </TodosWrapper>
    );
};

const TodosWrapper = styled.div`
    width: 100%;
    overflow-x: auto;
    margin: 20px 0;
`;

const ErrorContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 40px;
    background-color: #fee;
    border: 1px solid #fcc;
    border-radius: 8px;
    margin: 20px 0;
`;

const ErrorText = styled.p`
    color: #c33;
    font-size: 16px;
    margin: 0;
`;

export const Todos = styled(TodosContainer)`
    width: 100%;
    border-collapse: collapse;
    min-width: 800px;

    th,
    td {
        border: 1px solid #ddd;
        padding: 12px;
        text-align: left;
    }

    th {
        background-color: #f8f9fa;
        font-weight: 600;
        color: #333;
        position: sticky;
        top: 0;
        z-index: 10;
    }

    tbody tr {
        transition: background-color 0.2s;
    }

    tbody tr:hover {
        background-color: #f5f5f5;
        cursor: pointer;
    }

    tbody tr:nth-child(even) {
        background-color: #fafafa;
    }

    tbody tr:nth-child(even):hover {
        background-color: #f0f0f0;
    }
`;
