export class MissingWeatherApiKeyError extends Error {
  constructor() {
    super("OpenWeatherMap API key is missing. Configure VITE_WEATHER_API_KEY in your .env file and restart the app.");
    this.name = "MissingWeatherApiKeyError";
  }
}

const DEFAULT_FALLBACK = "Unable to load weather right now. Please try again.";

export const getWeatherApiErrorMessage = (error, {
  fallback = DEFAULT_FALLBACK,
  notFound = fallback,
} = {}) => {
  if (error instanceof MissingWeatherApiKeyError) {
    return error.message;
  }

  if (error?.isAxiosError) {
    const status = error.response?.status;

    if (status === 401) {
      return "The OpenWeatherMap API key is invalid or inactive. Check your API key and try again.";
    }

    if (status === 429) {
      return "OpenWeatherMap request limit reached. Please wait a moment before trying again.";
    }

    if (status === 404) {
      return notFound;
    }

    if (!error.response) {
      return "Unable to reach OpenWeatherMap. Check your internet connection and try again.";
    }
  }

  return fallback;
};
