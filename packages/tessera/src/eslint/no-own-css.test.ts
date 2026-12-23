import { ruleTester } from '../../test/guards/rule-tester.ts'
import { noOwnCss } from './no-own-css.ts'

const file = [{ messageId: 'file' }]

ruleTester.run('no-own-css', noOwnCss, {
  valid: [
    "import '@mattymroz/tessera/tessera.css'",
    "import 'katex/dist/katex.min.css'",
    "import '@xyflow/react/dist/style.css'",
    "import { Button } from './button'",
    '<><link rel="stylesheet" href="https://cdn.example.com/a.css" /><link rel="icon" href="/icon.svg" /></>',
    "import styles from './look.txt'",
  ],
  invalid: [
    { code: "import './app.css'", errors: file },
    { code: "import look from '../look.module.scss'", errors: file },
    { code: "import '@/styles/app.css'", errors: file },
    { code: "import '/src/app.css?inline'", errors: file },
    { code: "export { default } from './look.module.css'", errors: file },
    { code: "export * from './look.css'", errors: file },
    { code: "await import('./look.css')", errors: file },
    { code: "require('./look.styl')", errors: file },
    { code: "import 'tailwindcss/index.css'", errors: [{ messageId: 'library', data: { name: 'tailwindcss/index.css' } }] },
    { code: "import styled from '@emotion/styled'", errors: [{ messageId: 'library', data: { name: '@emotion/styled' } }] },
    { code: '<style>{".card { gap: 4px }"}</style>', errors: [{ messageId: 'tag', data: { tag: 'style' } }] },
    { code: '<link rel="preload stylesheet" href="/app.css" />', errors: [{ messageId: 'tag', data: { tag: 'link' } }] },
  ],
})
