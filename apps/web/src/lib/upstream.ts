/**
 * API_UPSTREAM is the API server's origin host (apps/server on the cluster), which only Cloudflare reaches. The site's
 * pages and the apps call the API under the site's own /api, so a page's calls need no CORS preflight; in development
 * Vite proxies /api to the server instead.
 */
export const API_UPSTREAM = "https://api.greatacademy.dev";

/** API_DEV is the API server in development, where Vite's proxy sends /api (vite.config.ts). */
export const API_DEV = "http://localhost:4701";
