const sveltePreprocess = require('svelte-preprocess')

const warningsToIgnore = [
  'a11y-autofocus',
  'a11y-no-onchange',
  'a11y-missing-attribute',
  'a11y-label-has-associated-control',
  'a11y-click-events-have-key-events',
  'security-anchor-rel-noreferrer'
]

const preprocess = sveltePreprocess({
  typescript: {compilerOptions: {target: 'es2020'}}
})

module.exports = {
  // Project components are written in runes mode; dependencies (e.g. svelte-routing) keep their own mode.
  vitePlugin: {
    dynamicCompileOptions: ({filename}) => filename.includes('node_modules') ? undefined : {runes: true}
  },
  preprocess,
  onwarn: (warning, handler) => {
    if (warningsToIgnore.includes(warning.code)) return
    handler(warning)
  }
}
