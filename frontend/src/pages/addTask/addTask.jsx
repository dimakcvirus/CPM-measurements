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

    const onSubmit = async (data) => {
        const newTask = {
            ...data,
            manager: currentUser,
        };
        try {
            const result = await request("/todos", "POST", newTask);
            dispatch(addTodos(result));
            reset();
            onOpenAddTask();
        } catch (error) {
            console.error("Ошибка при добавлении задачи:", error);
        }
    };

    return (
        <Overlay onClick={onOpenAddTask}>
            <form
                onSubmit={handleSubmit(onSubmit)}
                className={className}
                onClick={(e) => e.stopPropagation()}
            >
                <h1>Создание задачи</h1>
                <div className="groupContainer">
                    <div>
                        <div>
                            <p>Контрагент *</p>
                            <Input {...register("counterparty")} />
                            {errors.counterparty && (
                                <ErrorText>
                                    {errors.counterparty.message}
                                </ErrorText>
                            )}
                        </div>
                        <div>
                            <p>Телефон</p>
                            <Input {...register("phone")} />
                        </div>
                        <div>
                            <p>Адрес *</p>
                            <Input {...register("address")} />
                            {errors.address && (
                                <ErrorText>{errors.address.message}</ErrorText>
                            )}
                        </div>
                    </div>
                    <div>
                        <div>
                            <p>Дата замера *</p>
                            <Input
                                type="date"
                                {...register("measurementDate")}
                            />
                            {errors.measurementDate && (
                                <ErrorText>
                                    {errors.measurementDate.message}
                                </ErrorText>
                            )}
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
                <ButtonGroup>
                    <button type="submit">Создать</button>
                    <button type="button" onClick={onOpenAddTask}>
                        Отмена
                    </button>
                </ButtonGroup>
            </form>
        </Overlay>
    );
};

const Overlay = styled.div`
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
`;

const ErrorText = styled.span`
    color: #dc3545;
    font-size: 12px;
    margin-top: 4px;
    display: block;
`;

const ButtonGroup = styled.div`
    display: flex;
    gap: 10px;
    justify-content: flex-end;
    margin-top: 20px;
`;

export const AddTask = styled(AddTaskContainer)`
    background-color: white;
    border-radius: 12px;
    padding: 30px;
    width: 90%;
    max-width: 600px;
    max-height: 90vh;
    overflow-y: auto;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
    display: flex;
    flex-direction: column;
    gap: 20px;

    h1 {
        margin: 0 0 20px 0;
        color: #333;
        font-size: 24px;
        text-align: center;
    }

    .groupContainer {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 20px;

        @media (max-width: 768px) {
            grid-template-columns: 1fr;
        }

        > div {
            display: flex;
            flex-direction: column;
            gap: 15px;
        }
    }

    p {
        margin: 0;
        font-weight: 500;
        color: #555;
        font-size: 14px;
    }

    input {
        width: 100%;
        padding: 10px;
        border: 1px solid #ddd;
        border-radius: 6px;
        font-size: 14px;
        transition: border-color 0.2s;
        box-sizing: border-box;

        &:focus {
            outline: none;
            border-color: #007bff;
        }
    }

    button {
        padding: 12px 24px;
        border: none;
        border-radius: 6px;
        font-size: 16px;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.2s;

        &[type="submit"] {
            background-color: #007bff;
            color: white;

            &:hover {
                background-color: #0056b3;
            }
        }

        &[type="button"] {
            background-color: #6c757d;
            color: white;

            &:hover {
                background-color: #5a6268;
            }
        }

        &:active {
            transform: scale(0.98);
        }
    }
`;
