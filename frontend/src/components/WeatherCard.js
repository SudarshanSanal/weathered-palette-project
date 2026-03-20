// Nessart simple comments: clean file header
import React, { useState, useEffect } from "react";
import API_KEY from "../utils/weatherKey";
import "./WeatherCard.css";

export default function WeatherCard({ onWeatherChange }) {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        pos => fetchWeatherByCoords(pos.coords.latitude, pos.coords.longitude),
        () => setError("Location blocked. Search manually.")
      );
    }
  }, []);

  const fetchWeatherByCity = async (name) => {
    setLoading(true);
    setError("");

    const api = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${name}&appid=${API_KEY}&units=metric`
    );
    const data = await api.json();

    setLoading(false);

    if (data.cod !== 200) return setError("City not found");

    setWeatherData(data);
    onWeatherChange && onWeatherChange(data);
  };

  const fetchWeatherByCoords = async (lat, lon) => {
    setLoading(true);

    const api = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
    );
    const data = await api.json();

    setLoading(false);

    if (data.cod !== 200) return;

    setWeatherData(data);
    onWeatherChange && onWeatherChange(data);
  };

  const isNight =
    weatherData && weatherData.weather[0].icon.includes("n");

  const iconFor = (main, temp, isNight) => {
    const w = main.toLowerCase();

    if (w.includes("snow")) return "❄️";

    if (temp <= 3) return "🥶";

    if (w.includes("rain") || w.includes("drizzle")) return "🌧️";

    if (w.includes("thunder")) return "⛈️";

    if (w.includes("fog") || w.includes("mist") || w.includes("haze"))
      return "🌫️";

    if (w.includes("smoke")) return isNight ? "🌙☁️" : "☁️";

    if (w.includes("cloud")) return isNight ? "🌙☁️" : "☁️";

    if (w.includes("clear")) return isNight ? "🌙" : "☀️";

    return "🌡️";
  };

  const icon =
    weatherData &&
    iconFor(
      weatherData.weather[0].main,
      weatherData.main.temp,
      isNight
    );

  return (
    <div className="weather-wrapper">

      {/* Search Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          fetchWeatherByCity(city);
        }}
        className="weather-search"
      >
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="weather-input"
          placeholder="Type city name or allow location"
        />
        <button className="weather-btn">Search</button>
      </form>

      {loading && <p className="weather-loading">Fetching...</p>}
      {error && <p className="weather-error">{error}</p>}

      {/* Weather Card */}
      {weatherData && (
        <div className="weather-card-glass">
          <div className="weather-icon">{icon}</div>

          <div>
            <div className="weather-temp">
              {Math.round(weatherData.main.temp)}°C
            </div>

            <div className="weather-main">
              {weatherData.weather[0].main} — {weatherData.name},{" "}
              {weatherData.sys.country}
            </div>

            <div className="weather-sub">
              Feels like {Math.round(weatherData.main.feels_like)}°C • 
              Humidity {weatherData.main.humidity}%
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
