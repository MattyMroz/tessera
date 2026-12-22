import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, relative, resolve } from 'node:path'
import { expect, it } from 'vitest'
import { colorRoles, renderAccents, renderColorCss } from '../../scripts/colors'
import { ACCENTS, DEFAULT_NEUTRAL, MODES, NEUTRALS } from '../../scripts/palette'
import type { ComponentDoc } from '../../../../apps/docs/site/doc'
import { THEME_CONFIG, type Choices } from '../../src/theme/theme'
import { INPUT_CONFIG } from '../../src/behavior/input-modality'
import { APPEARANCE_PROPS } from '../../src/parts/unstyled'
import { componentSourceProblems, hostContextProblems } from './component-source'
import { containerWidthProblems, ENGINES, instanceRegistryProblems, subtreeAxisProblems, toneProblems } from './css-layers'

const packageRoot = resolve(import.meta.dirname, '../..')
const src = resolve(packageRoot, 'src')
const repo = resolve(packageRoot, '../..')
const MEASURING_FILES = [
  'behavior/press.ts',
  'behavior/sideways-wheel.ts',
  'behavior/title-when-cut.ts',
  'components/bento/bento-travel.ts',
  'components/calendar/calendar-ink.ts',
  'components/carousel/carousel-drive.ts',
  'components/color-picker/color-picker-drive.ts',
  'components/command/command-drive.ts',
  'components/dropzone/dropzone-drive.ts',
  'components/expandable-text/expandable-text-cut.ts',
  'components/image-compare/image-compare-drag.ts',
  'components/leaves/leaves-carry.ts',
  'components/leaves/leaves-drive.ts',
  'components/leaves/leaves-resize.ts',
  'components/link/link-lines.ts',
  'components/listbox/listbox-reveal.ts',
  'components/menu/submenu-pointer.ts',
  'components/menubar/bar-overflow.ts',
  'components/meter/level-field-drive.ts',
  'components/navigation-menu/navigation-menu-drive.ts',
  'components/number-field/number-field-scrub.ts',
  'components/scroll-area/scroll-area-drive.ts',
  'components/select/select-align.ts',
  'components/selection-bar/selection-bar-drive.ts',
  'components/slider/slider-drive.ts',
  'components/sortable-list/sortable-list-drive.ts',
  'components/splitter/splitter-drive.ts',
  'components/tabs/tabs-drive.ts',
  'components/tag-field/tag-field-drive.ts',
  'components/textarea/textarea-resize.ts',
  'components/toolbar/toolbar-ink.ts',
  'components/tooltip/tip-group.ts',
  'sliding/motion.ts',
  'sliding/pill.ts',
  'sliding/popup-flight.ts',
  'sliding/targets.ts',
]
const LOGIC = /^(?:behavior|parts|sliding|theme)\/|^components\/([a-z-]+)\/(?!\1\.tsx$)[a-z-]+\.ts$/
const SINGLE_CHOICE = 'behavior/single-choice.ts'
const DOM_MEASUREMENT =
  /\b(?:getBoundingClientRect|offset(?:Left|Top|Width|Height)|ResizeObserver|getComputedStyle|scroll(?:Width|Height|Top|Left)|client(?:Width|Height))\b/

function shippedSources(directory: string): string[] {
  return readdirSync(directory, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && /\.tsx?$/.test(entry.name) && !/\.test\.tsx?$/.test(entry.name))
    .map((entry) => relative(directory, resolve(entry.parentPath, entry.name)).replaceAll('\\', '/'))
}

it('keeps src/pillars equal to one flat file per pillar of the graph', () => {
  expect(readdirSync(resolve(src, 'pillars')).sort()).toEqual(ENGINES.map((engine) => `${engine}.css`).sort())
})

it('measures the DOM only in the named behaviour files', () => {
  const sources = shippedSources(src)
  expect(sources).toContain(SINGLE_CHOICE)
  const measuring = sources.filter((file) => DOM_MEASUREMENT.test(readFileSync(resolve(src, file), 'utf8')))
  expect(measuring.sort()).toEqual(MEASURING_FILES)
})

it.each([
  'target.getBoundingClientRect()',
  'target.offsetLeft',
  'target.offsetTop',
  'target.offsetWidth',
  'target.offsetHeight',
  'new ResizeObserver(update)',
  'getComputedStyle(document.documentElement)',
  'label.scrollWidth > label.clientWidth',
  'list.scrollHeight',
  'list.clientHeight',
  'viewport.scrollTop',
  'viewport.scrollLeft',
])('recognises %s as DOM measurement', (code) => {
  expect(DOM_MEASUREMENT.test(code)).toBe(true)
})

const colorCss = readFileSync(resolve(src, 'pillars/color.css'), 'utf8')
const COLOR_OUTPUT = /(--ts-color-[a-z-]+):\s*([^;]+);/g
const COLOR_VARIABLE = /var\((--ts-color-[a-z-]+)\)/g
const ATTRIBUTE = /\[data-([a-z]+)="([^"]+)"\]/g

