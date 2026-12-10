import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// Served from https://<user>.github.io/portfolio/ in production
export default defineConfig(({ command }) => ({ base: command === 'build' ? '/portfolio/' : '/', plugins: [react()], server: { port: 5173 } }))
