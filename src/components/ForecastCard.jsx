import { Droplets, Wind, Thermometer, Cloud, Sun, Moon } from 'lucide-react';

const ForecastCard = ({ forecast, isDark }) => {
    if (!forecast) return null;

    const { forecast: forecastData, location } = forecast;

    return (
        <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
                {forecastData.forecastday.length}-Day Forecast for {location.name}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {forecastData.forecastday.map((day, index) => (
                    <div
                        key={index}
                        className="relative overflow-hidden rounded-2xl bg-white/10 dark:bg-black/20 backdrop-blur-md border border-white/20 dark:border-white/10 p-5 shadow-xl hover:scale-105 transition-transform"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <p className="text-lg font-semibold text-gray-800 dark:text-white">
                                    {index === 0 ? 'Today' : new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}
                                </p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    {new Date(day.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                </p>
                            </div>
                            <img
                                src={day.day.condition.icon}
                                alt={day.day.condition.text}
                                className="w-12 h-12"
                            />
                        </div>

                        <div className="flex items-baseline justify-between mb-4">
                            <span className="text-3xl font-bold text-gray-800 dark:text-white">
                                {Math.round(day.day.avgtemp_c)}°
                            </span>
                            <span className="text-gray-500 dark:text-gray-400">
                                {Math.round(day.day.mintemp_c)}° / {Math.round(day.day.maxtemp_c)}°
                            </span>
                        </div>

                        <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                            {day.day.condition.text}
                        </p>

                        <div className="grid grid-cols-2 gap-3">
                            <div className="flex items-center space-x-2 text-sm">
                                <Droplets className="w-4 h-4 text-blue-500" />
                                <span className="text-gray-600 dark:text-gray-300">
                                    {day.day.avghumidity}%
                                </span>
                            </div>
                            <div className="flex items-center space-x-2 text-sm">
                                <Wind className="w-4 h-4 text-blue-500" />
                                <span className="text-gray-600 dark:text-gray-300">
                                    {Math.round(day.day.maxwind_kph)} km/h
                                </span>
                            </div>
                            <div className="flex items-center space-x-2 text-sm">
                                <Sun className="w-4 h-4 text-yellow-500" />
                                <span className="text-gray-600 dark:text-gray-300">
                                    {day.astro.sunrise}
                                </span>
                            </div>
                            <div className="flex items-center space-x-2 text-sm">
                                <Moon className="w-4 h-4 text-indigo-500" />
                                <span className="text-gray-600 dark:text-gray-300">
                                    {day.astro.sunset}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ForecastCard;
