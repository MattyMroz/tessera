import { ruleTester } from '../../test/guards/rule-tester.ts'
import { noTouchingControls } from './no-touching-controls.ts'

const BUILT = [
  { name: 'button', isControl: true },
  { name: 'input', isControl: true },
  { name: 'card', isControl: false },
  { name: 'group', isControl: false },
]
const IMPORTS = BUILT.map(({ name }) => `import { ${name.replace(/^./, (letter) => letter.toUpperCase())} } from '@mattymroz/tessera/${name}'\n`).join('')
const touching = (tag: string) => [{ messageId: 'touching', data: { tag } }]

ruleTester.run('no-touching-controls', noTouchingControls(BUILT), {
  valid: [
    `${IMPORTS}<Group><Button>Save</Button><Button>Cancel</Button></Group>`,
    `${IMPORTS}<Card><Input /><Button>Save</Button></Card>`,
    `${IMPORTS}<div><Button>Save</Button></div>`,
    `${IMPORTS}<div><Button>Save</Button><Card /><Button>Cancel</Button></div>`,
    `${IMPORTS}<div>{isNew ? <Button>Save</Button> : <Input />}</div>`,
    `${IMPORTS}<Card actions={<><Button>Save</Button><Button>Cancel</Button></>} />`,
    `${IMPORTS}<Rows><Button>Save</Button><Button>Cancel</Button></Rows>`,
    '<div><Button /><Button /></div>',
  ],
  invalid: [
    { code: `${IMPORTS}<div><Button>Save</Button><Button>Cancel</Button></div>`, errors: touching('div') },
    { code: `${IMPORTS}<main>\n  <Input />{' '}\n  <Button>Save</Button>\n</main>`, errors: touching('main') },
    { code: `${IMPORTS}<div><Card /><><Input /></><Button>Save</Button></div>`, errors: touching('div') },
    { code: `${IMPORTS}<div><Input />{isNew && <Button>Save</Button>}</div>`, errors: touching('div') },
    { code: `${IMPORTS}<div><Input />{isNew ? <Button>Save</Button> : null}</div>`, errors: touching('div') },
    { code: `${IMPORTS}<li>{names.map((name) => <Button key={name}>{name}</Button>)}</li>`, errors: touching('li') },
    { code: `${IMPORTS}<li>{names.map((name) => {\n  return <Button key={name}>{name}</Button>\n})}</li>`, errors: touching('li') },
  ],
})
