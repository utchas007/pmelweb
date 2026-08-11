# PMEL Website

Standalone public website for PMEL AI System.

## Local development

```bash
npm install
npm run dev
```

The configured Formspree form ID works by default. To use another form, copy `.env.example` to `.env` and replace the ID.

## Production build

```bash
npm run build
```

Upload the contents of `dist/` to the hosting document root (`public_html` on cPanel).
