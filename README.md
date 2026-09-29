# Crow Landing

Landing pública estática construida con Astro 6 y Tailwind CSS 4. No comparte sesión ni consume la API operativa de Crow.

## Entry point

`src/pages/index.astro`: compone las secciones de `src/components/secciones/` (Hero, Pagos, Problema, ComoFunciona, Pagina, Puerta, Barra, Panel, Promotores, Cierre, Empezar, Preguntas, CtaFinal). El layout, las metas y la escala de las réplicas están en `src/layouts/Base.astro`.

## Las pantallas no son capturas

Cada «captura» de la página es HTML y CSS: una réplica de la pantalla real, con las mismas clases y los mismos tokens que la app.

- `components/replicas/cliente/`: la página pública del evento en el **diseño clásico** (`designType` MINIMAL, fondo sólido `#0a0a0a`; sin glassmorphism en ninguna réplica), el checkout, el comprobante, el QR de la entrada y el retiro.
- `components/replicas/admin/`: el panel del evento, el POS, el escáner de la puerta, el espacio del promotor, el cierre de cajas, el reporte de cierre y el recibo de la térmica.
- `components/marcos/`: `Escala` (dibuja una pantalla a tamaño real y la achica al ancho disponible con CSS puro, sin saltos de layout), `Telefono` y `Ventana`.
- `src/data/demo.ts`: el evento de ejemplo («Aurora», de la productora Nocturna). Todo es inventado: nombres, cifras y ventas. `src/data/oferta.ts`: contacto y formatos de dinero.
- Los QR son reales (se generan al compilar con `qrcode`) y las imágenes son arte original en SVG: no hay fotos ni capturas en `public/`.

Cuando cambie una pantalla o una capacidad de `client/` o `admin/` que la landing muestra, hay que actualizar la réplica y el texto de su sección. Lo que la página promete sale de `../docs/`: no prometer tandas con precio en el checkout, POS sin internet ni el comprobante por WhatsApp, que hoy no están conectados.

## Comandos

```bash
bun install
bun run dev
bun run build
bun run preview
```

El deploy de Cloudflare Pages se configura fuera de este paquete. La arquitectura general está en `../docs/ARCHITECTURE.md`.
