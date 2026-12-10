# Ingenia · Landing

Landing de **Ingenia**, preuniversitario de Matemática, Física y Lenguaje en Valdivia.
Dirección visual: _cuaderno corregido_ (papel con trama de puntos, tachados con plumón naranjo, notas a mano).

Demo: https://aostertag.github.io/ingenia-landing/

## Stack

| Pieza                                   | Versión       | Para qué                                                                                         |
| --------------------------------------- | ------------- | ------------------------------------------------------------------------------------------------ |
| [Astro](https://astro.build)            | 7.5           | Sitio estático, cero JavaScript por defecto. Compilador en Rust + Vite 8 (Rolldown).             |
| [Tailwind CSS](https://tailwindcss.com) | 4.3           | Estilos con tokens en `@theme` (sin archivo de configuración JS).                                |
| Astro Fonts API                         | estable       | Archivo (variable: peso + ancho) y Caveat Brush, autoalojadas con preload y fallbacks ajustados. |
| `astro:assets` + sharp                  | —             | Logo optimizado a WebP en varios tamaños.                                                        |
| [Biome](https://biomejs.dev)            | 2.6           | Lint + formato en una sola herramienta.                                                          |
| TypeScript                              | 6 (strictest) | Tipos en datos y componentes, verificados con `astro check`.                                     |
| pnpm                                    | 12            | Gestor de paquetes.                                                                              |

Detalles de plataforma que usa la página, sin librerías:

- **Scroll-driven animations** (`animation-timeline: scroll()`): el header se compacta al bajar.
- **Popover API**: menú móvil accesible, sin JavaScript propio.
- `@starting-style` para la animación de entrada del menú.
- `text-decoration` animado para el tachado del hero.
- `prefers-reduced-motion` respetado en todas las animaciones.

## Desarrollo

Requiere Node ≥ 22.23 (recomendado 24) y pnpm.

```sh
pnpm install
pnpm dev        # http://localhost:4321/ingenia-landing/
pnpm build      # astro check + build a dist/
pnpm preview
pnpm lint       # Biome
pnpm format     # Biome con autofix
```

## Contenido

Todos los textos, contactos y cifras están en [`src/data/site.ts`](src/data/site.ts).
Cada sección de la página es un componente en [`src/components/`](src/components/).

> **Fotos y nombres de alumnos:** se muestran espacios de ejemplo. Publicar fotos o nombres reales requiere autorización escrita del alumno (y de su apoderado si es menor de edad).

## Deploy

### GitHub Pages (demo)

El workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) compila y publica en cada push a `main`
con la acción oficial `withastro/action`. La copia de Pages lleva `noindex` para no competir con el sitio oficial.

Primera vez: en GitHub, **Settings → Pages → Source: GitHub Actions**.

### Producción (Cloudflare o Vercel, dominio propio)

Las rutas se controlan con variables de entorno:

| Variable         | GitHub Pages                  | Producción                   |
| ---------------- | ----------------------------- | ---------------------------- |
| `SITE_URL`       | `https://aostertag.github.io` | `https://www.preuingenia.cl` |
| `BASE_PATH`      | `/ingenia-landing`            | `/`                          |
| `PUBLIC_NOINDEX` | `true`                        | _(sin definir)_              |

Comando de build: `pnpm build` · Carpeta de salida: `dist`.

## Pendientes

- [ ] Fotos del equipo, de los alumnos (con autorización) y del ensayo general.
- [ ] Captura de IngenIA en vista alumno.
- [ ] Texto final de la política de privacidad (revisión legal).
