import { useState, useEffect } from 'react';
import { Star, Trash2, MapPin } from 'lucide-react';
import { getFavorites, addFavorite, removeFavorite } from '../services/favoritesService';

const Favorites = ({ onSearch, currentCity }) => {
    const [favorites, setFavorites] = useState([]);
    const [isExpanded, setIsExpanded] = useState(true);

    useEffect(() => {
        setFavorites(getFavorites());
    }, []);

    const handleRemove = (city, e) => {
        e.stopPropagation();
        const updated = removeFavorite(city);
        setFavorites(updated);
    };

    const handleToggle = (city) => {
        onSearch(city);
    };

    const handleAdd = () => {
        if (currentCity) {
            const updated = addFavorite(currentCity);
            setFavorites(updated);
        }
    };

    const isCurrentFavorite = currentCity && favorites.some(
        f => f.toLowerCase() === currentCity.toLowerCase()
    );

    return (
        <div className="bg-white/10 dark:bg-black/20 backdrop-blur-md rounded-xl border border-white/20 dark:border-white/10 overflow-hidden">
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors"
            >
                <div className="flex items-center space-x-2">
                    <Star className="w-5 h-5 text-yellow-500" />
                    <span className="font-semibold text-gray-800 dark:text-white">
                        Favorites
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                        ({favorites.length})
                    </span>
                </div>
            </button>

            {isExpanded && (
                <div className="px-4 pb-4 space-y-2">
                    {favorites.length === 0 ? (
                        <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-2">
                            No favorites yet
                        </p>
                    ) : (
                        favorites.map((city, index) => (
                            <div
                                key={index}
                                className="group flex items-center justify-between p-2 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                                onClick={() => handleToggle(city)}
                            >
                                <div className="flex items-center space-x-2">
                                    <MapPin className="w-4 h-4 text-blue-500" />
                                    <span className="text-sm text-gray-700 dark:text-gray-200">
                                        {city}
                                    </span>
                                </div>
                                <button
                                    onClick={(e) => handleRemove(city, e)}
                                    className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-500/20 rounded transition-all"
                                >
                                    <Trash2 className="w-4 h-4 text-red-500" />
                                </button>
                            </div>
                        ))
                    )}

                    {currentCity && !isCurrentFavorite && (
                        <button
                            onClick={handleAdd}
                            className="w-full flex items-center justify-center space-x-2 p-2 mt-2 rounded-lg border border-dashed border-blue-500/50 text-blue-500 hover:bg-blue-500/10 transition-colors"
                        >
                            <Star className="w-4 h-4" />
                            <span className="text-sm">Add {currentCity} to favorites</span>
                        </button>
                    )}
                </div>
            )}
        </div>
    );
};

export default Favorites;
