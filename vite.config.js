import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages pubblica il sito in una sottocartella con il nome della repo
  base: '/progetto-finale-spec-frontend-front/',
  plugins: [react()],
})
