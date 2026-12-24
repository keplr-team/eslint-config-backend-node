# Keplr ESLint configuration

## Use the rules in your project

1. In the project's `devDependencies` in `package.json`:

   - remove `prettier`
   - remove all the eslint rules packages
   - remove `eslint`
   - run `npm install @keplr/eslint-config-backend-node`

2. Add `"prettier": "@keplr/eslint-config-backend-node/prettierrc.json"` to package.json

3. Remove the prettierrc

4. Replace the `.eslintrc` and `.eslintignore` files by an `eslint.config.js`:

   ```js
   const keplrConfig = require('@keplr/eslint-config-backend-node');

   module.exports = [
     { ignores: ['eslint.config.js', 'build/', 'coverage/'] },
     ...keplrConfig,
     {
       languageOptions: { parserOptions: { project: './tsconfig.json' } },
       linterOptions: { reportUnusedDisableDirectives: 'error' },
     },
   ];
   ```

## Migrate from v3 to v4

v4 requires ESLint 10 and Node.js `^20.19`, `^22.13` or `>=24`. The rules are the same as in v3, except for the ones that no longer exist:

| v3                                               | v4                                                                                              |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| `@typescript-eslint/ban-types`                   | `@typescript-eslint/no-empty-object-type`, `no-unsafe-function-type`, `no-wrapper-object-types` |
| `@typescript-eslint/no-throw-literal`            | `@typescript-eslint/only-throw-error`                                                           |
| `@typescript-eslint/no-var-requires`             | `@typescript-eslint/no-require-imports`                                                         |
| `@typescript-eslint/lines-between-class-members` | `lines-between-class-members`                                                                   |
| `@typescript-eslint/semi`                        | Prettier                                                                                        |

1. Replace the config files as described above
2. Remove `--ext` from the lint scripts if it lists only `.js` and `.ts`
3. Rename the rules above in the `eslint-disable` comments
4. Move the `import/*` settings to `import-x/*` (the rules keep the `import/` prefix)

## Fix the problems

This package will likely highlight many problems in your project that may take a long time to fix.

We recommend that you proceed in steps:

1. Fix the auto-fixable problems and check that the fixes are right
2. Ignore all the remaining errors with `// eslint-disable-next-line` (see below for an automated way)
3. As the code is changed, fix the remaining errors

Note: you can run these commands to ignore all the errors:

```sh
npm run lint -- -f json -o warnings.json
node fix.js
```

fix.js (very strongly inspired from https://stackoverflow.com/a/23930212):

```js
const json = require('./warnings.json');
const fs = require('fs');

json.forEach(({ filePath, messages, source }) => {
  // if there is no source we have nothing that needs to be eslint-ignore'd
  if (!source) {
    return;
  }

  const data = source.split('\n');

  // if the source has multiple lines which need to be eslint-ignored our offset changes per addition
  // offset is 1 because line numbers start at 1 but index numbers in an array start at 0
  let offset = 1;

  // group errors/warnings by line because we want to have one eslint disable comment with all the rules to disable
  const groupedMessages = messages.reduce((acc, next) => {
    const prevMessages = acc[next.line] ? acc[next.line] : [];
    // some lines may have the same rule twice
    const duplicateRuleForLine = prevMessages.find(
      message => message.ruleId === next.ruleId,
    );
    // ignore jsx and graphql lint rules
    const applicableRule =
      next.ruleId &&
      !next.ruleId.includes('jsx') &&
      !next.ruleId.includes('graphql');

    // ignore the eslint-ignore addition for duplicates and non applicable rules
    if (duplicateRuleForLine || !applicableRule) {
      return acc;
    }

    return {
      ...acc,
      [next.line]: [...prevMessages, next],
    };
  }, {});

  Object.entries(groupedMessages).forEach(([line, messages]) => {
    // grouped ignores
    const ignore = `// eslint-disable-next-line ${messages
      .map(({ ruleId }) => ruleId)
      .join(', ')}  -- auto-ignored when updating eslint`;
    data.splice(line - offset, 0, ignore);
    offset--;
  });

  const updated = data.join('\n');

  fs.writeFile(filePath, updated, function (err) {
    if (err) return console.log(err);
  });
});
```
