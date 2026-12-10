# TURNO — plataforma de reservas y gestión

**v0.2.2 · demostración de desarrollo**

Prototipo navegable con datos ficticios. Permite revisar diseño Pulso y flujos de agenda, reservas, presupuestos y módulos existentes. No es un servicio comercial ni tiene backend, autenticación, envío real de avisos o base de datos compartida. No introduzcas datos personales reales.

## Vista previa

El directorio `preview/` contiene la demo estática que se publica mediante GitHub Pages. La demo parte de Pulso v6.0, conservada en el commit de v0.1.0. v0.2.0 rediseña la agenda; v0.2.1 aplica la composición superior de la referencia aportada por el propietario, conservando el acceso al resto de módulos. v0.2.2 recupera el menú lateral original, sin alterar el nuevo calendario. El SHA-256 de la versión actual y de la referencia histórica figuran en VERSION.json. Se ejecuta en el navegador; los cambios locales no se comparten entre personas.

## Desarrollo

- `preview/`: demostración estática.
- `tests/`: comprobaciones automatizadas de la referencia.
- `docs/`: proceso de trabajo público, sin información privada de infraestructura.
- `.github/workflows/`: validación y publicación de la demo.
- `CHANGELOG.md` y `VERSION.json`: historial y versión.

Ejecutar `npm test` con Node.js 24 LTS (no requiere instalar dependencias). La aplicación real con Next.js, TypeScript y PostgreSQL se incorporará en fases separadas tras validar el diseño y los requisitos. No se configura ningún servidor de producción.

GitHub Pages solo aloja esta demostración estática, no el SaaS comercial. Código de demostración visible públicamente; no subir secretos, datos de clientes, información privada ni copias de bases de datos.
