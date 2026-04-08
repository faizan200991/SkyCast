// Forecast component for 3–5 day forecast
import React from 'react';

const Forecast = ({ forecast }) => {
  if (!forecast || !forecast.list) return null;
  // Group forecast by day
  const days = {};
  forecast.list.forEach((item) => {
    const date = item.dt_txt.split(' ')[0];
    if (!days[date]) days[date] = [];
    days[date].push(item);
  });
  // Only show next 5 days
  const dayKeys = Object.keys(days).slice(0, 5);

  return (
    <div className="flex gap-4 overflow-x-auto mt-6">
      {dayKeys.map((date) => {
        const dayData = days[date][0];
        const icon = dayData.weather[0].icon;
        const description = dayData.weather[0].description;
        return (
          <div key={date} className="glass-card min-w-[120px] p-4 rounded-lg flex flex-col items-center">
            <div className="font-semibold mb-1">{date}</div>
            <img src={`https://openweathermap.org/img/wn/${icon}@2x.png`} alt={description} className="w-12 h-12" />
            <div className="text-lg font-bold">{Math.round(dayData.main.temp)}°C</div>
            <div className="capitalize text-xs">{description}</div>
          </div>
        );
      })}
    </div>
  );
};

export default Forecast;
