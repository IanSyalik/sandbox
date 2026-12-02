import {defineConfig} from 'vitest/config'
import {svelte} from '@sveltejs/vite-plugin-svelte'
import {run} from 'vite-plugin-run'
import * as path from 'path'
import tailwindcss from '@tailwindcss/vite'

const isTest = !!process.env.VITEST
const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1]
const base = process.env.BASE_PATH ?? (process.env.GITHUB_ACTIONS === 'true' && repoName ? `/${repoName}/` : '/')
const version = process.env.VERSION ?? 'dev'

// https://vitejs.dev/config/
export default defineConfig(({command}) => ({
  base,
  resolve: {
    alias: {
      src: path.resolve(import.meta.dirname, './src'),
      i18n: path.resolve(import.meta.dirname, process.env.NODE_ENV == 'production' ? 'build/i18n' : 'i18n')
    },
    // Vite 6+ replaces the default conditions when this is set, so only override it in tests
    ...(isTest ? {conditions: ['browser']} : {})
  },
  plugins: [
    svelte(),
    tailwindcss(),
    {name: 'html-version', transformIndexHtml: html => html.replaceAll('$VERSION', version)},
    // type-check in the background while developing; CI runs `npm run check` separately
    command === 'serve' && !isTest && run({
      input: [
        {
          name: 'typecheck',
          run: ['npm', 'run', 'check:vite'],
          pattern: ['src/**/*.ts', 'src/**/*.svelte'],
        }
      ]
    })
  ],
  server: {
    port: isTest ? 8678 : 8000,
    proxy: isTest ? undefined : {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: false
      }
    }
  },
  build: {
    outDir: 'build',
    target: 'es2020',
    cssCodeSplit: false
  },
  optimizeDeps: {
    include: isTest ? ['@testing-library/svelte'] : undefined
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: 'src/setup-tests.ts'
  }
}))
