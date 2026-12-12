# GuideMyTrip frontend

React, TypeScript, Vite and Tailwind frontend for GuideMyTrip. The backend lives in the separate `gt-backend` repository.

## Local development

Use Node.js 20 or newer. Copy `.env.example` to `.env`, set `VITE_API_URL` to the backend origin, then run:

```sh
npm ci
npm run dev
```

The development server runs at `http://localhost:5173`; the API defaults to `http://localhost:4000`. Only public browser values belong in `VITE_` variables. Never put database URLs, JWT secrets, Razorpay secrets, or SMTP credentials here.

## Checks

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

## Netlify

Connect this repository, select `feature/initial-implementation` as the deploy branch until it is merged, and keep the base directory at the repository root. `netlify.toml` builds to `dist` and rewrites client routes to `index.html`. Set `VITE_API_URL` to the deployed backend origin, without `/api/v1` or a trailing slash. Set `VITE_GOOGLE_CLIENT_ID` only if Google sign in is enabled. Redeploy after changing a `VITE_` variable because Vite embeds it at build time.

For reliable cookie based sign in, use same site custom domains such as `app.example.com` and `api.example.com`. The backend must set `WEB_ORIGIN` to the exact frontend origin. See [deployment notes](docs/deployment.md).

Source snapshot: `Suraj1692/Guidemytrip` commit `8507d70` on `feature/initial-implementation`.
