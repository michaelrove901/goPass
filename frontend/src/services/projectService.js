import { apiClient } from './apiClient.js';

export const projectService = {
  getProjects() {
    return apiClient.get('/projects');
  },
  createProject(payload) {
    return apiClient.post('/projects', payload);
  },
};

