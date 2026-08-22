# Screenshots needed

This is the full checklist of screenshots referenced as placeholders across the documentation (`<Screenshot alt="..." />` in the `.mdx` files). Each placeholder renders as a dashed box with the description below until a real image is provided.

**How to add a screenshot:** drop the image file into `public/screenshots/` using the suggested filename, then add `src="/screenshots/<filename>"` to the matching `<Screenshot>` tag in the source file. No exact pixel size is required — images render at their natural aspect ratio, scaled to fit the column. Guidelines:

- **Docentes/admin (dashboard) screens:** ~1600–2000px wide, PNG.
- **Estudiantes/Familiares (mobile app) screens:** native phone screenshot resolution, PNG.
- Keep each file under ~500KB (compress first, e.g. with Squoosh or TinyPNG).
- Crop out any real student/family names, emails, or other personal data before saving.

**Sections marked ⚠️ DRAFT** (PragmaTeach Live) describe functionality that hasn't been verified against the real app yet — hold off on screenshots there until the flow is confirmed.

**Total: 84 screenshots.**

# Introducción

## Inicia sesión y restablece tu contraseña

_Source: `src/content/docs/introduccion/iniciar-sesion.mdx`_

- [ ] `public/screenshots/introduccion-iniciar-sesion-01.png` — Pantalla de inicio de sesión de PragmaTeach con los campos de correo y contraseña
- [ ] `public/screenshots/introduccion-iniciar-sesion-02.png` — Pantalla de inicio de sesión de PragmaTeach
- [ ] `public/screenshots/introduccion-iniciar-sesion-03.png` — Enlace '¿Olvidaste tu contraseña?' debajo del formulario de inicio de sesión, resaltado
- [ ] `public/screenshots/introduccion-iniciar-sesion-04.png` — Formulario para ingresar el correo electrónico y solicitar el restablecimiento de contraseña
- [ ] `public/screenshots/introduccion-iniciar-sesion-05.png` — Correo electrónico recibido con el botón 'Restablecer contraseña'
- [ ] `public/screenshots/introduccion-iniciar-sesion-06.png` — Formulario para crear una nueva contraseña con confirmación

# Diseño Pedagógico

## Aprendizaje adaptativo

_Source: `src/content/docs/diseno-pedagogico/aprendizaje-adaptativo.mdx`_

- [ ] `public/screenshots/diseno-pedagogico-aprendizaje-adaptativo-01.png` — Vista de un tema o habilidad mostrando la estimación de dominio de un estudiante

## Repetición espaciada y dominio

_Source: `src/content/docs/diseno-pedagogico/repeticion-espaciada-y-dominio.mdx`_

- [ ] `public/screenshots/diseno-pedagogico-repeticion-espaciada-y-dominio-01.png` — Tarjeta de un término mostrando que está a punto de vencer su repaso

# Aplicación para Docentes y Administradores

## Primeros pasos

_Source: `src/content/docs/docentes/primeros-pasos.mdx`_

- [ ] `public/screenshots/docentes-primeros-pasos-01.png` — Panel principal del docente recién iniciada la sesión, con el menú lateral y la lista de cursos vacía
- [ ] `public/screenshots/docentes-primeros-pasos-02.png` — Botón 'Vista de estudiante' en la barra superior del editor de curso, junto al botón de publicar
- [ ] `public/screenshots/docentes-primeros-pasos-03.png` — Vista previa de un curso desde la perspectiva de un estudiante, mostrando una lección

## Crea tu primer curso

_Source: `src/content/docs/docentes/crea-tu-primer-curso.mdx`_

- [ ] `public/screenshots/docentes-crea-tu-primer-curso-01.png` — Menú lateral con la opción 'Cursos' resaltada, y el panel de cursos a la derecha
- [ ] `public/screenshots/docentes-crea-tu-primer-curso-02.png` — Panel de cursos con el botón '+ Nuevo curso' resaltado
- [ ] `public/screenshots/docentes-crea-tu-primer-curso-03.png` — Formulario de creación de curso con campos para nombre, descripción e imagen de portada
- [ ] `public/screenshots/docentes-crea-tu-primer-curso-04.png` — Selector de idioma del contenido del curso durante la creación
- [ ] `public/screenshots/docentes-crea-tu-primer-curso-05.png` — Paso 'Materiales del Curso' durante la creación del curso, con la opción de subir documentos de referencia
- [ ] `public/screenshots/docentes-crea-tu-primer-curso-06.png` — Vista del curso recién creado mostrando su primer módulo y lección
- [ ] `public/screenshots/docentes-crea-tu-primer-curso-07.png` — Botón 'Vista de estudiante' en la barra superior del editor de curso
- [ ] `public/screenshots/docentes-crea-tu-primer-curso-08.png` — Botón 'Publicar' en la barra superior del editor de curso, junto a un indicador de estado 'Borrador'

