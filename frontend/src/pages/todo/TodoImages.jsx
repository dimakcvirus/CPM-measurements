import styled from "styled-components";

const TodoImagesContainer = ({
    className,
    task,
    user,
    setSelectedImage,
    handleDeleteImage,
}) => {
	console.log("BASE_URL:", import.meta.env.VITE_BASE_URL);
    return (
        <div className={className}>
            {task.images.map((item, index) => (
                <ImageWrapper key={`${task._id}-${item}-${index}`}>
                    <ImageItem
                        src={`${import.meta.env.VITE_BASE_URL}${item}`}
                        alt=""
                        onClick={() => setSelectedImage(item)}
                    />
                    {user.roleId !== "admin" ? (
                        <div></div>
                    ) : (
                        <DeleteImageButton
                            onClick={() => handleDeleteImage(task._id, item)}
                        >
                            ×
                        </DeleteImageButton>
                    )}
                </ImageWrapper>
            ))}
        </div>
    );
};

export const TodoImages = styled(TodoImagesContainer)`
    display: flex;
    flex-wrap: wrap;
    gap: 15px;
    padding-bottom: 10px;
`;

const ImageWrapper = styled.div`
    position: relative;
    flex-shrink: 0;
    width: 300px;
    height: 300px;
    overflow: hidden;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    transition: transform 0.2s ease;
    background-color: #f5f5f5; /* Фон для пустого пространства */

    &:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }
`;

const ImageItem = styled.img`
    width: 100%;
    height: 100%;
    object-fit: contain; /* Показать полное изображение */
    cursor: pointer;
    transition: transform 0.2s ease;

    &:hover {
        transform: scale(1.05);
    }
`;

export const DeleteImageButton = styled.button`
    position: absolute;
    top: 8px;
    right: 8px;
    background-color: rgba(220, 53, 69, 0.9);
    color: white;
    border: none;
    border-radius: 50%;
    width: 32px;
    height: 32px;
    cursor: pointer;
    font-size: 18px;
    font-weight: bold;
    line-height: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;
    padding: 0;
    z-index: 2;
    backdrop-filter: blur(2px);

    &:hover {
        background-color: #dc3545;
        transform: scale(1.1);
        box-shadow: 0 2px 8px rgba(220, 53, 69, 0.4);
    }

    &:active {
        transform: scale(0.95);
    }
`;
