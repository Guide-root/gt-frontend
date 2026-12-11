# Frontend architecture

`src/` contains routes, pages, authentication state, booking UI, reusable components, API client code, and static display data. `public/` contains static images. The frontend calls the backend through `/api/v1` at `VITE_API_URL`; no Prisma or server secrets are bundled. `netlify.toml` defines the static build and SPA routing.

The frontend and backend are independently deployed and versioned. The HTTP API is the boundary between them. No local workspace package or cross repository file import is required.
