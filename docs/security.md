# Frontend security

The browser stores no JWT or payment secret. Auth uses secure backend cookies and a CSRF token fetched once per page load from `/api/v1/auth/csrf`. All API calls include credentials; mutation calls include the CSRF header. The API enforces authorization, pricing, availability, and payment verification.

Only public values use the `VITE_` prefix. Keep Netlify production environment variables scoped to the intended site and review build logs before sharing them. The backend's exact `WEB_ORIGIN` controls credentialed CORS. Browser protection depends on the deployed domain and cookie policy described in [deployment](deployment.md).
