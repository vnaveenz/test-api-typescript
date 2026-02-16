import { defineConfig } from 'vitest/config';

export default defineConfig({
  build: {
    lib: {
      entry: 'src/server.ts',
      name: 'MyApi',
      fileName: 'server',
      formats: ['es']
    },
    rollupOptions: {
      external: [/node_modules/],  // Keep Node modules external
      output: {
        dir: 'dist'
      }
    },
    target: 'es2022',
    minify: false
  },
  test: {  
    environment: 'node',
    globals: true
  }
});