## Cómo sacar el mejor provecho de PragmaTeach

_Source: `src/content/docs/docentes/mejores-practicas.mdx`_

- [ ] `public/screenshots/docentes-mejores-practicas-01.png` — Curso con varios módulos y lecciones organizados en unidades temáticas, mostrando los nombres en el índice lateral

## Las páginas

_Source: `src/content/docs/docentes/las-paginas.mdx`_

- [ ] `public/screenshots/docentes-las-paginas-01.png` — Espacio de páginas mostrando varias páginas en un árbol de carpetas, con íconos según su tipo
- [ ] `public/screenshots/docentes-las-paginas-02.png` — Botón '+ Nueva página' en el espacio de páginas
- [ ] `public/screenshots/docentes-las-paginas-03.png` — Editor de una página con distintos bloques de contenido: texto, imagen y tabla
- [ ] `public/screenshots/docentes-las-paginas-04.png` — Barra superior del editor de páginas mostrando el botón de compartir y con quién está compartida la página

## Gestión de usuarios

_Source: `src/content/docs/docentes/gestion-usuarios.mdx`_

- [ ] `public/screenshots/docentes-gestion-usuarios-01.png` — Panel de gestión de usuarios con pestañas para Estudiantes, Familiares y Grupos
- [ ] `public/screenshots/docentes-gestion-usuarios-02.png` — Pestaña 'Estudiantes' dentro del panel de gestión de usuarios
- [ ] `public/screenshots/docentes-gestion-usuarios-03.png` — Listado de estudiantes con el botón '+ Agregar estudiante' resaltado
- [ ] `public/screenshots/docentes-gestion-usuarios-04.png` — Formulario para agregar un nuevo estudiante con campos de nombre, apellido y correo
- [ ] `public/screenshots/docentes-gestion-usuarios-05.png` — Selector de grupo al agregar un nuevo estudiante
- [ ] `public/screenshots/docentes-gestion-usuarios-06.png` — Formulario para vincular un familiar con uno o más estudiantes
- [ ] `public/screenshots/docentes-gestion-usuarios-07.png` — Pestaña 'Grupos' dentro del panel de gestión de usuarios
- [ ] `public/screenshots/docentes-gestion-usuarios-08.png` — Formulario de creación de un nuevo grupo con campo de nombre
- [ ] `public/screenshots/docentes-gestion-usuarios-09.png` — Selector múltiple de estudiantes para agregar al grupo recién creado
- [ ] `public/screenshots/docentes-gestion-usuarios-10.png` — Selector de cursos a asignar a un grupo
- [ ] `public/screenshots/docentes-gestion-usuarios-11.png` — Menú de acciones sobre un estudiante en el listado, con la opción 'Restablecer contraseña'

## Gestión de comunicación

_Source: `src/content/docs/docentes/gestion-comunicacion.mdx`_

- [ ] `public/screenshots/docentes-gestion-comunicacion-01.png` — Editor de un nuevo comunicado con selector de destinatarios (grupo, curso o institución)
- [ ] `public/screenshots/docentes-gestion-comunicacion-02.png` — Vista de un comunicado enviado, mostrando cuántos destinatarios lo han leído
- [ ] `public/screenshots/docentes-gestion-comunicacion-03.png` — Listado histórico de comunicados enviados, ordenados por fecha

## Las métricas

_Source: `src/content/docs/docentes/metricas.mdx`_

- [ ] `public/screenshots/docentes-metricas-01.png` — Panel de métricas general con gráficos de progreso por grupo
- [ ] `public/screenshots/docentes-metricas-02.png` — Vista de métricas de un estudiante individual, con su nivel de dominio por tema o habilidad
- [ ] `public/screenshots/docentes-metricas-03.png` — Botón 'Exportar' en la esquina superior derecha del panel de métricas

