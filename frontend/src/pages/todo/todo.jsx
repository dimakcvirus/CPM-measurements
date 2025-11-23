import styled from "styled-components";
import { useParams } from "react-router-dom";
import {useDispatch, useSelector} from "react-redux";
import { useState } from "react";
import {addImage} from "../../store/actions/addImage";
import {addComments} from "../../store/actions/addComments"

const TodoContainer = ({ className }) => {
    const { id } = useParams();
    const todos = useSelector((state) => state.todo);
    const task = todos.find((item) => item._id === id);
    const [comment, setComment] = useState("");
    const [image, setImage] = useState(null);
    const dispatch = useDispatch();
    const [selectedImage, setSelectedImage] = useState(null);

    if (!task) {
        return <div>Задача не найдена</div>;
    }

    const handleSubmit = async () => {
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

        // если есть комментарий — добавляем
        if (data.comment) {
            dispatch(addComments(id, data.comment));
        }

    };

const handleFileChange= (e)=>{
    setImage(e.target.files[0])
    console.log(e)
}
const handleTextChange=(e)=>{
    setComment(e.target.value)
    }
console.log('task',task.images.map((item)=>item))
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
                    {task.images.map(item => (
                        <img key={item} src={`http://localhost:3001${item}`} alt="" onClick={() => setSelectedImage(item)} />
                    ))}
                </div>
            </div>
            <div className="displayed-comments-section">
                <h3>Комментарии</h3>
                {task.comments.map((item, index)=>(
                   <p key={index}>{item}</p>
                ))}
            </div>
            <div className="comment-section">
                <div className="file-input-group">
                    <label htmlFor="file-upload" className="file-upload-label">Загрузить изображение</label>
                    <input id="file-upload" type="file" onChange={handleFileChange} />
                </div>
                <div className="comment-input-group">
                    <textarea
                        placeholder="Комментарий"
                        onChange={handleTextChange}
                        value={comment}
                    ></textarea>
                    <button onClick={handleSubmit}>Отправить</button>
                </div>
            </div>
            {selectedImage && (
                <div className="fullscreen-image" onClick={() => setSelectedImage(null)}>
                    <span className="close-btn" onClick={() => setSelectedImage(null)}>&times;</span>
                    <img src={`http://localhost:3001${selectedImage}`} alt="" />
                </div>
            )}
        </div>
    );
};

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
