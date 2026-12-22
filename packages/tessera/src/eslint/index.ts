import { createRequire } from 'node:module'
import type { ESLint, Linter } from 'eslint'
import { compositorMotion } from './compositor-motion'
import { noLiteralColors } from './no-literal-colors'
import { noLocalAppearance } from './no-local-appearance'
import { noLocalCss } from './no-local-css'
import { noRebuiltElements } from './no-rebuilt-elements'
import { noTouchingControls } from './no-touching-controls'

export type { MotionOptions } from './compositor-motion'

const { version } = createRequire(import.meta.url)('../../package.json') as { version: string }

const rules = {
  'no-local-css': noLocalCss,
  'no-local-appearance': noLocalAppearance,
  'no-literal-colors': noLiteralColors,
  'compositor-motion': compositorMotion,
  'no-rebuilt-elements': noRebuiltElements,
  'no-touching-controls': noTouchingControls,
}

const tessera: ESLint.Plugin & { configs: { recommended: Linter.Config[] } } = {
  meta: { name: '@mattymroz/tessera', version },
  rules,
  configs: { recommended: [] },
}

tessera.configs.recommended = [{
  name: 'tessera/recommended',
  plugins: { tessera },
  rules: Object.fromEntries(Object.keys(rules).map((name) => [`tessera/${name}`, 'error'])),
}]

export default tessera
