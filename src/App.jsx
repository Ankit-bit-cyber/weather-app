import { Oval } from "react-loader-spinner";
import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function WeatherApp() {
    const [input, setInput] = useState("");
    const [weather, setWeather] = useState({
        loading: false,
        data: {},
        error: false,
    });

    const toDateFunction = () => {
        const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
        const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
        const today = new Date();
        return `${days[today.getDay()]}, ${today.getDate()} ${months[today.getMonth()]}`;
    };

    // 🔥 CHOOSE WALLPAPER BASED ON WEATHER TYPE
    const getSeasonBackground = () => {
        if (!weather.data.weather) return "";

        const w = weather.data.weather[0].main.toLowerCase();

        if (w.includes("snow")) return "/wallpapers/snow.jpg";
        if (w.includes("rain")) return "/wallpapers/rain.jpg";
        if (w.includes("cloud")) return "/wallpapers/cloud.jpg";
        if (w.includes("thunder")) return "/wallpapers/storm.jpg";
        if (w.includes("mist") || w.includes("fog")) return "/wallpapers/fog.jpg";
        return "/wallpapers/sunny.jpg"; // default
    };

    const search = async (event) => {
        if (event.key === "Enter") {
            setWeather({ ...weather, loading: true });

            try {
                const res = await axios.get("https://api.openweathermap.org/data/2.5/weather", {
                    params: {
                        q: input,
                        units: "metric",
                        appid: "f00c38e0279b7bc85480c3fe775d518c",
                    },
                });

                setWeather({ data: res.data, loading: false, error: false });
                setInput("");
            } catch {
                setWeather({ data: {}, loading: false, error: true });
                setInput("");
            }
        }
    };

    return (
        <div
            className="wrapper"
            style={{
                backgroundImage: `url(${weather.data.main ? getSeasonBackground() : "/wallpapers/sunny.jpg"})`,
            }}
        >
         
            <div className="circle c1"></div>
            <div className="circle c2"></div>
            <div className="circle c3"></div>
            <div className="circle c4"></div>

            <div className="container">
                <h1 className="title">🌍 3D Weather App</h1>

                <input
                    type="text"
                    className="search-box"
                    placeholder="Enter city & press Enter..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={search}
                />

                {weather.loading && <div className="loader"><Oval height={80} width={80} /></div>}
                {weather.error && <div className="error-card">❌ City Not Found</div>}

                {weather.data.main && (
                    <div className="weather-card">

                        <h2 className="city">
                            {weather.data.name}, {weather.data.sys.country}
                        </h2>

                        <p className="date">{toDateFunction()}</p>

                        <div className="weather-main">
                            <img
                                src={`https://openweathermap.org/img/wn/${weather.data.weather[0].icon}@4x.png`}
                                alt="Weather Icon"
                            />
                            <h1 className="temp">
                                {Math.round(weather.data.main.temp)}°C
                            </h1>
                        </div>

                        <p className="description">
                            {weather.data.weather[0].description.toUpperCase()}
                        </p>

                        <p className="wind">💨 Wind: {weather.data.wind.speed} m/s</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default WeatherApp;
