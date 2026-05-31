import test from 'node:test';
import assert from 'node:assert/strict';
import { createTaskSchema, listTasksSchema, updateTaskStatusSchema } from './taskSchemas.js';

test('createTaskSchema accepts a valid task payload', () => {
  const result = createTaskSchema.safeParse({
    body: {
      projectId: '6f2abef5-79f9-4af8-a514-667ba5ca69da',
      title: 'Disenar dashboard',
      description: 'Crear una vista mas clara para seguimiento de tareas.',
      status: 'TODO',
      priority: 'HIGH',
      dueDate: '2026-06-10',
    },
    params: {},
    query: {},
  });

  assert.equal(result.success, true);
});

test('createTaskSchema rejects an invalid status', () => {
  const result = createTaskSchema.safeParse({
    body: {
      projectId: '6f2abef5-79f9-4af8-a514-667ba5ca69da',
      title: 'Disenar dashboard',
      description: 'Crear una vista mas clara para seguimiento de tareas.',
      status: 'BLOCKED',
      priority: 'HIGH',
      dueDate: '2026-06-10',
    },
    params: {},
    query: {},
  });

  assert.equal(result.success, false);
});

test('listTasksSchema accepts valid optional filters', () => {
  const result = listTasksSchema.safeParse({
    body: {},
    params: {},
    query: {
      projectId: '6f2abef5-79f9-4af8-a514-667ba5ca69da',
      status: 'IN_PROGRESS',
      priority: 'MEDIUM',
    },
  });

  assert.equal(result.success, true);
});

test('updateTaskStatusSchema rejects an invalid task id', () => {
  const result = updateTaskStatusSchema.safeParse({
    body: { status: 'DONE' },
    params: { id: 'bad-id' },
    query: {},
  });

  assert.equal(result.success, false);
});
