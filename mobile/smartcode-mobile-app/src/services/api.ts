import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle token expiration
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authService = {
  async login(email: string, password: string) {
    const { data } = await apiClient.post('/auth/login', { email, password });
    return data.data;
  },

  async register(email: string, password: string, fullName: string) {
    const { data } = await apiClient.post('/auth/register', { email, password, fullName });
    return data.data;
  },

  async getProfile() {
    const { data } = await apiClient.get('/auth/me');
    return data.data;
  },

  async logout() {
    await apiClient.post('/auth/logout');
  },
};

export const projectService = {
  async getProjects() {
    const { data } = await apiClient.get('/projects');
    return data.data;
  },

  async createProject(projectData: any) {
    const { data } = await apiClient.post('/projects', projectData);
    return data.data;
  },

  async getProject(id: string) {
    const { data } = await apiClient.get(`/projects/${id}`);
    return data.data;
  },

  async updateProject(id: string, updates: any) {
    const { data } = await apiClient.patch(`/projects/${id}`, updates);
    return data.data;
  },

  async deleteProject(id: string) {
    await apiClient.delete(`/projects/${id}`);
  },
};

export const fileService = {
  async getFile(id: string) {
    const { data } = await apiClient.get(`/files/${id}`);
    return data.data;
  },

  async createFile(fileData: any) {
    const { data } = await apiClient.post('/files', fileData);
    return data.data;
  },

  async updateFile(id: string, updates: any) {
    const { data } = await apiClient.patch(`/files/${id}`, updates);
    return data.data;
  },

  async deleteFile(id: string) {
    await apiClient.delete(`/files/${id}`);
  },

  async getProjectFiles(projectId: string) {
    const { data } = await apiClient.get(`/files/project/${projectId}`);
    return data.data;
  },

  async searchFiles(projectId: string, query: string) {
    const { data } = await apiClient.get(`/files/project/${projectId}/search`, {
      params: { q: query },
    });
    return data.data;
  },
};

export default apiClient;
