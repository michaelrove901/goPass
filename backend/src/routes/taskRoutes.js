import { Router } from 'express';
import { createTask, getTasks, patchTaskStatus } from '../controllers/taskController.js';
import { validateRequest } from '../middlewares/validateRequest.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { createTaskSchema, listTasksSchema, updateTaskStatusSchema } from '../validations/taskSchemas.js';

export const taskRouter = Router();

taskRouter.get('/', validateRequest(listTasksSchema), asyncHandler(getTasks));
taskRouter.post('/', validateRequest(createTaskSchema), asyncHandler(createTask));
taskRouter.patch('/:id', validateRequest(updateTaskStatusSchema), asyncHandler(patchTaskStatus));
