import axios from 'axios';

// Use the EXACT port your API is running on (match Properties/launchSettings.json)
// Update this if your backend runs on a different port.
const API_BASE_URL = 'http://localhost:5178/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 5000, // 5 second timeout
});

export const medicineService = {
    getAll: () => api.get('/medicines'),
    getById: (id) => api.get(`/medicines/${id}`),
    create: (medicine) => api.post('/medicines', medicine),
    search: (name) => api.get(`/medicines/search?name=${encodeURIComponent(name)}`),
};

export default api;