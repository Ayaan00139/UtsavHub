/**
 * Centralized API Base URL configuration.
 * Uses VITE_API_URL in production (set in hosting provider or .env),
 * falling back to local backend server at http://localhost:2010.
 */
export const API_BASE_URL: string =
  (import.meta.env.VITE_API_URL as string) || 'https://utsavhub-rbj1.onrender.com';

export default API_BASE_URL;
