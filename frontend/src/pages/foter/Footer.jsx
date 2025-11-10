import { getDayName } from "./getDayName.js";
import styled from "styled-components";
import { useState, useEffect } from "react";
import { GetWeather } from "./getWeather";

const Container = styled.div`
    display: flex;
    border: solid 1px;
    justify-content: center;
    gap: 10px;
`;
export const Footer = () => {
    const [newDate, setDate] = useState("");

    useEffect(() => {
        const interval = setInterval(function () {
            let date = new Date();
            setDate(date.toLocaleTimeString());
        }, 1000);

        return () => {
            clearInterval(interval);
        };
    }, []);

    return (
        <Container>
            <div>{getDayName()}</div>
            <div>{newDate}</div>
            <GetWeather />
        </Container>
    );
};
