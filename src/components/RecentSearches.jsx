import { Clock, X, MapPin } from 'lucide-react';
import { getRecentSearches, clearRecentSearches } from '../utils/helpers';

const RecentSearches = ({ onSearch }) => {
    const searches = getRecentSearches();

    if (searches.length === 0) return null;

    const handleClear = () => {
        clearRecentSearches();
    };

    return (
        <div className="w-full max-w-md">
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-300">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm font-medium">Recent Searches</span>
                </div>
                <button
                    onClick={handleClear}
                    className="text-sm text-red-500 hover:text-red-600 transition-colors"
                >
                    Clear All
                </button>
            </div>
            <div className="flex flex-wrap gap-2">
                {searches.map((city, index) => (
                    <button
                        key={index}
                        onClick={() => onSearch(city)}
                        className="flex items-center space-x-1 px-3 py-2 bg-white/10 dark:bg-black/20 backdrop-blur-sm rounded-lg border border-white/20 dark:border-white/10 text-gray-700 dark:text-gray-200 hover:bg-white/20 dark:hover:bg-white/10 transition-colors"
                    >
                        <MapPin className="w-3 h-3 text-blue-500" />
                        <span className="text-sm">{city}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default RecentSearches;
