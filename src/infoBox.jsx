
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";

import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import WbSunnyIcon from '@mui/icons-material/WbSunny';

export default function InfoBox({ info }) {

    const HOT_URL = "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=800&q=80";
    const COLD_URL = "https://images.unsplash.com/photo-1478265409131-1f65c88f965c?auto=format&fit=crop&w=800&q=80";
    const RAIN_URL = "https://images.unsplash.com/photo-1519692933481-e162a57d6721?auto=format&fit=crop&w=800&q=80";

    let imgURL;
    let weatherIcon;

    const weather = info.weather.toLowerCase();

    if (weather.includes("rain") || weather.includes("thunder") || weather.includes("drizzle")) {
        imgURL = RAIN_URL;
        weatherIcon = <ThunderstormIcon sx={{ fontSize: 48, color: "#64748b" }} />;
    }
    else if (info.temp < 15) {
        imgURL = COLD_URL;
        weatherIcon = <AcUnitIcon sx={{ fontSize: 48, color: "#0ea5e9" }} />;
    }
    else {
        imgURL = HOT_URL;
        weatherIcon = <WbSunnyIcon sx={{ fontSize: 48, color: "#f59e0b" }} />;
    }

    return (
        <div className="InfoBox">
            <div className="cardContainer">
                <Card className="weather-card">

                    <CardMedia
                        component="img"
                        height="200"
                        image={imgURL}
                        alt="Weather"
                    />

                    <CardContent className="weather-content">

                        <div className="weather-icon">
                            {weatherIcon}
                        </div>

                        <Typography className="city-name" variant="h5">
                            {info.city}
                        </Typography>

                        <Typography className="temperature" variant="h3">
                            {Math.round(info.temp)}°C
                        </Typography>

                        <Typography className="weather-condition">
                            {info.weather}
                        </Typography>

                        <div className="weather-details">
                            <div className="weather-detail">
                                <span>Feels Like</span>
                                <strong>{info.feelsLike}°C</strong>
                            </div>

                            <div className="weather-detail">
                                <span>Humidity</span>
                                <strong>{info.humidity}%</strong>
                            </div>

                            <div className="weather-detail">
                                <span>Maximum</span>
                                <strong>{info.tempMax}°C</strong>
                            </div>

                            <div className="weather-detail">
                                <span>Minimum</span>
                                <strong>{info.tempMin}°C</strong>
                            </div>
                        </div>

                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
