// Configuración de la API
export const API_CONFIG = {
    // Cambia esta IP por la dirección IP de tu servidor backend
    BASE_URL: 'http://192.168.1.192:5000',
    
    // Endpoints
    ENDPOINTS: {
        LOGIN: '/api/auth/login',
        REGISTER: '/api/auth/register',
        GET_USER: '/api/auth/user',
        PROVIDERS: '/api/providers'
    }
};

// Función helper para construir URLs completas
export const buildApiUrl = (endpoint, params = '') => {
    return `${API_CONFIG.BASE_URL}${endpoint}${params}`;
};

// Función helper para obtener la URL completa de un usuario
export const getUserUrl = (userId) => {
    return buildApiUrl(API_CONFIG.ENDPOINTS.GET_USER, `/${userId}`);
};
