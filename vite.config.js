import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import legacy from '@vitejs/plugin-legacy';
import happyCssModules from 'vite-plugin-happy-css-modules';

export default defineConfig(({ mode }) => {
  const isProd = mode === 'production';

  return {
    plugins: [
      happyCssModules({
        pattern: 'src/**/*.module.{css,scss,less}',
        localsConvention: 'camelCaseOnly',
      }),
      react(),
      legacy({
        targets: 'es2020',
        modernPolyfills: true,
        renderLegacyChunks: false,
      }),
    ],
    root: 'src',
    base: '/',
    define: {
      __APP_NAME__: JSON.stringify('React'),
    },
    resolve: {
      extensions: ['.js', '.jsx', '.ts', '.tsx'],
      tsconfigPaths: true,
    },
    css: {
      modules: {
        localsConvention: 'camelCaseOnly',
      },
    },
    server: {
      port: 8080,
      open: false,
    },
    build: {
      outDir: '../dist',
      emptyOutDir: true,
      sourcemap: isProd,
    },
  };
});
