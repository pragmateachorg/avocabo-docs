# Screenshots needed

This is the full checklist of screenshots referenced as placeholders across the documentation (`<Screenshot alt="..." />` in the `.mdx` files). Each placeholder renders as a dashed box with the description below until a real image is provided.

**How to add a screenshot:** drop the image file into `public/screenshots/` using the suggested filename, then add `src="/screenshots/<filename>"` to the matching `<Screenshot>` tag in the source file. No exact pixel size is required — images render at their natural aspect ratio, scaled to fit the column. Guidelines:

- **Docentes/admin (dashboard) screens:** ~1600–2000px wide, PNG.
- **Estudiantes/Familiares (mobile app) screens:** native phone screenshot resolution, PNG.
- Keep each file under ~500KB (compress first, e.g. with Squoosh or TinyPNG).
- Crop out any real student/family names, emails, or other personal data before saving.

**Sections marked ⚠️ DRAFT** (PragmaTeach Live) describe functionality that hasn't been verified against the real app yet — hold off on screenshots there until the flow is confirmed.

**Pending: 1 screenshot.** Studio and Live are hidden (`draft: true`), so theirs are not listed.

## `src/content/docs/diseno-pedagogico/lecciones-de-practica-y-calificadas.mdx`

- [ ] `public/screenshots/diseno-pedagogico-lecciones-de-practica-y-calificadas-01.png` — Ajustes del curso mostrando el campo 'Frecuencia de Pruebas Calificadas' y una lección marcada con la etiqueta 'Prueba'

## Re-taking screenshots

Images use a fictional school ("Colegio Horizonte") running against local
Firebase emulators and a throwaway database, so no real personal data appears.
Dashboard: 1440x900 at 1.25x. Students app: 390x844 at 2x, shown with `<Screenshot phone>`. Never capture them from a real school.
