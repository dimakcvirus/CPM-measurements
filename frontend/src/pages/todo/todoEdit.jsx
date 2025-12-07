import styled from "styled-components";
import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { updateTodo } from "../../store/actions/updateTodo";
import { useNavigate } from "react-router";
import { Loader } from "../../components/loader/loader";

const TodoEditContainer = ({ className }) => {
    const navigate = useNavigate();
    const { id } = useParams();
    const todos = useSelector((state) => state.todo);
    const task = todos.find((item) => item._id === id);
    const dispatch = useDispatch();
    const [selectedImage, setSelectedImage] = useState(null);

    const [form, setForm] = useState({
        counterparty: "",
        phone: "",
        address: "",
        measurementDate: "",
        comment: "",
        surveyor: "",
    });

    useEffect(() => {
        if (task) {
            setForm({
                counterparty: task.counterparty || "",
                phone: task.phone || "",
                address: task.address || "",
                measurementDate: task.measurementDate || "",
                comment: task.comment || "",
                surveyor: task.surveyor || "",
            });
        }
    }, [task]);

    if (!task) {
        return <Loader text="Загрузка задачи..." />;
    }

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };
    const handleSave = async () => {
        const res = await fetch(`/api/todo/${id}/edit`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
        });

        const data = await res.json();
        dispatch(updateTodo(data));
        navigate(`/todos`); // переходим назад
    };

    return (
        <div className={className}>
            <h2>Редактирование задачи</h2>

            {/* Отображение изображений */}
            {task.images && task.images.length > 0 && (
                <div className="image-gallery">
                    <h3>Прикрепленные изображения</h3>
                    <div className="image-container">
                        {task.images.map((image, index) => (
                            <img
                                key={index}
                                src={`http://localhost:3001${image}`}
                                alt={`Изображение ${index + 1}`}
                                onClick={() => setSelectedImage(image)}
                            />
                        ))}
                    </div>
                </div>
            )}

            <FormContainer>
                <FormGroup>
                    <label>Контрагент</label>
                    <input
                        name="counterparty"
                        value={form.counterparty}
                        onChange={handleChange}
                        placeholder="Контрагент"
                    />
                </FormGroup>
                <FormGroup>
                    <label>Телефон</label>
                    <input
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="Телефон"
                    />
                </FormGroup>
                <FormGroup>
                    <label>Адрес</label>
                    <input
                        name="address"
                        value={form.address}
                        onChange={handleChange}
                        placeholder="Адрес"
                    />
                </FormGroup>
                <FormGroup>
                    <label>Дата замера</label>
                    <input
                        type="date"
                        name="measurementDate"
                        value={form.measurementDate}
                        onChange={handleChange}
                        placeholder="Дата замера"
                    />
                </FormGroup>
                <FormGroup>
                    <label>Комментарий менеджера</label>
                    <textarea
                        name="comment"
                        value={form.comment}
                        onChange={handleChange}
                        placeholder="Комментарий менеджера"
                        rows="3"
                    />
                </FormGroup>
                <FormGroup>
                    <label>Замерщик</label>
                    <input
                        name="surveyor"
                        value={form.surveyor}
                        onChange={handleChange}
                        placeholder="Замерщик"
                    />
                </FormGroup>
                <ButtonGroup>
                    <SaveButton onClick={handleSave}>Сохранить</SaveButton>
                    <CancelButton onClick={() => navigate("/todos")}>
                        Отмена
                    </CancelButton>
                </ButtonGroup>
            </FormContainer>

            {/* Полноэкранный просмотр изображения */}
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
                    <img
                        src={`http://localhost:3001${selectedImage}`}
                        alt="Полноэкранный просмотр"
                    />
                </div>
            )}
        </div>
    );
};

const FormContainer = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    margin-top: 20px;

    @media (max-width: 768px) {
        grid-template-columns: 1fr;
    }
`;

const FormGroup = styled.div`
    display: flex;
    flex-direction: column;
    gap: 8px;

    label {
        font-weight: 500;
        color: #555;
        font-size: 14px;
    }

    input,
    textarea {
        padding: 10px;
        border: 1px solid #ddd;
        border-radius: 6px;
        font-size: 14px;
        transition: border-color 0.2s;
        font-family: inherit;

        &:focus {
            outline: none;
            border-color: #007bff;
        }
    }

    textarea {
        resize: vertical;
        min-height: 80px;
    }
`;

const ButtonGroup = styled.div`
    display: flex;
    gap: 10px;
    grid-column: 1 / -1;
    justify-content: flex-end;
    margin-top: 10px;
`;

const Button = styled.button`
    padding: 12px 24px;
    border: none;
    border-radius: 6px;
    font-size: 16px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;

    &:active {
        transform: scale(0.98);
    }
`;

const SaveButton = styled(Button)`
    background-color: #007bff;
    color: white;

    &:hover {
        background-color: #0056b3;
    }
`;

const CancelButton = styled(Button)`
    background-color: #6c757d;
    color: white;

    &:hover {
        background-color: #5a6268;
    }
`;

export const TodoEdit = styled(TodoEditContainer)`
    display: flex;
    flex-direction: column;
    gap: 20px;
    padding: 20px;
    max-width: 900px;
    margin: 0 auto;

    h2 {
        margin: 0;
        color: #333;
        font-size: 24px;
    }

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

        p {
            background-color: #fff;
            padding: 10px;
            border-radius: 4px;
            border: 1px solid #ddd;
            margin: 0;
        }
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
    }

    .image-container {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
        gap: 10px;

        img {
            width: 100%;
            height: 100px;
            object-fit: cover;
            border-radius: 8px;
            cursor: pointer;
            transition: transform 0.2s;

            &:hover {
                transform: scale(1.05);
            }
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
