import test from 'node:test';
import assert from 'node:assert/strict';
import { buildProjectService } from './projectService.js';

test('listProjects delegates to repository function', async () => {
  const expected = [{ id: 'p-1', name: 'Portal Interno' }];
  const service = buildProjectService({
    findAllProjectsFn: async () => expected,
  });

  const result = await service.listProjects();

  assert.deepEqual(result, expected);
});

test('registerProject builds a project payload with generated id', async () => {
  let capturedPayload;
  const service = buildProjectService({
    createId: () => 'project-123',
    createProjectFn: async (payload) => {
      capturedPayload = payload;
      return payload;
    },
  });

  const result = await service.registerProject({
    name: 'Backoffice Comercial',
    description: 'Proyecto para seguimiento comercial y tareas.',
    owner: 'Equipo Comercial',
  });

  assert.deepEqual(capturedPayload, {
    id: 'project-123',
    name: 'Backoffice Comercial',
    description: 'Proyecto para seguimiento comercial y tareas.',
    owner: 'Equipo Comercial',
  });
  assert.equal(result.id, 'project-123');
});
