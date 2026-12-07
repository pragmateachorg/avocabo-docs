# Screenshots needed

This is the full checklist of screenshots referenced as placeholders across the documentation (`<Screenshot alt="..." />` in the `.mdx` files). Each placeholder renders as a dashed box with the description below until a real image is provided.

**How to add a screenshot:** drop the image file into `public/screenshots/` using the suggested filename, then add `src="/screenshots/<filename>"` to the matching `<Screenshot>` tag in the source file. No exact pixel size is required — images render at their natural aspect ratio, scaled to fit the column. Guidelines:

- **Docentes/admin (dashboard) screens:** ~1600–2000px wide, PNG.
- **Estudiantes/Familiares (mobile app) screens:** native phone screenshot resolution, PNG.
- Keep each file under ~500KB (compress first, e.g. with Squoosh or TinyPNG).
- Crop out any real student/family names, emails, or other personal data before saving.

**Sections marked ⚠️ DRAFT** (PragmaTeach Live) describe functionality that hasn't been verified against the real app yet — hold off on screenshots there until the flow is confirmed.

**Pending: 42 screenshots.** The teacher/admin dashboard pages are done; what is left is the students app, Studio, Live and the pedagogy pages.

## `src/content/docs/diseno-pedagogico/aprendizaje-adaptativo.mdx`

- [ ] `public/screenshots/diseno-pedagogico-aprendizaje-adaptativo-01.png` — Vista de un tema o habilidad mostrando la estimación de dominio de un estudiante

## `src/content/docs/diseno-pedagogico/lecciones-de-practica-y-calificadas.mdx`

- [ ] `public/screenshots/diseno-pedagogico-lecciones-de-practica-y-calificadas-01.png` — Ajustes del curso mostrando el campo 'Frecuencia de Pruebas Calificadas' y una lección marcada con la etiqueta 'Prueba'

## `src/content/docs/diseno-pedagogico/repeticion-espaciada-y-dominio.mdx`

- [ ] `public/screenshots/diseno-pedagogico-repeticion-espaciada-y-dominio-01.png` — Tarjeta de un término mostrando que está a punto de vencer su repaso

## `src/content/docs/estudiantes/comunicados.mdx`

- [ ] `public/screenshots/estudiantes-comunicados-01.png` — Listado de comunicados recibidos por un familiar, con los no leídos destacados
- [ ] `public/screenshots/estudiantes-comunicados-02.png` — Vista de un comunicado abierto mostrando el mensaje completo
- [ ] `public/screenshots/estudiantes-comunicados-03.png` — Configuración de notificaciones por correo para comunicados nuevos

## `src/content/docs/estudiantes/conceptos-vocabulario.mdx`

- [ ] `public/screenshots/estudiantes-conceptos-vocabulario-01.png` — Pantalla principal de la app de estudiantes mostrando cuántos términos se están por olvidar
- [ ] `public/screenshots/estudiantes-conceptos-vocabulario-02.png` — Estudiante preguntando qué significa un término dentro de una lección, con la opción de guardarlo para repasar
- [ ] `public/screenshots/estudiantes-conceptos-vocabulario-03.png` — Tarjeta en la pantalla principal mostrando cuántos términos se están por olvidar
- [ ] `public/screenshots/estudiantes-conceptos-vocabulario-04.png` — Ejercicio de práctica sobre un término, con opciones de respuesta
- [ ] `public/screenshots/estudiantes-conceptos-vocabulario-05.png` — Pantalla de retroalimentación mostrando si la respuesta fue correcta, con una explicación
- [ ] `public/screenshots/estudiantes-conceptos-vocabulario-06.png` — Barra de progreso en la parte superior de la sesión de práctica
- [ ] `public/screenshots/estudiantes-conceptos-vocabulario-07.png` — Pantalla de resumen al terminar una sesión de repaso, con estadísticas de la sesión
- [ ] `public/screenshots/estudiantes-conceptos-vocabulario-08.png` — Botón 'Práctica libre' junto al de tu repaso del día

## `src/content/docs/estudiantes/primeros-pasos.mdx`

- [ ] `public/screenshots/estudiantes-primeros-pasos-01.png` — Pantalla principal de un estudiante mostrando sus cursos y las tarjetas de práctica
- [ ] `public/screenshots/estudiantes-primeros-pasos-02.png` — Pantalla principal de un familiar mostrando el progreso de un estudiante vinculado

## `src/content/docs/estudiantes/progreso-de-tus-hijos.mdx`

- [ ] `public/screenshots/estudiantes-progreso-de-tus-hijos-01.png` — Panel de familiar mostrando el progreso de un estudiante vinculado en sus cursos
- [ ] `public/screenshots/estudiantes-progreso-de-tus-hijos-02.png` — Selector para cambiar entre distintos estudiantes vinculados a la cuenta familiar

