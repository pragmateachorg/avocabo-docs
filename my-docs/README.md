# Website

This website is built using [Docusaurus](https://docusaurus.io/), a modern static website generator.

## Installation

```bash
npm install
```

## Local Development

### Development Mode (Single Locale)

In development mode, Docusaurus serves one locale at a time:

```bash
# Serve Spanish version (default)
npm start

# Serve English version
npm start -- --locale en
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

**Note:** When running in development mode with a specific locale, only that locale will be available. **If you use the language switcher in the navbar, you will get "Page not found"** because the other locale was not built. To test switching languages, use the production build (see below).

## Build

```bash
npm run build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

### Testing Production Build (All Locales)

To test the site **with working language switching** (no "Page not found" when changing language):

```bash
npm run start:all-locales
```

Or manually:

```bash
npm run build
npm run serve
```

This serves the built site at `http://localhost:3000` with both locales:
- Spanish (default): `http://localhost:3000/` and `http://localhost:3000/docs/intro`
- English: `http://localhost:3000/en/` and `http://localhost:3000/en/docs/intro`

## Deployment

Using SSH:

```bash
USE_SSH=true yarn deploy
```

Not using SSH:

```bash
GIT_USER=<Your GitHub username> yarn deploy
```

If you are using GitHub pages for hosting, this command is a convenient way to build the website and push to the `gh-pages` branch.
