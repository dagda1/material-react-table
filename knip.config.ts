import { readFileSync } from 'node:fs';

import type { KnipConfig } from 'knip';

const base: KnipConfig = JSON.parse(readFileSync(new URL('./knip.json', import.meta.url), 'utf8'));

const config: KnipConfig = {
  ...base,
  workspaces: {
    ...base.workspaces,
    'packages/material-react-table': {
      entry: ['index.ts', 'src/index.ts', 'src/locales/*.ts'],
    },
  },
};

export default config;