function cascadeColor(attributes: Record<string, string>): Record<string, string> {
  const rules = [...colorCss.matchAll(/([^{}]+)\{([^{}]*)\}/g)].flatMap(([, selectors = '', body = '']) =>
    selectors.split(',').map((selector) => {
      const parts = [...selector.matchAll(ATTRIBUTE)]
      const root = selector.trim() === ':root'
      const matches = root || (parts.length > 0 && parts.every(([, name = '', value]) => attributes[name] === value))
      return { matches, specificity: root ? 1 : parts.length, body }
    }),
  )
  const declared = new Map<string, string>()
  for (const { body } of rules.filter((rule) => rule.matches).sort((a, b) => a.specificity - b.specificity)) {
    for (const [, name = '', value = ''] of body.matchAll(COLOR_OUTPUT)) declared.set(name, value.trim())
  }
  const computed = (name: string): string =>
    (declared.get(name) ?? `unset ${name}`).replace(COLOR_VARIABLE, (_, reference: string) => computed(reference))
  return Object.fromEntries([...declared.keys()].map((name) => [name.replace('--ts-color-', ''), computed(name)]))
}

it('keeps color.css equal to the output of the color generator', () => {
  expect(colorCss).toBe(renderColorCss())
})

it('keeps the list of accent colors equal to the output of the color generator', () => {
  expect(readFileSync(resolve(src, 'theme/accents.ts'), 'utf8')).toBe(renderAccents())
})

it.each(MODES.flatMap((mode) => ACCENTS.flatMap((accent) => NEUTRALS.map((neutral) => [mode, accent, neutral] as const))))(
  'gives every color role its palette value in %s mode with the %s accent and %s black',
  (mode, accent, neutral) => {
    expect(cascadeColor({ mode, accent, neutral })).toEqual(Object.fromEntries(colorRoles(mode, accent, neutral)))
  },
)

it.each([
  [{}, 'light', 'contrast'],
  [{ mode: 'dark' }, 'dark', 'contrast'],
  [{ accent: 'violet' }, 'light', 'violet'],
  [{ mode: 'dark', accent: 'violet' }, 'dark', 'violet'],
] as const)('falls back to the default inputs for %o', (attributes, mode, accent) => {
  expect(cascadeColor(attributes)).toEqual(Object.fromEntries(colorRoles(mode, accent, DEFAULT_NEUTRAL)))
})

const engineCss = ENGINES.map((engine) => readFileSync(resolve(src, `pillars/${engine}.css`), 'utf8')).join('\n')
const ROOT_CHOICES: Readonly<Record<string, string>> = { ...THEME_CONFIG.defaults, mode: 'light' } satisfies Choices
const SCRIPT_RESOLVED_CHOICES: Readonly<Record<string, string>> = { mode: 'system' } satisfies Partial<Choices>
const RULED_CHOICES = Object.entries(THEME_CONFIG.axes).flatMap(([axis, values]) =>
  values
    .filter((value) => value !== ROOT_CHOICES[axis] && value !== SCRIPT_RESOLVED_CHOICES[axis])
    .map((value) => [axis, value] as const),
)

it.each(RULED_CHOICES)('gives the theme choice %s=%s a rule in the engine CSS', (axis, value) => {
  expect(engineCss).toMatch(new RegExp(`\\[data-${axis}=(["'])${value}\\1\\]`))
})

