# Historial de cambios

## 0.2.0 — 2026-12-10

- Agenda rediseñada según referencia visual aportada por el propietario: calendario a todo el ancho, cabecera ligera, controles agrupados y bloques de citas pastel con nombre destacado.
- Navegación por fecha desde selector desplegable; día, semana, lista y filtro por profesional conservados. En móvil se mantiene la lista.
- Próximas citas, pendientes e indicadores debajo del calendario; bloqueos rayados y cabecera de cuadrícula fija durante desplazamiento.
- Paleta Pulso y colores semánticos conservados. No se modifica la lógica de citas, datos, ni módulos restantes. Se conserva v0.1.0 en su commit histórico.
- QA local Chromium: 15 combinaciones ancho/modo sin errores JS ni desbordamiento de página; 3 sectores, apertura nueva cita, detalle, filtros, selector de fecha y bloqueo. 139 nombres de funciones conservados (no implica cobertura total). Pendientes pruebas completas de arrastre, persistencia, accesibilidad y producción. No backend real.

## 0.1.0 — 2026-12-10

- Base versionada de TURNO: importación íntegra del prototipo Pulso v6.0.
- Demostración estática en `preview/index.html`, con flujos simulados y datos ficticios.
- Controles automáticos de integridad, sintaxis y elementos fundamentales.
- Flujo de GitHub Actions para validar y publicar la demostración, sin acceso al VPS.
- Documentación de versiones, revisión y reversión.

Pendiente: revisión visual del propietario, aplicación real, autenticación, base de datos, concurrencia, seguridad y pruebas de dispositivos. Esta entrega no constituye un MVP funcional en producción.
