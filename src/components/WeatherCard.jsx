// WeatherCard component for current weather display
import React from 'react';


const WeatherCard = ({ weather, unit, onAddFavorite, isFavorite, onRemoveFavorite }) => {
  if (!weather) return null;
  const { name, main, weather: weatherArr, wind } = weather;
  const icon = weatherArr[0]?.icon;
  const description = weatherArr[0]?.description;
  const tempUnit = unit === "imperial" ? "°F" : "°C";
  const windUnit = unit === "imperial" ? "mph" : "m/s";

  return (
    <div className="glass-card p-6 rounded-xl shadow-lg flex flex-col items-center">
      <div className="flex items-center gap-2 mb-2">
        <h2 className="text-2xl font-bold">{name}</h2>
        {onAddFavorite && !isFavorite && (
          <button
            onClick={() => onAddFavorite(name)}
            className="keyboard-focus ml-2 px-2 py-1 rounded text-xs font-semibold border bg-white/30 border-blue-400 text-blue-800 hover:bg-blue-100"
            title="Add to Favorites"
            aria-label={`Add ${name} to favorites`}
          >
            ☆
          </button>
        )}
        {/* Remove button intentionally omitted from WeatherCard for cleaner UI */}
      </div>
      <img src={`https://openweathermap.org/img/wn/${icon}@4x.png`} alt={description} className="w-24 h-24" />
      <div className="text-4xl font-semibold mb-2">{Math.round(main.temp)}{tempUnit}</div>
      <div className="capitalize text-lg mb-4">{description}</div>
      <div className="flex gap-6 text-sm">
        <div>Humidity: <span className="font-semibold">{main.humidity}%</span></div>
        <div>Wind: <span className="font-semibold">{wind.speed} {windUnit}</span></div>
        <div>Feels like: <span className="font-semibold">{Math.round(main.feels_like)}{tempUnit}</span></div>
      </div>
    </div>
  );
};

export default WeatherCard;
