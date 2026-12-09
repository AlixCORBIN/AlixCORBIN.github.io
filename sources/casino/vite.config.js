import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

const MII_LIB = fileURLToPath(new URL('../../mii/lib', import.meta.url));

// Build direct dans /jeux du portfolio (GitHub Pages sert le dossier tel quel)
export default defineConfig({
  plugins: [react()],
  base: './',
  // Les Mii viennent de la chaîne Mii du portfolio (même code pour l'éditeur et les jeux)
  resolve: { alias: { '@mii': MII_LIB } },
  server: { fs: { allow: ['..', MII_LIB] } },
  build: {
    outDir: '../../jeux',
    emptyOutDir: true,
    assetsDir: 'assets',
    rollupOptions: {
      output: {
        // app.js garde un nom fixe et sans ?v= : les jeux chargés à la demande importent "./app.js", une autre URL chargerait React deux fois
        entryFileNames: 'assets/app.js',
        // la feuille principale porte un hash, pour ne jamais rester en cache après un déploiement
        assetFileNames: (a) => (a.name && a.name.endsWith('.css') && a.name !== 'index.css' ? 'assets/[name].[ext]' : 'assets/app-[hash].[ext]'),
        // les jeux chargés à la demande portent un hash : un app.js neuf ne charge jamais un ancien chunk resté en cache
        chunkFileNames: 'assets/[name]-[hash].js',
      },
    },
  },
});
