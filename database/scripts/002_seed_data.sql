INSERT INTO projects (id, name, description, owner)
VALUES
  (
    '6f2abef5-79f9-4af8-a514-667ba5ca69da',
    'Portal Interno',
    'Implementacion del portal interno para operaciones y soporte.',
    'Michael Rodriguez'
  ),
  (
    'f9354827-ea39-4f6e-b887-c4a3ebf09d8d',
    'App Movil Clientes',
    'Mejoras funcionales y tecnicas para la experiencia movil de clientes.',
    'Equipo Producto'
  ),
  (
    '18ab4b84-2f88-4c4a-b9e3-2bf43e7df34c',
    'Backoffice Comercial',
    'Modulo interno para seguimiento comercial, tareas operativas y priorizacion de pendientes.',
    'Equipo Comercial'
  )
ON CONFLICT (id) DO NOTHING;

INSERT INTO tasks (id, project_id, title, description, status, priority, due_date)
VALUES
  (
    '31de3b98-4907-4955-b7f9-4dfecc927f8f',
    '6f2abef5-79f9-4af8-a514-667ba5ca69da',
    'Definir autenticacion',
    'Diseñar el flujo de autenticacion y autorizacion del portal.',
    'IN_PROGRESS',
    'HIGH',
    CURRENT_DATE + 5
  ),
  (
    'b2e65688-f743-45bf-868a-d6f75e3dca3c',
    'f9354827-ea39-4f6e-b887-c4a3ebf09d8d',
    'Optimizar dashboard',
    'Reducir tiempos de carga inicial del dashboard principal.',
    'TODO',
    'MEDIUM',
    CURRENT_DATE + 10
  ),
  (
    '7f0f3d9b-3248-43fd-b314-8281ad3bea99',
    '6f2abef5-79f9-4af8-a514-667ba5ca69da',
    'Implementar gestion de sesiones',
    'Agregar expiracion de sesion y renovacion de tokens para usuarios internos.',
    'TODO',
    'CRITICAL',
    CURRENT_DATE + 3
  ),
  (
    'b4d8d4fd-a082-41e6-a9d6-5b2b9f5db4bd',
    'f9354827-ea39-4f6e-b887-c4a3ebf09d8d',
    'Crear vista de prioridades',
    'Agregar tablero visual para resaltar tareas de alta prioridad dentro del proyecto movil.',
    'IN_PROGRESS',
    'HIGH',
    CURRENT_DATE + 7
  ),
  (
    'a79a68c4-5a31-4f20-a0b7-4d344beb66a0',
    'f9354827-ea39-4f6e-b887-c4a3ebf09d8d',
    'Ajustar validaciones de formularios',
    'Homogeneizar mensajes de error y validaciones de captura en pantallas clave.',
    'DONE',
    'LOW',
    CURRENT_DATE - 2
  ),
  (
    '4c9e22e0-5d6b-4065-80fd-4046dce27497',
    '18ab4b84-2f88-4c4a-b9e3-2bf43e7df34c',
    'Diseñar tablero de seguimiento',
    'Construir el tablero principal con resumen por estado, prioridad y responsable.',
    'IN_PROGRESS',
    'HIGH',
    CURRENT_DATE + 6
  ),
  (
    'f4f0d6d7-205c-46ca-ba9e-7db954dfd035',
    '18ab4b84-2f88-4c4a-b9e3-2bf43e7df34c',
    'Preparar reporte semanal',
    'Generar reporte consolidado con tareas vencidas y proximas a vencer.',
    'TODO',
    'MEDIUM',
    CURRENT_DATE + 4
  )
ON CONFLICT (id) DO NOTHING;
