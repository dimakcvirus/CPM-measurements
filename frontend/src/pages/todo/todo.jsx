import styled from "styled-components";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { addImage } from "../../store/actions/addImage";
import { addComments } from "../../store/actions/addComments";
import { deleteComment, deleteImage } from "../../store/actions/";
import { Loader } from "../../components/loader/loader";
import { useTodos } from "../../hooks/useTodos";
import { request } from "../../utils/request";
import { useUser } from "../../hooks/useUser";

const TodoContainer = ({ className }) => {
    const { id } = useParams();
    const { todos, loading: todosLoading, error } = useTodos();
    const dispatch = useDispatch();
    const [comment, setComment] = useState("");
    const [image, setImage] = useState(null);
    const [selectedImage, setSelectedImage] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [preview, setPreview] = useState(null);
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

    const handleSubmit = async () => {
        setUploading(true);
        try {
            const formData = new FormData();
            if (image) formData.append("file", image);
            formData.append("comment", comment);

            const res = await fetch(`/api/todo/${id}/upload`, {
                method: "POST",
                body: formData,
            });

            const data = await res.json();
            console.log(data);

            // если есть url файла — добавляем
            if (data.fileUrl) {
                dispatch(addImage(id, data.fileUrl));
            }

            // если есть комментарий — добавляем (теперь это объект с text и author)
            if (data.comment && data.updatedTodo) {
                // Обновляем весь список задач из ответа сервера
                const updatedTask = data.updatedTodo;
                // Находим последний добавленный комментарий
                const lastComment =
                    updatedTask.comments && updatedTask.comments.length > 0
                        ? updatedTask.comments[updatedTask.comments.length - 1]
                        : null;
                if (lastComment) {
                    dispatch(addComments(id, lastComment));
                }
            }

            // Очищаем форму после успешной загрузки
            setComment("");
            setImage(null);
            setPreview(null);
        } catch (error) {
            console.error("Ошибка при загрузке:", error);
        } finally {
            setUploading(false);
        }
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setImage(file);

        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result); // сохраняем превью изображения
            };
            reader.readAsDataURL(file);
        } else {
            setPreview(null);
        }
    };
    const handleTextChange = (e) => {
        setComment(e.target.value);
    };

    const handleDeleteComment = async (commentId) => {
        if (
            window.confirm("Вы уверены, что хотите удалить этот комментарий?")
        ) {
            try {
                await request(`/todo/${id}/comment/${commentId}`, "DELETE");
                dispatch(deleteComment(id, commentId));
            } catch (error) {
                console.error("Ошибка при удалении комментария:", error);
                alert("Не удалось удалить комментарий");
            }
        }
    };
    const handleDeleteImage = (id, item) => {
        console.log("id", id);
        console.log("item", item);
        dispatch(deleteImage(id, item));
        request(`/todo/${id}/image`, "DELETE", { imageUrl: item });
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
                <div className="image-container">
                    {task.images.map((item) => (
                        <>
                            <img
                                key={item}
                                src={`http://localhost:3001${item}`}
                                alt=""
                                onClick={() => setSelectedImage(item)}
                            />
                            {user.roleId !== "admin" ? (
                                <div></div>
                            ) : (
                                <DeleteImageButton
                                    onClick={() => handleDeleteImage(id, item)}
                                >
                                    ×
                                </DeleteImageButton>
                            )}
                        </>
                    ))}
                </div>
            </div>
            <div className="displayed-comments-section">
                <h3>Комментарии</h3>
                {task.comments && task.comments.length > 0 ? (
                    task.comments.map((comment, index) => {
                        // Обработка старых комментариев (строки) и новых (объекты)
                        const isStringComment = typeof comment === "string";
                        const commentId = isStringComment
                            ? `old-${index}`
                            : comment._id;
                        const commentText = isStringComment
                            ? comment
                            : comment.text;
                        const commentAuthor = isStringComment
                            ? "Система"
                            : comment.author || "Неизвестный";
                        const commentDate = isStringComment
                            ? ""
                            : comment.createdAt
                              ? new Date(comment.createdAt).toLocaleString(
                                    "ru-RU",
                                    {
                                        day: "2-digit",
                                        month: "2-digit",
                                        year: "numeric",
                                        hour: "2-digit",
                                        minute: "2-digit",
                                    },
                                )
                              : "";

                        return (
                            <CommentItem key={commentId}>
                                <CommentHeader>
                                    <CommentAuthor>
                                        {commentAuthor}
                                    </CommentAuthor>
                                    {commentDate && (
                                        <CommentDate>{commentDate}</CommentDate>
                                    )}
                                    {!isStringComment &&
                                        comment._id &&
                                        (user.roleId !== "admin" ? (
                                            <div></div>
                                        ) : (
                                            <DeleteCommentButton
                                                onClick={() =>
                                                    handleDeleteComment(
                                                        comment._id,
                                                    )
                                                }
                                            >
                                                ×
                                            </DeleteCommentButton>
                                        ))}
                                </CommentHeader>
                                <CommentText>{commentText}</CommentText>
                            </CommentItem>
                        );
                    })
                ) : (
                    <EmptyComments>Нет комментариев</EmptyComments>
                )}
            </div>
            <div className="comment-section">
                {preview && (
                    <div className="preview-image">
                        <h4>Превью выбранного изображения</h4>
                        <img src={preview} alt="preview" />
                    </div>
                )}
                <div className="file-input-group">
                    <label htmlFor="file-upload" className="file-upload-label">
                        Загрузить изображение
                    </label>
                    <input
                        id="file-upload"
                        type="file"
                        onChange={handleFileChange}
                    />
                </div>
                <div className="comment-input-group">
                    <textarea
                        placeholder="Комментарий"
                        onChange={handleTextChange}
                        value={comment}
                        disabled={uploading}
                    ></textarea>
                    <button onClick={handleSubmit} disabled={uploading}>
                        {uploading ? "Загрузка..." : "Отправить"}
                    </button>
                </div>
            </div>
            {selectedImage && (
                <div
                    className="fullscreen-image"
                    onClick={() => setSelectedImage(null)}
                >
                    <span
                        className="close-btn"
                        onClick={() => setSelectedImage(null)}
                    >
                        ×
                    </span>
                    <img src={`http://localhost:3001${selectedImage}`} alt="" />
                </div>
            )}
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

    .comment-section {
        display: flex;
        flex-direction: column;
        gap: 10px;
        background-color: #f9f9f9;
        padding: 15px;
        border-radius: 8px;
        border: 1px solid #eee;

        .file-input-group {
            display: flex;
            flex-direction: column;
            gap: 5px;
        }

        .file-upload-label {
            padding: 10px 15px;
            background-color: #6c757d;
            color: white;
            border-radius: 4px;
            cursor: pointer;
            text-align: center;
            transition: background-color 0.3s;

            &:hover {
                background-color: #5a6268;
            }
        }

        input[type="file"] {
            display: none; /* Hide the default file input */
        }

        .comment-input-group {
            display: flex;
            flex-direction: column;
            gap: 10px;
        }

        textarea {
            width: 100%;
            min-height: 100px;
            padding: 10px;
            border-radius: 4px;
            border: 1px solid #ccc;
            resize: vertical;
        }

        button {
            padding: 10px 15px;
            background-color: #007bff;
            color: white;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            transition: background-color 0.3s;

            &:hover {
                background-color: #0056b3;
            }
        }

        .preview-image {
            background-color: #fff;
            padding: 10px;
            border-radius: 4px;
            border: 1px solid #ddd;
            margin-bottom: 10px;

            h4 {
                margin: 0 0 10px 0;
                font-size: 14px;
                color: #333;
            }

            img {
                max-width: 200px;
                max-height: 150px;
                border-radius: 4px;
                object-fit: cover;
            }
        }
    }

    .image-container {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
        gap: 10px;

        img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            border-radius: 8px;
            cursor: pointer;
        }
    }

    .fullscreen-image {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.8);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1000;

        img {
            max-width: 90%;
            max-height: 90%;
            object-fit: contain;
        }

        .close-btn {
            position: absolute;
            top: 20px;
            right: 30px;
            font-size: 30px;
            color: white;
            cursor: pointer;
        }
    }
