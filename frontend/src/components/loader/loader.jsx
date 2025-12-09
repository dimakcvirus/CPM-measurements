import styled, { keyframes } from "styled-components";

// Анимация вращения
const spin = keyframes`
    0% {
        transform: rotate(0deg);
    }
    100% {
        transform: rotate(360deg);
    }
`;

const LoaderContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 40px;
    gap: 20px;
`;

const Spinner = styled.div`
    width: 50px;
    height: 50px;
    border: 4px solid #f3f3f3;
    border-top: 4px solid #007bff;
    border-radius: 50%;
    animation: ${spin} 1s linear infinite;
`;

const LoaderText = styled.p`
    color: #666;
    font-size: 16px;
    margin: 0;
`;

/**
 * Компонент Loader для отображения индикатора загрузки
 * @param {string} text - Текст, отображаемый под спиннером (опционально)
 */
export const Loader = ({ text = "Загрузка..." }) => {
    return (
        <LoaderContainer>
            <Spinner />
            {text && <LoaderText>{text}</LoaderText>}
        </LoaderContainer>
    );
};



