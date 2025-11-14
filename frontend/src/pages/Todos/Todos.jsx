import {useEffect, useState} from 'react';
import {request} from "../../utils/request";
import { logout} from "../../store/actions";
import {TodoItem} from "./TodoItem";
import styled from "styled-components";
import {AddTask} from "../addTask/addTask";
import {useNavigate} from "react-router";
import {useDispatch} from "react-redux";


const TodosContainer = ({className, onOpenAddTask, isAddTaskState }) => {
    const [tasks, setTasks] = useState([])
    const navigate = useNavigate()
    const dispatch = useDispatch()
    useEffect(() => {
        async function fetchData() {
            try {
                const result = await request("/todos", "GET")
                setTasks(result)
            } catch (err){
                console.error('Ошибка запроса:', err.message);
                if(err.status === 401){
                    dispatch(logout())
                    sessionStorage.removeItem('userData')
                    console.log('Не авторизован')
                    navigate('/')
                }
            }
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
