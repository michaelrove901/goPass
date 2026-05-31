import { apiClient } from './apiClient.js';

function buildQuery(params) {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value) {
      searchParams.set(key, value);
    }
  });

  const queryString = searchParams.toString();
  return queryString ? `/tasks?${queryString}` : '/tasks';
}

export const taskService = {
  getTasks(filters) {
    return apiClient.get(buildQuery(filters));
  },
  createTask(payload) {
    return apiClient.post('/tasks', payload);
  },
  updateTaskStatus(id, payload) {
    return apiClient.patch(`/tasks/${id}`, payload);
  },
};

