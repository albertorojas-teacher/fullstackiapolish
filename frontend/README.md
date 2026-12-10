# JCW Inversiones — frontend

Sitio estático implementado con Next.js App Router, React, TypeScript y Tailwind CSS.

## Desarrollo local

Desde `frontend/`, instala dependencias y ejecuta:

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). La página se encuentra en `src/app/page.tsx`.

## Validación y exportación

```bash
npm run lint
npx tsc --noEmit
npm run build
```

La compilación produce el sitio exportado en `out/`. Al ser una exportación estática, no se usa `next start`; el hosting debe servir los archivos de `out/`.

## Despliegue en Vercel

Configura `frontend/` como directorio raíz del proyecto. Vercel ejecutará `npm run build` y publicará `out/`. Las imágenes usan `next/image` sin optimización en servidor para ser compatibles con hosting estático.

Las URLs canónicas y el sitemap se configurarán cuando se confirme el dominio de producción. Los despliegues que no sean de producción generan `robots.txt` con indexación bloqueada.
