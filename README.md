# latrode
tema (shopify pagina)

## Mejoras (tema claro/oscuro, UI/UX, Montserrat + Lucide)

- **Tema claro/oscuro**: automático según el dispositivo (sin botón). `snippets/theme-mode-init.liquid` lo aplica antes del primer pintado, también en contraseña y tarjeta de regalo. Variables en `assets/latrode-theme.css`.
- **Fondos de sección en oscuro**: `snippets/contrast-override.liquid` remapea solo fondos neutros claros y velos translúcidos; los fondos de color de marca no se tocan.
- **Tipografía**: Montserrat (fuente nativa de Shopify) en `config/settings_data.json`.
- **Bordes**: escala única de radios (12 / 16 px) en ajustes + tokens `--lt-*` en `latrode-theme.css`.
- **Iconos**: los `assets/icon-*.svg` ahora son Lucide (mismos nombres de archivo). Se mantienen `icon-shopify`, `icon-error`, `icon-inventory` e `icon-checkmark-burst` (marca / animación / color semántico).
- **Responsive**: áreas táctiles de 44px, inputs a 16px en móvil (evita zoom en iOS), anchos de drawer por breakpoint, foco visible y `prefers-reduced-motion`.
- **Header y footer**: la barra sigue el tema oscuro (`sections/header.liquid`), menú principal en modo texto con acordeón en móvil y footer en 4 columnas (mensaje, Tienda, Ayuda, suscripción) en `sections/*-group.json`.
