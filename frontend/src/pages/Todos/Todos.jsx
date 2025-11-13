import {useEffect, useState} from 'react';
import {request} from "../../utils/request";
import {setUser} from "../../store/actions";
import {TodoItem} from "./TodoItem";
import styled from "styled-components";
import {AddTask} from "../addTask/addTask";

const TodosContainer = ({className, onOpenAddTask, isAddTaskState }) => {
    const [tasks, setTasks] = useState([])
    useEffect(() => {
        async function fetchData() {
            const result = await request("/todos", "GET")
            setTasks(result)
        }

        fetchData()
    }, [])
    console.log(tasks,isAddTaskState)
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
                {tasks.map((item) => (
                    <TodoItem key={item._id} item={item}/>
                ))}
                </tbody>
            </table>
            {isAddTaskState && <AddTask onOpenAddTask={onOpenAddTask} />}
        </>
    )

}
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
`
