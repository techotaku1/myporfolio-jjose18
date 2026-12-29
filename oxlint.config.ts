import { defineConfig } from 'oxlint';
import core from 'ultracite/oxlint/core';
import next from 'ultracite/oxlint/next';
import react from 'ultracite/oxlint/react';
import vitest from 'ultracite/oxlint/vitest';

// oxlint 1.79 dropped the nursery rule `react/react-compiler`; its checks now
// live in granular rules (`react/static-components`,
// `react/no-unstable-nested-components`, `react/incompatible-library`) that the
// preset below already enables. Ultracite 7.10.5 still references the old name,
// and an unknown rule makes oxlint reject the whole configuration file. Drop the
// dead reference until Ultracite ships a build targeting oxlint >= 1.79.
const reactPreset = {
  ...react,
  rules: Object.fromEntries(
    Object.entries(react.rules ?? {}).filter(
      ([rule]) => rule !== 'react/react-compiler'
    )
  ),
};

export default defineConfig({
  extends: [core, reactPreset, next, vitest],
  ignorePatterns: ['.agents/**', '.claude/**'],
  rules: {
    'no-warning-comments': 'off', // Allow TODO and FIXME comments
    'no-inline-comments': 'off', // Allow nearby comments

    'sort-keys': 'off',
    'func-style': 'off',

    'typescript/no-unsafe-assignment': 'off', // Allow implicit `any` assignments
    'typescript/no-unsafe-call': 'off', // Allow implicit `any` calls
    'typescript/no-unsafe-member-access': 'off', // Allow member access on implicit `any` values
    'typescript/strict-boolean-expressions': 'off', // Allow non-boolean conditional checks
    'typescript/consistent-type-definitions': ['error', 'type'], // Use `type` instead of `interface`
    'typescript/no-misused-promises': 'off', // React Hook Form's handleSubmit returns a Promise-typed handler
    'typescript/strict-void-return': 'off', // Allow functions returning Promise<void> where void functions are expected
    'typescript/prefer-regexp-exec': 'off', // Allow use of String#match

    'unicorn/filename-case': 'off', // Impossible to enforce consistent filename case due to multiple conventions

    // Ultracite's preset demands arrow functions for named components, which
    // contradicts this repo's convention: every component and every Next.js
    // file-convention export is a `function` declaration, matching the Next.js
    // documentation. Enforcing the preset would rewrite all 30 components with
    // no behavioral gain.
    'react/function-component-definition': 'off',

    'nextjs/no-img-element': 'off', // Portfolio renders local static SVG glyphs and satori (ImageResponse) markup; native <img> is correct here and next/image would require dangerouslyAllowSVG

    // Only use in the repo: JSON-LD structured data in page.tsx, rendered from a
    // server-defined static object (no user input), with `<` escaped per Next.js's
    // own documented JSON-LD guidance (node_modules/next/dist/docs/01-app/02-guides/json-ld.md).
    'react/no-danger': 'off',

    // React's useSyncExternalStore mandates a sync `(callback) => cleanup` subscribe
    // shape (HexagonBackground.tsx) — there is no async/await equivalent for it.
    'promise/prefer-await-to-callbacks': 'off',

    // --- JSDoc Rules ---
    'jsdoc/require-param': 'error',
    'jsdoc/require-param-description': 'error',
    'jsdoc/require-returns': 'error',
    'jsdoc/require-returns-description': 'error',
  },
  options: {
    reportUnusedDisableDirectives: 'error',
  },
});
