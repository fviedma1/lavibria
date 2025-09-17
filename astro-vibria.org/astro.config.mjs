import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import node from "@astrojs/node"; // Importa el adaptador

import icon from 'astro-icon';

export default defineConfig({
  // Habilitar SSR
  output: 'server',

  adapter: node({
    mode: 'standalone', // Modo de despliegue para Node.js
  }),

  vite: {
    plugins: [tailwindcss()],
  },

  redirects: {
    '/': '/ca/', // Redirige la raíz del sitio a /ca/
  },

  integrations: [
    icon({
      include: {
        mdi: ["*"] 
      }
    }),
  ],
});