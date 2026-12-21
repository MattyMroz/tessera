import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'button',
  title: 'Button',
  group: 'Actions',
  summary: 'An action. The whole button gives way under the finger, by three percent and no more.',
  use: ['Something happens now: save, add, delete.', 'A link that has to look like an action: give it href.'],
  avoid: ['A choice between options. Use Toggle group.', 'A setting that stays on or off. Use Switch.'],
  variants: [
    { id: 'A', demo: 'Solid', title: 'Solid', good: ['The strongest call on the screen.'], bad: ['Two of them side by side cancel each other out.'], pick: true },
    { id: 'B', demo: 'Soft', title: 'Soft', good: ['Calm, so a row of them does not shout.'], bad: ['Weak as the only action of a page.'] },
    { id: 'C', demo: 'Outline', title: 'Outline', good: ['Clear edges on a busy background.'], bad: ['Many outlines side by side look like a table.'] },
    { id: 'D', demo: 'Raised', title: 'Raised', good: ['Reads as a physical key, good in a toolbar.'], bad: ['The shadow disappears on a white card.'] },
  ],
  examples: [
    { demo: 'Sizes', title: 'Sizes', text: 'Five heights shared by every control: 16, 20, 24, 28 and 36 px.' },
    { demo: 'Tones', title: 'Tones', text: 'A tone colors any variant. The text on a solid tone is white, and black only on the light ones: amber, yellow and lime.' },
    { demo: 'Busy', title: 'Busy', text: 'The button keeps its width while it works and ignores further clicks.' },
  ],
  parts: [
    {
      name: 'Button',
      text: 'A native button, or a link when it has href.',
      props: [
        { name: 'variant', type: "'solid' | 'soft' | 'outline' | 'raised' | 'ghost'", default: "'ghost'", text: 'How much the button stands out.' },
        { name: 'tone', type: "'neutral' | 'accent' | 'danger' | 'success' | 'warning' | 'info'", text: 'What the action means.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Height, text and icon together.' },
        { name: 'icon, iconEnd', type: 'ReactNode', text: 'An icon before or after the label. An icon alone needs aria-label.' },
        { name: 'busy', type: 'boolean', default: 'false', text: 'Shows a spinner and blocks the action.' },
        { name: 'hug', type: 'boolean', default: 'false', text: 'Lets a short label make a short button.' },
        { name: 'href, link', type: 'string, ComponentType', text: 'Renders a link; link takes the anchor of your router.' },
      ],
    },
  ],
  keys: [['Enter, Space', 'Runs the action.']],
  pillars: [
    'Size: height, text, icon and side padding come from one step.',
    'Shape: the side padding grows with the corner radius, so the text sits in the optical middle.',
    'State: hover appears in one frame and fades out in 150 ms.',
    'Motion: press in 50 ms to 97 %, release in 224 ms, without a bounce.',
  ],
}
