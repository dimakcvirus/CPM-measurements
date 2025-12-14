import styled from "styled-components";
import { request } from "../../utils/request";
import { deleteComment } from "../../store/actions/";
import { useDispatch } from "react-redux";

const TodoCommentsContainer = ({ task, user, id }) => {
    const dispatch = useDispatch();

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
    return (
        <>
            {task.comments && task.comments.length > 0 ? (
                task.comments.map((comment, index) => {
                    //    Обработка старых комментариев (строки) и новых (объекты)
                    const isStringComment = typeof comment === "string";
                    const commentId = isStringComment
                        ? `old-${comment.substring(0, 10)}-${index}` // Уникальный ключ!
                        : `${comment._id}-${index}`; // Добавляем индекс для уникальности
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
                                <CommentAuthor>{commentAuthor}</CommentAuthor>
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
                                                handleDeleteComment(comment._id)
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
        </>
    );
};

export const TodoComments = styled(TodoCommentsContainer)``;

const EmptyComments = styled.p`
    text-align: center;
    color: #999;
    font-style: italic;
    padding: 20px;
    margin: 0;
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
    background-color: #fc0000;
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
        background-color: #5a6268;
    }
`;

const CommentText = styled.p`
    margin: 0;
    color: #333;
    font-size: 14px;
    line-height: 1.5;
    word-wrap: break-word;
`;
