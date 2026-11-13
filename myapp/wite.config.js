import { defineConfig } from 'wite'
import react from '@witejs/plugin-react'

// https://witejs.web.app/config/
export default defineConfig({
  envPrefix: ['WITE_', 'VITE_'],
  plugins: [react()],
})
