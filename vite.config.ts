import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// @react-pdf/renderer est chargé à la demande (import dynamique) : son chunk est volumineux,
// on relève donc simplement la limite d'avertissement.
export default defineConfig({
  plugins: [react()],
  build: { chunkSizeWarningLimit: 2000 },
});
