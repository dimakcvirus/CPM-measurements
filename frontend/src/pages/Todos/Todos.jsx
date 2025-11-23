import { useEffect, useState } from "react";
import { request } from "../../utils/request";
import { logout } from "../../store/actions";
import { fetchTodos } from "../../store/actions/fetchTodos";
import { TodoItem } from "./TodoItem";
import styled from "styled-components";
import { AddTask } from "../addTask/addTask";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";

const TodosContainer = ({ className, onOpenAddTask, isAddTaskState }) => {
    // const [tasks, setTasks] = useState([]) старый вариант отображения
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const todos = useSelector((state) => state.todo);
    useEffect(() => {
        async function fetchData() {
            try {
                const result = await request("/todos", "GET");
                console.log("test", result);
                // setTasks(result)
                dispatch(fetchTodos(result)); // отпрвлюя задачи в стор
            } catch (err) {
                console.error("Ошибка запроса:", err.message);
                if (err.status === 401) {
                    dispatch(logout());
                    sessionStorage.removeItem("userData");
                    console.log("Не авторизован");
                    navigate("/");
                }
            }
        }

        fetchData();
    }, []);
    return (
        <>
            <table className={className}>
                <thead>
                    <tr>
                        <td>Дата</td>
                        <td>контрагент</td>
                        <td>Замерщик</td>
                        <td>Коментарий</td>
                        <td>Менеджер</td>
                        <td>Телефон</td>
                        <td>Адрес</td>
                        <td>Дата замера</td>
                    </tr>
                </thead>
                <tbody>
                    {todos.map((item) => (
                        <TodoItem key={item._id} item={item} />
                    ))}
                </tbody>
            </table>
            {isAddTaskState && (
                <AddTask
                    /*setTasks={setTasks}*/ onOpenAddTask={onOpenAddTask}
                />
            )}
        </>
    );
};
export const Todos = styled(TodosContainer)`
    width: 100%;
    border-collapse: collapse;

    td {
        border: 1px solid #ccc;
        padding: 8px;
        white-space: nowrap;
    }

    thead {
        background-color: #f1f1f1;
        font-weight: bold;
    }

    tr:hover {
        background-color: #f9f9f9;
    }
`;
