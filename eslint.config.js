const keplrConfig = require('./lib');

module.exports = [
  { ignores: ['coverage/'] },
  ...keplrConfig,
  { languageOptions: { parserOptions: { project: './tsconfig.json' } } },
  {
    files: ['**/*.js'],
    rules: { '@typescript-eslint/no-require-imports': 'off' },
  },
];
