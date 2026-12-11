# Netlify deployment

1. Connect the `gt-frontend` repository and select `feature/initial-implementation` for the initial deploy.
2. Keep the base directory at `/`. Netlify uses `netlify.toml`: `npm run build`, publish `dist`, and SPA fallback to `index.html`.
3. Set `VITE_API_URL` to the backend HTTPS origin, for example `https://api.example.com`. Do not include `/api/v1`.
4. If Google sign in is enabled, set its public `VITE_GOOGLE_CLIENT_ID` and configure that frontend origin as an authorized Google origin.
5. In the backend, set `WEB_ORIGIN` and `FRONTEND_URL` to the exact Netlify frontend origin.

Use custom `app.example.com` and `api.example.com` domains for same site cookies. With default `netlify.app` and `vercel.app` domains, the backend requires `COOKIE_SAME_SITE=none` and HTTPS, and browser third party cookie restrictions may still block sign in. Verify sign in, booking, and payment flows on the actual deployed domains before release. Vite environment variables are public build inputs, not a secret store.
