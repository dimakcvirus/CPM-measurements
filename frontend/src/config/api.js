// API конфигурация
export const API_BASE_URL = import.meta.env.VITE_API_URL || 
    (import.meta.env.PROD ? window.location.origin : 'http://localhost:3001');

export const getImageUrl = (imagePath) => {
    if (!imagePath) return '';
    
    // Если путь уже полный URL, возвращаем как есть
    if (imagePath.startsWith('http')) {
        return imagePath;
    }
    
    // Добавляем API_BASE_URL к относительному пути
    return `${API_BASE_URL}${imagePath}`;
};