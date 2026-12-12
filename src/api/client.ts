const configuredOrigin = import.meta.env.VITE_API_URL ?? "http://localhost:4000";
export const API_BASE = `${configuredOrigin.replace(/\/$/, "")}/api/v1`;

let csrfPromise: Promise<string> | undefined;

export function getCsrfToken(): Promise<string> {
  csrfPromise ??= fetch(`${API_BASE}/auth/csrf`, { credentials: "include", cache: "no-store" })
    .then(async (response) => {
      if (!response.ok) throw new Error("CSRF_BOOTSTRAP_FAILED");
      const body = await response.json() as { csrfToken: string };
      if (!body.csrfToken) throw new Error("CSRF_BOOTSTRAP_FAILED");
      return body.csrfToken;
    })
    .catch((error: unknown) => {
      csrfPromise = undefined;
      throw error;
    });
  return csrfPromise;
}
