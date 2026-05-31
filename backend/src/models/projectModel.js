export function mapProject(row) {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    owner: row.owner,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

