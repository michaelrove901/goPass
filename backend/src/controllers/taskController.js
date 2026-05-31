import { changeTaskStatus, listTasks, registerTask } from '../services/taskService.js';

export async function getTasks(req, res) {
  const tasks = await listTasks(req.validated.query);
  res.json(tasks);
}

export async function createTask(req, res) {
  const task = await registerTask(req.validated.body);
  res.status(201).json(task);
}

export async function patchTaskStatus(req, res) {
  const task = await changeTaskStatus(req.validated.params.id, req.validated.body.status);
  res.json(task);
}
