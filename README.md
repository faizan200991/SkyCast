<<<<<<< HEAD
# SkyCast — Smart Weather Insights in Real-Time

SkyCast is a modern, responsive weather dashboard built with React and Vite. It provides real-time weather insights for cities worldwide, featuring a clean UI, fast API-driven data, and smooth user interactions.


## 🌟 Features
- City search with instant weather data
- Current weather: temperature, condition, icon
- Additional details: humidity, wind speed, feels like
- 3–5 day forecast
- Hourly forecast (next 24 hours)
- Weather map (clouds layer) with Leaflet and OpenWeatherMap overlays (no unwanted text)
- Loading spinner and error handling
- Responsive, mobile-first design
- Glassmorphism cards, gradient backgrounds, soft shadows
- Dark/Light mode toggle
- Auto-detect location
- Save last search (localStorage)
- Bookmark favorite cities (add/remove with subtle ✕ icon)
- See local time for searched city
- Smooth UI animations

## 🛠️ Tech Stack
- React (Vite)
- Tailwind CSS
- Axios
- OpenWeatherMap API

## 📦 Project Structure
```
src/
 ├── components/
 │    ├── SearchBar.jsx
 │    ├── WeatherCard.jsx
 │    ├── Forecast.jsx
 │    ├── HourlyForecast.jsx
 │    ├── WeatherMap.jsx
 │    ├── WeatherFavorites.jsx
 │    ├── Loader.jsx
 ├── services/
 │    ├── weatherApi.js
 ├── App.jsx
 ├── main.jsx
 ├── index.css
```

## 🚀 Getting Started
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```

## 📱 Screenshots


> _Add your screenshots here for phone, computer, and each feature (search, forecast, map, favorites, etc.)_

- **Mobile view:** ![Mobile screenshot](screenshots/mobile.png)
- **Desktop view:** ![Desktop screenshot](screenshots/desktop.png)
- **Search feature:** ![Search screenshot](screenshots/search.png)
- **Forecast:** ![Forecast screenshot](screenshots/forecast.png)
- **Weather map (Leaflet):** ![Map screenshot](screenshots/map.png)
- **Favorites:** ![Favorites screenshot](screenshots/favorites.png)

- **Mobile view:** ![Mobile screenshot](screenshots/mobile.png)
- **Desktop view:** ![Desktop screenshot](screenshots/desktop.png)
- **Search feature:** ![Search screenshot](screenshots/search.png)
- **Forecast:** ![Forecast screenshot](screenshots/forecast.png)
- **Weather map:** ![Map screenshot](screenshots/map.png)
- **Favorites:** ![Favorites screenshot](screenshots/favorites.png)

## 🔑 API Key
Create a `.env` file in the root and add your OpenWeatherMap API key:
```
VITE_WEATHER_API_KEY=your_api_key_here
```

## 🌐 Deployment (Vercel)
1. Push your code to GitHub.
2. Go to [vercel.com](https://vercel.com/) and import your repo.
3. In Vercel project settings, add your API key as an environment variable:
   - `VITE_WEATHER_API_KEY=your_api_key_here`
4. Deploy!

## 🔗 Live Demo
[Add your live demo link here after deployment]

## 📸 Screenshots
Add screenshots of your app here. Example:
![Home Page](screenshots/home.png)
![Search Result](screenshots/search.png)

---

© 2026 SkyCast
=======
# SkyCast-
SkyCast is a modern, responsive weather dashboard built with React and Vite. It provides real-time weather insights for cities worldwide, featuring a clean UI, fast API-driven data, and smooth user interactions.
>>>>>>> 0ec52ddb38b07c08a5b6934c411316aa77a1a810