`;

const CommentItem = styled.div`
    background-color: #fff;
    padding: 12px;
    border-radius: 6px;
    border: 1px solid #ddd;
    margin: 0;
    transition: box-shadow 0.2s;

    &:hover {
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }
`;

const CommentHeader = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
    gap: 10px;
`;

const CommentAuthor = styled.span`
    font-weight: 600;
    color: #007bff;
    font-size: 14px;
`;

const CommentDate = styled.span`
    color: #999;
    font-size: 12px;
    flex: 1;
    text-align: right;
`;

const DeleteCommentButton = styled.button`
    background-color: #dc3545;
    color: white;
    border: none;
    border-radius: 50%;
    width: 24px;
    height: 24px;
    cursor: pointer;
    font-size: 18px;
    line-height: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background-color 0.2s;
    padding: 0;

    &:hover {
        background-color: #c82333;
    }
`;

const DeleteImageButton = styled.button`
    background-color: #dc3545;
    color: white;
    border: none;
    border-radius: 50%;
    width: 24px;
    height: 24px;
    cursor: pointer;
    font-size: 16px;
    line-height: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background-color 0.2s;
    padding: 0;
    margin-top: 5px;
    align-self: center;

    &:hover {
        background-color: #c82333;
    }
`;

const CommentText = styled.p`
    margin: 0;
    color: #333;
    font-size: 14px;
    line-height: 1.5;
    word-wrap: break-word;
`;

const EmptyComments = styled.p`
    text-align: center;
    color: #999;
    font-style: italic;
    padding: 20px;
    margin: 0;
`;
