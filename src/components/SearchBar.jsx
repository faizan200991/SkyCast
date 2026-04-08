// SearchBar component for city input
import React, { useState } from 'react';


const SearchBar = ({ onSearch, unit }) => {
  const [city, setCity] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city, unit);
      setCity('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2 w-full my-6">
      <input
        type="text"
        placeholder="Enter city name..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="flex-1 px-4 py-2 rounded-lg bg-white/20 text-white placeholder:text-white/60 focus:outline-none"
      />
      <button type="submit" className="px-4 py-2 rounded-lg bg-blue-500 text-white font-semibold hover:bg-blue-600 transition">Search</button>
    </form>
  );
};

export default SearchBar;
