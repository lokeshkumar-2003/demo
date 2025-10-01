import { createContext, useState } from "react";
import { BASE_URL, WEATHER_API_KEY } from "../config";

export const WeatherContext = createContext();

export const WeatherProvider = ({ children }) => {
  const [weatherData, setWeatherData] = useState({
    name: "",
    temp: 0.0,
    humidity: 0,
    icon: "",
    description: "",
    speed: 0,
    clouds: 0,
  });
  function url(address) {
    return `http://openweathermap.org/img/wn/${address}@2x.png`;
  }

  const fetchWeatherData = async (city) => {
    if (!city) return;
    try {
      const response = await fetch(
        `${BASE_URL}?q=${city}&appid=${WEATHER_API_KEY}`
      );
      const data = await response.json();
      console.log(data);
      setWeatherData({
        name: data?.name,
        temp: data?.main?.temp,
        humidity: data?.main?.humidity,
        icon: url(data?.weather[0]?.icon),
        description: data?.weather[0]?.description,
        speed: data?.wind?.speed,
        clouds: data?.clouds?.all,
      });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <WeatherContext.Provider value={{ weatherData, fetchWeatherData }}>
      {children}
    </WeatherContext.Provider>
  );
};
