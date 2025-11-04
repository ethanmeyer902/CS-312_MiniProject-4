import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Forward all /api requests to your backend server on port 8000
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:8000'
    }
  }
})
