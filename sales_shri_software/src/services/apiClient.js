import axios from 'axios';

// The Backend is on Port 4000
// const API_BASE_URL = 'http://localhost:4000/api/v1'; // Local Development
export const API_BASE_URL = 'https://sales-hillfamily-production.up.railway.app/api/v1';

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    timeout: 12000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor for adding auth token
apiClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('userToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export function getSocketOrigin() {
    const base = apiClient.defaults.baseURL || '';
    const stripped = String(base).replace(/\/api\/v1\/?$/i, '');
    return stripped || 'http://localhost:4000';
}

export default apiClient;
