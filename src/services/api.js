import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Students API
export const studentAPI = {
  getAll: (params = {}) => api.get('/students/', { params }),
  getById: (id) => api.get(`/students/${id}`),
  create: (student) => api.post('/students/', student),
  update: (id, student) => api.put(`/students/${id}`, student),
  delete: (id) => api.delete(`/students/${id}`),
};

// Grades API
export const gradeAPI = {
  getAll: () => api.get('/grades/'),
  getByStudent: (studentId) => api.get(`/students/${studentId}/grades`),
  create: (grade) => api.post('/grades/', grade),
  update: (id, grade) => api.put(`/grades/${id}`, grade),
  delete: (id) => api.delete(`/grades/${id}`),
};

// Search and Statistics
export const searchAPI = {
  search: (query) => api.get('/search/', { params: { query } }),
};

export const statisticsAPI = {
  get: () => api.get('/statistics/'),
};

export default api;