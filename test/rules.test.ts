import { ESLint } from 'eslint';
import { builtinRules } from 'eslint/use-at-your-own-risk';
import * as _ from 'lodash';
import { rules as tsRules } from '@typescript-eslint/eslint-plugin';
import { rules as importRules } from 'eslint-plugin-import-x';
import { rules as jestRules } from 'eslint-plugin-jest';

import keplrConfig from '../lib';

describe('ESLint rules', () => {
  it.each(['js', 'ts', 'test.js', 'test.ts', 'e2e.js', 'e2e.ts'])(
    'should match defined rules for %s',
    async ext => {
      // Pass the config directly: Jest can't load eslint.config.js (dynamic import)
      const engine = new ESLint({
        overrideConfigFile: true,
        overrideConfig: keplrConfig,
      });
      const config = await engine.calculateConfigForFile(`index.${ext}`);
      const rules = config?.rules ?? {};
      expect(rules).toMatchSnapshot('Applied rules');

      const rulesList = [
        ...builtinRules.keys(),
        // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
        ...Object.keys(tsRules).map(r => `@typescript-eslint/${r}`),
        ...Object.keys(importRules).map(r => `import/${r}`),
        ...Object.keys(jestRules).map(r => `jest/${r}`),
      ];

      expect(_.difference(rulesList, Object.keys(rules))).toMatchSnapshot(
        'Ignored rules',
      );
    },
  );
});
