// Favorites utilities
export const getFavorites = () => {
    const favorites = localStorage.getItem('weather-favorites');
    return favorites ? JSON.parse(favorites) : [];
};

export const addFavorite = (city) => {
    const favorites = getFavorites();
    if (!favorites.includes(city)) {
        const updated = [...favorites, city];
        localStorage.setItem('weather-favorites', JSON.stringify(updated));
        return updated;
    }
    return favorites;
};

export const removeFavorite = (city) => {
    const favorites = getFavorites();
    const updated = favorites.filter(f => f.toLowerCase() !== city.toLowerCase());
    localStorage.setItem('weather-favorites', JSON.stringify(updated));
    return updated;
};

export const isFavorite = (city) => {
    const favorites = getFavorites();
    return favorites.some(f => f.toLowerCase() === city.toLowerCase());
};
