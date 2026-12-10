# Guía para agentes de código

- Astro 7 estático + Tailwind 4. No agregar frameworks de UI (React, Vue…) salvo que una sección lo necesite de verdad; preferir HTML/CSS y APIs de plataforma.
- Contenido en `src/data/site.ts`; los componentes solo presentan.
- Tokens de diseño en `src/styles/global.css` (`@theme`). Usar `papel`, `grafito`, `naranjo`, `naranjo-tinta`, etc.; no introducir colores sueltos nuevos sin motivo.
- Rutas internas con `import.meta.env.BASE_URL` (el sitio vive bajo `/ingenia-landing` en GitHub Pages).
- Antes de terminar: `pnpm lint` y `pnpm build` sin errores.
- No publicar fotos ni nombres reales de alumnos sin autorización escrita.
