import styled from "styled-components";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { uploadCommentAndImageThunk } from "../../store/thunks/todosThunks";

const TodoCommentFormContainer = ({ className, id }) => {
    const [image, setImage] = useState(null);
    const [comment, setComment] = useState("");
    const [preview, setPreview] = useState(null);

    const dispatch = useDispatch();
    // Получаем состояние загрузки из Redux
    const { isLoading, error } = useSelector((state) => state.todo);

    const handleSubmit = async () => {
        const success = await dispatch(
            uploadCommentAndImageThunk({ taskId: id, comment, image }),
        );

        // Если thunk вернул true (успех), очищаем форму
        if (success) {
            setComment("");
            setImage(null);
            setPreview(null);
        }
        // Ошибки теперь обрабатываются в Redux и могут быть отображены глобально
        if (error) {
            console.error("Ошибка при загрузке:", error);
        }
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setImage(file);
        const reader = new FileReader();
        reader.onloadend = () => setPreview(reader.result);
        reader.readAsDataURL(file);
    };

    return (
        <div className={className}>
            <div className="comment-section">
                {preview && (
                    <div className="preview-image">
                        <h4>Превью изображения</h4>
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
                        onChange={(e) => setComment(e.target.value)}
                        value={comment}
                        disabled={isLoading}
                    ></textarea>
                    <SubmitButton onClick={handleSubmit} disabled={isLoading}>
                        {isLoading ? "Загрузка..." : "Отправить"}
                    </SubmitButton>
                </div>
                {error && <ErrorText>Ошибка: {error}</ErrorText>}
            </div>
            {/* Логика fullscreen-image остается без изменений, но я ее убрал для краткости */}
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
