import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { afterAll } from 'vitest'
import { ruleTester } from '../rule-tester.ts'
import { importDirection } from './import-direction.ts'

const HOME = mkdtempSync(join(tmpdir(), 'tessera-floors-'))
const PACKAGE = join(HOME, 'packages/tessera')
const options = [{ source: join(PACKAGE, 'src') }]

const FILES = {
  'packages/tessera/src/theme/choices.ts': 'export const THEME = 1',
  'packages/tessera/src/behavior/press/press.ts': 'export const press = 1',
  'packages/tessera/src/blocks/box/box.tsx': "import { cell } from '../cell/cell'\nexport const Box = cell",
  'packages/tessera/src/blocks/cell/cell.tsx': "import { Box } from '../box/box'\nexport const cell = Box",
  'packages/tessera/src/components/button/button.tsx': "import type { ButtonGroupProps } from '../button-group/button-group'\nexport const Button = 1",
  'packages/tessera/src/components/button/button.demo.tsx': 'export const Preview = 1',
  'packages/tessera/src/components/button-group/button-group.tsx': "export { Button } from '../button/button'",
  'packages/tessera/src/eslint/index.ts': 'export const tessera = 1',
  'packages/tessera/test/browser/open.ts': 'export const open = 1',
  'apps/demo/site/frame.tsx': 'export const Frame = 1',
}

for (const [file, code] of Object.entries(FILES)) {
  mkdirSync(dirname(join(HOME, file)), { recursive: true })
  writeFileSync(join(HOME, file), code)
}

afterAll(() => rmSync(HOME, { recursive: true, force: true }))

const inside = (file: string, code: string) => ({ filename: join(PACKAGE, 'src', file), options, code })
const inDemo = (code: string) => ({ filename: join(HOME, 'apps/demo/site/page.tsx'), options, code })

ruleTester.run('import-direction', importDirection, {
  valid: [
    inside('components/button/button.tsx', "import { Box } from '../../blocks/box/box'\nimport { press } from '../../behavior/press/press'"),
    inside('components/link/link.tsx', "import { Button } from '../button/button'\nimport { useState } from 'react'"),
    inside('blocks/layer/layer.tsx', "import { THEME } from '../../theme/choices'"),
    inside('components/button/button.tsx', "import type { ButtonGroupProps } from '../button-group/button-group'"),
    inside('components/button/button.demo.tsx', "import { Button } from '@mattymroz/tessera/button'"),
    inside('components/button/button.spec.ts', "import { open } from '../../../test/browser/open'"),
    inside('eslint/nodes.ts', "export { tessera } from './index'"),
    inDemo("import { Frame } from './frame'\nimport type { Button } from '../../../packages/tessera/src/components/button/button'"),
  ],
  invalid: [
    { ...inside('blocks/row/row.tsx', "import { Button } from '../../components/button/button'"), errors: [{ messageId: 'upward' }] },
    { ...inside('behavior/anchor.ts', "import type { Box } from '../blocks/box/box'"), errors: [{ messageId: 'upward' }] },
    { ...inside('theme/start-theme.ts', "await import('../behavior/press/press')"), errors: [{ messageId: 'upward' }] },
    { ...inside('blocks/row/row.tsx', "import { tessera } from '../../eslint/index'"), errors: [{ messageId: 'apart' }] },
    { ...inside('components/link/link.tsx', "import { Preview } from '../button/button.demo'"), errors: [{ messageId: 'unshipped' }] },
    { ...inside('behavior/anchor.ts', "import { open } from '../../test/browser/open'"), errors: [{ messageId: 'unshipped' }] },
    { ...inside('components/link/link.tsx', "import { Button } from '@mattymroz/tessera/button'"), errors: [{ messageId: 'bySelf' }] },
    { ...inside('components/button/button.demo.tsx', "import { Button } from './button'"), errors: [{ messageId: 'byName' }] },
    { ...inDemo("import { Button } from '../../../packages/tessera/src/components/button/button'"), errors: [{ messageId: 'byName' }] },
    { ...inside('blocks/row/row.tsx', "import { nothing } from './nothing'"), errors: [{ messageId: 'missing' }] },
    {
      ...inside('blocks/box/box.tsx', "import { cell } from '../cell/cell'"),
      errors: [{ messageId: 'loop', data: { way: 'blocks/box/box.tsx → blocks/cell/cell.tsx → blocks/box/box.tsx' } }],
    },
    {
      ...inside('components/button/button.tsx', "export { ButtonGroup } from '../button-group/button-group'"),
      errors: [{ messageId: 'loop' }],
    },
  ],
})
