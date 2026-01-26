import axios from 'axios';

export const apiClient = axios.create({
    // Si VITE_API_URL está definido, debe incluir ya el prefijo /api
    // Ejemplo: http://localhost:3000/api
    baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api',
});
