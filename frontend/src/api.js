import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000/api',
    withCredentials: true // Crucial for Express sessions to stay authenticated
});

export default api;