## Roadmap: Landing de Agencia de Automatización con IA (Next.js 14)

- Objetivo: Crear la mejor landing moderna (estilo startup Silicon Valley), con navegación interna, CTA hacia formulario, colores dorados y negros, animaciones fluidas, y enfoque en servicios con mayor ROI (lead gen agents, customer support agents, n8n automations).

### 1) Base del proyecto (hecho)
- Next.js 14 + App Router + TypeScript + Tailwind inicializados.
- ESLint configurado.

### 2) Sistema de diseño
- Colores: negro profundo como base, dorado como acento (focus/CTA/borders). Sombras suaves.
- Tipografía: Geist (incluida por `create-next-app`).
- Espacios: contenedor max-w-7xl, paddings x-6, secciones y-24 a y-32.
- Accesibilidad: contraste, `aria-labels`, focus states.

### 3) Infra de UI
- Librerías: framer-motion (animaciones), lucide-react (iconografía). (hecho)
- Extender `tailwind.config.ts` con paleta dorado/negro.
- Ajustar `app/globals.css` (fondo negro, texto claro, scroll suave, efectos).

### 4) Header (sticky) con navegación interna
- Logo/Marca.
- Links: Hero, Proceso, Beneficios, Formulario.
- CTA en header apunta a `#formulario`.
- Efecto blur + borde dorado + transparencia.

### 5) Sección Hero
- Headline contundente orientado a valor (ROI con automatizaciones IA).
- Subheadline corta.
- CTA primario (dorado) → `#formulario`.
- CTA secundario → `#proceso`.
- Animaciones de entrada y microinteracciones.

### 6) Sección Nuestro Proceso
- Video embebido (YouTube) como demostración (video de prueba).
- Texto corto explicando metodología.
- Animación sutil al aparecer.

### 7) Sección Beneficios
- Grid de 6 beneficios clave: Lead Gen Agents, Customer Support Agents, n8n automations, ROI rápido, 24/7, reducción de costos.
- Íconos con `lucide-react`.
- Tarjetas con borde/halo dorado, hover lift.

### 8) Sección Formulario (sin backend por ahora)
- Campos: Nombre, Email, Empresa (opcional), Interés (Lead Gen / Support / n8n), Presupuesto (select), Mensaje.
- Aviso de privacidad básico.
- Validación HTML5 (required) y feedback visual.

### 9) Animaciones y microinteracciones
- Aparición por scroll (framer-motion `whileInView`).
- Hover effects en CTAs y tarjetas.
- Shimmer/shine sutil en botón principal.

### 10) SEO y detalles
- Metadata de `app/layout.tsx` (title/description/og básico).
- Etiquetas `h1/h2` semánticas.

### 11) Performance
- Carga diferida del iframe de video (`loading="lazy"`).
- Íconos SVG optimizados.

### 12) QA rápida
- Revisión visual responsive (sm/md/lg/xl).
- Prueba de navegación interna (scroll suave).
- Lint/build.

### 13) Próximos pasos (futuro)
- Conectar formulario a backend/serverless (email/CRM/Sheet/DB).
- A/B testing de copys y CTAs.
- Integración con n8n para flujos post-lead.

