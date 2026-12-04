import "./App.css";
import SearchBox from "./SearchBox";
import InfoBox from "./infoBox";
import { useState } from "react";

export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState({
        city: "Wonderland",
        feelsLike: 24,
        humidity: 45,
        temp: 23,
        tempMin: 16,
        tempMax: 26,
        weather: "Clear Sky"
    });

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    };

    return (
    <div className="weather-app">
    <h1 className="app-title">☀️ Weatherly</h1>

    <p className="app-subtitle">
        Your Smart Weather Companion
    </p>

    <SearchBox updateInfo={updateInfo} />

    <InfoBox info={weatherInfo} />
</div>
    );
}
