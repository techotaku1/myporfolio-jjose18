import { defineConfig } from 'oxfmt';
import ultracite from 'ultracite/oxfmt';

// oxfmt has no `extends` option and ignores it silently, so the preset is spread.
export default defineConfig({
  ...ultracite,
  singleQuote: true,
  ignorePatterns: [
    ...(ultracite.ignorePatterns ?? []),
    'migrations/*',
    '*.md',
    '.agents/**',
    '.claude/**',
    '.continue/**',
  ],
  sortImports: {
    ignoreCase: true,
    newlinesBetween: false,
    order: 'asc',
  },
  sortTailwindcss: {
    ...(typeof ultracite.sortTailwindcss === 'object' &&
      ultracite.sortTailwindcss),
    stylesheet: 'src/styles/global.css',
  },
});