## Cómo utilizar Eli (IA)

_Source: `src/content/docs/docentes/eli.mdx`_

- [ ] `public/screenshots/docentes-eli-01.png` — Panel de chat de Eli abierto al costado del editor de curso
- [ ] `public/screenshots/docentes-eli-02.png` — Conversación de ejemplo con Eli pidiendo un borrador de lección sobre un tema específico
- [ ] `public/screenshots/docentes-eli-03.png` — Tarjeta de aprobación de Eli mostrando el contenido propuesto con botones Aceptar y Rechazar
- [ ] `public/screenshots/docentes-eli-04.png` — Tarjeta de tarea en progreso de Eli mostrando una barra de avance

# Aplicación para Estudiantes y Familiares

## Primeros pasos

_Source: `src/content/docs/estudiantes/primeros-pasos.mdx`_

- [ ] `public/screenshots/estudiantes-primeros-pasos-01.png` — Pantalla principal de un estudiante mostrando sus cursos y las tarjetas de práctica
- [ ] `public/screenshots/estudiantes-primeros-pasos-02.png` — Pantalla principal de un familiar mostrando el progreso de un estudiante vinculado

## Conceptos y vocabulario

_Source: `src/content/docs/estudiantes/conceptos-vocabulario.mdx`_

- [ ] `public/screenshots/estudiantes-conceptos-vocabulario-01.png` — Pantalla principal de la app de estudiantes mostrando cuántos términos se están por olvidar
- [ ] `public/screenshots/estudiantes-conceptos-vocabulario-02.png` — Estudiante preguntando qué significa un término dentro de una lección, con la opción de guardarlo para repasar
- [ ] `public/screenshots/estudiantes-conceptos-vocabulario-03.png` — Tarjeta en la pantalla principal mostrando cuántos términos se están por olvidar
- [ ] `public/screenshots/estudiantes-conceptos-vocabulario-04.png` — Ejercicio de práctica sobre un término, con opciones de respuesta
- [ ] `public/screenshots/estudiantes-conceptos-vocabulario-05.png` — Pantalla de retroalimentación mostrando si la respuesta fue correcta, con una explicación
- [ ] `public/screenshots/estudiantes-conceptos-vocabulario-06.png` — Barra de progreso en la parte superior de la sesión de práctica
- [ ] `public/screenshots/estudiantes-conceptos-vocabulario-07.png` — Pantalla de resumen al terminar una sesión de repaso, con estadísticas de la sesión
- [ ] `public/screenshots/estudiantes-conceptos-vocabulario-08.png` — Botón 'Práctica libre' junto al de tu repaso del día

## Práctica de habilidades

_Source: `src/content/docs/estudiantes/repaso-de-habilidades.mdx`_

- [ ] `public/screenshots/estudiantes-repaso-de-habilidades-01.png` — Pantalla principal de un estudiante mostrando la tarjeta de práctica de habilidades de un curso, junto a la de términos y conceptos
- [ ] `public/screenshots/estudiantes-repaso-de-habilidades-02.png` — Sesión de práctica de habilidades mostrando un ejercicio de una lección

## Tu progreso

_Source: `src/content/docs/estudiantes/tu-progreso.mdx`_

- [ ] `public/screenshots/estudiantes-tu-progreso-01.png` — Vista de un curso mostrando el porcentaje de lecciones completadas

## El progreso de tus hijos e hijas

_Source: `src/content/docs/estudiantes/progreso-de-tus-hijos.mdx`_

- [ ] `public/screenshots/estudiantes-progreso-de-tus-hijos-01.png` — Panel de familiar mostrando el progreso de un estudiante vinculado en sus cursos
- [ ] `public/screenshots/estudiantes-progreso-de-tus-hijos-02.png` — Selector para cambiar entre distintos estudiantes vinculados a la cuenta familiar

## Comunicados

_Source: `src/content/docs/estudiantes/comunicados.mdx`_

- [ ] `public/screenshots/estudiantes-comunicados-01.png` — Listado de comunicados recibidos por un familiar, con los no leídos destacados
- [ ] `public/screenshots/estudiantes-comunicados-02.png` — Vista de un comunicado abierto mostrando el mensaje completo
- [ ] `public/screenshots/estudiantes-comunicados-03.png` — Configuración de notificaciones por correo para comunicados nuevos

