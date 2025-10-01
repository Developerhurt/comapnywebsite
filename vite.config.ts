import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  server: {
    host: true, // allows listening on 0.0.0.0
    port: Number(process.env.PORT) || 5173, // use Render's PORT env variable
  },
});
