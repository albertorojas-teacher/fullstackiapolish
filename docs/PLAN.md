# Plan de trabajo — Sitio web JCW Inversiones

## Objetivo

Crear una web estática, responsive y publicable para JCW Inversiones, dedicada a la restauración y pulido especializado de cristales. La implementación debe tomar como base el sistema visual de `design/DESIGN.md` y adaptar la referencia existente de GCW para no reutilizar marca, datos ni servicios ajenos.

## Alcance confirmado

- Sitio completamente estático.
- Sin WhatsApp ni correo como canales de contacto implementados.
- Sin formulario que persista o envíe cotizaciones.
- Sin panel administrativo.
- Sin backend, base de datos ni API propia.
- Cobertura declarada: todo Chile.
- Teléfono de contacto: `+56934877254`.
- Las fotografías reales se incorporarán después.
- Mientras tanto, usar imágenes placeholder en galerías, comparaciones y tarjetas visuales.

## Contenido y referencias

- Contenido comercial: `context/resumen_servicios_jcw_inversiones_1.md`.
- Sistema visual: `design/DESIGN.md`.
- Referencia visual/estructural: `context/inicio_gcw_inversiones_spa/code.html` y `context/inicio_gcw_inversiones_spa/screen.png`.
- La referencia debe conservarse solo como inspiración visual. GCW no es JCW y sus datos no deben publicarse.

## Arquitectura propuesta

- Frontend: Next.js con App Router, React y TypeScript strict.
- Estilos: Tailwind CSS configurado con los tokens visuales del proyecto.
- Backend: no aplica.
- Base de datos: no aplica.
- Contratos compartidos: no aplica por el alcance confirmado.
- Despliegue: Vercel.

## Fases de trabajo

### Fase 1 — Inicialización del frontend

1. Crear el proyecto Next.js en `frontend/` con App Router.
2. Configurar TypeScript strict y Tailwind CSS.
3. Crear `.env.example` solo si aparece una variable pública necesaria.
4. Incorporar `next/font` para Space Grotesk y Plus Jakarta Sans.
5. Configurar metadatos básicos, favicon y tema visual inicial.

Criterio de salida:

- El proyecto inicia sin errores.
- Las fuentes se cargan mediante Next.js.
- La estructura respeta App Router.

### Fase 2 — Fundamentos visuales

1. Traducir los tokens principales de `design/DESIGN.md` a variables CSS y/o configuración de Tailwind.
2. Crear componentes base reutilizables:
   - contenedor responsive;
   - botón primario, secundario y terciario;
   - tarjeta glass;
   - etiqueta de estado;
   - campo visual si fuera necesario;
   - botón o bloque de contacto telefónico.
3. Aplicar la estructura de 12 columnas en escritorio, 8 en tablet y 4 en móvil.
4. Mantener el lenguaje oscuro, premium y cristalino sin abusar de sombras o bordes arbitrarios.

Criterio de salida:

- El sistema visual está centralizado y reutilizable.
- La jerarquía tipográfica coincide con el diseño documentado.

### Fase 3 — Construcción de la página estática

Crear una única página de inicio con las siguientes secciones:

1. Navegación fija con enlace a Inicio, Servicios, Nosotros y Preguntas frecuentes.
2. Hero con el posicionamiento JCW y llamada principal para contactar al `+56934877254`.
3. Servicios principales:
   - cristales arquitectónicos;
   - barandas y barandales;
   - espejos;
   - encimeras;
   - puertas de ducha;
   - trabajos especiales en vidrio;
   - vidrios automotrices.
4. Explicación del proceso: recepción de fotos o solicitud, evaluación, cotización y coordinación.
5. Aviso visible sobre viabilidad técnica y reemplazo para daños profundos o quemaduras.
6. Galería antes/después con imágenes placeholder y controles visuales accesibles.
7. Sección Nosotros centrada en experiencia y enfoque técnico sin afirmar datos no confirmados.
8. Preguntas frecuentes sobre evaluación, viabilidad y alcance.
9. Pie de página con cobertura nacional y teléfono de contacto.

Criterio de salida:

- El contenido corresponde a JCW y no contiene referencias de GCW.
- Todas las secciones son responsive y navegables por teclado.

### Fase 4 — Interactividad ligera

Limitar la interactividad a componentes exclusivamente del frontend:

1. Menú móvil.
2. Preguntas frecuentes expandibles.
3. Slider antes/después mediante controles de imagen.
4. Navegación suave entre secciones.
5. Estados visuales de hover y focus.

No se implementará envío de formularios, persistencia ni conexión con servicios externos.

Criterio de salida:

- La interacción puede funcionar sin JavaScript de servidor ni backend.
- Los componentes interactivos se marquen como `use client` solo cuando sean necesarios.

### Fase 5 — Placeholders e imágenes

1. Crear una solución consistente para imágenes placeholder mediante componentes de Next.js.
2. Mantener los placeholders fuera del contenido comercial definitivo.
3. Reservar proporciones y textos alternativos adecuados para futuras fotografías.
4. Preparar en el componente una transición sencilla a imágenes reales sin modificar la estructura global.

