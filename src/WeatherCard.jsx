import React, { useContext, useState } from "react";
import { WeatherContext } from "./services/WeatherContext";

const WeatherCard = () => {
  const { fetchWeatherData, weatherData } = useContext(WeatherContext);
  const [city, setCity] = useState("");

  const onsubmit = (e) => {
    e.preventDefault();
    fetchWeatherData(city);
    setCity("");
  };
  return (
    <div
      className="card text-center m-3 gap-3 d-flex"
      style={{ width: "18rem" }}
    >
      <div className="input-group mb-3">
        <input
          onChange={(e) => setCity(e.target.value)}
          type="text"
          className="form-control"
          placeholder="Enter city"
        />
        <button className="btn btn-primary" onClick={(e) => onsubmit(e)}>
          Search
        </button>
      </div>
      <div className="card-body">
        <h5 className="card-title">{weatherData.name ?? "N/A"}</h5>
        <img src={weatherData.icon} alt={weatherData.description} />
        <h2>{weatherData.temp}°C</h2>
        <p className="text-muted">{weatherData.description}</p>
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            Humidity: {weatherData.humidity} %
          </li>
          <li className="list-group-item">Wind: {weatherData.speed} m/s</li>
          <li className="list-group-item">
            Cloudiness: {weatherData.clouds} %
          </li>
        </ul>
      </div>
    </div>
  );
};

export default WeatherCard;
