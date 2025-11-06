import axios from 'axios';

const API_BASE_URL = 'http://192.168.1.5:5000/api';

const api = axios.create({ baseURL: API_BASE_URL });

export const taskAPI = {
  getTasks: (filters = {}) => {
    const params = {};
    if (filters.status) params.status = filters.status;
    if (filters.search) params.search = filters.search;
    return api.get('/tasks', { params });
  },

  createTask: (taskData) => {
    return api.post('/tasks', taskData);
  },

  updateTaskStatus: (id, status) => {
    return api.put(`/tasks/${id}`, { status });
  },
};

export const getApiBaseUrl = () => API_BASE_URL;
export default api;