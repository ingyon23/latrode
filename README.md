# latrode
tema (shopify pagina)

## Mejoras (tema claro/oscuro, UI/UX, Montserrat + Lucide)

- **Tema claro/oscuro**: `snippets/theme-mode-init.liquid` (sin parpadeo), `assets/latrode-theme.js`, `snippets/theme-toggle.liquid` (botón en el header) y las variables en `assets/latrode-theme.css`. Respeta la preferencia del sistema y guarda la elección en `localStorage` (`latrode-theme`).
- **Fondos de sección en oscuro**: `snippets/contrast-override.liquid` remapea solo fondos neutros claros y velos translúcidos; los fondos de color de marca no se tocan.
- **Tipografía**: Montserrat (fuente nativa de Shopify) en `config/settings_data.json`.
- **Bordes**: escala única de radios (12 / 16 px) en ajustes + tokens `--lt-*` en `latrode-theme.css`.
- **Iconos**: los `assets/icon-*.svg` ahora son Lucide (mismos nombres de archivo). Se mantienen `icon-shopify`, `icon-error`, `icon-inventory` e `icon-checkmark-burst` (marca / animación / color semántico).
- **Responsive**: áreas táctiles de 44px, inputs a 16px en móvil (evita zoom en iOS), anchos de drawer por breakpoint, foco visible y `prefers-reduced-motion`.
