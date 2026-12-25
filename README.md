# xoxo 💌 — Calendario de adviento para Deby

Angular 22 (standalone, signals) + Tailwind CSS 4. Sitio estático, listo para Vercel (`vercel.json` con rewrite SPA).

```bash
npm install
npm start          # http://localhost:4200
npm run build      # dist/xoxo/browser
```

## Cómo funciona

- 24 puertitas (1–24 de diciembre). Cada una se desbloquea a las 00:00 **hora de Chile** (`America/Santiago`).
- El 25 aparece una puertita secreta con el recap de las letras escondidas y una foto final (`shared/recap`). Antes de esa fecha no se muestra.
- Las puertitas abiertas se recuerdan en el navegador (`localStorage`).
- Vista previa con todo desbloqueado: `?preview=nico`.

## Editar el contenido

Todo está en `src/app/core/data/advent.data.ts`. Cada día tiene `kind` (`carta`, `vale`, `razon`, `cancion`, `plan`, `recuerdo`), `emoji`, `title`, `message` y opcionalmente:

- `signature` — firma manuscrita al final.
- `link` — `{ label, url }` para canciones, playlists, lugares…
- `image` — una foto puesta en `public/fotos/` (ej: `image: 'fotos/dia-7.jpg'`).

El año y la clave de vista previa están en `src/app/core/services/advent.service.ts`.
