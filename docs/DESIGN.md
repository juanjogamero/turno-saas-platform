# Sistema de diseño · v0.4.0

Estado: propuesta visual pendiente de revisión; paleta Pulso aprobada, logotipo provisional y menú lateral fijo en escritorio.

## Referencias

Dos capturas proporcionadas por el propietario (Niond y PinHome), utilizadas para composición, navegación, jerarquía, métricas y listados. No se copian logotipos, textos, ilustraciones ni recursos ajenos. Se mantiene la investigación anterior de Fresha, Booksy y Linear recogida en la versión v0.3.0 del historial Git.

## Sistema editorial

- Paleta Pulso: acento #2447C6, tinta #17233B, fondo #F3F5F9, blanco #FFFFFF, borde #D8DFE9, texto secundario #536078, selección #E9EEFF. Estados semánticos conservados. Variante de navegación clara propuesta (anteriormente azul oscuro), selección azul.
- Contenedor de panel máximo 1280 px; retícula de 12 columnas, composición de resumen 8/4, columnas adaptativas. Espaciado de 8 px y variaciones justificadas para controles; márgenes de escritorio 40–80 px según ancho, agenda 32–48, tablet 24, móvil 16–24. Sidebar 224 px, intermedio 208, compacto 64. Navegación inferior móvil.
- Fuente de sistema, títulos de página 36/39 y móvil 30 px, sección 22, cuerpo 14; etiquetas selectivas monoespaciadas 12 px. Números tabulares. Párrafos máximo 65ch. Controles principales 44 px.
- Superficies blancas, bordes de 1 px, radios 8 px, sombras solo overlays; color azul reservado a selección y acción. Gráficos con datos de las citas y distinción entre valor reservado y completado; no son cobros.
- Agenda conserva siete días, 104 px/h, eje 64 px, mínimos de columna 128 px, filtros y búsqueda, lista móvil. Se preservan los módulos y acciones previos.
- Transiciones discretas de 300–350 ms con curva cúbica (0.16,1,0.3,1), entrada corta del resumen, encabezado con efecto de desplazamiento real y respeto a prefers-reduced-motion. No rebotes, brillo radial ni animaciones que retrasen tareas.

Se adaptan los tamaños de títulos, grandes separaciones verticales y márgenes propuestos por el propietario a la densidad operativa de un software de gestión: se evita trasladar literalmente las proporciones de una landing page al calendario y a tablas. No se incorporan promociones ni componentes decorativos. La aplicación publicada sigue siendo frontend de desarrollo con datos locales de prueba, no backend real. Pendientes revisión visual, zoom y lectores de pantalla, arrastre y flujos completos.

## v0.4.1 — espacios de trabajo por tarea (propuesta)

Se abandona el patrón de mosaicos repetidos. Superficie continua blanca, lateral neutro #F3F5F9, selección Pulso #E9EEFF con texto y línea #2447C6; cabecera operativa 52 px, títulos de página 29 px (26 móvil), controles principales 44 px, radios 6 px, líneas finas. Se conserva paleta aprobada, navegación izquierda y límite 1280 px. Variante de superficies y tamaños pendiente de revisión.

- Resumen: indicadores sin tarjetas, agenda del día primero, actividad semanal secundaria, rail separado por línea.
- Clientes/servicios/presupuestos/pendientes/trabajos: directorios y listas sin contenedor de tarjeta. CSV en menú del directorio; contador de clientes reactivo.
- Configuración: navegación secundaria vertical por horario, organización, funciones, tipo de negocio, suscripción y pruebas. Equipo, comunicaciones y fidelización: pestañas funcionales horizontales; los nodos de formulario se conservan al alternar pestañas en el mismo render. No se modifican las reglas de negocio ni se añade backend.
- Estadísticas: gráfica y desglose, puesta en marcha: lista vertical de comprobación, reservas: formulario principal y enlace auxiliar. Página pública: directorio de servicios, cabecera compacta sin hero ornamental.
- Agenda: superficie de trabajo continua, cuadrícula sin marco redondeado, controles compactos; no se modifica escala temporal, asignación ni disponibilidad. En móvil se mantienen la lista y menú inferior.

QA: 485 comprobaciones de render y 7 interacciones locales. Pendientes revisión del propietario, zoom/lectores, guardado integral, persistencia y arrastre real. No se declara accesibilidad certificada. No VPS.

## v0.5.0 — capa corporativa (propuesta)

Lateral de tinta #17233B (el acento sobre oscuro usa el tono derivado #9DB1F5), hoja de trabajo blanca con esquina de 18 px, tipografía Geist (variable, autoalojada en preview/fonts, licencia OFL), números tabulares, estados con punto y texto, cabeceras de tabla en mayúsculas pequeñas sin fondo, hoy en agenda con línea de acento. Sin degradados ni sombras salvo diálogos. Alternativa pendiente de decisión: lateral claro (v0.4.1) con el resto de la capa.
