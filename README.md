# TURNO — plataforma de reservas y gestión

**v0.1.0 · demostración de desarrollo**

Prototipo navegable con datos ficticios. Permite revisar diseño Pulso y flujos de agenda, reservas, presupuestos y módulos existentes. No es un servicio comercial ni tiene backend, autenticación, envío real de avisos o base de datos compartida. No introduzcas datos personales reales.

## Vista previa

El directorio `preview/` contiene la demo estática que se publica mediante GitHub Pages. El archivo HTML es la referencia Pulso v6.0 conservada íntegramente (SHA-256 indicado en VERSION.json). Se ejecuta en el navegador; los cambios locales no se comparten entre personas.

## Desarrollo

- `preview/`: demostración estática.
- `tests/`: comprobaciones automatizadas de la referencia.
- `docs/`: proceso de trabajo público, sin información privada de infraestructura.
- `.github/workflows/`: validación y publicación de la demo.
- `CHANGELOG.md` y `VERSION.json`: historial y versión.

Ejecutar `npm test` con Node.js 24 LTS (no requiere instalar dependencias). La aplicación real con Next.js, TypeScript y PostgreSQL se incorporará en fases separadas tras validar el diseño y los requisitos. No se configura ningún servidor de producción.

GitHub Pages solo aloja esta demostración estática, no el SaaS comercial. Código de demostración visible públicamente; no subir secretos, datos de clientes, información privada ni copias de bases de datos.
