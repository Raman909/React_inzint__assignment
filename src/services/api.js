import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:3000',
    headers: {
        'Content-Type': 'application/json',
    },
});

export const authService = {
    login: async (credentials) => {
        // Mock login - in real app would POST to /login
        // For json-server, we can simulate by checking against users or just returning dummy success
        // Let's verify if the user exists in our db.json for realism, or just mock it.
        // The requirements say "Implement a simple login/logout flow".
        // "Store auth state in Redux".
        // We'll simulate a network delay.
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    user: { name: 'Demo User', email: credentials.email, role: 'Admin' },
                    token: 'fake-jwt-token'
                });
            }, 500);
        });
    },
    logout: async () => {
        return new Promise((resolve) => resolve());
    }
};

export const usersService = {
    getAll: async (params) => {
        const response = await api.get('/users', { params });
        // json-server returns total count in headers if using _page
        return { data: response.data, total: response.headers['x-total-count'] };
    },
    getById: async (id) => {
        const response = await api.get(`/users/${id}`);
        return response.data;
    },
    create: async (data) => {
        const response = await api.post('/users', data);
        return response.data;
    },
    update: async (id, data) => {
        const response = await api.put(`/users/${id}`, data);
        return response.data;
    },
    delete: async (id) => {
        await api.delete(`/users/${id}`);
        return id;
    },
};

export default api;
