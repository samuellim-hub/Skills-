import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Absolute base: nested routes like /sg/sexual-health/ed must still resolve
  // /assets/* correctly when the SPA fallback serves index.html.
  base: '/',
})
