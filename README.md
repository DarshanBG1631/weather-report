# Weather Application

A modern, feature-rich weather application built with React, Vite, and Tailwind CSS. Get real-time weather data, forecasts, favorites, and more.

## Features

- **Real-time Weather Data** - Current weather conditions for any location
- **7-Day Forecast** - Extended forecast with detailed daily information
- **Weather Charts** - Visual representation of temperature and weather trends
- **Weather Alerts** - Stay informed about severe weather conditions
- **Favorites** - Save your favorite locations for quick access
- **Recent Searches** - Quick access to your search history
- **User Authentication** - Login and signup functionality
- **Dark/Light Theme** - Toggle between dark and light modes
- **Responsive Design** - Works seamlessly on desktop and mobile devices

## Tech Stack

- **Frontend Framework**: React 19
- **Build Tool**: Vite 7
- **Styling**: Tailwind CSS 4
- **Routing**: React Router DOM 7
- **HTTP Client**: Axios
- **Charts**: Recharts
- **Icons**: Lucide React

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone https://github.com/DarshanBG1631/weather-report.git
```

2. Navigate to the project directory:
```bash
cd weather-report
```

3. Install dependencies:
```bash
npm install
```

4. Create a `.env` file in the root directory and add your weather API key:
```env
VITE_WEATHER_API_KEY=your_api_key_here
```

## Running the Application

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173/`

## Building for Production

Create a production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── ErrorMessage.jsx
│   ├── ExtendedForecast.jsx
│   ├── Favorites.jsx
│   ├── ForecastCard.jsx
│   ├── LoadingSpinner.jsx
│   ├── Navbar.jsx
│   ├── RecentSearches.jsx
│   ├── SearchBar.jsx
│   ├── WeatherAlerts.jsx
│   ├── WeatherCard.jsx
│   └── WeatherCharts.jsx
├── context/          # React Context for state management
│   ├── AuthContext.jsx
│   └── ThemeContext.jsx
├── hooks/            # Custom React hooks
│   ├── useDebounce.js
│   └── useWeather.js
├── pages/            # Page components
│   ├── Dashboard.jsx
│   ├── Forecast.jsx
│   ├── History.jsx
│   ├── Login.jsx
│   ├── Search.jsx
│   └── Signup.jsx
├── services/         # API and business logic services
│   ├── favoritesService.js
│   └── weatherService.js
├── utils/            # Utility functions
│   └── helpers.js
├── App.jsx           # Main application component
├── main.jsx          # Application entry point
└── index.css         # Global styles
```

## API Configuration

This application uses a weather API. You need to obtain an API key from a weather service provider and add it to your `.env` file as shown in the installation instructions.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.
