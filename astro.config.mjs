// @ts-check
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import mkcert from 'vite-plugin-mkcert';

export default defineConfig({
  site: "https://localhost:4321",
  devToolbar: {
    enabled: false
  },
  output: 'static',
  server: {
    host: false,
  },
  build: {
    assets: "assets/tailwindcssdemo",
  },
  vite: {
    resolve: {
      alias: {
        '@layouts': '/src/layouts',
        '@components': '/src/components',
        '@scripts': '/src/scripts',
        '@styles': '/src/styles'
      }
    },
    // @ts-ignore
    plugins: [
      tailwindcss(),
      mkcert()  
    ],
    envPrefix: 'VITE_',
    build: {
     rollupOptions: {
        output: {
          chunkFileNames: 'assets/tailwindcssdemo/[name].js',
          assetFileNames: ({ name }) => {
            if (/\.css$/.test(name ?? '')) {
              return 'assets/tailwindcssdemo/index.css';
            }
            return 'assets/tailwindcssdemo/[name].[ext]';
          },
          entryFileNames: ({ facadeModuleId, name }) => {
            // Extract just the base name without Astro component info
            const baseName = name.split('_')[0];
            return `assets/tailwindcssdemo/${baseName}.js`;
          },
        }
      },
    }
  },
  prefetch: true,
  integrations: []
});