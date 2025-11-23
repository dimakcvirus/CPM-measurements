import styled from "styled-components";
import { Input } from "../../components/input/input";
import { useForm } from "react-hook-form";
import { addTodos } from "../../store/actions/addTask";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { request } from "../../utils/request";
import { useDispatch, useSelector } from "react-redux";

const addTaskSchema = yup.object({
    counterparty: yup.string().required("Заполните Контрагента"),
    phone: yup.string(),
    address: yup.string().required("Заполните Адрес"),
    measurementDate: yup.string().required("Заполните дату Замера"),
    comment: yup.string(),
    surveyor: yup.string(),
});

const AddTaskContainer = ({ className, onOpenAddTask }) => {
    const dispatch = useDispatch();
    const currentUser = useSelector((state) => state.user.login);
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({ resolver: yupResolver(addTaskSchema) });
    // const onSubmit = ({counterparty, phone, address, dateOfMeasurement, comment, measurer,}) => {
    //     console.log(phone, address, comment)
    // }
    const onSubmit = async (data) => {
        const newTask = {
            ...data,
            manager: currentUser,
        };
        const result = await request("/todos", "POST", newTask);
        dispatch(addTodos(result));
        onOpenAddTask();
        console.log(data, "result", result);
    };
    return (
        <form onSubmit={handleSubmit(onSubmit)} className={className}>
            <h1>Создание</h1>
            <div className="groupContainer">
                <div>
                    <div>
                        <p>Контрагент</p>
                        <Input {...register("counterparty")} />
                    </div>
                    <div>
                        <p>Телефон</p>
                        <Input {...register("phone")} />
                    </div>
                    <div>
                        <p>Адрес</p>
                        <Input {...register("address")} />
                    </div>
                </div>
                <div>
                    <div>
                        <p>Дата замера</p>
                        <Input {...register("measurementDate")} />
                    </div>
                    <div>
                        <p>Комментарий</p>
                        <Input {...register("comment")} />
                    </div>
                    <div>
                        <p>Замерщик</p>
                        <Input {...register("surveyor")} />
                    </div>
                </div>
            </div>
            <button type="submit">Создать</button>
        </form>
    );
};

export const AddTask = styled(AddTaskContainer)`
    position: fixed;
    top: 25%;
    left: 25%;
    width: 50%;
    height: 50%;
    background-color: rgba(0, 0, 0, 0.5); /* полупрозрачный фон */
    display: flex;
    flex-direction: column;
    align-items: center;

    .groupContainer {
        display: flex;
        gap: 5%;
    }
    button {
        margin-top: 20px; /* отступ от блоков выше */
        align-self: center; /* по центру горизонтально */
    }
`;
