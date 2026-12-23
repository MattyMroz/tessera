import { globSync } from 'node:fs'
import { basename, dirname, join } from 'node:path'
import { defineConfig } from 'knip/config'

const SOURCE = join(import.meta.dirname, 'packages/tessera/src')
const STYLE_IMPORT = /(?<=@)import[^;]+/g
const RUN_BY_PATH = 'typescript7'
const MADE_BY_TEST_PAGE = 'tessera'

const PUBLISHED = globSync('{blocks,components}/*/*.tsx', { cwd: SOURCE })
  .filter((file) => basename(file, '.tsx') === basename(dirname(file)))
  .map((file) => `src/${file.replaceAll('\\', '/')}!`)

export default defineConfig({
  compilers: { css: (text: string) => (text.match(STYLE_IMPORT) ?? []).join('\n') },
  exclude: ['subpaths'],
  ignoreDependencies: [RUN_BY_PATH, MADE_BY_TEST_PAGE],
  workspaces: {
    'packages/tessera': {
      includeSubpathExports: true,
      entry: [
        ...PUBLISHED,
        'src/{theme/*.ts,eslint/index.ts,mcp/serve.ts,tessera.css}!',
        'src/**/*.{demo.tsx,doc.ts}',
        'test/browser/{main.tsx,load.tsx,sheet.ts,behavior/*.scene.tsx}',
      ],
      project: [
        'src/**/*.{ts,tsx,css}!',
        '!src/doc.ts!',
        '!src/**/*.{spec,test}.ts!',
        '{docs,test}/**/*.{ts,tsx}',
        '!docs/fixtures/*/**',
        '*.ts',
      ],
    },
  },
})
