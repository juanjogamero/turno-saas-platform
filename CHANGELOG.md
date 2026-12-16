# Historial de cambios

## 0.6.0 — 2026-12-16

- Resumen rediseñado como panel de jornada: línea de síntesis en lugar de tres indicadores, tablero de ocupación por profesional (tramos reales de las citas, pulsables), lista de citas con la siguiente destacada, y columna con Siguiente cita, Bandeja de trabajo y Reservas online. Mismos datos y acciones; la actividad semanal pasa a lo último.
- Agenda: una sola barra de herramientas, cabecera de día con día de la semana y número (hoy en círculo de acento), citas confirmadas en azul Pulso, pendientes en ámbar y completadas en neutro, sin barras laterales.
- Móvil: la siguiente cita encabeza el resumen. Sin cambios en reglas de negocio ni backend. Pruebas: 11 de 11, más seis interacciones locales (detalle desde tablero, lista y tarjeta, pendientes, vista día, cita de agenda) sin errores JS.

## 0.5.0 — 2026-12-16

- Capa visual corporativa (solo presentación; sin cambios de datos, reglas ni funciones): tipografía propia Geist autoalojada (OFL, sin servicios externos), lateral de tinta Pulso con marca completa e indicador de sección activa, hoja de trabajo clara con esquina redondeada, estados como punto + texto en lugar de etiquetas de color, tablas sin cabecera gris y con acciones discretas, columna de hoy en la agenda marcada con línea de acento, controles y superposiciones afinados.
- Corrección: el buscador de la agenda ocupaba 250 px de alto en móvil.
- Pendiente de validación del propietario: dirección visual (lateral oscuro frente a claro), accesibilidad con lectores y zoom. Sin backend ni VPS.

## 0.4.1 — 2026-12-10

- Rediseño de secciones orientado a tareas: un espacio de trabajo blanco, menú lateral Pulso neutro, encabezado compacto y separadores finos; sin mosaicos de tarjetas repetidas.
- Resumen con métricas en una línea, citas del día como contenido principal y actividad semanal secundaria. Clientes, servicios, presupuestos, pendientes y trabajos con superficies de listado; importación/exportación de clientes agrupada en la barra y contador de búsqueda actualizado.
- Configuración con navegación interna; equipo y recursos, comunicaciones y fidelización con pestañas funcionales que mantienen los formularios existentes. La redacción de una comunicación se conserva al cambiar de pestaña dentro del mismo renderizado. Estadísticas, puesta en marcha y página pública con composiciones específicas. Agenda conserva vistas, escala temporal y acciones.
- QA Chromium local: 485 renderizados de pantallas y apartados, 5 anchuras, 3 sectores, sin desbordamiento de página ni errores JS. Siete comprobaciones de interacción: detalle desde resumen, búsqueda/contador y CSV, configuración, borrador entre pestañas, alta de recursos, apertura/cierre de nueva cita, inicio de reserva. No implica pruebas exhaustivas de guardado, persistencia, arrastre, accesibilidad o producción. Sin backend ni VPS.

## 0.4.0 — 2026-12-10

- Nuevo lenguaje editorial corporativo basado en las dos referencias aportadas por el propietario (Niond y PinHome). Menú lateral claro con selección Pulso, fondo neutro, cabecera discreta, jerarquía tipográfica y espaciado comunes. Se conserva el acceso a todos los módulos.
- Resumen asimétrico 8/4 columnas: métricas del día, gráfico de actividad semanal derivado de las citas, tabla de agenda, pendientes, equipo y reservas online. Sin cifras inventadas ni tarjetas promocionales ajenas a TURNO.
- Agenda, tablas, formularios, presupuestos, estadísticas, ajustes, diálogos y reserva pública integrados en el mismo sistema visual. Datos y reglas existentes conservados. No se modifica la escala temporal del calendario. La agenda sigue siendo la pantalla inicial.
- Contenedor máximo de 1280 px en el panel; márgenes y escala de 8 px adaptados a la densidad de una aplicación de gestión. Títulos operativos de 36 px en lugar de títulos de landing page; etiquetas monoespaciadas selectivas; líneas finas, radios 8 px, sin sombras ornamentales. Movimiento sutil y respeto a movimiento reducido.
- QA Chromium local: 260 combinaciones de pantalla, ancho y sector sin errores JS ni desbordamiento de página; búsqueda/filtros, nueva cita, bloqueo, ajustes de prueba, reserva y regreso, gráfico, pendientes, detalle desde resumen, equipo y vista cliente comprobados. 150 nombres de funciones previas conservados. Pendientes arrastre físico, persistencia multiusuario, accesibilidad completa y backend. No VPS.

## 0.3.0 — 2026-12-10

- Aplicación en desarrollo con datos de prueba, sin barra superior de demostración. Restablecimiento en Configuración, selector de sector existente y retorno al panel desde la página de reservas. Etiquetas honestas donde la función sigue siendo local o simulada.
- Rediseño global con identidad Pulso: navegación lateral conservada, superficies blancas, menos contenedores, jerarquía tipográfica y espaciado consistentes, formularios, tablas, estados, estadísticas, diálogos y reserva pública más limpios. Inspiración en patrones de Fresha, Booksy y Linear, sin copiar marca ni activos.
- Agenda con título y acciones explícitas, navegación de fecha, búsqueda y filtros de profesional/estado, vistas día/semana/lista, escala 104 px/h, actividades secundarias desplegables. Todos los módulos y reglas previas conservados; 150 nombres de funciones conservados.
- QA Chromium: 260 combinaciones pantalla/ancho/sector, sin errores JS ni overflow de página; búsqueda y estado, nueva cita guardada, bloqueo abierto, configuración de pruebas, reserva pública confirmada y regreso al panel. Pendientes pruebas completas de arrastre, persistencia multiusuario, accesibilidad y backend. No VPS.

## 0.2.2 — 2026-12-10

- Recuperado el menú lateral original a petición del propietario; agenda de referencia integrada en el espacio de trabajo común. Sin navegación superior duplicada. En móvil se conserva la navegación inferior original.
- Se mantienen calendario, escala temporal, colores, buscador, pestañas, filtros y formulario flotante. Ajuste de anchura y espaciado; desplazamiento interno del calendario cuando es necesario. Sin cambios en lógica de negocio ni otras pantallas.
- QA Chromium local: 15 combinaciones ancho/modo con páginas nuevas, navegación por todos los módulos de los tres sectores, búsqueda/filtro y apertura/cierre de nueva cita, sin errores JavaScript ni desbordamiento de página. Pendientes pruebas completas de arrastre y persistencia y accesibilidad.

## 0.2.1 — 2026-12-10

- Agenda con composición fiel a la referencia visual: logotipo y navegación superior, mes con flechas, equipo, acciones, pestañas, buscador y cuadrícula semanal protagonista. Identidad Pulso y tipografía del proyecto.
- Navegación superior solo en Agenda; acceso a todos los módulos mediante menú. Otras pantallas conservadas. Semana inicial, siete días, escalado temporal 144 px/h, citas con carriles solo si se solapan y color según estado.
- Buscador y filtros de estado operativos en cuadrícula y lista; no alteran registros ni disponibilidad. Nueva cita en ventana flotante, todos los campos conservados y opciones secundarias desplegables. Vista móvil en lista.
- QA Chromium local: 15 combinaciones ancho/modo sin desbordamiento de página ni errores JS, tres sectores, búsqueda y filtros, diálogos, creación con notas, navegación y cálculo de arrastre con evento sintético. Se conservan las 139 funciones previas. Pendiente arrastre físico, persistencia completa, accesibilidad y producción. No backend real.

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
