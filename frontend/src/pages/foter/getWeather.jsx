import { useEffect, useState } from "react";
import styled from "styled-components";
import { Loader } from "../../components/loader/loader";

const Container = styled.div`
    display: flex;
    gap: 10px;
`;

const http =
    "https://api.openweathermap.org/data/2.5/weather?q=Belgorod,ru&units=metric&lang=ru&appid=39311f55e97950713ba32c52a46a6955";
export const GetWeather = () => {
    const [city, setCity] = useState("");
    const [temperature, setTemperature] = useState("");
    const [weather, setWeather] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const getWeather = async () => {
            const response = await fetch(http);

            let data = await response.json();

            setCity(data.name);
            setTemperature(Math.round(data.main.temp));
            setWeather(data.weather[0].description);
            setLoading(true);
            console.log(data);
            console.log({ city });
        };
        getWeather();
    }, []);

    return !loading ? (
        <Loader text="Загрузка погоды..." />
    ) : (
        <Container>
            <div>{city}</div>
            <div>{temperature}</div>
            <div>{weather}</div>
        </Container>
    );
};
