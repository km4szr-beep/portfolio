import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base: the build works at a domain root or in a subfolder.
export default defineConfig({ plugins: [react()], base: './' })
