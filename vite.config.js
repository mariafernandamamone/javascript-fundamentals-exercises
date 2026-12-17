import { defineConfig } from 'vite';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineConfig({
  base: '/javascript-fundamentals-exercises/',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        ex1: resolve(__dirname, 'js-exercise-1-background-color-changer.html'),
        ex2: resolve(__dirname, 'js-exercise-2-click-counter.html'),
        ex3: resolve(__dirname, 'js-exercise-3-dynamic-list.html'),
        ex4: resolve(__dirname, 'js-exercise-4-real-time-search-filter.html'),
        ex5: resolve(__dirname, 'js-exercise-5-simple-calculator.html'),
        ex6: resolve(__dirname, 'js-exercise-6-timer.html'),
        ex7: resolve(__dirname, 'js-exercise-7-password-generator.html'),
        ex8: resolve(__dirname, 'js-exercise-8-word-character-counter.html'),
        ex9: resolve(__dirname, 'js-exercise-9-todo-list-localstorage.html'),
      },
    },
  },
});