# Veloz

Landing de Veloz (venta y reparación de celulares y accesorios). React + Vite + Framer Motion, en español e inglés.

## Desarrollo

```sh
npm install
npm run dev      # http://localhost:5173/veloz/
```

## Producción

```sh
npm run build    # genera dist/
npm run preview
```

`dist/` es un sitio estático. Está configurado para servirse en `/veloz/` (`base` en `vite.config.js`), como GitHub Pages en `https://ferricty.github.io/veloz/`. Cada push a `main` lo despliega con `.github/workflows/deploy.yml` (Settings → Pages → Source: GitHub Actions).

## Contenido

- Teléfono y mensajes de WhatsApp: `src/config.js` (el número actual es provisional).
- Textos en español e inglés: `src/i18n.jsx`.
- Secciones y animaciones: `src/main.jsx`; estilos: `src/styles.css`.
- Imágenes en `public/assets/`; imagen para redes: `public/og-image.jpg` (1200 × 630).

## Licencias

Tipografía DM Sans (OFL, en `public/licenses`) e iconos Lucide (ISC). Las imágenes de producto son ilustrativas.
