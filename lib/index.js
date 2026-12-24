const js = require('@eslint/js');
const tsPlugin = require('@typescript-eslint/eslint-plugin');
const tsParser = require('@typescript-eslint/parser');
const prettierConfig = require('eslint-config-prettier');
const importPlugin = require('eslint-plugin-import-x');
const jestPlugin = require('eslint-plugin-jest');
const prettierPlugin = require('eslint-plugin-prettier');
const globals = require('globals');

// The plugin types its flat configs as legacy ones
const tsRecommended = /** @type {import('eslint').Linter.Config[]} */ (
  /** @type {unknown} */ (tsPlugin.configs['flat/recommended'])
);

const extensions = ['.ts', '.tsx', '.js', '.jsx'];

/** @type {import('eslint').Linter.Config[]} */
module.exports = [
  js.configs.recommended,
  ...tsRecommended,
  prettierConfig,
  jestPlugin.configs['flat/recommended'],
  {
    languageOptions: {
      parser: tsParser,
      sourceType: 'module',
      globals: { ...globals.node, ...globals.es2021 },
    },
    linterOptions: { reportUnusedDisableDirectives: 'off' },
    plugins: {
      // Registered as "import" so that existing eslint-disable comments keep working
      import: importPlugin,
      prettier: prettierPlugin,
    },
    settings: {
      // Explicit so that the Jest rules don't crash in projects using Vitest
      jest: { version: 30 },
      'import-x/extensions': extensions,
      'import-x/external-module-folders': [
        'node_modules',
        'node_modules/@types',
      ],
      'import-x/internal-regex': '^@keplr/',
      'import-x/parsers': { '@typescript-eslint/parser': ['.ts', '.tsx'] },
      'import-x/resolver-next': [
        importPlugin.createNodeResolver({ extensions }),
      ],
    },
    rules: {
      //#region ESLint rules
      'array-callback-return': ['error', { allowImplicit: true }],
      'arrow-body-style': ['error', 'as-needed'],
      'arrow-parens': ['error', 'as-needed'],
      'arrow-spacing': 'error',
      'block-scoped-var': 'error',
      'callback-return': 'error',
      camelcase: 'off', // redundant with @typescript-eslint/camelcase
      'consistent-return': 'error',
      curly: ['error', 'all'],
      'default-case': 'off', // redundant-ish with @typescript-eslint/switch-exhaustiveness-check
      'default-case-last': 'error',
      'default-param-last': 'error',
      'dot-location': ['error', 'property'],
      'dot-notation': 'off',
      eqeqeq: 'error',
      'generator-star-spacing': 'off',
      'global-require': 'error',
      'handle-callback-err': 'error',
      'id-denylist': 'off',
      'no-alert': 'error',
      'no-buffer-constructor': 'error',
      'no-caller': 'error',
      'no-confusing-arrow': 'off',
      'no-console': 'error',
      'no-constructor-return': 'error',
      'no-constant-condition': ['error', { checkLoops: 'all' }],
      'no-div-regex': 'error',
      'no-dupe-else-if': 'error',
      'no-else-return': ['error', { allowElseIf: false }],
      'no-empty-function': 'off',
      'no-eq-null': 'error',
      'no-eval': 'error',
      'no-extend-native': 'error',
      'no-extra-bind': 'error',
      'no-extra-label': 'error',
      'no-floating-decimal': 'error',
      'no-implicit-coercion': 'error',
      'no-implied-eval': 'error',
      'no-import-assign': 'error',
      'no-inner-declarations': [
        'error',
        'functions',
        { blockScopedFunctions: 'disallow' },
      ],
      'no-iterator': 'error',
      'no-label-var': 'error',
      'no-labels': 'error',
      'no-lone-blocks': 'error',
      'no-loop-func': 'off', // redundant with @typescript-eslint/no-loop-func
      'no-loss-of-precision': 'error',
      'no-mixed-requires': 'error',
      'no-multi-spaces': 'error',
      'no-multi-str': 'error',
      'no-new': 'error',
      'no-new-func': 'error',
      'no-new-require': 'error',
      'no-new-wrappers': 'error',
      'no-nonoctal-decimal-escape': 'error',
      'no-octal-escape': 'error',
      'no-param-reassign': 'error',
      'no-path-concat': 'error',
      'no-process-env': 'error',
      'no-promise-executor-return': 'error',
      'no-proto': 'error',
      'no-restricted-globals': ['error', 'isFinite', 'isNaN'],
      'no-restricted-imports': [
        'error',
        { patterns: ['lodash/*', '@keplr/*/*'] },
      ],
      'no-restricted-modules': [
        'error',
        { patterns: ['lodash/*', '@keplr/*/*'] },
      ],
      'no-restricted-properties': [
        'error',
        {
          object: 'arguments',
          property: 'callee',
          message: 'arguments.callee is deprecated',
        },
        {
          object: 'global',
          property: 'isFinite',
          message: 'Please use Number.isFinite instead',
        },
        {
          object: 'self',
          property: 'isFinite',
          message: 'Please use Number.isFinite instead',
        },
        {
          object: 'window',
          property: 'isFinite',
          message: 'Please use Number.isFinite instead',
        },
        {
          object: 'global',
          property: 'isNaN',
          message: 'Please use Number.isNaN instead',
        },
        {
          object: 'self',
          property: 'isNaN',
          message: 'Please use Number.isNaN instead',
        },
        {
          object: 'window',
          property: 'isNaN',
          message: 'Please use Number.isNaN instead',
        },
        {
          property: '__defineGetter__',
          message: 'Please use Object.defineProperty instead.',
        },
        {
          property: '__defineSetter__',
          message: 'Please use Object.defineProperty instead.',
        },
        {
          object: 'Math',
          property: 'pow',
          message: 'Use the exponentiation operator (**) instead.',
        },
      ],
      'no-return-assign': 'error',
      'no-script-url': 'error',
      'no-self-compare': 'error',
      'no-sequences': 'error',
      'no-setter-return': 'error',
      'no-shadow': 'off', // Use typescript-eslint rule instead
      'no-shadow-restricted-names': ['error', { reportGlobalThis: false }],
      'no-sync': ['error', { allowAtRootLevel: true }],
      'no-template-curly-in-string': 'error',
      'no-throw-literal': 'error',
      'no-undef-init': 'error',
      'no-undefined': 'off',
      'no-underscore-dangle': [
        'error',
        { allow: ['_id', '_source', '__typename'] },
      ],
      'no-unmodified-loop-condition': 'error',
      'no-unreachable-loop': 'error',
      'no-unused-expressions': 'off',
      'no-use-before-define': 'off',
      'no-useless-backreference': 'error',
      'no-useless-call': 'error',
      'no-useless-computed-key': ['error', { enforceForClassMembers: false }],
      'no-useless-concat': 'error',
      'no-useless-rename': 'error',
      'no-useless-return': 'error',
      'no-var': 'error',
      'no-void': ['error', { allowAsStatement: true }],
      'lines-between-class-members': 'error',
      'object-shorthand': 'error',
      'padded-blocks': ['error', 'never'],
      'padding-line-between-statements': 'error',
      'prefer-arrow-callback': 'error',
      'prefer-const': 'error',
      'prefer-numeric-literals': 'error',
      'prefer-promise-reject-errors': 'error',
      'prefer-regex-literals': 'error',
      'prefer-rest-params': 'error',
      'prefer-spread': 'error',
      'prefer-template': 'error',
      radix: 'error',
      'rest-spread-spacing': 'error',
      'require-atomic-updates': 'error',
      'sort-imports': 'off',
      strict: ['error', 'never'],
      'symbol-description': 'error',
      'template-curly-spacing': 'error',
      'yield-star-spacing': 'error',
      'vars-on-top': 'error',
      'wrap-iife': 'error',
      yoda: ['error', 'never', { exceptRange: true }],
      //#endregion ESLint rules

      //#region Recommended rules added since ESLint 8, not enabled yet
      'no-constant-binary-expression': 'off',
      'no-empty-static-block': 'off',
      'no-unassigned-vars': 'off',
      'no-unused-private-class-members': 'off',
      'no-useless-assignment': 'off',
      'preserve-caught-error': 'off',
      '@typescript-eslint/prefer-namespace-keyword': 'off',
      //#endregion

      //#region Typescript
      '@typescript-eslint/array-type': [
        'error',
        { default: 'array', readonly: 'array' },
      ],
      '@typescript-eslint/await-thenable': 'error',
      '@typescript-eslint/ban-ts-comment': 'error',
      '@typescript-eslint/ban-tslint-comment': 'error',
      '@typescript-eslint/class-literal-property-style': 'error',
      '@typescript-eslint/consistent-generic-constructors': [
        'error',
        'constructor',
      ],
      '@typescript-eslint/consistent-type-assertions': [
        'error',
        { assertionStyle: 'never' },
      ],
      '@typescript-eslint/consistent-type-definitions': 'error',
      '@typescript-eslint/consistent-type-imports': 'off', // Conflicts with no-duplicate-imports
      '@typescript-eslint/consistent-type-exports': [
        'error',
        { fixMixedExportsWithInlineTypeSpecifier: true },
      ],
      '@typescript-eslint/default-param-last': 'error',
      '@typescript-eslint/dot-notation': [
        'error',
        { allowPrivateClassPropertyAccess: false },
      ],
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      '@typescript-eslint/member-ordering': 'error',
      '@typescript-eslint/method-signature-style': ['error', 'property'],
      '@typescript-eslint/naming-convention': 'off',
      '@typescript-eslint/no-base-to-string': 'error',
      '@typescript-eslint/no-confusing-non-null-assertion': 'error',
      '@typescript-eslint/no-confusing-void-expression': 'error',
      '@typescript-eslint/no-dupe-class-members': 'error',
      '@typescript-eslint/no-duplicate-enum-values': 'error',
      '@typescript-eslint/no-dynamic-delete': 'error',
      '@typescript-eslint/no-empty-function': [
        'error',
        { allow: ['arrowFunctions', 'functions', 'methods'] },
      ],
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-empty-object-type': [
        'error',
        { allowInterfaces: 'always' },
      ],
      '@typescript-eslint/no-extra-non-null-assertion': 'error',
      '@typescript-eslint/no-extraneous-class': 'error',
      '@typescript-eslint/no-floating-promises': [
        'error',
        { checkThenables: true },
      ],
      '@typescript-eslint/no-for-in-array': 'error',
      '@typescript-eslint/no-implied-eval': 'error',
      '@typescript-eslint/no-invalid-void-type': [
        'error',
        { allowInGenericTypeArguments: true },
      ],
      '@typescript-eslint/no-loop-func': 'error',
      '@typescript-eslint/no-meaningless-void-operator': 'error',
      '@typescript-eslint/no-misused-promises': 'error',
      '@typescript-eslint/no-non-null-asserted-optional-chain': 'error',
      '@typescript-eslint/no-non-null-assertion': 'error',
      '@typescript-eslint/no-redeclare': 'off', // Errors on legit cases (eg. typed-ajv schemas exported as var + type)
      '@typescript-eslint/no-require-imports': 'error',
      '@typescript-eslint/no-shadow': ['error', { hoist: 'functions' }],
      '@typescript-eslint/no-type-alias': [
        'error',
        {
          allowAliases: 'always',
          allowCallbacks: 'always',
          allowConditionalTypes: 'always',
          allowConstructors: 'never',
          allowLiterals: 'in-unions-and-intersections',
          allowMappedTypes: 'always',
          allowTupleTypes: 'never',
          allowGenerics: 'always',
        },
      ],
      '@typescript-eslint/no-unnecessary-boolean-literal-compare': 'error',
      '@typescript-eslint/no-unnecessary-condition': 'error',
      '@typescript-eslint/no-unnecessary-qualifier': 'error',
      '@typescript-eslint/no-unnecessary-type-arguments': 'error',
      '@typescript-eslint/no-unnecessary-type-assertion': 'error',
      '@typescript-eslint/no-unnecessary-type-constraint': 'error',
      '@typescript-eslint/no-unsafe-argument': 'error',
      '@typescript-eslint/non-nullable-type-assertion-style': 'error',
      '@typescript-eslint/no-unsafe-assignment': 'error',
      '@typescript-eslint/no-unsafe-call': 'error',
      '@typescript-eslint/no-unsafe-member-access': 'error',
      '@typescript-eslint/no-unsafe-return': 'error',
      '@typescript-eslint/no-unused-expressions': 'error',
      '@typescript-eslint/no-unused-vars': ['error', { caughtErrors: 'none' }],
      '@typescript-eslint/no-use-before-define': [
        'error',
        { classes: true, variables: true },
      ],
      '@typescript-eslint/no-useless-constructor': 'error',
      '@typescript-eslint/only-throw-error': 'error',
      '@typescript-eslint/prefer-as-const': 'error',
      '@typescript-eslint/prefer-enum-initializers': 'error',
      '@typescript-eslint/prefer-for-of': 'error',
      '@typescript-eslint/prefer-function-type': 'error',
      '@typescript-eslint/prefer-includes': 'error',
      '@typescript-eslint/prefer-literal-enum-member': 'error',
      '@typescript-eslint/prefer-nullish-coalescing': [
        'error',
        { ignoreConditionalTests: false, ignoreIfStatements: true },
      ],
      '@typescript-eslint/prefer-optional-chain': 'error',
      '@typescript-eslint/prefer-readonly': 'error',
      '@typescript-eslint/prefer-reduce-type-parameter': 'error',
      '@typescript-eslint/prefer-regexp-exec': 'error',
      '@typescript-eslint/prefer-string-starts-ends-with': 'error',
      '@typescript-eslint/promise-function-async': 'off',
      '@typescript-eslint/require-await': 'error',
      '@typescript-eslint/restrict-plus-operands': 'error',
      '@typescript-eslint/restrict-template-expressions': [
        'error',
        {
          // On autorise les any, car il y a déjà d'autres règles qui empêchent les any excessifs
          allowAny: true,

          // On évite ainsi des null ou undefined avec les types de style string | undefined
          allowNullish: false,

          // ces types s'impriment de façon propre ou intuitive
          allowBoolean: true,
          allowNumber: true,
          allowRegExp: true,

          // Error, URL and URLSearchParams are allowed by default since typescript-eslint v8
          allow: [],
        },
      ],
      '@typescript-eslint/return-await': ['error', 'always'],
      '@typescript-eslint/switch-exhaustiveness-check': [
        'error',
        { considerDefaultExhaustiveForUnions: true },
      ],
      '@typescript-eslint/unbound-method': 'error',
      '@typescript-eslint/unified-signatures': 'error',
      //#endregion Typescript

      //#region Prettier
      'prettier/prettier': 'error',
      //#endregion Prettier

      //#region Import
      'import/default': 'off', // Doesn't work well with esModuleInterop
      'import/export': 'error',
      'import/first': 'error',
      'import/namespace': 'error',
      'import/newline-after-import': 'error',
      'import/no-cycle': 'error',
      'import/no-duplicates': 'error',
      'import/no-mutable-exports': 'error',
      'import/no-named-as-default': 'off', // this rule doesn't appear to work properly
      'import/no-named-as-default-member': 'error',
      'import/no-unresolved': 'off',
      'import/order': [
        'error',
        {
          groups: [
            'builtin',
            'external',
            'internal',
            ['parent', 'sibling', 'index'],
          ],
          'newlines-between': 'always',
        },
      ],
      'import/prefer-default-export': 'off',
      //#endregion Import

      //#region Jest
      'jest/no-conditional-expect': 'error',
      'jest/no-deprecated-functions': 'error',
      'jest/no-interpolation-in-snapshots': 'error',
      'jest/prefer-mock-promise-shorthand': 'off', // as of the current eslint version this rule is wrong (it replaces replaces mockImplemantation(a => Promise.resolve(f(a))) with mockResolvedValue(f(a)))
      'jest/unbound-method': 'off', // redundant with the typescript-eslint one
      //#endregion Jest
    },
  },
  {
    files: ['**/*.{test,e2e,spec}.{js,ts}'],
    rules: {
      '@typescript-eslint/ban-ts-comment': 'off',
      '@typescript-eslint/no-empty-function': 'off',
      '@typescript-eslint/no-non-null-assertion': 'off',
      '@typescript-eslint/no-unsafe-assignment': 'off', // Jest matchers trigger this
      '@typescript-eslint/unbound-method': 'off',
    },
  },
];
