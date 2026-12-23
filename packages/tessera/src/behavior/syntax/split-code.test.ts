import { expect, test } from 'vitest'
import { LANGUAGE_NAMES, type Language } from './languages'
import { splitCode } from './split-code'

const COMPONENT = `import { Button } from '@mattymroz/tessera/button' // one element
/* a note for the next person */
export function Report({ type, copies = 2 }: ReportProps): string {
  const [open, setOpen] = useState<string>()
  if (!open || copies >= MAX_COPIES) return null
  return <Button busy type="button" onClick={() => setOpen(true)}>Save for later</Button>
}`

const REPORT = `{
  "name": "weekly: report",
  "copies": 2,
  "draft": false // see https://example.com
}`

const SHEET = `@layer base {
  .card:hover > a::after {
    --gap: 12px;
    color: #fafafa;
    margin: calc(1.5em * 2) auto !important;
  }
}`

const PAGE = `<!doctype html>
<!-- a page -->
<input type="text" disabled value='It is "here"'>
<p class="lead">Don't stop for &amp; at the end</p>`

const SCRIPT = `@cache
def read(path: str, limit=10) -> list[str]:
    """Read the lines."""
    if path is None and not limit:
        raise ValueError(f"No {path!r} here")  # nothing
    return [line for line in open(path)]`

const SERVICE = `#[derive(Debug)]
pub fn read<'a>(path: &'a str) -> Result<u8, Error> {
    let first = 'x'; // one letter
    println!("{}", path);
    Ok(0x1F)
}`

const COMMANDS = `# send a report
curl -X POST https://example.com/#top \\
  -H "Authorization: Bearer $TOKEN" | jq .id && echo done
for file in *.md; do cat "$file"; done`

const SETTINGS = `# every Monday
name: weekly report
"on": [push, 2]
steps:
  - uses: actions/checkout@v7
    copies: 2 # both
    draft: true`

const CONFIG = `[tool.report]
name = "weekly"
copies = 2`

function mark(code: string, language: Language): string {
  return splitCode(code, language)
    .map(({ text, kind }) => (kind ? `‹${kind} ${text}›` : text))
    .join('')
}

test('a component keeps its words apart from the words of the page it draws', () => {
  expect(mark(COMPONENT, 'typescript')).toBe(`‹keyword import› { Button } ‹keyword from› ‹string '@mattymroz/tessera/button'› ‹comment // one element›
‹comment /* a note for the next person */›
‹keyword export› ‹keyword function› ‹function Report›({ type, copies ‹keyword =› ‹constant 2› }: ReportProps): ‹constant string› {
  ‹keyword const› [open, setOpen] ‹keyword =› ‹function useState›<‹constant string›>()
  ‹keyword if› (‹keyword !›open ‹keyword ||› copies ‹keyword >=› ‹constant MAX_COPIES›) ‹keyword return› ‹constant null›
  ‹keyword return› <‹function Button› busy ‹constant type›‹keyword =›‹string "button"› ‹constant onClick›‹keyword =›{() ‹keyword =>› ‹function setOpen›(‹constant true›)}>Save for later</‹function Button›>
}`)
})

test.each([
  ['`Hello ${user.name}, ${1 + 2}`', '‹string `Hello ›${user.name}‹string , ›${‹constant 1› ‹keyword +› ‹constant 2›}‹string `›'],
  ['a.replace(/["/]\\//g, b / c / d)', 'a.‹function replace›(‹string /["/]\\//g›, b ‹keyword /› c ‹keyword /› d)'],
  ['{ in: list.from(a), type: b, ...new Set() }', '{ in: list.‹function from›(a), type: b, ...‹keyword new› ‹function Set›() }'],
  ['const a: Map<string, number> = b?.c ?? d', '‹keyword const› a: Map<‹constant string›, ‹constant number›> ‹keyword =› b?.c ‹keyword ??› d'],
  ['<Card icon={<Star />} title="Sign in" />', '<‹function Card› ‹constant icon›‹keyword =›{<‹function Star› />} ‹constant title›‹keyword =›‹string "Sign in"› />'],
  ["{ sizes: ['sm'] as const, last: 1 }", "{ sizes: [‹string 'sm'›] ‹keyword as› ‹keyword const›, last: ‹constant 1› }"],
  ["it isn't closed", "it isn't closed"],
])('typescript: %s', (code, words) => {
  expect(mark(code, 'typescript')).toBe(words)
})