# PragmaTeach Studio

## ¿Qué es PragmaTeach Studio?

_Source: `src/content/docs/studio/que-es-studio.mdx`_

- [ ] `public/screenshots/studio-que-es-studio-01.png` — Galería de PragmaTeach Studio mostrando recursos de distintos tipos, con pestañas para filtrar por tipo

## Tipos de recursos

_Source: `src/content/docs/studio/tipos-de-recursos.mdx`_

- [ ] `public/screenshots/studio-tipos-de-recursos-01.png` — Menú lateral de Studio mostrando las pestañas de cada tipo de recurso

## Crea una presentación

_Source: `src/content/docs/studio/crea-una-presentacion.mdx`_

- [ ] `public/screenshots/studio-crea-una-presentacion-01.png` — Pestaña 'Presentaciones' en Studio con el botón 'Nueva presentación' resaltado
- [ ] `public/screenshots/studio-crea-una-presentacion-02.png` — Selector de curso y módulo de origen para una nueva presentación
- [ ] `public/screenshots/studio-crea-una-presentacion-03.png` — Formulario con opciones de estilo, cantidad de diapositivas, densidad de texto y nivel de animación
- [ ] `public/screenshots/studio-crea-una-presentacion-04.png` — Presentación generada mostrando varias diapositivas en el panel lateral

## Crea otros recursos con Eli

_Source: `src/content/docs/studio/crea-otros-recursos.mdx`_

- [ ] `public/screenshots/studio-crea-otros-recursos-01.png` — Menú de Studio mostrando las pestañas de cada tipo de recurso
- [ ] `public/screenshots/studio-crea-otros-recursos-02.png` — Panel de Eli abierto dentro de Studio con una pregunta inicial orientada al tipo de recurso elegido
- [ ] `public/screenshots/studio-crea-otros-recursos-03.png` — Recurso generado por Eli mostrado en la vista previa dentro de Studio

## Edita tu recurso

_Source: `src/content/docs/studio/edita-con-el-asistente.mdx`_

- [ ] `public/screenshots/studio-edita-con-el-asistente-01.png` — Conversación con Eli pidiendo un ajuste a un recurso existente en Studio
- [ ] `public/screenshots/studio-edita-con-el-asistente-02.png` — Vista previa de un recurso actualizada inmediatamente después de un pedido de ajuste

## Inserta el recurso en tu curso

_Source: `src/content/docs/studio/inserta-el-recurso.mdx`_

- [ ] `public/screenshots/studio-inserta-el-recurso-01.png` — Recurso de Studio insertado dentro de una lección, en modo de vista previa

# PragmaTeach Live ⚠️ DRAFT

## Programar una clase en vivo

_Source: `src/content/docs/live/programar-una-clase.mdx`_

- [ ] `public/screenshots/live-programar-una-clase-01.png` — Vista de un curso con la opción de agregar una clase en vivo
- [ ] `public/screenshots/live-programar-una-clase-02.png` — Formulario para programar una nueva clase en vivo
- [ ] `public/screenshots/live-programar-una-clase-03.png` — Selector de fecha, hora y duración para una clase en vivo
- [ ] `public/screenshots/live-programar-una-clase-04.png` — Selector de grupo o curso a invitar a la clase en vivo

## Cómo se unen tus estudiantes y familiares

_Source: `src/content/docs/live/como-se-unen.mdx`_

- [ ] `public/screenshots/live-como-se-unen-01.png` — Curso mostrando una clase en vivo próxima a comenzar, con botón para unirse
- [ ] `public/screenshots/live-como-se-unen-02.png` — Botón 'Unirse a la clase' habilitado en la app de estudiantes

## Durante la clase

_Source: `src/content/docs/live/durante-la-clase.mdx`_

- [ ] `public/screenshots/live-durante-la-clase-01.png` — Interfaz de una clase en vivo en curso, con controles del docente
- [ ] `public/screenshots/live-durante-la-clase-02.png` — Barra de controles del docente durante una clase en vivo

## Grabaciones de clases pasadas

_Source: `src/content/docs/live/grabaciones.mdx`_

- [ ] `public/screenshots/live-grabaciones-01.png` — Curso mostrando el listado de clases en vivo pasadas con enlace a su grabación
