// src/services/apiConfig.js

/**
 * In production, the static React build is hosted on GoDaddy cPanel (Apache),
 * while the serverless Node.js API functions (send-trainer-schedule, send-reminder)
 * run on Vercel (https://trainer-logs-wheat.vercel.app).
 *
 * This helper ensures that API requests made from the browser on GoDaddy
 * properly route directly to the Vercel backend with full CORS support.
 */
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'https://trainer-logs-wheat.vercel.app';

export function getApiUrl(path) {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;

  // If a backend base URL is defined, use it
  if (API_BASE_URL) {
    return `${API_BASE_URL.replace(/\/$/, '')}${cleanPath}`;
  }

  return cleanPath;
}
