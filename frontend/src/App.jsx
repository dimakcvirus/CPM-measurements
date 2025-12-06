import styled from "styled-components";
import { Routes, Route } from "react-router-dom";
import { Header } from "./pages/header/Header";
import { Footer } from "./pages/foter/Footer";
import { Registration } from "./pages/registration/registration";
import { Autorization } from "./pages/autorization/Autorization";
import { Todos } from "./pages/Todos/Todos";
import { useState } from "react";
import { Todo } from "./pages/todo/todo";
import { TodoEdit } from "./pages/todo/todoEdit";
import { PrivateRoute } from "./components/PrivateRoute/PrivateRoute";
import { useAuth } from "./hooks/useAuth";
import { UserList } from "./pages/userList/UserList";

function App() {
    const [isAddTaskOpen, setIsAddTaskOpen] = useState(false); // состояние на видимость попапа создание таски
    const [buttonBlock, setButtonBlock] = useState(false); // состояние на блокировку создание таски

    // Используем кастомный хук для авторизации
    useAuth();
    //функция на изменения состояния блкировки кнопки
    const addButtonBlock = () => {
        setButtonBlock((prev) => !prev);
    };
    // функция на изменения состояния видимости попапа таски
    const visibleAddTask = () => {
        setIsAddTaskOpen((prev) => !prev);
        addButtonBlock();
    };

    return (
        <AppColumn>
            <Header
                onOpenAddTask={visibleAddTask}
                buttonBlock={buttonBlock}
                addButtonBlock={addButtonBlock}
            />
            <Routes>
                <Route path="/" element={<Autorization />} />
                <Route path="/register" element={<Registration />} />
                <Route
                    path="/todos"
                    element={
                        <PrivateRoute>
                            <Todos
                                onOpenAddTask={visibleAddTask}
                                addButtonBlock={addButtonBlock}
                                isAddTaskState={isAddTaskOpen}
                            />
                        </PrivateRoute>
                    }
                />
                <Route
                    path="/todo/:id"
                    element={
                        <PrivateRoute>
                            <Todo />
                        </PrivateRoute>
                    }
                />
                <Route
                    path="/todo/:id/edit"
                    element={
                        <PrivateRoute>
                            <TodoEdit />
                        </PrivateRoute>
                    }
                />
                <Route
                    path="/users"
                    element={
                        <PrivateRoute>
                            <UserList />
                        </PrivateRoute>
                    }
                />
                {/*<Route path='/addTask' element={<AddTask/>}/>*/}
            </Routes>
            <Footer />
        </AppColumn>
    );
}

export default App;

const AppColumn = styled.div`
    width: 100%;
    max-width: 1200px;
    display: flex;
    flex-direction: column;
    margin: 0 auto;
    padding: 0 20px;
    min-height: 100vh;
`;