const AXES: Readonly<Record<string, readonly string[]>> = THEME_CONFIG.axes
const ENGINE_ATTRIBUTE = /\[data-([a-z]+)=(["'])([^"']+)\2\]/g
const AXIS_RULES = [...engineCss.matchAll(ENGINE_ATTRIBUTE)]
  .map(([, axis = '', , value = '']) => [axis, value] as const)
  .filter(([axis]) => Object.hasOwn(AXES, axis))

it('rules the engine CSS only for values of the theme axes', () => {
  expect(AXIS_RULES.length).toBeGreaterThan(0)
  expect(AXIS_RULES.filter(([axis, value]) => !AXES[axis]?.includes(value))).toEqual([])
})

const LAB_APP = resolve(repo, 'apps/docs/app/lab')
const CONTENT = resolve(repo, 'apps/docs/content')
const COMPONENT_IMPORT = /from '@mattymroz\/tessera\/([a-z-]+)'/g
const LOCAL_IMPORT = /from '(\.{1,2}\/[^']+)'/g
const MIN_LAB_PAGES = 2
const MIN_VARIANTS = 2
const UNCOUNTED_PAGES: readonly string[] = ['stress', 'proposals']
const COMPONENTS = readdirSync(resolve(src, 'components'))
const ALL_LAB_PAGES = readdirSync(LAB_APP, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile() && entry.name === 'page.tsx')
  .map((entry) => resolve(entry.parentPath, entry.name))

function countedPages(pages: readonly string[]): string[] {
  return pages.filter((page) => !UNCOUNTED_PAGES.includes(relative(LAB_APP, dirname(page)).replaceAll('\\', '/')))
}

const LAB_PAGES = countedPages(ALL_LAB_PAGES)

function localModule(from: string, specifier: string): string | undefined {
  return ['.tsx', '.ts'].map((extension) => resolve(dirname(from), `${specifier}${extension}`)).find((file) => existsSync(file))
}

function modulesReachedFrom(file: string, seen: Set<string> = new Set()): Set<string> {
  seen.add(file)
  for (const [, specifier = ''] of readFileSync(file, 'utf8').matchAll(LOCAL_IMPORT)) {
    const next = localModule(file, specifier)
    if (next && !seen.has(next)) modulesReachedFrom(next, seen)
  }
  return seen
}

function componentsReachedFrom(file: string): Set<string> {
  return new Set([...modulesReachedFrom(file)].flatMap((module) => [...readFileSync(module, 'utf8').matchAll(COMPONENT_IMPORT)].map(([, name = '']) => name)))
}

it('finds the components and the lab pages it checks for coverage', () => {
  expect(COMPONENTS.length).toBeGreaterThan(0)
  expect(LAB_PAGES.length).toBeGreaterThanOrEqual(MIN_LAB_PAGES)
})

it('leaves the stress scene and the proposals page out of the lab pages that count', () => {
  const pages = ['stress', 'proposals', 'edges', 'components'].map((path) => resolve(LAB_APP, path, 'page.tsx'))
  expect(countedPages(pages)).toEqual(pages.slice(2))
})

it.each(COMPONENTS)('documents %s in docs/ and gives it a page with a preview, variants, one recommendation and its props', async (name) => {
  expect(existsSync(resolve(packageRoot, 'docs', `${name}.md`))).toBe(true)
  const { doc } = (await import(resolve(CONTENT, name, 'doc.ts'))) as { doc: ComponentDoc }
  expect(doc.name).toBe(name)
  expect(doc.summary).not.toBe('')
  expect(doc.variants.length).toBeGreaterThanOrEqual(MIN_VARIANTS)
  expect(doc.variants.filter(({ pick }) => pick)).toHaveLength(1)
  expect(doc.variants.filter(({ good, bad }) => good.length === 0 || bad.length === 0)).toEqual([])
  expect(doc.parts.length).toBeGreaterThan(0)
  const demos = readFileSync(resolve(CONTENT, name, 'demos.tsx'), 'utf8')
  const wanted = ['Preview', ...doc.variants.map(({ demo }) => demo), ...doc.examples.map(({ demo }) => demo)]
  expect(wanted.filter((demo) => !demos.includes(`export function ${demo}(`))).toEqual([])
})

const LAB_SECTIONS = readdirSync(resolve(LAB_APP, 'components/sections')).map((file) => file.replace(/\.tsx$/, ''))
const SITE = resolve(repo, 'apps/docs/site')
const HOME = resolve(repo, 'apps/docs/app/page.tsx')

it.each(COMPONENTS.filter((name) => LAB_SECTIONS.includes(name)))('keeps %s on at least two lab pages', (name) => {
  expect(LAB_PAGES.filter((page) => componentsReachedFrom(page).has(name)).length).toBeGreaterThanOrEqual(MIN_LAB_PAGES)
})

it.each(COMPONENTS)('shows %s beside other elements, outside its own page and the edges screen', (name) => {
  const others = readdirSync(CONTENT)
    .filter((page) => page !== name && !page.includes('.'))
    .map((page) => resolve(CONTENT, page, 'demos.tsx'))
  const site = shippedSources(SITE).map((file) => resolve(SITE, file))
  expect([HOME, ...others, ...site].some((file) => componentsReachedFrom(file).has(name))).toBe(true)
})

const ELEMENT_PROPS = /(Unstyled<)?(?:Base\w+\.([\w.]+)\.Props\b|ComponentProps<'[a-z\d]+'>|HTMLAttributes<\w+>)/g
const ELEMENTLESS_PARTS = new Set(['Root', 'SubmenuRoot'])

function openElementProps(files: Readonly<Record<string, string>>): string[] {
  return Object.entries(files).flatMap(([file, code]) =>
    [...code.matchAll(ELEMENT_PROPS)].filter(([, closed, part]) => !closed && !(part && ELEMENTLESS_PARTS.has(part))).map(([text]) => `${file}: ${text}`),
  )
}

it('finds the element props that skip Unstyled and accepts the element-less Base UI roots', () => {
  expect(openElementProps({
    'components/a.tsx': 'type A = Unstyled<BaseMenu.Popup.Props>; type B = Unstyled<ComponentProps<\'div\'>, \'children\'>; type C = BaseMenu.Root.Props',
    'components/b.tsx': "type D = Omit<BaseMenu.Item.Props, 'className' | 'style' | 'render'>; type E = Omit<ComponentProps<'span'>, 'style'>; type F = HTMLAttributes<HTMLElement>",
  })).toEqual([
    'components/b.tsx: BaseMenu.Item.Props',
    "components/b.tsx: ComponentProps<'span'>",
    'components/b.tsx: HTMLAttributes<HTMLElement>',
  ])
})

it('closes className, style and render through the one Unstyled type on every element and Base UI part a component takes', () => {
  expect(APPEARANCE_PROPS).toEqual(['className', 'style', 'render'])
  const files = Object.fromEntries(
    shippedSources(src)
      .filter((file) => file.startsWith('components/') || LOGIC.test(file))
      .map((file) => [file, readFileSync(resolve(src, file), 'utf8')]),
  )
  expect(Object.values(files).some((code) => [...code.matchAll(ELEMENT_PROPS)].length > 0)).toBe(true)
  expect(openElementProps(files)).toEqual([])
})

const eslintConfig = readFileSync(resolve(repo, 'eslint.config.js'), 'utf8')
const CONFIG_BLOCK = /\n {2}\{\n([\s\S]*?)\n {2}\}/g
const BLOCK_NAME = /name: '([^']+)',/
const RULE_DISABLED = /:\s*(?:'off'|"off"|0(?![\d.]))/
const LAB_BLOCKS: Readonly<Record<string, string>> = {
  'lab/tessera-consumer': "files: ['apps/docs/**/*.{js,mjs,ts,tsx}'], extends: [tessera.configs.recommended],",
  'lab/foundation-draws-engine-outputs-inline':
    "files: ['apps/docs/app/lab/foundation/page.tsx'], rules: { 'tessera/no-local-appearance': 'off' },",
  'lab/proposals-draw-prototypes-locally':
    "files: ['apps/docs/app/lab/proposals/**/*.tsx'], rules: { 'tessera/no-local-appearance': 'off', 'tessera/no-local-css': 'off' },",
  'lab/bare-recipes':
    "files: ['apps/docs/app/lab/foundation/page.tsx', 'apps/docs/app/lab/edges/indicator-samples.tsx', 'apps/docs/app/lab/proposals/**/*.tsx', 'apps/docs/app/lab/stress/page.tsx'], rules: { 'tessera/no-rebuilt-elements': 'off', 'tessera/no-touching-controls': 'off' },",
  'lab/pillar-pages-draw-pillar-outputs':
    "files: ['apps/docs/site/pillars/paint.tsx', 'apps/docs/site/pillars/color-*.tsx'], rules: { 'tessera/no-local-appearance': 'off', 'tessera/no-local-css': 'off' },",
  'lab/first-frame-probe':
    "files: ['apps/docs/tests/lab.spec.ts'], rules: { 'tessera/compositor-motion': [ 'error', { animationFrameReason: 'the anti-FOUC test reads the theme attributes in the first rendering frame' }, ], },",
  'lab/tooltip-frame-probe':
    "files: ['apps/docs/tests/tooltip.spec.ts'], rules: { 'tessera/compositor-motion': [ 'error', { animationFrameReason: 'the tooltip guards read the shown tooltip in every rendering frame' }, ], },",
  'lab/sliding-frame-probe':
    "files: ['apps/docs/tests/sliding.spec.ts'], rules: { 'tessera/compositor-motion': [ 'error', { animationFrameReason: 'the sliding guards read the pill and the menus in every rendering frame' }, ], },",
}

