import axios from 'axios'

// In dev server (port 5173), default to '' so Vite's /api proxy forwards to http://127.0.0.1:7777.
// If VITE_API_BASE_URL is explicitly set in .env, use that instead.
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL !== undefined && import.meta.env.VITE_API_BASE_URL !== ''
    ? import.meta.env.VITE_API_BASE_URL
    : ''

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
})

export default api
