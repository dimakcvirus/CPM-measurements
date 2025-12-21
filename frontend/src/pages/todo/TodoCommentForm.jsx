import styled from "styled-components";
import { useState } from "react";
import { addImage } from "../../store/actions/addImage";
import { addComments } from "../../store/actions/addComments";
import { useDispatch } from "react-redux";
import { request } from "../../utils/request";

const TodoCommentFormContainer = ({
    className,
    selectedImage,
    id,
    setSelectedImage,
}) => {
    const [image, setImage] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [comment, setComment] = useState("");
    const [preview, setPreview] = useState(null);

    const dispatch = useDispatch();

    const handleSubmit = async () => {
        setUploading(true);
        try {
            const formData = new FormData();
            if (image) formData.append("file", image);
            formData.append("comment", comment);
            const data = await request(`/todo/${id}/upload`, "POST", formData);

            // если есть url файла — добавляем
            if (data.fileUrl) {
                dispatch(addImage(id, data.fileUrl));
            }

            // если есть комментарий — добавляем (теперь это объект с text и author)
            if (data.updatedTodo && data.updatedTodo.comments) {
                const comments = data.updatedTodo.comments;

                // последний созданный комментарий
                const lastComment = comments[comments.length - 1];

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
    return (
        <div className={className}>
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
                    <SubmitButton onClick={handleSubmit} disabled={uploading}>
                        {uploading ? "Загрузка..." : "Отправить"}
                    </SubmitButton>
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
                    <img src={`${import.meta.env.VITE_BASE_URL}${selectedImage}`} alt="" />
                </div>
            )}
        </div>
    );
};

export const TodoCommentForm = styled(TodoCommentFormContainer)`
    .comment-section {
        display: flex;
        flex-direction: column;
        gap: 10px;
        background-color: #f9f9f9;
        padding: 15px;
        border-radius: 8px;
        border: 1px solid #eee;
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

    .file-input-group {
        display: flex;
        flex-direction: column;
        gap: 5px;
    }

    label.file-upload-label {
        padding: 10px 15px;
        background-color: #059240;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        text-align: center;
        transition: background-color 0.3s;
        display: inline-block;
        width: 100%;
        box-sizing: border-box;
        font-size: 14px;
        font-weight: 500;

        &:hover {
            background-color: #0056b3; /* Темно-синий при наведении */
        }
    }

    input[type="file"] {
        display: none;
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
        font-family: inherit;
        font-size: 14px;
        line-height: 1.5;

        &:focus {
            outline: none;
            border-color: #007bff;
            box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
        }

        &:disabled {
            background-color: #f5f5f5;
            cursor: not-allowed;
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

const SubmitButton = styled.button`
    padding: 10px 15px;
    background-color: #007bff;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 14px;
    font-weight: 500;
    transition: background-color 0.3s;

    &:hover:not(:disabled) {
        background-color: #0056b3;
    }

    &:disabled {
        background-color: #6c757d;
        cursor: not-allowed;
        opacity: 0.6;
    }
`;
