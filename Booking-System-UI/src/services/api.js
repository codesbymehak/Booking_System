
import axios from 'axios';

const api = axios.create({
    baseURL: '/api/v1', // Assuming v1 prefix based on standard practices, verify later
    headers: {
        'Content-Type': 'application/json',
    },
});

export default api;
