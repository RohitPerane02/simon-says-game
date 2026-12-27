import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/simon-says-game/',

  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
})