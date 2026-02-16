import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json',
  },
});


export const authService = {
  login: async (credentials) => {
    await new Promise((res) => setTimeout(res, 500));

    return {
      user: {
        name: 'Demo User',
        email: credentials.email,
        role: 'Admin',
      },
      token: 'fake-jwt-token',
    };
  },

  logout: async () => {
    return;
  },
};


export const usersService = {
  getAll: async (params) => {
    const response = await api.get('/users', { params });
    return {
      data: response.data,
      total: response.headers['x-total-count'],
    };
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
