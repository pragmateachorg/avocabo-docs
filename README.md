# pragmateach-docs

End-user documentation site for PragmaTeach (admins, teachers, students).
Built with [Astro](https://astro.build) + [Starlight](https://starlight.astro.build).

## Commands

```
pnpm install
pnpm dev        # localhost:4321
pnpm build      # static build to ./dist
pnpm preview    # serve the production build locally
```

## Structure

```
src/
├── content/docs/
│   ├── index.mdx                    # home page
│   ├── introduccion/                # orientation: what is PragmaTeach, roles, login
│   ├── diseno-pedagogico/           # the "why" — teaching philosophy, adaptive learning
│   ├── docentes/                    # teacher/admin app
│   ├── estudiantes/                 # student & family app (same app, role-based UI)
│   ├── studio/                      # PragmaTeach Studio (6 resource kinds: decks, sims, etc.)
│   └── live/                        # PragmaTeach Live (live classes) — ⚠️ draft, unverified
├── components/
│   ├── Walkthrough.astro            # interactive step-by-step guide
│   ├── Step.astro                   # one step inside a <Walkthrough>
│   └── Screenshot.astro             # screenshot with built-in placeholder mode
└── styles/custom.css                # PragmaTeach brand + component styling
```

All content is Spanish today (see Languages below). The `live/` section
describes functionality (synchronous, teacher-led classes) whose exact
in-app flow hasn't been verified yet — every page there opens with a
"Sección en revisión" notice. Confirm the real flow before treating it as
final documentation.

## Languages

Spanish is the only language with content today and is the **root locale**
(no `/es/` prefix — pages live directly under `/docentes/...`,
`/estudiantes/...`). English (`/en/...`) and German (`/de/...`) are already
configured in `astro.config.mjs`. Starlight automatically falls back to the
Spanish content with a "not translated yet" banner for any page that
doesn't have an English/German version — the site is fully functional
today without a single line of English/German content.

**To add English or German content:** create the matching file under
`src/content/docs/en/...` or `src/content/docs/de/...` (same relative
path as the Spanish source), and it takes over from the fallback
automatically. No config changes needed. Sidebar labels already have
`translations` for `en`/`de` in `astro.config.mjs`.

## Interactive walkthroughs

Use `<Walkthrough>` + `<Step>` in an `.mdx` file for step-by-step guides
with a "start" button (see `docentes/crea-tu-primer-curso.mdx` or
`introduccion/iniciar-sesion.mdx` for real examples):

```mdx
import Walkthrough from '../../../components/Walkthrough.astro';
import Step from '../../../components/Step.astro';

<Walkthrough title="Crea tu primer curso" minutes={5}>
	<Step title="Abre el panel de cursos">
		Texto de instrucción para este paso.
		<Screenshot alt="Descripción de lo que debería verse en la captura" />
	</Step>
	<Step title="Siguiente paso">...</Step>
</Walkthrough>
```

## Screenshots

Every screenshot in the docs is a placeholder until a real image is added.
See **[SCREENSHOTS.md](./SCREENSHOTS.md)** for the full checklist (83
images) with suggested filenames and what each one should show.

To fill one in: drop the file into `public/screenshots/`, then add
`src="/screenshots/<filename>"` to the matching `<Screenshot alt="...">`
tag in the source `.mdx` file.
