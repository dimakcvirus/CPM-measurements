import { TodoItem } from "./TodoItem";
import styled from "styled-components";
import { AddTask } from "../addTask/addTask";
import { useTodos } from "../../hooks/useTodos";
import { Loader } from "../../components/loader/loader";
import { useState } from "react";

const TodosContainer = ({ className, onOpenAddTask, isAddTaskState }) => {
    // Используем кастомный хук для загрузки задач
    const { todos, loading, error } = useTodos();
    const [filters, setFilters] = useState({
        createdAt: "",
        counterparty: "",
        surveyor: "",
        comment: "",
        manager: "",
        phone: "",
        address: "",
        measurementDate: "",
    });
    const handleFilterChange = (field, value) => {
        setFilters((prev) => ({ ...prev, [field]: value }));
    };
    const filteredTodos = todos.filter((item) => {
        return (
            (filters.createdAt === "" ||
                item.createdAt?.includes(filters.createdAt)) &&
            (filters.counterparty === "" ||
                item.counterparty
                    ?.toLowerCase()
                    .includes(filters.counterparty.toLowerCase())) &&
            (filters.surveyor === "" ||
                item.surveyor
                    ?.toLowerCase()
                    .includes(filters.surveyor.toLowerCase())) &&
            (filters.comment === "" ||
                item.comment
                    ?.toLowerCase()
                    .includes(filters.comment.toLowerCase())) &&
            (filters.manager === "" ||
                item.manager
                    ?.toLowerCase()
                    .includes(filters.manager.toLowerCase())) &&
            (filters.phone === "" || item.phone?.includes(filters.phone)) &&
            (filters.address === "" ||
                item.address
                    ?.toLowerCase()
                    .includes(filters.address.toLowerCase())) &&
            (filters.measurementDate === "" ||
                item.measurementDate?.includes(filters.measurementDate))
        );
    });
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
                            <input
                                value={filters.date}
                                onChange={(e) =>
                                    handleFilterChange(
                                        "createdAt",
                                        e.target.value,
                                    )
                                }
                            />
                        </td>
                        <td>
                            <input
                                value={filters.client}
                                onChange={(e) =>
                                    handleFilterChange(
                                        "counterparty",
                                        e.target.value,
                                    )
                                }
                            />
                        </td>
                        <td>
                            <input
                                value={filters.surveyor}
                                onChange={(e) =>
                                    handleFilterChange(
                                        "surveyor",
                                        e.target.value,
                                    )
                                }
                            />
                        </td>
                        <td>
                            <input
                                value={filters.comment}
                                onChange={(e) =>
                                    handleFilterChange(
                                        "comment",
                                        e.target.value,
                                    )
                                }
                            />
                        </td>
                        <td>
                            <input
                                value={filters.manager}
                                onChange={(e) =>
                                    handleFilterChange(
                                        "manager",
                                        e.target.value,
                                    )
                                }
                            />
                        </td>
                        <td>
                            <input
                                value={filters.phone}
                                onChange={(e) =>
                                    handleFilterChange("phone", e.target.value)
                                }
                            />
                        </td>
                        <td>
                            <input
                                value={filters.address}
                                onChange={(e) =>
                                    handleFilterChange(
                                        "address",
                                        e.target.value,
                                    )
                                }
                            />
                        </td>
                        <td>
                            <input
                                value={filters.measurementDate}
                                onChange={(e) =>
                                    handleFilterChange(
                                        "measurementDate",
                                        e.target.value,
                                    )
                                }
                            />
                        </td>
                        <td></td>
                    </tr>
                </thead>
                <tbody>
                    {filteredTodos.length === 0 ? (
                        <tr>
                            <td
                                colSpan="9"
                                style={{ textAlign: "center", padding: "20px" }}
                            >
                                Нет задач
                            </td>
                        </tr>
                    ) : (
                        filteredTodos.map((item) => (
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
    margin: 20px 0;

    @media (max-width: 1200px) {
        overflow-x: auto;
        padding-bottom: 10px;
    }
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
    table-layout: fixed;

    th,
    td {
        border: 1px solid #ddd;
        padding: 8px;
        text-align: left;
        word-wrap: break-word;
        max-width: 150px;
    }

    th {
        background-color: #f8f9fa;
        font-weight: 600;
        color: #333;
        position: sticky;
        top: 0;
        z-index: 10;
        font-size: 14px;
    }

    /* Стили для input полей в заголовках */
    th input {
        width: 100%;
        padding: 4px;
        border: 1px solid #ccc;
        border-radius: 3px;
        font-size: 12px;
        box-sizing: border-box;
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

    /* Адаптивные стили для разных размеров экрана */
    @media (max-width: 1400px) {
        th,
        td {
            padding: 6px;
            font-size: 13px;
            max-width: 120px;
        }
    }

    @media (max-width: 1200px) {
        th,
        td {
            padding: 4px;
            font-size: 12px;
            max-width: 100px;
        }

        th {
            font-size: 12px;
        }

        th input {
            padding: 3px;
            font-size: 11px;
        }
    }

    @media (max-width: 900px) {
        th,
        td {
            padding: 3px;
            font-size: 11px;
            max-width: 80px;
        }

        th {
            font-size: 11px;
        }

        th input {
            padding: 2px;
            font-size: 10px;
        }
    }
`;
