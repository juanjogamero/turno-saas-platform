# TURNO — plataforma de reservas y gestión

**v0.4.0 · aplicación en desarrollo con datos de prueba**

Construcción de la interfaz del producto comercial TURNO. La versión publicada ejecuta los flujos locales de agenda, reservas, presupuestos y demás módulos en el navegador; todavía no cuenta con backend, autenticación, envío real de avisos ni base de datos compartida. No introduzcas datos personales reales.

## Vista previa

https://juanjogamero.github.io/turno-saas-platform/

GitHub Pages sirve la aplicación frontend estática desde `preview/`. Los datos de prueba se conservan localmente cuando el navegador lo permite. La selección de sector y el restablecimiento de datos están en Configuración. El panel permite abrir la página de reservas y volver desde ella. El SHA-256 de la versión y la referencia histórica figuran en `VERSION.json`.

## Desarrollo

- `preview/`: interfaz de producto en desarrollo con datos de prueba.
- `tests/`: comprobaciones automatizadas de integridad, sintaxis y estructura.
- `docs/`: método de trabajo y decisiones públicas de diseño.
- `.github/workflows/`: validación y publicación del frontend.
- `CHANGELOG.md` y `VERSION.json`: historial y versión.

Ejecutar `npm test` con Node.js 24 LTS (sin dependencias). Next.js, TypeScript y PostgreSQL se integrarán en fases separadas; GitHub Pages no ejecuta el backend. El VPS de producción no se modifica durante el desarrollo. No publicar secretos, datos de clientes, información privada ni copias de bases de datos.
