# ClipFX Website (Vue 3 SPA)

Official landing page, Privacy Policy, and Support Center for **ClipFX** (iOS & iPadOS on-device optical video effects app), built with Vue 3, Vite, Vue Router, and Vue I18n, hosted via GitHub Pages (`docs/`).

- **Overview:** https://nikalaichyksiarhei.github.io/ClipFX/
- **Privacy Policy:** https://nikalaichyksiarhei.github.io/ClipFX/privacy/
- **Support:** https://nikalaichyksiarhei.github.io/ClipFX/support/

## Development

```bash
npm install
npm run dev
```

## Build for GitHub Pages

```bash
npm run build
```

Builds into `docs/` with `base: '/ClipFX/'` and automatically generates static HTTP 200 entrypoints for `/privacy/`, `/support/`, and `404.html`.
