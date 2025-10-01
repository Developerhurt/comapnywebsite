import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: "0.0.0.0",                     // Bind to all network interfaces
    port:  5173, // Use Render's assigned port
    strictPort: true,                   // Fail if port not available
  },
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],          // Prevent dependency pre-bundle issues
  },
  build: {
    outDir: 'dist',                     // Default build folder for static hosting
  },
})