import axios from 'axios';

const API_URL = '/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Ajouter le token aux requêtes
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  register: async (userData) => {
    const response = await api.post('/auth/register', userData);
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  },

  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  getProfile: async () => {
    const response = await api.get('/auth/profile');
    return response.data;
  },

  updateProfile: async (profileData) => {
    const response = await api.put('/auth/profile', profileData);
    return response.data;
  },

  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      return JSON.parse(userStr);
    }
    return null;
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  },
};

export const annoncesService = {
  getAll: async (filters = {}) => {
    const params = new URLSearchParams(filters).toString();
    const response = await api.get(`/annonces?${params}`);
    return response.data;
  },

  getBoosted: async () => {
    const response = await api.get('/annonces/boosted');
    return response.data;
  },

  getPremium: async () => {
    const response = await api.get('/annonces/premium');
    return response.data;
  },

  getGratuit: async () => {
    const response = await api.get('/annonces/gratuit');
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/annonces/${id}`);
    return response.data;
  },

  create: async (annonceData) => {
    const response = await api.post('/annonces', annonceData);
    return response.data;
  },

  update: async (id, annonceData) => {
    const response = await api.put(`/annonces/${id}`, annonceData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/annonces/${id}`);
    return response.data;
  },

  getMesAnnonces: async () => {
    const response = await api.get('/annonces/mes-annonces');
    return response.data;
  },
};

export const adminService = {
  getUsers: async () => {
    const response = await api.get('/admin/users');
    return response.data;
  },

  getAnnonces: async () => {
    const response = await api.get('/admin/annonces');
    return response.data;
  },

  validateAnnonce: async (id, statut) => {
    const response = await api.put(`/admin/annonces/${id}/validate`, { statut });
    return response.data;
  },

  updateUserRole: async (id, role) => {
    const response = await api.put(`/admin/users/${id}/role`, { role });
    return response.data;
  },

  updateUserAbonnement: async (id, abonnement) => {
    const response = await api.put(`/admin/users/${id}/abonnement`, { abonnement });
    return response.data;
  },

  toggleUserActive: async (id, estActif) => {
    const response = await api.put(`/admin/users/${id}/active`, { estActif });
    return response.data;
  },

  deleteUser: async (id) => {
    const response = await api.delete(`/admin/users/${id}`);
    return response.data;
  },

  deleteAnnonce: async (id) => {
    const response = await api.delete(`/admin/annonces/${id}`);
    return response.data;
  },

  getStats: async () => {
    const response = await api.get('/admin/stats');
    return response.data;
  },
};
