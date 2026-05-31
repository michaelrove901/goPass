import test from 'node:test';
import assert from 'node:assert/strict';
import { createProjectSchema } from './projectSchemas.js';

test('createProjectSchema accepts a valid project payload', () => {
  const result = createProjectSchema.safeParse({
    body: {
      name: 'Portal Interno',
      description: 'Proyecto para la gestion de tareas internas del equipo.',
      owner: 'Michael Rodriguez',
    },
    params: {},
    query: {},
  });

  assert.equal(result.success, true);
});

test('createProjectSchema rejects a short project name', () => {
  const result = createProjectSchema.safeParse({
    body: {
      name: 'AB',
      description: 'Proyecto para la gestion de tareas internas del equipo.',
      owner: 'Michael Rodriguez',
    },
    params: {},
    query: {},
  });

  assert.equal(result.success, false);
});