it('configures the lab with the consumer plugin, one rule turned off for the foundation page, the appearance rules turned off for the proposals prototypes and the drawings of the pillar pages, the element rules turned off for bare recipes, and one rule configured for each frame probe', () => {
  const blocks = [...eslintConfig.matchAll(CONFIG_BLOCK)].map(([, body = '']) => body.replace(/\s+/g, ' ').trim())
  const lab = blocks.filter((body) => body.includes('apps/docs'))
  expect(Object.fromEntries(lab.map((body) => [BLOCK_NAME.exec(body)?.[1], body.replace(BLOCK_NAME, '').trim()]))).toEqual(LAB_BLOCKS)
  expect(blocks.filter((body) => RULE_DISABLED.test(body))).toEqual([
    `name: 'lab/foundation-draws-engine-outputs-inline', ${LAB_BLOCKS['lab/foundation-draws-engine-outputs-inline']}`,
    `name: 'lab/proposals-draw-prototypes-locally', ${LAB_BLOCKS['lab/proposals-draw-prototypes-locally']}`,
    `name: 'lab/bare-recipes', ${LAB_BLOCKS['lab/bare-recipes']}`,
    `name: 'lab/pillar-pages-draw-pillar-outputs', ${LAB_BLOCKS['lab/pillar-pages-draw-pillar-outputs']}`,
  ])
})

