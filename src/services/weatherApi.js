// Weather alerts removed for free tier compatibility

// AQI feature removed for simplicity
import axios from "axios";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5";

export class MissingWeatherApiKeyError extends Error {
  constructor() {
    super("OpenWeatherMap API key is missing. Configure VITE_WEATHER_API_KEY in your .env file and restart the app.");
    this.name = "MissingWeatherApiKeyError";
  }
}

const ensureApiKey = () => {
  if (!API_KEY) {
    throw new MissingWeatherApiKeyError();
  }
};

export const getWeatherByCity = async (city, unit = "metric") => {
  ensureApiKey();
  const response = await axios.get(`${BASE_URL}/weather`, {
    params: {
      q: city,
      appid: API_KEY,
      units: unit,
    },
  });
  return response.data;
};


export const getWeatherByCoords = async (lat, lon, unit = "metric") => {
  ensureApiKey();
  const response = await axios.get(`${BASE_URL}/weather`, {
    params: {
      lat,
      lon,
      appid: API_KEY,
      units: unit,
    },
  });
  return response.data;
};


export const getForecast = async (lat, lon, unit = "metric") => {
  ensureApiKey();
  const response = await axios.get(`${BASE_URL}/forecast`, {
    params: {
      lat,
      lon,
      appid: API_KEY,
      units: unit,
    },
  });
  return response.data;
};
