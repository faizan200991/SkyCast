# SkyCast — Smart Weather Insights in Real-Time

SkyCast is a modern, responsive weather dashboard built with React and Vite. It provides real-time weather insights for cities worldwide, featuring a clean UI, fast API-driven data, and smooth user interactions.

## Live Demo

[Launch SkyCast](https://sky-cast-roan.vercel.app/)

## Features

- City search with real-time weather data
- Current temperature, weather conditions, and icons
- Humidity, wind speed, and feels-like temperature
- 3–5 day weather forecast
- Forecast for the next 24 hours
- Interactive Leaflet weather map with cloud overlays
- Loading indicators and error handling
- Responsive, mobile-first design
- Glassmorphism cards and gradient backgrounds
- Dark and light mode
- Automatic location detection
- Last search saved using localStorage
- Add and remove favorite cities
- Local time for searched cities
- Smooth UI animations

## Tech Stack

- React
- Vite
- Tailwind CSS
- JavaScript
- Axios
- Leaflet
- OpenWeatherMap API
- Vercel

## Project Structure

```text
SkyCast/
├── public/
├── screenshots/
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx
│   │   ├── WeatherCard.jsx
│   │   ├── Forecast.jsx
│   │   ├── HourlyForecast.jsx
│   │   ├── WeatherMap.jsx
│   │   ├── WeatherFavorites.jsx
│   │   └── Loader.jsx
│   ├── services/
│   │   └── weatherApi.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .gitignore
├── index.html
├── package.json
├── LICENSE
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- OpenWeatherMap API key

### 1. Clone the Repository

```bash
git clone https://github.com/faizan200991/SkyCast.git
cd SkyCast
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure the Weather API

SkyCast uses the OpenWeatherMap API to retrieve current weather and forecast data.

1. Create a free account at https://openweathermap.org/.
2. Navigate to the API Keys section.
3. Generate or copy your API key.
4. Copy `.env.example` to `.env` in the root directory.
5. Replace the placeholder with your API key:

```env
VITE_WEATHER_API_KEY=your_openweathermap_api_key
```

Replace `your_openweathermap_api_key` with your actual API key.

Actual `.env` files are excluded from Git; keep your API key out of commits.

Note: Vite environment variables prefixed with `VITE_` are exposed to the client-side application. Do not use this mechanism for sensitive server-side secrets.

### 4. Start the Development Server

```bash
npm run dev
```

Open the local development URL displayed in your terminal.

### 5. Build for Production

```bash
npm run build
```

## Screenshots

### Mobile View

![Mobile screenshot](screenshots/mobile.png)

### Weather Forecast

![Forecast screenshot](screenshots/forecast.png)

### Interactive Weather Map

![Map screenshot](screenshots/map.png)

### Favorite Cities

![Favorites screenshot](screenshots/favorites.png)

## Deployment

SkyCast is deployed using Vercel.

When deploying your own instance, configure the following environment variable in your Vercel project settings:

```env
VITE_WEATHER_API_KEY
```

## Contributing

Contributions, bug reports, and feature suggestions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push your branch.
5. Submit a pull request.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## Author

**Zikrullah Faizan**

- [GitHub Profile](https://github.com/faizan200991)

If you find this project useful, consider giving it a star.

---

© 2026 SkyCast