## `src/content/docs/estudiantes/repaso-de-habilidades.mdx`

- [ ] `public/screenshots/estudiantes-repaso-de-habilidades-01.png` — Pantalla principal de un estudiante mostrando la tarjeta de práctica de habilidades de un curso, junto a la de términos y conceptos
- [ ] `public/screenshots/estudiantes-repaso-de-habilidades-02.png` — Sesión de práctica de habilidades mostrando un ejercicio de una lección

## `src/content/docs/estudiantes/tu-progreso.mdx`

- [ ] `public/screenshots/estudiantes-tu-progreso-01.png` — Vista de un curso mostrando el porcentaje de lecciones completadas

## `src/content/docs/live/como-se-unen.mdx`

- [ ] `public/screenshots/live-como-se-unen-01.png` — Curso mostrando una clase en vivo próxima a comenzar, con botón para unirse
- [ ] `public/screenshots/live-como-se-unen-02.png` — Botón 'Unirse a la clase' habilitado en la app de estudiantes

## `src/content/docs/live/durante-la-clase.mdx`

- [ ] `public/screenshots/live-durante-la-clase-01.png` — Interfaz de una clase en vivo en curso, con controles del docente
- [ ] `public/screenshots/live-durante-la-clase-02.png` — Barra de controles del docente durante una clase en vivo

## `src/content/docs/live/grabaciones.mdx`

- [ ] `public/screenshots/live-grabaciones-01.png` — Curso mostrando el listado de clases en vivo pasadas con enlace a su grabación

## `src/content/docs/live/programar-una-clase.mdx`

- [ ] `public/screenshots/live-programar-una-clase-01.png` — Vista de un curso con la opción de agregar una clase en vivo
- [ ] `public/screenshots/live-programar-una-clase-02.png` — Formulario para programar una nueva clase en vivo
- [ ] `public/screenshots/live-programar-una-clase-03.png` — Selector de fecha, hora y duración para una clase en vivo
- [ ] `public/screenshots/live-programar-una-clase-04.png` — Selector de grupo o curso a invitar a la clase en vivo

## `src/content/docs/studio/crea-otros-recursos.mdx`

- [ ] `public/screenshots/studio-crea-otros-recursos-01.png` — Menú de Studio mostrando las pestañas de cada tipo de recurso
- [ ] `public/screenshots/studio-crea-otros-recursos-02.png` — Panel de Eli abierto dentro de Studio con una pregunta inicial orientada al tipo de recurso elegido
- [ ] `public/screenshots/studio-crea-otros-recursos-03.png` — Recurso generado por Eli mostrado en la vista previa dentro de Studio

## `src/content/docs/studio/crea-una-presentacion.mdx`

- [ ] `public/screenshots/studio-crea-una-presentacion-01.png` — Pestaña 'Presentaciones' en Studio con el botón 'Nueva presentación' resaltado
- [ ] `public/screenshots/studio-crea-una-presentacion-02.png` — Selector de curso y módulo de origen para una nueva presentación
- [ ] `public/screenshots/studio-crea-una-presentacion-03.png` — Formulario con opciones de estilo, cantidad de diapositivas, densidad de texto y nivel de animación
- [ ] `public/screenshots/studio-crea-una-presentacion-04.png` — Presentación generada mostrando varias diapositivas en el panel lateral

## `src/content/docs/studio/edita-con-el-asistente.mdx`

- [ ] `public/screenshots/studio-edita-con-el-asistente-01.png` — Conversación con Eli pidiendo un ajuste a un recurso existente en Studio
- [ ] `public/screenshots/studio-edita-con-el-asistente-02.png` — Vista previa de un recurso actualizada inmediatamente después de un pedido de ajuste

## `src/content/docs/studio/inserta-el-recurso.mdx`

- [ ] `public/screenshots/studio-inserta-el-recurso-01.png` — Recurso de Studio insertado dentro de una lección, en modo de vista previa

## `src/content/docs/studio/que-es-studio.mdx`

- [ ] `public/screenshots/studio-que-es-studio-01.png` — Galería de PragmaTeach Studio mostrando recursos de distintos tipos, con pestañas para filtrar por tipo

## `src/content/docs/studio/tipos-de-recursos.mdx`

- [ ] `public/screenshots/studio-tipos-de-recursos-01.png` — Menú lateral de Studio mostrando las pestañas de cada tipo de recurso

## Re-taking dashboard screenshots

Dashboard images use a fictional school ("Colegio Horizonte") running against local
Firebase emulators and a throwaway database, so no real personal data appears.
Viewport 1440x900 at 1.25x. Never capture them from a real school.
