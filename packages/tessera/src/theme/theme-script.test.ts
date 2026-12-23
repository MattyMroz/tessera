import { resolve } from 'node:path'
import { runInNewContext } from 'node:vm'
import { rolldown } from 'rolldown'
import { expect, test } from 'vitest'
import { THEME, type Choices } from './choices'

type Page = { readonly attributes: Readonly<Record<string, string>>; readonly styles: Readonly<Record<string, string>> }

type ScriptProps = Readonly<Record<string, unknown>> & { readonly dangerouslySetInnerHTML: { readonly __html: string } }

type Script = { readonly text: string; readonly given: string }

const TARGETS = ['esnext', 'es2017', 'es2015']

async function buildFor(target: string): Promise<string> {
  const bundle = await rolldown({ input: resolve(import.meta.dirname, 'theme-script.ts'), external: ['react'], transform: { target } })
  const { output } = await bundle.generate({ format: 'cjs', minify: true })
  await bundle.close()
  return output[0].code
}

function writeScript(code: string, app: Choices): Script {
  const written: Script[] = []
  const createElement = (_: string, props: ScriptProps): void => {
    written.push({ text: props.dangerouslySetInnerHTML.__html, given: String(props[THEME.scriptAttribute]) })
  }
  runInNewContext(`${code}\nexports.ThemeScript(${JSON.stringify(app)})`, { exports: {}, require: () => ({ createElement }) })
  const [script] = written
  if (!script) throw new Error('Nothing was written')
  return script
}

function run({ text, given }: Script, saved: string, isDark: boolean): Page {
  const attributes: Record<string, string> = {}
  const styles: Record<string, string> = {}
  runInNewContext(text, {
    CSS: { supports: () => true },
    localStorage: { getItem: (key: string) => (key === THEME.storageKey ? saved : null) },
    matchMedia: () => ({ matches: isDark }),
    document: {
      currentScript: { getAttribute: (name: string) => (name === THEME.scriptAttribute ? given : null) },
      documentElement: {
        getAttribute: (name: string) => attributes[name] ?? null,
        setAttribute: (name: string, value: string) => Object.assign(attributes, { [name]: value }),
        style: { getPropertyValue: (name: string) => styles[name] ?? '', setProperty: (name: string, value: string) => Object.assign(styles, { [name]: value }) },
      },
    },
  })
  return { attributes, styles }
}

test.each(TARGETS)('the script stands on its own after a build for %s', async (target) => {
  const code = await buildFor(target)
  expect(run(writeScript(code, { accent: 'blue', size: 'lg' }), '{"accent":"#ff5500","corners":"sm"}', true)).toEqual({
    attributes: { 'data-mode': 'dark', 'data-accent': 'custom', 'data-corners': 'sm', 'data-size': 'lg', 'data-motion': 'on', 'data-platform': 'app' },
    styles: { [THEME.ownAccent.variable]: '#ff5500' },
  })
})
