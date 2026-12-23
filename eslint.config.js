// @ts-check
import js from '@eslint/js';
import tseslint from 'typescript-eslint';

/**
 * Lint: typescript-eslint's type-checked rules plus the readability block every Recipely game
 * shares (copied from Tiny Diner): no floating promises, no `any`, type-only imports marked,
 * strict equality, no stray console output, files under 300 lines.
 */
export default tseslint.config(
  { ignores: ['dist/**', 'node_modules/**', 'scripts/**', 'public/**', 'eslint.config.js', 'vite.config.ts', 'src/**/*.generated.js'] },
  js.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,
  {
    languageOptions: { parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname } },
    rules: {
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/consistent-type-imports': ['error', { fixStyle: 'inline-type-imports' }],
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      eqeqeq: 'error',
      'no-console': 'error',
      'max-lines': ['error', { max: 300, skipBlankLines: true, skipComments: true }],
      // Phaser's emitter.on(event, fn, context) binds `this` itself.
      '@typescript-eslint/unbound-method': 'off',
      // Phaser ignores what a callback returns, so an async one is fine there.
      '@typescript-eslint/no-misused-promises': ['error', { checksVoidReturn: { arguments: false } }],
    },
  },
  {
    // Over the 300-line cap today; this list only shrinks (split rules from rendering first).
    files: ['src/scenes/game-scene.ts'],
    rules: { 'max-lines': 'off' },
  },
);
