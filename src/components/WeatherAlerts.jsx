// WeatherAlerts component: displays weather alerts if any
import React from 'react';

const WeatherAlerts = ({ alerts }) => {
  if (!alerts || alerts.length === 0) return null;
  return (
    <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 my-4 rounded">
      <h3 className="font-bold mb-2">Weather Alerts</h3>
      {alerts.map((alert, idx) => (
        <div key={idx} className="mb-2">
          <div className="font-semibold">{alert.event}</div>
          <div className="text-xs">{alert.sender_name}</div>
          <div className="text-sm">{alert.description}</div>
          {alert.start && alert.end && (
            <div className="text-xs mt-1">
              {new Date(alert.start * 1000).toLocaleString()} - {new Date(alert.end * 1000).toLocaleString()}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default WeatherAlerts;
