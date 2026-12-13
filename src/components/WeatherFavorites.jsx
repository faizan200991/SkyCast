// WeatherFavorites component: lets users bookmark favorite cities
import React from 'react';

const WeatherFavorites = ({ favorites, onSelect, onRemove }) => {
  if (!favorites || favorites.length === 0) return null;
  return (
    <section className="my-4" aria-labelledby="favorite-cities-heading">
      <h3 id="favorite-cities-heading" className="font-semibold mb-2">Favorite Cities</h3>
      <div className="flex flex-wrap gap-2">
        {favorites.map((city) => (
          <div key={city} className="flex items-center bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
            <button onClick={() => onSelect(city)} className="keyboard-focus font-medium mr-2 hover:underline">{city}</button>
            <button onClick={() => onRemove(city)} className="keyboard-focus ml-1 text-gray-400 hover:text-gray-700 text-base font-normal" title="Remove" aria-label={`Remove ${city} from favorites`}>x</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WeatherFavorites;
