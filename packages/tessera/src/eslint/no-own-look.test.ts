import { ruleTester } from '../../test/guards/rule-tester.ts'
import { noOwnLook } from './no-own-look.ts'

const TESSERA = "import { Button } from '@mattymroz/tessera/button'\nimport { Group } from '@mattymroz/tessera/group'\nimport Plus from 'lucide-react/icons/plus'\n"
const style = (name: string) => [{ messageId: 'style', data: { name } }]

ruleTester.run('no-own-look', noOwnLook, {
  valid: [
    `${TESSERA}<Group size="lg" accent="#7c5cff"><Button variant="soft" tone="danger" icon={<Plus />}>Delete</Button></Group>`,
    '<svg viewBox="0 0 16 16" width="16" height={16} fill="none" stroke="#141417" />',
    "import { Page } from './page'\n<Page size={12} color=\"blue\" />",
    'const bubble = { style: { bold: true }, size: 12 }',
    `${TESSERA}<Button size={step} />`,
  ],
  invalid: [
    { code: `${TESSERA}<Button className="px-4">Save</Button>`, errors: style('className') },
    { code: '<div className="flex items-center gap-4 md:hover:bg-red-500" />', errors: style('className') },
    { code: '<div class="mt-[12px]" />', errors: style('class') },
    { code: '<Editor contentClassName="p-4" />', errors: style('contentClassName') },
    { code: '<Editor classNames={{ root: "p-4" }} />', errors: style('classNames') },
    { code: '<div style={{ color: "red" }} />', errors: style('style') },
    { code: `${TESSERA}<Button {...{ style: { color: 'red' } }} />`, errors: style('style') },
    { code: "const look = { className: 'p-4' }", errors: style('className') },
    { code: "React.createElement('div', { style: { gap: 4 } })", errors: style('style') },
    { code: `${TESSERA}<Button icon={<Plus size={20} color="red" />} label="Add" />`, errors: [{ messageId: 'measure', data: { name: 'size' } }, { messageId: 'paint', data: { name: 'color' } }] },
    { code: `${TESSERA}<Plus strokeWidth={1} />`, errors: [{ messageId: 'paint', data: { name: 'strokeWidth' } }] },
    { code: `${TESSERA}<Group width="240px" />`, errors: [{ messageId: 'measure', data: { name: 'width' } }] },
    { code: "import * as T from '@mattymroz/tessera/button'\n<T.Button height={`40`} />", errors: [{ messageId: 'measure', data: { name: 'height' } }] },
  ],
})