test('names, texts and numbers of data are told apart', () => {
  expect(mark(REPORT, 'json')).toBe(`{
  ‹constant "name"›: ‹string "weekly: report"›,
  ‹constant "copies"›: ‹constant 2›,
  ‹constant "draft"›: ‹constant false› ‹comment // see https://example.com›
}`)
})

test('a stylesheet has places, names and values', () => {
  expect(mark(SHEET, 'css')).toBe(`‹keyword @layer› base {
  ‹function .card›:hover > a::after {
    ‹constant --gap›: ‹constant 12px›;
    ‹constant color›: ‹constant #fafafa›;
    ‹constant margin›: ‹function calc›(‹constant 1.5em› * ‹constant 2›) auto ‹keyword !important›;
  }
}`)
})

test('a page has tags and names, and its words stay plain', () => {
  expect(mark(PAGE, 'html')).toBe(`<‹keyword !doctype html›>
‹comment <!-- a page -->›
<‹function input› ‹constant type›=‹string "text"› ‹constant disabled› ‹constant value›=‹string 'It is "here"'›>
<‹function p› ‹constant class›=‹string "lead"›>Don't stop for ‹constant &amp;› at the end</‹function p›>`)
})

test('a script in python keeps the holes of its texts', () => {
  expect(mark(SCRIPT, 'python')).toBe(`‹function @cache›
‹keyword def› ‹function read›(path: str, limit‹keyword =›‹constant 10›) ‹keyword ->› list[str]:
    ‹string """Read the lines."""›
    ‹keyword if› path ‹keyword is› ‹constant None› ‹keyword and› ‹keyword not› limit:
        ‹keyword raise› ‹function ValueError›(‹string f"No ›{path‹keyword !›r}‹string  here"›)  ‹comment # nothing›
    ‹keyword return› [line ‹keyword for› line ‹keyword in› ‹function open›(path)]`)
})

test('a lifetime in rust is not an open text', () => {
  expect(mark(SERVICE, 'rust')).toBe(`‹constant #[derive(Debug)]›
‹keyword pub› ‹keyword fn› ‹function read›<‹constant 'a›>(path: ‹keyword &›‹constant 'a› str) ‹keyword ->› Result<u8, Error> {
    ‹keyword let› first ‹keyword =› ‹string 'x'›; ‹comment // one letter›
    ‹function println!›(‹string "{}"›, path);
    ‹function Ok›(‹constant 0x1F›)
}`)
})

test('a command stands first in its line, and a line goes on after a backslash', () => {
  expect(mark(COMMANDS, 'shell')).toBe(`‹comment # send a report›
‹function curl› ‹constant -X› POST https://example.com/#top \\
  ‹constant -H› ‹string "Authorization: Bearer ›‹constant $TOKEN›‹string "› ‹keyword |› ‹function jq› .id ‹keyword &&› ‹function echo› done
‹keyword for› file ‹keyword in› *.md; ‹keyword do› ‹function cat› ‹string "›‹constant $file›‹string "›; ‹keyword done›`)
})

test('settings have names and values, with quotes and without them', () => {
  expect(mark(SETTINGS, 'yaml')).toBe(`‹comment # every Monday›
‹constant name›: ‹string weekly report›
‹constant "on"›: [push, ‹constant 2›]
‹constant steps›:
  - ‹constant uses›: ‹string actions/checkout@v7›
    ‹constant copies›: ‹constant 2› ‹comment # both›
    ‹constant draft›: ‹constant true›`)
  expect(mark(CONFIG, 'toml')).toBe(`‹function [tool.report]›
‹constant name› = ‹string "weekly"›
‹constant copies› = ‹constant 2›`)
})

test.each(LANGUAGE_NAMES)('%s loses no letter of any text', (language) => {
  for (const code of [COMPONENT, REPORT, SHEET, PAGE, SCRIPT, SERVICE, COMMANDS, SETTINGS, CONFIG, '', '\n\n', "'", '`${', '/*']) {
    expect(
      splitCode(code, language)
        .map(({ text }) => text)
        .join(''),
    ).toBe(code)
  }
})
