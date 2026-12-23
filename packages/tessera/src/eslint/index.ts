import type { ESLint, Linter } from 'eslint'
import { ELEMENTS } from './elements.ts'
import { noOwnCss } from './no-own-css.ts'
import { noOwnLook } from './no-own-look.ts'
import { noOwnSpacing } from './no-own-spacing.ts'
import { noRebuiltElements } from './no-rebuilt-elements.ts'
import { noTouchingControls } from './no-touching-controls.ts'

export type TesseraPlugin = ESLint.Plugin & { readonly configs: { readonly recommended: Linter.Config } }

const rules = {
  'no-own-css': noOwnCss,
  'no-own-look': noOwnLook,
  'no-own-spacing': noOwnSpacing,
  'no-rebuilt-elements': noRebuiltElements(ELEMENTS),
  'no-touching-controls': noTouchingControls(ELEMENTS),
}

const plugin: ESLint.Plugin = { meta: { name: '@mattymroz/tessera' }, rules }

const recommended: Linter.Config = {
  name: '@mattymroz/tessera/recommended',
  plugins: { tessera: plugin },
  rules: Object.fromEntries(Object.keys(rules).map((name) => [`tessera/${name}`, 'error'])),
}

export const tessera: TesseraPlugin = { ...plugin, configs: { recommended } }
