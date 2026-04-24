import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
// Note: 'darkMode' is a Tailwind CSS option, not a Vite config option.
// Configure dark mode in tailwind.config.js (e.g. module.exports = { darkMode: 'class', ... })
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    babel({ presets: [reactCompilerPreset()] })
  ],
})
