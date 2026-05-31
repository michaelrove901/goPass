import { Router } from 'express';
import { healthRouter } from './healthRoutes.js';
import { projectRouter } from './projectRoutes.js';
import { taskRouter } from './taskRoutes.js';

export const router = Router();

router.use('/health', healthRouter);
router.use('/projects', projectRouter);
router.use('/tasks', taskRouter);
