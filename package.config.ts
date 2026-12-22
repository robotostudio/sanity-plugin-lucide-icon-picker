import {defineConfig} from '@sanity/pkg-utils'

export default defineConfig({
  dist: 'dist',
  tsconfig: 'tsconfig.dist.json',

  // Resolved from the Studio at runtime — never inline these.
  deps: {
    neverBundle: ['react', 'react-dom', 'sanity', '@sanity/ui', '@sanity/icons'],
  },

  minify: true,
  sourcemap: false,

  // Keep package.json's hand-written `"sideEffects": false`. The only side-effect import in dist
  // is `@sanity/ui/styles.css`, which bundlers keep because `@sanity/ui` marks its CSS as such.
  sideEffects: false,
})
