import crypto from 'crypto';
import { createProject, findAllProjects } from '../repositories/projectRepository.js';

export function buildProjectService(dependencies = {}) {
  const {
    createProjectFn = createProject,
    findAllProjectsFn = findAllProjects,
    createId = () => crypto.randomUUID(),
  } = dependencies;

  return {
    async listProjects() {
      return findAllProjectsFn();
    },

    async registerProject(payload) {
      return createProjectFn({
        id: createId(),
        name: payload.name,
        description: payload.description,
        owner: payload.owner,
      });
    },
  };
}

const projectService = buildProjectService();

export const listProjects = projectService.listProjects;
export const registerProject = projectService.registerProject;
