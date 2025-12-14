import styled from "styled-components";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useState } from "react";
import { deleteImage } from "../../store/actions/";
import { Loader } from "../../components/loader/loader";
import { useTodos } from "../../hooks/useTodos";
import { request } from "../../utils/request";
import { useUser } from "../../hooks/useUser";
import { TodoImages } from "./TodoImages";
import { TodoComments } from "./TodoComments";
import { TodoCommentForm } from "./TodoCommentForm";

const TodoContainer = ({ className }) => {
    const { id } = useParams();
    const { todos, loading: todosLoading, error } = useTodos();
    const dispatch = useDispatch();

    const [selectedImage, setSelectedImage] = useState(null);

    const user = useUser();
    console.log("pisos", user);

    // Ждем загрузки задач
    if (todosLoading) {
        return <Loader text="Загрузка задач..." />;
    }

    // Проверяем ошибки
    if (error) {
        return (
            <ErrorContainer>
                <ErrorText>Ошибка: {error}</ErrorText>
            </ErrorContainer>
        );
    }

    // Ищем задачу только после загрузки
    const task = todos.find((item) => item._id === id);

    if (!task) {
        return (
            <ErrorContainer>
                <ErrorText>Задача не найдена</ErrorText>
            </ErrorContainer>
        );
    }

    const handleDeleteImage = async (id, item) => {
        try {
            await request(`/todo/${id}/image`, "DELETE", { imageUrl: item });
            dispatch(deleteImage(id, item));
        } catch (error) {
            console.error("ошибка при удалении изображения", error);
        }
    };
    return (
        <div className={className}>
            <div className="task-details">
                <div className="detail-group">
                    <div>
                        <h3>Контрагент</h3>
                        <p>{task.counterparty}</p>
                    </div>
                    <div>
                        <h3>Телефон</h3>
                        <p>{task.phone}</p>
                    </div>
                    <div>
                        <h3>Адрес</h3>
                        <p>{task.address}</p>
                    </div>
                </div>
                <div className="detail-group">
                    <div>
                        <h3>Дата замера</h3>
                        <p>{task.measurementDate}</p>
                    </div>
                    <div>
                        <h3>Комментарий от менеджера</h3>
                        <p>{task.comment}</p>
                    </div>
                    <div>
                        <h3>Замерщик</h3>
                        <p>{task.surveyor}</p>
                    </div>
                </div>
            </div>
            <div className="image-gallery">
                <h3>Изображения</h3>

                <TodoImages
                    task={task}
                    user={user}
                    setSelectedImage={setSelectedImage}
                    handleDeleteImage={handleDeleteImage}
                />
            </div>
            <div className="displayed-comments-section">
                <h3>Комментарии</h3>
                <TodoComments
                    task={task}
                    user={user}
                    id={id}
                    selectedImage={selectedImage}
                    setSelectedImage={setSelectedImage}
                />
            </div>
            <TodoCommentForm
                selectedImage={selectedImage}
                id={id}
                setSelectedImage={setSelectedImage}
            />
        </div>
    );
};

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

export const Todo = styled(TodoContainer)`
    display: flex;
    flex-direction: column;
    gap: 20px;
    padding: 20px;

    .task-details {
        display: flex;
        gap: 20px;
        @media (max-width: 768px) {
            flex-direction: column;
        }
    }

    .detail-group {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 15px;
        background-color: #f9f9f9;
        padding: 15px;
        border-radius: 8px;
        border: 1px solid #eee;
    }

    h3 {
        margin: 0 0 5px 0;
        font-size: 1em;
        color: #333;
    }

    p {
        margin: 0;
        font-size: 1em;
        color: #666;
    }

    .image-gallery {
        background-color: #f9f9f9;
        padding: 15px;
        border-radius: 8px;
        border: 1px solid #eee;
    }

    .displayed-comments-section {
        background-color: #f9f9f9;
        padding: 15px;
        border-radius: 8px;
        border: 1px solid #eee;
        display: flex;
        flex-direction: column;
        gap: 10px;
    }

    input[type="file"] {
        display: none;
    }

    textarea {
        width: 100%;
        min-height: 100px;
        padding: 10px;
        border-radius: 4px;
        border: 1px solid #ccc;
        resize: vertical;
    }


`;

const EmptyComments = styled.p`
    text-align: center;
    color: #999;
    font-style: italic;
    padding: 20px;
    margin: 0;
`;
