import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // GitHub Pages publishes this repository at /CineWave/.
  base: '/CineWave/',
  plugins: [react()],
});