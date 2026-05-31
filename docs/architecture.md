# Arquitectura

## Enfoque

Se implementa una arquitectura por capas para separar responsabilidades y facilitar mantenimiento:

- `routes`: define contratos HTTP.
- `controllers`: traduce HTTP a casos de uso.
- `services`: aplica reglas de negocio.
- `repositories`: encapsula acceso a PostgreSQL.
- `config`: centraliza entorno y conexion.
- `middlewares`: validacion y manejo de errores.

## SOLID y Clean Code

- Responsabilidad unica: cada capa tiene una funcion concreta.
- Abierto/cerrado: nuevas reglas pueden agregarse en servicios sin romper controladores.
- Inversion de dependencias simple: controladores dependen de servicios y estos delegan persistencia a repositorios.
- Nombres expresivos, funciones cortas y validaciones en frontera.
- Manejo centralizado de errores para evitar duplicacion.

En frontend:

- `pages`: vistas de alto nivel.
- `components`: piezas reutilizables.
- `services`: llamadas centralizadas a la API.
- `hooks`: logica reutilizable.
- `routes`: mapa de navegacion.
- `context`: estado compartido de UI.
- `styles`: tema y estilos globales.

## Dominio de la prueba

La solucion se centra en dos entidades:

- `projects`: representan el contenedor de trabajo.
- `tasks`: representan actividades asociadas a un proyecto con estado y prioridad.

## Flujo principal

1. El usuario crea un proyecto.
2. El usuario registra tareas asociadas a ese proyecto.
3. El dashboard lista tareas y permite filtrarlas por proyecto, estado o prioridad.
4. El usuario cambia el estado de una tarea sin mezclar la capa HTTP con la logica de negocio.

## Seguridad aplicada

- Cabeceras seguras con `helmet`
- Restriccion de origen con `cors`
- Limite de peticiones con `express-rate-limit`
- Validacion estructural de payloads con `zod`
- Variables de entorno obligatorias para conexion a base de datos

## Estrategia de pruebas

- Unit tests en backend sobre servicios porque concentran reglas de negocio.
- Unit tests sobre esquemas de validacion porque protegen la frontera HTTP.
- Se uso el runner nativo de Node (`node --test`) para mantener la solucion ligera y facil de ejecutar.
- En frontend conviene priorizar pruebas de integracion con React Testing Library antes que snapshots.
