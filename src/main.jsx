import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";
import WeatherCard from "./WeatherCard.jsx";
import { WeatherProvider } from "./services/WeatherContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div className="d-flex justify-content-center align-items-center vh-100">
      <WeatherProvider>
        <WeatherCard />
      </WeatherProvider>
    </div>
  </StrictMode>
);
