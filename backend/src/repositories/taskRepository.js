import { pool } from '../config/db.js';
import { mapTask } from '../models/taskModel.js';

export async function findTasks(filters = {}) {
  const clauses = [];
  const values = [];

  if (filters.projectId) {
    values.push(filters.projectId);
    clauses.push(`t.project_id = $${values.length}`);
  }

  if (filters.status) {
    values.push(filters.status);
    clauses.push(`t.status = $${values.length}`);
  }

  if (filters.priority) {
    values.push(filters.priority);
    clauses.push(`t.priority = $${values.length}`);
  }

  const whereClause = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '';

  const { rows } = await pool.query(
    `
      SELECT
        t.id,
        t.project_id,
        p.name AS project_name,
        t.title,
        t.description,
        t.status,
        t.priority,
        t.due_date,
        t.created_at,
        t.updated_at
      FROM tasks t
      INNER JOIN projects p ON p.id = t.project_id
      ${whereClause}
      ORDER BY
        CASE t.priority
          WHEN 'CRITICAL' THEN 1
          WHEN 'HIGH' THEN 2
          WHEN 'MEDIUM' THEN 3
          ELSE 4
        END,
        t.created_at DESC
    `,
    values
  );

  return rows.map(mapTask);
}

export async function createTask(taskData) {
  const { rows } = await pool.query(
    `
      INSERT INTO tasks (id, project_id, title, description, status, priority, due_date)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING id, project_id, title, description, status, priority, due_date, created_at, updated_at
    `,
    [
      taskData.id,
      taskData.projectId,
      taskData.title,
      taskData.description,
      taskData.status,
      taskData.priority,
      taskData.dueDate,
    ]
  );

  return rows[0];
}

export async function updateTaskStatus(id, status) {
  const { rows } = await pool.query(
    `
      UPDATE tasks
      SET status = $2,
          updated_at = NOW()
      WHERE id = $1
      RETURNING id, project_id, title, description, status, priority, due_date, created_at, updated_at
    `,
    [id, status]
  );

  return rows[0] || null;
}

export async function findTaskById(id) {
  const { rows } = await pool.query(
    `
      SELECT
        t.id,
        t.project_id,
        p.name AS project_name,
        t.title,
        t.description,
        t.status,
        t.priority,
        t.due_date,
        t.created_at,
        t.updated_at
      FROM tasks t
      INNER JOIN projects p ON p.id = t.project_id
      WHERE t.id = $1
    `,
    [id]
  );

  return rows[0] ? mapTask(rows[0]) : null;
}

