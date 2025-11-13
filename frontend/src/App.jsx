import styled from "styled-components";
import {Routes, Route,} from "react-router-dom"
import {Header} from "./pages/header/Header";
import {Footer} from "./pages/foter/Footer";
import {Registration} from "./pages/registration/registration";
import {Autorization} from "./pages/autorization/Autorization";
import {Todos} from './pages/Todos/Todos'
import {useState} from "react";

const Div = styled.div`
    background-color: aqua;
`;

const AppColumn = styled.div`
    width: 1000px;
    display: flex;
    justify-content: space-evenly;
    flex-wrap: nowrap;
    flex-direction: column;
    margin: 0 auto;
`;

function App() {
    const [isAddTaskOpen, setIsAddTaskOpen] = useState(false)// состояние на видимость попапа создание таски
    const [buttonBlock, setButtonBlock] = useState(false) // состояние на блокировку создание таски

    //функция на изменения состояния блкировки кнопки
    const addButtonBlock = () =>{
        setButtonBlock(prev =>!prev)
    }
    // функция на изменения состояния видимости попапа таски
    const visibleAddTask = ()=>{
        setIsAddTaskOpen(prev =>!prev)
        addButtonBlock()
    }

    return (
        <AppColumn>
            <Header  onOpenAddTask={visibleAddTask}  buttonBlock={buttonBlock} addButtonBlock={addButtonBlock}  />
            <i className="fa fa-thermometer-quarter" aria-hidden="true"></i>
            <Div>test</Div>
            <Routes>
                <Route path='/' element={<Autorization/>}/>
                <Route path='/register' element={<Registration/>}/>
                <Route path='/todos' element={<Todos onOpenAddTask={visibleAddTask} addButtonBlock={addButtonBlock} isAddTaskState={isAddTaskOpen} />}/>
                {/*<Route path='/addTask' element={<AddTask/>}/>*/}
            </Routes>
            <Footer/>
        </AppColumn>

    );
}

export default App;
