// HourlyForecast component for next 24 hours
import React from 'react';

const HourlyForecast = ({ forecast, unit }) => {
  if (!forecast || !forecast.list) return null;
  // Get next 8 (3-hour interval) = 24 hours
  const next24 = forecast.list.slice(0, 8);
  const tempUnit = unit === "imperial" ? "°F" : "°C";

  return (
    <div className="mt-6">
      <h3 className="font-semibold mb-2">Next 24 Hours</h3>
      <div className="flex gap-4 overflow-x-auto">
        {next24.map((item) => {
          const time = new Date(item.dt_txt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          const icon = item.weather[0].icon;
          const description = item.weather[0].description;
          return (
            <div key={item.dt} className="glass-card min-w-[90px] p-3 rounded-lg flex flex-col items-center">
              <div className="text-xs mb-1">{time}</div>
              <img src={`https://openweathermap.org/img/wn/${icon}.png`} alt={description} className="w-8 h-8" />
              <div className="font-bold">{Math.round(item.main.temp)}{tempUnit}</div>
              <div className="capitalize text-[10px] text-center">{description}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HourlyForecast;
