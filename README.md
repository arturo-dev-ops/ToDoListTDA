<section class="repo-guide">
  <h2>Estructura del repositorio Git para ToDoListTDA</h2>
  <p>Al tener un backend con Express, Prisma y MariaDB junto a un frontend en Vite, React y TypeScript, lo más limpio es organizar el repositorio como un monorepo sencillo con carpetas separadas, ignorando dependencias, compilados y archivos sensibles.</p>

  <h3>Árbol de carpetas recomendado</h3>
  <pre>
    <code>
        ToDoListTDA/
            ├── .gitignore
            ├── README.md
            ├── todo-backend/
            │   ├── .env.example
            │   ├── prisma/
            │   │   └── schema.prisma
            │   ├── src/
            │   │   ├── lib/
            │   │   │   └── prisma.ts
            │   │   ├── routes/
            │   │   │   └── tasks.routes.ts
            │   │   ├── schemas/
            │   │   │   └── task.schema.ts
            │   │   └── index.ts
            │   └── package.json
            └── todo-frontend/
                ├── .env.example
                ├── src/
                │   ├── components/
                │   │   ├── TaskFilters.tsx
                │   │   ├── TaskForm.tsx
                │   │   └── TaskItem.tsx
                │   ├── services/
                │   │   └── tasks.api.ts
                │   ├── types/
                │   │   └── task.ts
                │   ├── App.css
                │   ├── App.tsx
                │   └── main.tsx
                └── package.json
    </code>
</pre>

  <h3>Buenas prácticas de Git y archivos a vigilar</h3>
  <ul>
    <li><strong><code>.gitignore</code> en la raíz:</strong> excluye <code>node_modules/</code>, <code>dist/</code>, <code>build/</code>, archivos <code>.env</code> locales y logs o cachés de editor.</li>
    <li><strong>Plantillas de entorno:</strong> sube <code>.env.example</code> tanto en <code>backend/</code> como en <code>todo-frontend/</code> (por ejemplo con <code>DATABASE_URL</code> y <code>VITE_API_URL</code>) sin credenciales reales.</li>
    <li><strong>Commits atómicos y claros:</strong> separa los cambios de backend, frontend y documentación en commits pequeños con mensajes descriptivos (por ejemplo, <code>feat(backend): add tasks CRUD with Zod validation</code> o <code>feat(frontend): connect task components to API service</code>).</li>
  </ul>

  <hr />

  <h2>Estructura del README.md</h2>
  <p>Un buen <code>README.md</code> en la raíz permite que cualquiera (o tú mismo dentro de unos meses) levante el proyecto en pocos minutos y entienda cómo está montado.</p>

  <ul>
    <li><strong>Título y descripción breve:</strong> qué hace <code>ToDoListTDA</code> (gestión de tareas con filtros, alta, edición, completado y borrado) y su enfoque arquitectónico.</li>
    <li><strong>Stack tecnológico:</strong> listado claro del backend (Node.js, Express, TypeScript, Prisma, MariaDB, Zod) y del frontend (Vite, React, TypeScript, CSS).</li>
    <li><strong>Estructura del proyecto:</strong> mapa rápido de carpetas para ubicar rutas, esquemas, servicios y componentes.</li>
    <li><strong>Requisitos previos:</strong> versiones necesarias de Node.js, npm y MariaDB en ejecución.</li>
    <li><strong>Instalación y puesta en marcha:</strong> pasos ordenados para configurar variables de entorno, preparar base de datos/Prisma y arrancar backend (puerto <code>3000</code>) y frontend (puerto <code>5173</code>).</li>
    <li><strong>Endpoints y flujo principal:</strong> resumen de rutas (<code>GET</code>, <code>POST</code>, <code>PUT</code>, <code>PATCH</code>, <code>DELETE</code> en <code>/tasks</code>) y códigos esperados (<code>200</code>, <code>201</code>, <code>204</code>, <code>400</code>, <code>404</code>).</li>
    <li><strong>Notas de desarrollo y CORS:</strong> indicación de cómo ajustar orígenes permitidos o <code>VITE_API_URL</code> si se trabaja en red local o con túneles.</li>
  </ul>

  <h3>Plantilla base para README.md</h3>
  <pre>
  <code>
# ToDoListTDA

Aplicación full-stack de lista de tareas con arquitectura modular: API REST en Express + TypeScript + Prisma + MariaDB y cliente web en Vite + React + TypeScript.

## Stack principal
- **Backend:** Node.js, Express, TypeScript, Prisma, Zod, MariaDB
- **Frontend:** Vite, React, TypeScript

## Estructura del repositorio
- `backend/`: API REST, esquemas de validación con Zod y acceso a datos con Prisma.
- `todo-frontend/`: interfaz por componentes, tipado y capa de servicio `fetch`.

## Puesta en marcha en local

### 1. Backend
1. Entra en `backend/` e instala dependencias: `npm install`
2. Crea tu `.env` a partir de `.env.example` con la conexión a MariaDB.
3. Aplica el esquema/migraciones de Prisma y arranca el servidor en `http://localhost:3000`.

### 2. Frontend
1. Entra en `todo-frontend/` e instala dependencias: `npm install`
2. Crea tu `.env` con `VITE_API_URL=http://localhost:3000`.
3. Inicia el servidor de desarrollo: `npm run dev` (`http://localhost:5173`).

## Endpoints principales (`/tasks`)
- `GET /tasks` (soporta filtro `?completed=true|false`)
- `POST /tasks` (crea tarea, devuelve `201`)
- `PUT /tasks/:id` y `PATCH /tasks/:id` (actualización completa/parcial)
- `DELETE /tasks/:id` (elimina tarea, devuelve `204`)</code></pre>
</section>