# Portafolio — Norman Carrasco

Portafolio profesional construido con **Next.js 15 (App Router)**, **TypeScript** y **Tailwind CSS**, desplegado como sitio estático en GitHub Pages:

- **Producción:** https://ncarrasco.github.io/norman-portafolio/

## Desarrollo local

```bash
npm install
npm run dev
```

Abrir `http://localhost:3000`. Para probar el build de producción:

```bash
npm run build
```

## Despliegue en GitHub Pages (Reglas críticas)

El despliegue se realiza automáticamente en cada push a `main` mediante [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

### Prevención de incidentes conocidos

1. **Origen de GitHub Pages (`Source: GitHub Actions`):**
   - En **Settings → Pages → Build and deployment → Source** debe permanecer siempre en **GitHub Actions** (`build_type: "workflow"`).
   - **Nunca** volver a *Deploy from a branch (`main`)*: al ser un proyecto Next.js sin `index.html` en la raíz, el workflow heredado `pages-build-deployment` sobrescribe el despliegue de Actions y provoca un error `404`.
   - Verificación rápida por CLI:
     ```bash
     gh api repos/NCarrasco/norman-portafolio/pages --jq '.build_type'
     # Debe devolver: workflow
     ```

2. **Fuentes tipográficas en CI (`Google Fonts`):**
   - `Plus Jakarta Sans` y `JetBrains Mono` se cargan por `<link rel="stylesheet">` en `app/layout.tsx` (en lugar de `next/font/google`) para evitar fallos intermitentes de red durante `next build` en GitHub Actions.

3. **Rutas con `basePath` (`/norman-portafolio`):**
   - En producción, `next.config.ts` aplica `output: "export"` y `basePath: "/norman-portafolio"`.
   - Cualquier recurso en `public/` referenciado en HTML/JSX (imágenes, PDF) debe prefijarse con `process.env.NEXT_PUBLIC_BASE_PATH || ""`.
