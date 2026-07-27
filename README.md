# Rafting Experience Colombia

Sitio web de turismo de aventura para experiencias de rafting y actividades acuáticas en San Luis, Antioquia, Colombia. Construido con Next.js 14 + TypeScript + Tailwind CSS + shadcn/ui.

## Stack

- **Next.js 14** — App Router, SSG con `generateStaticParams`
- **TypeScript** — tipado estricto en rutas y componentes
- **Tailwind CSS v4** — estilos utility-first
- **shadcn/ui** — componentes de UI basados en Radix UI
- **Spline** — escena 3D interactiva en el hero
- **Lucide React** — iconografía

## Estructura del proyecto

```
rafting-colombia/
├── app/
│   ├── page.tsx              # Landing principal
│   ├── layout.tsx            # Layout raíz con fuentes y tema
│   ├── globals.css           # Estilos globales
│   ├── not-found.tsx         # Página 404
│   └── [slug]/
│       ├── page.tsx          # Metadata dinámica por ruta
│       └── RouteClientPage.tsx # Página de detalle de ruta
├── components/
│   ├── route-card.tsx        # Tarjeta de ruta para el grid
│   ├── rain-glass.tsx        # Efecto visual de lluvia/vidrio
│   ├── theme-provider.tsx    # Proveedor de tema dark/light
│   └── ui/                   # Componentes shadcn/ui
├── data/
│   └── routes.ts             # Datos de las 7 rutas + tipo Route
├── hooks/                    # Hooks utilitarios (use-mobile, use-toast)
└── lib/
    └── utils.ts              # cn() helper para clsx + tailwind-merge
```

## Rutas disponibles

| Ruta | Slug | Distancia | Nivel | Precio | Duración |
|------|------|-----------|-------|--------|----------|
| Aventura Samaná Norte | `samana-norte` | 25 km | 3-4 | $420.000 COP | 1 día |
| Río Calderas | `rio-calderas-pro` | 12 km | 3-4 | $300.000 COP | ½ día |
| Río Samaná 2.5 km | `rio-verde-family` | 2.5 km | 3-4 | $150.000 COP | 2.5 horas |
| Río Calderas + Samaná | `canyon-xtreme` | 35 km | 3-4 | $420.000 COP | 1 día |
| Tubing Cañón de Mármol | `tubing-rio-cristal` | 7 km | 1 | $130.000 COP | 5 horas |
| Taller Kayak Extremo | `kayak-workshop-beginners` | Sector El Playón | 3-4 | $350.000 COP | 1 día |
| Entre Cascadas San Luis | `hiking-sendero-andino` | 3 cascadas | 2-3 | $130.000 COP | ½ día |

Cada ruta tiene página propia en `/{slug}` generada estáticamente con metadata de OpenGraph.

## Instalación

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Build de producción
npm run start    # Servidor de producción
npm run lint     # ESLint
```

## Agregar una ruta nueva

Añadir un objeto al array `routes` en `data/routes.ts` con el tipo `Route`. El slug se convierte automáticamente en ruta estática en el siguiente build.

## Secciones del landing

- **Hero** — Escena 3D interactiva con Spline
- **Rutas de Aventura** — Grid de tarjetas con las 7 rutas
- **Todo Lo Que Necesitas** — Equipo incluido (casco, guía, chaleco, fotos)
- **Galería** — Carrusel de imágenes/video
- **Testimonios** — Reseñas de viajeros
- **Galería Comunidad** — Posts, reels y stories de Instagram
- **FAQ** — 8 preguntas frecuentes con Accordion
- **Reserva** — CTA final con horarios y botón WhatsApp
- **WhatsApp flotante** — Botón fijo en todas las páginas

## Deploy

Compatible con Vercel (configuración zero). Incluye `@vercel/analytics`.

```bash
vercel deploy
```
