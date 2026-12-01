import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'

export default defineConfig({
    build: {
      rolldownOptions: {
          input: {
              main: resolve(import.meta.dirname, 'index.html'),
              terrain_scanner_ue5: resolve(import.meta.dirname, 
                  'src/articles/terrain-scanner-ue5/index.html'), 
              custom_grass_ue5: resolve(import.meta.dirname,
                  'src/articles/custom-grass-ue5/index.html'),
          }
      }  
    },
    plugins: [
        tailwindcss(),
    ]
})