const TIME_LITERAL =
  /\b(?:animate|setTimeout)\([^\n]*,\s*-?\d*\.?\d+\s*\)(?!['"`])|\b(?:duration|delay|endDelay)\s*:\s*-?\.?\d|(['"`])-?\d*\.?\d+m?s\1/
const SAMPLE_STEP_CONSTANT = /^export const SAMPLE_STEP = 1 \/ 60$/m

it('takes every motion time in lib from the motion engine', () => {
  const lib = shippedSources(src).filter((file) => LOGIC.test(file))
  expect(lib).toContain(SINGLE_CHOICE)
  expect(lib.filter((file) => TIME_LITERAL.test(readFileSync(resolve(src, file), 'utf8')))).toEqual([])
})

const MOTION_TIME_OUTPUT = /^--ts-motion-(?:duration-|ease-|choice-|press-hold)/
const MOTION_DECLARATION = /(--ts-motion-[a-z-]+):\s*([^;]+);/g
const CSS_TIME_LITERAL = /(?:transition|animation)[a-z-]*:[^;]*(?<![\w.-])\d*\.?\d+m?s\b/

function stylesheets(directory: string): string[] {
  return readdirSync(directory, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.css'))
    .map((entry) => relative(directory, resolve(entry.parentPath, entry.name)).replaceAll('\\', '/'))
}

it('gives every time output of the motion engine a consumer and keeps every time of CSS in the engine', () => {
  const engine = readFileSync(resolve(src, 'pillars/motion.css'), 'utf8')
  const declared = [...engine.matchAll(MOTION_DECLARATION)].map(([, name = '', value = '']) => ({ name, value }))
  const outputs = [...new Set(declared.map(({ name }) => name))].filter((name) => MOTION_TIME_OUTPUT.test(name))
  const outside = [...stylesheets(src).filter((file) => file !== 'pillars/motion.css'), ...shippedSources(src)]
    .map((file) => readFileSync(resolve(src, file), 'utf8'))
    .join('\n')
  const read = (name: string, text: string): boolean => new RegExp(`${name}(?![a-z-])`).test(text)
  const used = (name: string, seen: ReadonlySet<string> = new Set()): boolean =>
    read(name, outside) ||
    declared.some((other) => !seen.has(other.name) && other.name !== name && read(name, other.value) && used(other.name, new Set([...seen, name])))
  expect(outputs.filter((name) => !used(name))).toEqual([])
  expect(outputs.length).toBeGreaterThan(0)
  expect(stylesheets(src).filter((file) => file !== 'pillars/motion.css' && CSS_TIME_LITERAL.test(readFileSync(resolve(src, file), 'utf8')))).toEqual([])
})

it('reads the modality of the page in no style, because a change on the root would restyle the whole document', () => {
  const styles = stylesheets(src).map((file) => readFileSync(resolve(src, file), 'utf8'))
  expect(styles.length).toBeGreaterThan(0)
  expect(styles.filter((css) => css.includes(INPUT_CONFIG.pageAttribute))).toEqual([])
})

it('names the sampling step of the choice flight as the one time constant in lib', () => {
  expect(readFileSync(resolve(src, 'sliding/edges.ts'), 'utf8')).toMatch(SAMPLE_STEP_CONSTANT)
})

it.each([
  'popup.animate(frames, 150)',
  "popup.animate([{ transform: 'none' }], 0.15)",
  'setTimeout(lift, 100)',
  '{ duration: 150, easing }',
  '{ easing, delay: 50 }',
  "const hold = '100ms'",
  'const slide = ".15s"',
])('recognises %s as a time literal', (code) => {
  expect(TIME_LITERAL.test(code)).toBe(true)
})

it.each([
  "popup.animate([{ transform: 'translate(0, 0)' }], { duration: follow, easing: ease })",
  'setTimeout(lift, delay)',
  '{ duration: flight.duration, easing: flight.easing }',
  'const SAMPLE_STEP = 1 / 60',
])('accepts %s', (code) => {
  expect(TIME_LITERAL.test(code)).toBe(false)
})

const fixtures = resolve(import.meta.dirname, 'fixtures')
const goodFixture = resolve(fixtures, 'good')
const badFixture = resolve(fixtures, 'bad')

it('finds a rule for every tone in control, row and surface, a raised rule with a tone in control and a border, a local border, an outline or an inset shadow in a tone rule of surface', () => {
  expect(toneProblems(goodFixture)).toEqual([])
  expect(toneProblems(badFixture)).toEqual([
    "control: no rule for data-tone='neutral'",
    "control: no rule for data-tone='accent'",
    "control: no rule for data-tone='danger'",
    "control: no rule for data-tone='success'",
    "control: no rule for data-tone='warning'",
    "control: no rule for data-tone='info'",
    'control: no rule for raised with a tone',
    "row: no rule for data-tone='accent'",
    "row: no rule for data-tone='danger'",
    "row: no rule for data-tone='success'",
    "row: no rule for data-tone='warning'",
    "row: no rule for data-tone='info'",
    "surface: no rule for data-tone='neutral'",
    "surface: no rule for data-tone='accent'",
    "surface: no rule for data-tone='success'",
    "surface: no rule for data-tone='warning'",
    "surface: no rule for data-tone='info'",
    'surface: border-color in a tone rule',
    'surface: --_border in a tone rule',
    'surface: outline in a tone rule',
    'surface: box-shadow in a tone rule',
  ])
})

it('gives every tone a rule in control, row and surface, a raised rule with a tone in control and no border in a tone rule of surface', () => {
  expect(toneProblems(src)).toEqual([])
})

it('finds every container width that no recipe or component queries', () => {
  expect(containerWidthProblems(goodFixture)).toEqual([])
  expect(containerWidthProblems(badFixture)).toEqual(['unused container width: narrow'])
})

it('queries every container width in a recipe or a component', () => {
  expect(containerWidthProblems(src)).toEqual([])
})

it('finds every instance key missing from the size engine registry, registered with another syntax or inherited', () => {
  expect(instanceRegistryProblems(goodFixture)).toEqual([])
  expect(instanceRegistryProblems(badFixture)).toEqual([
    '--ts-i-value: syntax <length>',
    '--ts-i-value: inherits true',
    '--ts-i-start: missing',
    '--ts-i-x: missing',
    '--ts-i-y: missing',
    '--ts-i-inline-size: inherits missing',
    '--ts-i-block-size: missing',
    '--ts-i-spare: missing',
    '--ts-i-press-center: missing',
    '--ts-i-tip-x: missing',
    '--ts-i-tip-y: missing',
    '--ts-i-tip-width: missing',
    '--ts-i-tip-arrow: missing',
    '--ts-i-tip-room: missing',
    '--ts-i-tip-squish: missing',
    '--ts-i-stretch: missing',
    '--ts-i-color: missing',
    '--ts-i-extra: not in INSTANCE_KEYS',
  ])
})

it('registers exactly the instance keys in the size engine', () => {
  expect(instanceRegistryProblems(src)).toEqual([])
})

it('finds every value of a subtree axis that the engines rule only on :root', () => {
  expect(subtreeAxisProblems(goodFixture, { size: ['xs'], motion: ['on'] })).toEqual([])
  expect(subtreeAxisProblems(badFixture, { size: ['xs'], corners: ['square'] })).toEqual([
    'size=xs: no engine rule outside :root',
    'corners=square: no engine rule outside :root',
  ])
})

it('gives every value of every subtree axis an engine rule outside :root', () => {
  const subtree = Object.fromEntries(THEME_CONFIG.subtreeAxes.map((axis) => [axis, THEME_CONFIG.axes[axis]]))
  expect(Object.keys(subtree).length).toBeGreaterThan(0)
  expect(subtreeAxisProblems(src, subtree)).toEqual([])
})

function missingEdgeSections(components: readonly string[], page: string): string[] {
  return components.filter((name) => !new RegExp(`data-edge-component=(["'])${name}\\1`).test(page))
}

it('finds every component without a section on the edges screen', () => {
  expect(missingEdgeSections(['button', 'text'], `<section data-edge-component='button' /><section data-edge-component="text" />`)).toEqual([])
  expect(missingEdgeSections(['button', 'heading'], '<section data-edge-component="button" /><section data-edge-component="heading-large" />')).toEqual([
    'heading',
  ])
})

it('gives every component a section on the edges screen', () => {
  const screen = [...modulesReachedFrom(resolve(LAB_APP, 'edges/page.tsx'))].map((file) => readFileSync(file, 'utf8')).join('\n')
  expect(missingEdgeSections(COMPONENTS, screen)).toEqual([])
})

const TIME_CONSTANTS = [
  'HOLD_PACE',
  'PREVIEW_CLOSE_DELAY',
  'PREVIEW_OPEN_DELAY',
  'TOO_OFTEN',
  'SAMPLE_STEP',
  'DONE_SHOWN',
  'FAILED_SHOWN',
  'HOLD_TIME',
  'SUBMENU_REST',
  'TOOLTIP_OPEN_DELAY',
  'TOOLTIP_GROUP_GRACE',
  'TOOLTIP_CLOSE_DELAY',
  'TYPEAHEAD_RESET',
]
const NUMERIC_CONSTANT = /^\s*(?:export )?const ([A-Za-z_$][\w$]*)(?::\s*number)? = [\d\s.+*/()e-]+$/gm
const TIME_USE =
  /\b(?:setTimeout|setInterval)\([^\n]*?,\s*([A-Za-z_$][\w$]*)\s*\)|\b(?:duration|delay|closeDelay|endDelay|grace|timeout)\s*(?::|=\{)\s*([A-Za-z_$][\w$]*)\b/g
const CONSTANT_NAME = /^[A-Z][A-Z\d_]*$/

function numericConstants(entries: readonly (readonly [string, string])[]): Set<string> {
  return new Set(entries.flatMap(([, code]) => [...code.matchAll(NUMERIC_CONSTANT)].map(([, name = '']) => name)))
}

const SAMPLE_TIMES = ['SAMPLE_STEP', 'SUBMENU_REST', 'TOOLTIP_OPEN_DELAY', 'TOOLTIP_GROUP_GRACE', 'TOOLTIP_CLOSE_DELAY', 'TYPEAHEAD_RESET']

function timeConstantProblems(files: Readonly<Record<string, string>>, listed: readonly string[] = SAMPLE_TIMES): string[] {
  const entries = Object.entries(files)
  const defined = numericConstants(entries.filter(([file]) => LOGIC.test(file)))
  const numeric = numericConstants(entries)
  const timed = new Set(entries.flatMap(([, code]) => [...code.matchAll(TIME_USE)].map(([, call, option]) => call ?? option ?? '')))
  const constant = (name: string): boolean => CONSTANT_NAME.test(name) || numeric.has(name)
  return [
    ...listed.filter((name) => !defined.has(name)).map((name) => `${name}: no numeric constant in lib`),
    ...[...timed].filter((name) => constant(name) && !listed.includes(name)).map((name) => `${name}: time constant outside the list`),
  ]
}

it('accepts the listed time constants defined in lib and used by lib and components', () => {
  expect(timeConstantProblems({
    'sliding/edges.ts': 'export const SAMPLE_STEP = 1 / 60\nconst MAX_SAMPLES = 600',
    'sliding/motion.ts': 'export const MILLISECONDS_PER_SECOND = 1000',
    'sliding/popup-flight.ts': 'export function menuGrace(motion: Motion): number {\n  return motion.hoverOut\n}',
    'components/menu/submenu-pointer.ts': 'export const SUBMENU_REST = 100\nrest = window.setTimeout(choose, SUBMENU_REST)',
    'components/tooltip/tip-group.ts':
      'export const TOOLTIP_OPEN_DELAY = 400\nexport const TOOLTIP_GROUP_GRACE: number = 400\nexport const TOOLTIP_CLOSE_DELAY = 100\nopening = window.setTimeout(open, TOOLTIP_OPEN_DELAY)\nclosing = window.setTimeout(hide, TOOLTIP_CLOSE_DELAY)',
    'behavior/collection.ts': "export const TYPEAHEAD_RESET = 500\nif (now - last > TYPEAHEAD_RESET) buffer = ''",
    'behavior/press.ts': 'timer = setTimeout(lift, delay)',
    'components/menu/menu.tsx': 'createPopupFlight({ grace: menuGrace })',
  })).toEqual([])
})

it('finds a listed time constant missing from lib and a time constant outside the list', () => {
  expect(timeConstantProblems({
    'sliding/edges.ts': 'export const SAMPLE_STEP = 1 / 60',
    'sliding/popup-flight.ts': 'const HOLD = 300\nsetTimeout(release, HOLD)',
    'components/menu/menu.tsx': 'const SWITCH_DELAY = 150\ncreatePopupFlight({ grace: SWITCH_DELAY })',
    'components/tooltip/tooltip.tsx':
      '<BaseTooltip.Provider timeout={OPEN_WINDOW}>{children}</BaseTooltip.Provider>\n<BaseTooltip.Trigger closeDelay={LEAVE_WINDOW} />',
    'components/text/text.tsx': 'const TOOLTIP_GROUP_GRACE = 400',
    'behavior/press.ts': 'function hold() {\n  const wait = 300\n  setTimeout(lift, wait)\n}',
    'parts/scope.ts': 'const holdTime: number = 0.3e3\nanimate(frames, { duration: holdTime })',
  })).toEqual([
    'SUBMENU_REST: no numeric constant in lib',
    'TOOLTIP_OPEN_DELAY: no numeric constant in lib',
    'TOOLTIP_GROUP_GRACE: no numeric constant in lib',
    'TOOLTIP_CLOSE_DELAY: no numeric constant in lib',
    'TYPEAHEAD_RESET: no numeric constant in lib',
    'HOLD: time constant outside the list',
    'SWITCH_DELAY: time constant outside the list',
    'OPEN_WINDOW: time constant outside the list',
    'LEAVE_WINDOW: time constant outside the list',
    'wait: time constant outside the list',
    'holdTime: time constant outside the list',
  ])
})

const SHIPPED_CODE: Readonly<Record<string, string>> = Object.fromEntries(
  shippedSources(src).map((file) => [file, readFileSync(resolve(src, file), 'utf8')]),
)

it('defines the listed time constants in lib and times nothing in lib or components with another constant', () => {
  expect(Object.keys(SHIPPED_CODE)).toContain(SINGLE_CHOICE)
  expect(timeConstantProblems(SHIPPED_CODE, TIME_CONSTANTS)).toEqual([])
})

const INSTANCE_WRITE = /(?<!function\s+)\bwriteInstance\(/

function instanceWriterProblems(files: Readonly<Record<string, string>>): string[] {
  return Object.entries(files)
    .filter(([file, code]) => LOGIC.test(file) && !MEASURING_FILES.includes(file) && INSTANCE_WRITE.test(code))
    .map(([file]) => `${file}: writeInstance outside the measuring files`)
}

it('accepts writeInstance in the measuring files and in components', () => {
  expect(instanceWriterProblems({
    'parts/instance.ts': 'export function writeInstance(element: HTMLElement, values: InstanceValues): void {}',
    'sliding/pill.ts': "writeInstance(pill, { '--ts-i-inline-size': `${box.width}px` })",
    'components/progress/progress.tsx': "writeInstance(fill, { '--ts-i-value': value })",
  })).toEqual([])
})

it('finds writeInstance in a lib file outside the measuring files', () => {
  expect(instanceWriterProblems({
    'parts/scope.ts': "writeInstance(popup, { '--ts-i-inline-size': `${rect.width}px` })",
    'behavior/collection.ts': "import { writeInstance } from './instance'\nwriteInstance(button, values)",
  })).toEqual(['parts/scope.ts: writeInstance outside the measuring files', 'behavior/collection.ts: writeInstance outside the measuring files'])
})

it('writes instance values from lib only in the measuring files', () => {
  expect(Object.values(SHIPPED_CODE).some((code) => INSTANCE_WRITE.test(code))).toBe(true)
  expect(instanceWriterProblems(SHIPPED_CODE)).toEqual([])
})

it.each([
  ['a text child', 'export const A = () => <button>Cancel</button>', 'UI text in JSX'],
  ['a string child', "export const A = () => <span>{'Close'}</span>", 'UI text in JSX'],
  ['a text attribute', 'export const A = () => <button aria-label="Close" />', 'UI text in a text attribute'],
  ['a text attribute in braces', "export const A = () => <input placeholder={'Search'} />", 'UI text in a text attribute'],
  ['a fallback', "export const A = ({ label }) => <b>{label ?? 'Cancel'}</b>", 'UI text as a fallback'],
  ['a default value', "export function A({ cancelLabel = 'Cancel' }) { return <b>{cancelLabel}</b> }", 'UI text as a default value'],
  ['a click on a div', 'export const A = () => <div onClick={go} />', 'onClick on a non-interactive element'],
  ['a click on a span with a static role', 'export const A = () => <span role="group" onClick={go} />', 'onClick on a non-interactive element'],
])('finds %s in a component source', (_, source, rule) => {
  expect(componentSourceProblems(source).map((problem) => problem.rule)).toEqual([rule])
})

it('accepts data attributes, labels from props, clicks on interactive elements and on a composite widget', () => {
  const source = [
    'export const A = ({ label, go }) => (',
    '  <div data-recipe="control" data-variant="ghost" role="radiogroup" onClick={go}>',
    '    <button aria-label={label} onClick={go}>{label}</button>',
    '    <Base.Item onClick={go} />',
    '  </div>',
    ')',
  ].join('\n')
  expect(componentSourceProblems(source)).toEqual([])
})

const OPTIONAL_CONTEXT_REASONS: Readonly<Record<string, string>> = {
  PreviewGroupContext: 'a PreviewCard outside a PreviewCardGroup owns its card, so no group is a state, not a misplaced part',
  ListContext: 'an Item outside an ItemList stands alone, so no list is a state, not a misplaced part',
  BarContext: 'a Tooltip outside a TooltipBar owns its popup, so no bar is a state, not a misplaced part',
  FillContext: 'a menu outside an accent menubar fills its hover pill with the neutral hover step, so no fill is a state, not a misplaced part',
}
const OPTIONAL_CONTEXTS: ReadonlySet<string> = new Set(Object.keys(OPTIONAL_CONTEXT_REASONS))

it.each([
  ['a context with a stand-in default', 'const Group = createContext<Group>({ choose: () => undefined })', 'context with a default value'],
  ['a context made with a real default', 'const Group = createContext(createSingleChoice(null))', 'context with a default value'],
  ['a host context read without useHost', 'function Item() { const group = use(GroupContext) }', 'context read outside useHost'],
])('finds %s', (_, source, rule) => {
  expect(hostContextProblems(source, OPTIONAL_CONTEXTS).map((problem) => problem.rule)).toEqual([rule])
})

it('accepts a null host context read by useHost, the readers in lib/slot.ts and a named optional context', () => {
  const source = [
    'const GroupContext = createContext<Group | null>(null)',
    'function Item() { const group = useHost(GroupContext, "Group", "Item") }',
    'function useHost(context) { return use(context) }',
    'function usePart(host) { return use(SlotHost) === host }',
    'function Tooltip() { const bar = use(BarContext) }',
  ].join('\n')
  expect(hostContextProblems(source, OPTIONAL_CONTEXTS)).toEqual([])
})

it('gives every context of lib and components a null default and reads every host context through useHost', () => {
  const files = shippedSources(src).filter((file) => file.startsWith('components/') || LOGIC.test(file))
  const problems = files.flatMap((file) =>
    hostContextProblems(readFileSync(resolve(src, file), 'utf8'), OPTIONAL_CONTEXTS, file).map((problem) => `${file}:${problem.line} ${problem.rule}: ${problem.text}`),
  )
  expect(files.some((file) => readFileSync(resolve(src, file), 'utf8').includes('useHost('))).toBe(true)
  expect(problems).toEqual([])
})

it('keeps every component free of UI text and of clicks on non-interactive elements', () => {
  const files = shippedSources(resolve(src, 'components')).filter((file) => file.endsWith('.tsx'))
  expect(files.length).toBeGreaterThan(0)
  const problems = files.flatMap((file) =>
    componentSourceProblems(readFileSync(resolve(src, 'components', file), 'utf8'), file).map((problem) => `${file}:${problem.line} ${problem.rule}: ${problem.text}`),
  )
  expect(problems).toEqual([])
})
