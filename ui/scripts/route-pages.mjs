// GitHub Pages has no SPA fallback: a deep link like /not-wedding would be served
// from 404.html with HTTP status 404. Copying index.html to <route>.html lets Pages
// serve every top-level route with status 200 (Pages maps /foo to foo.html).
import {copyFileSync, readFileSync} from 'node:fs'

const app = readFileSync('src/App.svelte', 'utf8')
const routes = [...app.matchAll(/<Route\s+path="\/([\w-]+)[\/"]/g)].map(m => m[1])

copyFileSync('build/index.html', 'build/404.html')
for (const route of routes) copyFileSync('build/index.html', `build/${route}.html`)

console.log(`route pages: 404.html, ${routes.map(r => r + '.html').join(', ')}`)
