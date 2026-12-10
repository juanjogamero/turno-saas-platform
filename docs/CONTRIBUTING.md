# Método de trabajo

- Una rama por cambio, cambios pequeños y revisables. Mantener `main` como referencia publicada.
- Revisar la versión anterior y conservar funcionalidades; documentar propuestas y decisiones pendientes.
- Ejecutar pruebas antes de integrar. Usar PR con alcance, riesgos, pruebas realizadas y pendientes. No afirmar que una simulación es una función real.
- Actualizar CHANGELOG y VERSION.json con cada entrega. Versiones 0.x hasta la primera versión comercial. La referencia de cada entrega será el commit inmutable; etiquetas cuando estén disponibles.
- No reescribir historial ni hacer force-push. Para volver atrás, preparar un revert revisado y publicar después de comprobarlo.
- Publicar únicamente la carpeta `preview/`, con datos de prueba y sin servicios comerciales activos. Nunca incluir secretos, datos personales ni detalles privados del servidor.
- Las pruebas de backend y PostgreSQL se realizarán fuera de producción. El servidor final no se modifica durante el desarrollo.
- Entregar al propietario resumen breve en lenguaje no técnico, versión, pruebas y enlace de la aplicación en desarrollo verificado. Si no se ha podido verificar, indicarlo.
