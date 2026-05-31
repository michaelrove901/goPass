import crypto from 'crypto';
import { findProjectById } from '../repositories/projectRepository.js';
import { createTask, findTaskById, findTasks, updateTaskStatus } from '../repositories/taskRepository.js';
import { ApiError } from '../utils/ApiError.js';

export function buildTaskService(dependencies = {}) {
  const {
    findProjectByIdFn = findProjectById,
    createTaskFn = createTask,
    findTaskByIdFn = findTaskById,
    findTasksFn = findTasks,
    updateTaskStatusFn = updateTaskStatus,
    createId = () => crypto.randomUUID(),
  } = dependencies;

  return {
    async listTasks(filters) {
      return findTasksFn(filters);
    },

    async registerTask(payload) {
      const project = await findProjectByIdFn(payload.projectId);

      if (!project) {
        throw new ApiError(404, 'Project not found');
      }

      const task = await createTaskFn({
        id: createId(),
        projectId: payload.projectId,
        title: payload.title,
        description: payload.description,
        status: payload.status,
        priority: payload.priority,
        dueDate: payload.dueDate || null,
      });

      return findTaskByIdFn(task.id);
    },

    async changeTaskStatus(taskId, status) {
      const updated = await updateTaskStatusFn(taskId, status);

      if (!updated) {
        throw new ApiError(404, 'Task not found');
      }

      return findTaskByIdFn(taskId);
    },
  };
}

const taskService = buildTaskService();

export const listTasks = taskService.listTasks;
export const registerTask = taskService.registerTask;
export const changeTaskStatus = taskService.changeTaskStatus;
