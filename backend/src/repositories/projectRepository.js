import { pool } from '../config/db.js';
import { mapProject } from '../models/projectModel.js';

export async function findAllProjects() {
  const { rows } = await pool.query(
    `
      SELECT id, name, description, owner, created_at, updated_at
      FROM projects
      ORDER BY created_at DESC
    `
  );

  return rows.map(mapProject);
}

export async function findProjectById(id, client = pool) {
  const { rows } = await client.query(
    `
      SELECT id, name, description, owner, created_at, updated_at
      FROM projects
      WHERE id = $1
    `,
    [id]
  );

  return rows[0] ? mapProject(rows[0]) : null;
}

export async function createProject(projectData) {
  const { rows } = await pool.query(
    `
      INSERT INTO projects (id, name, description, owner)
      VALUES ($1, $2, $3, $4)
      RETURNING id, name, description, owner, created_at, updated_at
    `,
    [projectData.id, projectData.name, projectData.description, projectData.owner]
  );

  return mapProject(rows[0]);
}

