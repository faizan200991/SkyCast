import React, { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import Forecast from "./components/Forecast";
import HourlyForecast from "./components/HourlyForecast";
import Loader from "./components/Loader";
// import WeatherAlerts from "./components/WeatherAlerts";
// import AirQuality from "./components/AirQuality";
import WeatherMap from "./components/WeatherMap";
import WeatherFavorites from "./components/WeatherFavorites";
import WeatherAnimationBg from "./components/WeatherAnimationBg";
import { normalizeCitySearch } from "./utils/citySearch.mjs";
import {
  getWeatherByCity,
  getWeatherByCoords,
  getForecast,
} from "./services/weatherApi";
import { getWeatherApiErrorMessage } from "./utils/weatherApiErrors.mjs";


const getLocalStorageCity = () => localStorage.getItem("lastCity") || "";
const setLocalStorageCity = (city) => localStorage.setItem("lastCity", city);

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });
  // Add/remove favorite city
  const addFavorite = (city) => {
    if (!favorites.includes(city)) {
      const updated = [...favorites, city];
      setFavorites(updated);
      localStorage.setItem("favorites", JSON.stringify(updated));
    }
  };
  const removeFavorite = (city) => {
    const updated = favorites.filter((c) => c !== city);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };
  const selectFavorite = (city) => {
    handleSearch(city);
  };

  // Get local time for searched city
  const getLocalTime = () => {
    if (!weather || !weather.timezone) return null;
    const nowUTC = Date.now() + new Date().getTimezoneOffset() * 60000;
    const local = new Date(nowUTC + 1000 * weather.timezone);
    return local.toLocaleString(undefined, { hour: '2-digit', minute: '2-digit', hour12: true });
  };
  // const [alerts, setAlerts] = useState([]);
  // const [aqi, setAqi] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [retryRequest, setRetryRequest] = useState(null);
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
    const normalizedCity = normalizeCitySearch(city, loading);
    if (!normalizedCity) return;

    setLoading(true);
    setError("");
    setRetryRequest({ type: "city", city: normalizedCity, unit: searchUnit });
    try {
      const data = await getWeatherByCity(normalizedCity, searchUnit);
      setWeather(data);
      setLocalStorageCity(normalizedCity);
      const forecastData = await getForecast(data.coord.lat, data.coord.lon, searchUnit);
      setForecast(forecastData);
      setRetryRequest(null);
      // AQI removed for simplicity
    } catch (err) {
      setError(getWeatherApiErrorMessage(err, {
        notFound: `We couldn't find "${normalizedCity}". Check the spelling and try again.`,
      }));
      setWeather(null);
      setForecast(null);
      // setAlerts([]);
      // setAqi(null);
    } finally {
      setLoading(false);
    }
  };

  const autoDetectLocation = (searchUnit = unit) => {
    if (loading) return;
    if (!navigator.geolocation) {
      setRetryRequest(null);
      setError("Geolocation not supported.");
      return;
    }

    setRetryRequest({ type: "location", unit: searchUnit });
    setLoading(true);
    navigator.geolocation.getCurrentPosition(async (pos) => {
      try {
        const { latitude, longitude } = pos.coords;
        const data = await getWeatherByCoords(latitude, longitude, searchUnit);
        setWeather(data);
        setLocalStorageCity(data.name);
        const forecastData = await getForecast(latitude, longitude, searchUnit);
        setForecast(forecastData);
        setRetryRequest(null);
        // AQI removed for simplicity
      } catch (err) {
        setError(getWeatherApiErrorMessage(err, {
          fallback: "Location detection failed.",
        }));
        // setAlerts([]);
        // setAqi(null);
      } finally {
        setLoading(false);
      }
    }, () => {
      setRetryRequest(null);
      setError("Location permission denied.");
      setLoading(false);
    });
  };

  const retryWeatherRequest = () => {
    if (loading || !retryRequest) return;

    if (retryRequest.type === "city") {
      handleSearch(retryRequest.city, retryRequest.unit);
    } else {
      autoDetectLocation(retryRequest.unit);
    }
  };

  // Determine animation condition
  const getAnimationCondition = () => {
    if (!weather) return null;
    const main = weather.weather[0]?.main?.toLowerCase() || "";
    if (main.includes("rain")) return "rain";
    if (main.includes("cloud")) return "cloud";
    if (main.includes("clear")) return "clear";
    if (main.includes("snow")) return "snow";
    if (main.includes("thunder")) return "thunder";
    return null;
  };

  return (
    <div className={getWeatherTheme()} style={{position: 'relative', overflow: 'hidden'}}>
      <WeatherAnimationBg condition={getAnimationCondition()} />
      <div className="max-w-xl mx-auto px-4 py-8 relative z-10">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold tracking-tight">SkyCast</h1>
          <div className="flex gap-2">
            <button
              onClick={() => setDarkMode((d) => !d)}
              className="keyboard-focus px-3 py-1 rounded-lg bg-white/20 text-sm font-semibold border border-white/30 hover:bg-white/30 transition"
            >
              {darkMode ? "Light Mode" : "Dark Mode"}
            </button>
            <button
              onClick={() => setUnit(unit === "metric" ? "imperial" : "metric")}
              className="keyboard-focus px-3 py-1 rounded-lg bg-white/20 text-sm font-semibold border border-white/30 hover:bg-white/30 transition"
              aria-label={unit === "metric" ? "Switch to Fahrenheit" : "Switch to Celsius"}
            >
              {unit === "metric" ? "°C" : "°F"}
            </button>
          </div>
        </div>
        <SearchBar onSearch={handleSearch} unit={unit} loading={loading} />
        <WeatherFavorites favorites={favorites} onSelect={selectFavorite} onRemove={removeFavorite} />
        {error && (
          <div className="mt-4 text-red-500 font-semibold" role="alert">
            <span>{error}</span>
            {retryRequest && (
              <button
                type="button"
                onClick={retryWeatherRequest}
                disabled={loading}
                className="keyboard-focus ml-3 underline underline-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                aria-label="Retry weather request"
              >
                Try again
              </button>
            )}
          </div>
        )}
        {loading && <Loader />}
        {/* Weather alerts removed for free tier */}
        {/* AQI removed for simplicity */}
        {weather && <div className="mb-2 text-sm text-gray-700">Local time: <span className="font-semibold">{getLocalTime()}</span></div>}
        {weather && <WeatherCard weather={weather} unit={unit} onAddFavorite={addFavorite} isFavorite={favorites.includes(weather.name)} onRemoveFavorite={removeFavorite} />}
        {forecast && <HourlyForecast forecast={forecast} unit={unit} />}
        {forecast && <Forecast forecast={forecast} unit={unit} />}
        {weather && weather.coord && <WeatherMap lat={weather.coord.lat} lon={weather.coord.lon} />}
      </div>
    </div>
  );
}

export default App;
