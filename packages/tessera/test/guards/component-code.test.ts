import { expect, test } from 'vitest'
import { findBuiltInWords, findClassNames } from './component-code'
import { findSources } from './sources'

const BESIDE_CODE = /\.(?:test|spec|doc|demo)\.tsx?$/
const CODE = findSources(/^components\/.+\.tsx?$/).filter(({ path }) => !BESIDE_CODE.test(path))

const WRITTEN = `
export function Close({ label, kind, count, icon }) {
  return (
    <button aria-label="Close" title={label ?? 'Close it'} type="button" data-look="ghost" closeLabel={\`Close \${label}\`}>
      Close
      {'Now'}
      {kind === 'big' ? 'Big' : icon}
      {kind === 'small' && <i>{count}</i>}
      <>{count + ' files'} · </>
    </button>
  )
}`

const EMPTY = `
export function Row({ label, icon, children, onClose }) {
  return (
    <div role="option" aria-label={label} data-kind={kind === 'a' ? 'a' : 'b'}>
      {icon} {children}
      {read('--ts-size-cell')}
      <button type="button" aria-label={closeLabel} onClick={() => onClose('row')} />
    </div>
  )
}`

test('elements have no className', () => {
  if (CODE.length === 0) process.stdout.write('No element is built yet, so the code of elements was not checked\n')
  expect(CODE.flatMap(findClassNames)).toEqual([])
})

test('className in a prop, in a type and in the props that are left is found', () => {
  const text = "type Props = Omit<Native, 'className'>\nconst { className, ...rest } = props\n<div className=\"x\" />"
  expect(findClassNames({ path: 'components/x/x.tsx', text })).toEqual([1, 2, 3].map((line) => `components/x/x.tsx:${line}: className`))
})

test('elements have no words of their own', () => {
  expect(findBuiltInWords(CODE)).toEqual([])
})

test('words between tags, in expressions and in names for a reader are found', () => {
  expect(findBuiltInWords([{ path: 'x.tsx', text: WRITTEN }]).toSorted()).toEqual([
    'x.tsx:4: "Close"',
    "x.tsx:4: 'Close it'",
    'x.tsx:4: `Close ${label}`',
    'x.tsx:5: Close',
    "x.tsx:6: 'Now'",
    "x.tsx:7: 'Big'",
    "x.tsx:9: ' files'",
    'x.tsx:9: ·',
  ])
})

test('names from the application, roles, axes and calls stay', () => {
  expect(findBuiltInWords([{ path: 'x.tsx', text: EMPTY }])).toEqual([])
})
