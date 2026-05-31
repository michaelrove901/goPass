import test from 'node:test';
import assert from 'node:assert/strict';
import { buildTaskService } from './taskService.js';
import { ApiError } from '../utils/ApiError.js';

test('listTasks delegates filters to repository function', async () => {
  let receivedFilters;
  const expected = [{ id: 'task-1' }];
  const service = buildTaskService({
    findTasksFn: async (filters) => {
      receivedFilters = filters;
      return expected;
    },
  });

  const result = await service.listTasks({ status: 'TODO', priority: 'HIGH' });

  assert.deepEqual(receivedFilters, { status: 'TODO', priority: 'HIGH' });
  assert.deepEqual(result, expected);
});

test('registerTask throws ApiError when project does not exist', async () => {
  const service = buildTaskService({
    findProjectByIdFn: async () => null,
  });

  await assert.rejects(
    () =>
      service.registerTask({
        projectId: 'missing-project',
        title: 'Nueva tarea',
        description: 'Descripcion suficiente',
        status: 'TODO',
        priority: 'MEDIUM',
        dueDate: '',
      }),
    (error) => {
      assert.ok(error instanceof ApiError);
      assert.equal(error.statusCode, 404);
      assert.equal(error.message, 'Project not found');
      return true;
    }
  );
});

test('registerTask creates task and normalizes empty dueDate to null', async () => {
  let createdPayload;
  const hydratedTask = { id: 'task-123', title: 'Nueva tarea' };
  const service = buildTaskService({
    createId: () => 'task-123',
    findProjectByIdFn: async () => ({ id: 'project-1' }),
    createTaskFn: async (payload) => {
      createdPayload = payload;
      return { id: payload.id };
    },
    findTaskByIdFn: async (id) => ({ ...hydratedTask, id }),
  });

  const result = await service.registerTask({
    projectId: 'project-1',
    title: 'Nueva tarea',
    description: 'Descripcion suficiente',
    status: 'TODO',
    priority: 'HIGH',
    dueDate: '',
  });

  assert.deepEqual(createdPayload, {
    id: 'task-123',
    projectId: 'project-1',
    title: 'Nueva tarea',
    description: 'Descripcion suficiente',
    status: 'TODO',
    priority: 'HIGH',
    dueDate: null,
  });
  assert.deepEqual(result, hydratedTask);
});

test('changeTaskStatus throws ApiError when task does not exist', async () => {
  const service = buildTaskService({
    updateTaskStatusFn: async () => null,
  });

  await assert.rejects(
    () => service.changeTaskStatus('missing-task', 'DONE'),
    (error) => {
      assert.ok(error instanceof ApiError);
      assert.equal(error.statusCode, 404);
      assert.equal(error.message, 'Task not found');
      return true;
    }
  );
});

test('changeTaskStatus returns hydrated task after repository update', async () => {
  let updatedArgs;
  const service = buildTaskService({
    updateTaskStatusFn: async (taskId, status) => {
      updatedArgs = { taskId, status };
      return { id: taskId };
    },
    findTaskByIdFn: async (taskId) => ({ id: taskId, status: 'DONE' }),
  });

  const result = await service.changeTaskStatus('task-5', 'DONE');

  assert.deepEqual(updatedArgs, { taskId: 'task-5', status: 'DONE' });
  assert.deepEqual(result, { id: 'task-5', status: 'DONE' });
});
