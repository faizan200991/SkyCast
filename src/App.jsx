import React, { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import Forecast from "./components/Forecast";
import HourlyForecast from "./components/HourlyForecast";
import Loader from "./components/Loader";
import { getWeatherByCity, getWeatherByCoords, getForecast } from "./services/weatherApi";

const getLocalStorageCity = () => localStorage.getItem("lastCity") || "";
const setLocalStorageCity = (city) => localStorage.setItem("lastCity", city);

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [unit, setUnit] = useState("metric"); // "metric" for Celsius, "imperial" for Fahrenheit

  // Weather-based theme
  const getWeatherTheme = () => {
    if (!weather) return darkMode
      ? "dark bg-gray-900 min-h-screen text-white"
      : "bg-gradient-to-br from-blue-200 via-blue-400 to-blue-600 min-h-screen text-gray-900";
    const main = weather.weather[0]?.main?.toLowerCase() || "";
    if (darkMode) return "dark bg-gray-900 min-h-screen text-white";
    if (main.includes("rain")) return "bg-gradient-to-br from-blue-400 via-blue-600 to-gray-500 min-h-screen text-white";
    if (main.includes("cloud")) return "bg-gradient-to-br from-gray-200 via-gray-400 to-gray-600 min-h-screen text-gray-900";
    if (main.includes("clear")) return "bg-gradient-to-br from-yellow-200 via-blue-200 to-blue-400 min-h-screen text-gray-900";
    if (main.includes("snow")) return "bg-gradient-to-br from-blue-100 via-blue-300 to-white min-h-screen text-gray-900";
    if (main.includes("thunder")) return "bg-gradient-to-br from-gray-700 via-gray-900 to-blue-800 min-h-screen text-white";
    return "bg-gradient-to-br from-blue-200 via-blue-400 to-blue-600 min-h-screen text-gray-900";
  };

  useEffect(() => {
    const lastCity = getLocalStorageCity();
    if (lastCity) handleSearch(lastCity, unit);
    else autoDetectLocation();
    // eslint-disable-next-line
  }, [unit]);

  const handleSearch = async (city, searchUnit = unit) => {
    setLoading(true);
    setError("");
    try {
      const data = await getWeatherByCity(city, searchUnit);
      setWeather(data);
      setLocalStorageCity(city);
      const forecastData = await getForecast(data.coord.lat, data.coord.lon, searchUnit);
      setForecast(forecastData);
    } catch (err) {
      setError("City not found. Try again.");
      setWeather(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  };

  const autoDetectLocation = () => {
    if (navigator.geolocation) {
      setLoading(true);
      navigator.geolocation.getCurrentPosition(async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          const data = await getWeatherByCoords(latitude, longitude, unit);
          setWeather(data);
          setLocalStorageCity(data.name);
          const forecastData = await getForecast(latitude, longitude, unit);
          setForecast(forecastData);
        } catch (err) {
          setError("Location detection failed.");
        } finally {
          setLoading(false);
        }
      }, () => {
        setError("Location permission denied.");
        setLoading(false);
      });
    } else {
      setError("Geolocation not supported.");
    }
  };

  return (
    <div className={getWeatherTheme()}>
      <div className="max-w-xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold tracking-tight">SkyCast</h1>
          <div className="flex gap-2">
            <button
              onClick={() => setDarkMode((d) => !d)}
              className="px-3 py-1 rounded-lg bg-white/20 text-sm font-semibold border border-white/30 hover:bg-white/30 transition"
            >
              {darkMode ? "Light Mode" : "Dark Mode"}
            </button>
            <button
              onClick={() => setUnit(unit === "metric" ? "imperial" : "metric")}
              className="px-3 py-1 rounded-lg bg-white/20 text-sm font-semibold border border-white/30 hover:bg-white/30 transition"
              aria-label="Toggle temperature unit"
            >
              {unit === "metric" ? "°C" : "°F"}
            </button>
          </div>
        </div>
        <SearchBar onSearch={handleSearch} unit={unit} />
        {error && <div className="mt-4 text-red-500 font-semibold">{error}</div>}
        {loading && <Loader />}
        {weather && <WeatherCard weather={weather} unit={unit} />}
        {forecast && <HourlyForecast forecast={forecast} unit={unit} />}
        {forecast && <Forecast forecast={forecast} unit={unit} />}
      </div>
    </div>
  );
}

export default App;
