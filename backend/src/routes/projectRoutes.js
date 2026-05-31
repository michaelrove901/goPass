import { Router } from 'express';
import { createProject, getProjects } from '../controllers/projectController.js';
import { validateRequest } from '../middlewares/validateRequest.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { createProjectSchema } from '../validations/projectSchemas.js';

export const projectRouter = Router();

projectRouter.get('/', asyncHandler(getProjects));
projectRouter.post('/', validateRequest(createProjectSchema), asyncHandler(createProject));

