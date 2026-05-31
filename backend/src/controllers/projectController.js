import { listProjects, registerProject } from '../services/projectService.js';

export async function getProjects(req, res) {
  const projects = await listProjects();
  res.json(projects);
}

export async function createProject(req, res) {
  const project = await registerProject(req.validated.body);
  res.status(201).json(project);
}

