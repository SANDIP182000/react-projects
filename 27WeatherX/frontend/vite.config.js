import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [
    react(),
    tailwindcss(),

  ],
  // server: {
  //   proxy: {
  //     "/nominatim": {
  //       target: "https://nominatim.openstreetmap.org",
  //       changeOrigin: true,
  //       rewrite: (path) => path.replace(/^\/nominatim/, ""),
  //     },
  //   },
    // proxy: {
    //   "/nominatim": {
    //     target: "https://api.open-meteo.com/v1/",
    //     changeOrigin: true,
    //     rewrite: (path) => path.replace(/^\/api.open-meteo.com/, ""),
    //   },
    // },
    // proxy: {
    //   "/nominatim": {
    //     target: "https://air-quality-api.open-meteo.com/v1/",
    //     changeOrigin: true,
    //     rewrite: (path) => path.replace(/^\/air-quality-api.open-meteo.com/, ""),
    //   },

  // },
})
