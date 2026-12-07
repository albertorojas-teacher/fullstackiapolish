
# CLAUDE.md — Guía Maestra del Proyecto

## 1. Arquitectura y Stack

Monorepo full-stack con despliegue desacoplado:

- **Frontend (`frontend/`)**: Next.js (App Router) + React + TypeScript (strict) + Tailwind CSS -> desplegado en **Vercel**.
- **Backend (`backend/`)**: Node.js + Express (ES Modules) + TypeScript -> desplegado en **Render**.
- **Base de datos**: **MongoDB Atlas** (Cloud) vía Mongoose.
- **Contratos compartidos (`shared/`)**: Tipos TS y esquemas de validación Zod compartidos entre cliente y servidor.

## 2. Mapa de Contexto (Carga Progresiva)

NO asumas reglas de negocio ni estilos. Antes de editar, lee únicamente el documento pertinente:

- Servicios, proceso comercial y contenido propuesto para la web de JCW Inversiones: `context/resumen_servicios_jcw_inversiones_1.md`
- Sistema visual, colores y tipografía: `design/DESIGN.md`
- Referencia visual y de contenido para la página de inicio de GCW Inversiones: `context/inicio_gcw_inversiones_spa/code.html` y `context/inicio_gcw_inversiones_spa/screen.png`. Contrasta marca y datos con el resumen de JCW antes de reutilizarlos: son referencias con nombres distintos.
- Arquitectura, base de datos y contratos de API: no hay documentos de arquitectura disponibles en el workspace actual; no asumir detalles no documentados.
- Tarea activa: usar el brief o las instrucciones proporcionadas para la tarea. No hay una ficha en `docs/specs/` disponible actualmente.

## 3. Comandos de Verificación (Obligatorios antes de dar una tarea por terminada)

Ejecuta siempre los checks del área modificada:

- Frontend: `cd frontend && npm run lint && npx tsc --noEmit && npm run build`
- Backend: `cd backend && npm run lint && npx tsc --noEmit && npm test`
- Si modificas `shared/`, valida ambos proyectos.

## 4. Reglas de Frontend (Next.js + Tailwind + Vercel)

- **App Router únicamente** (prohibido Pages Router).
- **Server Components por defecto**: usa `'use client'` solo en componentes hoja con interactividad, eventos o hooks de navegador.
- **Imágenes y fuentes**: usa siempre `next/image` y `next/font`; prohibidas etiquetas `<img>` crudas.
- **Estados obligatorios**: toda ruta con carga de datos debe contemplar `loading.tsx` (o `<Suspense>`) y `error.tsx`.
- **Tailwind CSS**: usa los tokens de `design/DESIGN.md` y la configuración de tema del proyecto cuando esté disponible; evita valores arbitrarios (`w-[347px]`, `bg-[#123456]`) salvo justificación explícita. Mobile-first.
- **Vercel**:
  - Nunca accedas a MongoDB directamente desde el frontend si existe endpoint en `backend/`.
  - Variables públicas llevan prefijo `NEXT_PUBLIC_` (ej. `NEXT_PUBLIC_API_URL`); nunca expongas secretos en componentes cliente.
  - Evita dependencias pesadas en Edge Middleware y verifica que `next build` pase sin warnings de tipos ni ESLint (Vercel falla el deploy en strict mode).

## 5. Reglas de Backend (Node/Express + Render)

- **Separación de capas estricta**: `routes/` -> `controllers/` -> `services/` -> `models/`. La lógica de negocio vive en `services/`, nunca en controladores ni rutas.
- **Validación**: valida `body`, `params` y `query` con Zod en middleware antes de llegar al controlador.
- **Manejo de errores**: usa un error handler centralizado; nunca devuelvas stack traces ni detalles internos de MongoDB al cliente.
- **Render (Reglas críticas de despliegue)**:
  - Escucha siempre en `process.env.PORT || 4000` y bind en `0.0.0.0`.
  - Mantén activo `GET /api/health` (sin auth, devuelve `200 OK` + estado de conexión DB) para los health checks de Render.
  - **Filesystem efímero**: nunca guardes uploads ni estado persistente en disco local; usa almacenamiento externo (S3/Cloudinary).
  - **CORS**: permite explícitamente la URL de producción de Vercel, `http://localhost:3000` y, si aplica, preview URLs mediante lista blanca en variables de entorno (`CORS_ORIGINS`), nunca `origin: "*"` con `credentials: true`.
  - **Cold starts / Graceful shutdown**: maneja señales `SIGTERM` y `SIGINT` cerrando el servidor HTTP y la conexión de Mongoose limpiamente.

## 6. Reglas de Base de Datos (MongoDB Atlas Cloud)

- **Conexión única (Pool controlado)**: reutiliza una única instancia de conexión Mongoose con `maxPoolSize` acotado (crítico en clusters Atlas M0/M2 para no agotar conexiones).
- **Consultas eficientes**:
  - Usa `.lean()` en lecturas donde no necesites métodos de documento Mongoose.
  - Aplica proyecciones explícitas (`.select(...)`); nunca devuelvas campos sensibles (`passwordHash`, tokens, internos).
  - Todo filtro frecuente o campo único debe declarar su índice explícito en el Schema.
  - Usa transacciones (`session.withTransaction`) solo en operaciones multi-documento críticas (pagos, stock, saldos).
- **Modelado**: todos los esquemas llevan `{ timestamps: true }`. Usa *soft delete* (`deletedAt: Date | null`) para entidades principales de negocio.
- **Seguridad Atlas**: prohibido hardcodear strings `mongodb+srv://`, ejecutar scripts destructivos (`dropDatabase`, `deleteMany({})`) o conectarse a producción desde tests locales.

## 7. Convenciones de Código y Seguridad

- TypeScript estricto: prohibido `any` (usa `unknown` + narrowing).
- Módulos ES (`import`/`export`), nunca `require()`.
- Nunca leas, imprimas ni commitees archivos `.env*` reales. Mantén `.env.example` sincronizado cada vez que agregues una variable.
- Autorización siempre en servidor derivada de la sesión/JWT verificado; nunca confíes en roles enviados en el body del cliente.

## 8. Flujo de Trabajo y Git

- Antes de implementar una feature que toque más de 3 archivos, presenta un plan breve (archivos a tocar, contratos y casos borde) y espera confirmación.
- Cambios mínimos y quirúrgicos: no refactorices ni reformatees código fuera del alcance de la tarea actual.
- Commits atómicos con Conventional Commits (`feat:`, `fix:`, `refactor:`, `docs:`, `chore:`). Nunca hagas push directo a `main`.
