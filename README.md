# Fotarto

Web del estudio de fotografía **Fotarto** — Proyecto de *Transformación para el sistema productivo* (UT2 · DAW1B).

## Estructura

- `FotartoWeb.jsx` — el componente React con todo el contenido (secciones, tarifas, contacto).
- `main.jsx` — arranca el componente en la página.
- `estilos.css` + `tailwind.config.js` — estilos Tailwind.
- `index.html` — página de entrada.
- `assets/video-inicio.js` + `assets/video/` — vídeo promocional del inicio (debajo del banner del Funko), con botón de pantalla completa. Es independiente del bundle compilado.
- `assets/app.js` y `assets/app.css` — versión compilada que se publica (React + iconos + Tailwind).

Si se edita `FotartoWeb.jsx` hay que volver a generar `assets/` (esbuild + Tailwind CLI).

## Ver la web

Publicada con GitHub Pages: https://amantxy.github.io/Fotarto/