Criterio de salida:

- No se muestran imágenes genéricas como supuestos trabajos reales.
- La experiencia visual no cambia de forma brusca al reemplazar placeholders.

### Fase 6 — SEO y publicación estática

1. Agregar título y descripción orientados a restauración y pulido de cristales en Chile.
2. Implementar Open Graph básico.
3. Agregar metadatos de robots y una configuración de producción adecuada.
4. Incorporar datos estructurados solo con información confirmada.
5. Crear sitemap cuando se confirme el dominio de producción. No se requiere manifest de aplicación para el alcance actual.
6. Configurar despliegue estático o exportación compatible con Vercel según las necesidades reales.
7. Configurar `output: "export"` y validar los límites de exportación estática de Next.js.
8. Bloquear la indexación en los despliegues de preview y habilitarla en producción.

Criterio de salida:

- La web tiene metadatos completos sin datos no confirmados.
- El build de producción funciona sin errores ni advertencias bloqueantes.

### Fase 7 — Calidad y accesibilidad

1. Revisar navegación móvil y escritorio.
2. Revisar contraste de texto sobre fondos oscuros y glass.
3. Verificar etiquetas, foco visible, jerarquía semántica y texto alternativo.
4. Reducir movimiento para usuarios con preferencia por menos animación.
5. Revisar enlaces, botones, textos y contenido visible.
6. Validar carga, tiempo de interacción y peso de recursos.

Criterio de salida:

- No existen problemas críticos de navegación o lectura.
- Los elementos interactivos son utilizables por teclado.

Estado: completada. El comparador y menú móvil se revisaron en navegador, junto con overflow e imágenes en resoluciones móvil y escritorio.

### Fase 8 — Despliegue a producción

1. Crear o confirmar el proyecto de Vercel asociado al repositorio.
2. Configurar el directorio raíz como `frontend/` si el despliegue no se realiza desde ese directorio.
3. Configurar el build de Next.js y las variables públicas necesarias, si existieran.
4. Conectar la rama `main` al entorno de producción de Vercel.
5. Crear un despliegue de preview y verificar:
   - renderizado completo de la página;
   - navegación interna;
   - enlaces telefónicos;
   - imágenes placeholder;
   - responsive en móvil y escritorio;
   - metadatos y título;
   - ausencia de errores de runtime y consola.
6. Realizar el despliegue final a producción solo después de validar el preview.
7. Configurar el dominio de producción, redirecciones HTTP a HTTPS y el dominio `www` si corresponde.
8. Verificar la URL pública final con una revisión visual en navegador real.

Criterio de salida:

- La página está publicada en una URL de producción HTTPS.
- El despliegue de `main` corresponde al estado aprobado y revisado.
- No existen errores visibles, enlaces rotos ni fallos de navegación.
- El sitio es accesible desde móvil y escritorio.

Estado: completada. El proyecto `jcw-inversiones` quedó publicado en https://jcw-inversiones.vercel.app con HTTPS. El despliegue de producción está `READY`; se verificaron en navegador el título, los enlaces telefónicos, las imágenes placeholder y las preguntas frecuentes. No se configuró un dominio personalizado porque no forma parte del alcance confirmado.

## Verificaciones obligatorias

Para la sección frontend:

```bash
cd frontend
npm run lint
npx tsc --noEmit
npm run build
```

Como no habrá backend ni cambios en `shared/`, no se ejecutarán verificaciones de esos proyectos.

## Plan de archivos inicial

La implementación deberá confirmar o ajustar, según el scaffolding generado:

- `frontend/app/layout.tsx`
- `frontend/app/page.tsx`
- `frontend/app/globals.css`
- `frontend/app/loading.tsx`
- `frontend/app/error.tsx`
- `frontend/components/` para la navegación y secciones principales
- `frontend/public/images/` para placeholders temporales
- `frontend/.env.example` solo si existe una variable pública realmente necesaria

## Integración posterior de fotografías

1. Mantener una carpeta dedicada a imágenes reales.
2. Reemplazar los placeholders uno por uno.
3. Optimizar imágenes con `next/image`.
4. Verificar proporciones antes/después para evitar saltos de diseño.
5. Confirmar permisos y procedencia de las fotografías antes de publicar.

## Riesgos y mitigaciones

- Confundir GCW con JCW: mantener una búsqueda final de marca y reemplazar todos los textos.
- Publicar afirmaciones no confirmadas: limitarse al resumen comercial y solicitar validación antes de incorporar experiencia, precios o cobertura adicional.
- Galería engañosa: rotular explícitamente los placeholders hasta incorporar trabajos reales.
- Rendimiento por imágenes pesadas: utilizar formatos modernos, `next/image` y dimensiones explícitas.
- Dependencia innecesaria de backend: mantener el sitio estático y sin servicios externos no requeridos.

## Fuera de alcance

- WhatsApp.
- Correo electrónico.
- Formulario de cotización con envío.
- Backend y API.
- MongoDB Atlas.
- Panel administrativo.
- Autenticación.
- Pagos.
- Persistencia de leads.
- Gestión de imágenes desde panel.
