// Recent searches utilities
export const getRecentSearches = () => {
    const searches = localStorage.getItem('recent-searches');
    return searches ? JSON.parse(searches) : [];
};

export const addRecentSearch = (city) => {
    const searches = getRecentSearches();
    const filtered = searches.filter(s => s.toLowerCase() !== city.toLowerCase());
    const updated = [city, ...filtered].slice(0, 10);
    localStorage.setItem('recent-searches', JSON.stringify(updated));
    return updated;
};

export const clearRecentSearches = () => {
    localStorage.removeItem('recent-searches');
};

// Check if it's night time based on local time
export const isNightTime = (location) => {
    // Use the location's localtime if available, otherwise use current browser time
    const now = new Date();
    const hours = now.getHours();
    return hours < 6 || hours >= 18;
};

// Weather condition to gradient mapping
export const getWeatherGradient = (condition, isDark = true, isNight = false) => {
    // If it's night time, use night gradients regardless of dark mode
    const useNightGradients = isNight;

    const gradients = {
        sunny: useNightGradients
            ? 'linear-gradient(135deg, #0d1b2a 0%, #1b263b 50%, #415a77 100%)'
            : isDark
                ? 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)'
                : 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)',
        cloudy: useNightGradients
            ? 'linear-gradient(135deg, #0d1b2a 0%, #1b263b 100%)'
            : isDark
                ? 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)'
                : 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)',
        rainy: useNightGradients
            ? 'linear-gradient(135deg, #0d1b2a 0%, #1b263b 50%, #415a77 100%)'
            : isDark
                ? 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)'
                : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        stormy: useNightGradients
            ? 'linear-gradient(135deg, #000000 0%, #1a1a2e 100%)'
            : isDark
                ? 'linear-gradient(135deg, #000000 0%, #434343 100%)'
                : 'linear-gradient(135deg, #536976 0%, #292d59 100%)',
        snowy: useNightGradients
            ? 'linear-gradient(135deg, #1a1a2e 0%, #2d3436 100%)'
            : isDark
                ? 'linear-gradient(135deg, #3a4a5c 0%, #5a6a7c 100%)'
                : 'linear-gradient(135deg, #e6dada 0%, #274046 100%)',
        foggy: useNightGradients
            ? 'linear-gradient(135deg, #0d1b2a 0%, #1b263b 100%)'
            : isDark
                ? 'linear-gradient(135deg, #2c3e50 0%, #4ca1af 100%)'
                : 'linear-gradient(135deg, #bdc3c7 0%, #2c3e50 100%)',
        default: useNightGradients
            ? 'linear-gradient(135deg, #0d1b2a 0%, #1b263b 50%, #415a77 100%)'
            : isDark
                ? 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)'
                : 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)',
    };

    const conditionLower = condition?.toLowerCase() || '';

    if (conditionLower.includes('sunny') || conditionLower.includes('clear')) {
        return gradients.sunny;
    }
    if (conditionLower.includes('cloud') || conditionLower.includes('overcast') || conditionLower.includes('partly cloudy')) {
        return gradients.cloudy;
    }
    if (conditionLower.includes('rain') || conditionLower.includes('drizzle')) {
        return gradients.rainy;
    }
    if (conditionLower.includes('thunder') || conditionLower.includes('storm')) {
        return gradients.stormy;
    }
    if (conditionLower.includes('snow') || conditionLower.includes('blizzard') || conditionLower.includes('sleet')) {
        return gradients.snowy;
    }
    if (conditionLower.includes('fog') || conditionLower.includes('mist')) {
        return gradients.foggy;
    }

    return gradients.default;
};

// Format date
export const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });
};

// Format time
export const formatTime = (timeString) => {
    const date = new Date(timeString);
    return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
    });
};

// Debounce function
export const debounce = (func, wait) => {
    let timeout;
    return (...args) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => func(...args), wait);
    };
};
