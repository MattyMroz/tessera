import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'toolbar',
  title: 'Toolbar',
  group: 'Actions',
  summary: 'A bar of tools beside the thing they work on. One highlight and one tooltip travel over all of them.',
  use: ['Tools of a canvas, an editor or a player that people press again and again.', 'Several choices and actions that belong together.'],
  avoid: ['One or two actions. Use buttons.', 'A choice of one view. Use a toggle group.', 'Commands with long names. Use a menu.'],
  variants: [
    {
      id: 'A',
      demo: 'Raised',
      title: 'Raised',
      good: ['Floats over a canvas and stays readable on any picture.', 'The chosen tool stands on a quiet gray plate, so the bar does not shout over the work.'],
      bad: ['The chosen tool is softer than on a black plate.'],
      pick: true,
    },
    {
      id: 'D',
      demo: 'Solid',
      title: 'Raised with a black plate',
      good: ['The eye finds the chosen tool at once, also on a busy picture.', 'The icon changes its color in the frame in which the plate covers it.'],
      bad: ['The strongest thing on the screen, next to a solid button there are two.'],
    },
    {
      id: 'B',
      demo: 'Track',
      title: 'Track',
      good: ['The same sunken track as a toggle group, so both stand in one row.', 'Quiet above a text.'],
      bad: ['The gray background disappears on a gray page.', 'The chosen tool is harder to find from afar.'],
    },
    {
      id: 'C',
      demo: 'Bare',
      title: 'Bare',
      good: ['No background, so it fits the header of a card or a panel.'],
      bad: ['Nothing says where the bar ends.', 'The flat plate of the chosen tool is close to the highlight under the pointer.'],
    },
  ],
  examples: [
    { demo: 'Formatting', title: 'Text format', text: 'Bold, italic and underline switch on and off on their own. Of the alignments one is chosen, and its plate slides.' },
    { demo: 'Rail', title: 'Down the side', text: 'The plate goes down stiff, and the tooltips open to the right.' },
    { demo: 'WithNames', title: 'With names', text: 'showLabel writes the name beside the icon. Then no tooltip repeats it.' },
  ],
  parts: [
    {
      name: 'Toolbar',
      text: 'The bar. It is one stop of the Tab key and holds the highlight and the tooltip. ToolbarSeparator draws a short line between its groups.',
      props: [
        { name: 'aria-label', type: 'string', required: true, text: 'Names the bar for a screen reader.' },
        { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", text: 'Across or down. The arrow keys follow it.' },
        { name: 'variant', type: "'raised' | 'track' | 'bare'", default: "'raised'", text: 'A floating island, a sunken track or no background.' },
        { name: 'plate', type: "'quiet' | 'solid'", default: "'quiet'", text: 'The plate of the chosen tool: gray, or filled with the accent.' },
        { name: 'tooltipSide', type: "'top' | 'bottom' | 'left' | 'right'", default: "'top' or 'right'", text: 'Side of the tooltips. By default above a bar across and to the right of a bar down.' },
        { name: 'disabled', type: 'boolean', default: 'false', text: 'Disables every tool.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Size of the tools.' },
        { name: 'sliding', type: "'stretch' | 'glide' | 'bounce' | 'off'", default: 'inherited', text: 'How the plate and the highlight travel.' },
      ],
    },
    {
      name: 'ToolbarButton',
      text: 'A tool that does something once. Every other button prop works too.',
      props: [
        { name: 'label', type: 'string', required: true, text: 'Names the tool and stands in its tooltip.' },
        { name: 'icon', type: 'ReactNode', text: 'The icon. A tool without one shows its name.' },
        { name: 'showLabel', type: 'boolean', default: 'false', text: 'Shows the name beside the icon.' },
        { name: 'shortcut', type: 'string', text: 'Keys written after the name in the tooltip. Your page listens for them.' },
        { name: 'disabled', type: 'boolean', default: 'false', text: 'Dims the tool. It keeps its place and its tooltip.' },
      ],
    },
    {
      name: 'ToolbarToggle',
      text: 'A tool that stays on until it is pressed again. It takes the five props of ToolbarButton and these.',
      props: [
        { name: 'pressed', type: 'boolean', text: 'State you keep yourself.' },
        { name: 'defaultPressed', type: 'boolean', default: 'false', text: 'State at the start.' },
        { name: 'onPressedChange', type: '(pressed: boolean) => void', text: 'Called with the new state.' },
      ],
    },
    {
      name: 'ToolbarGroup',
      text: 'Tools of which one is chosen. Without a value it only keeps buttons together.',
      props: [
        { name: 'aria-label', type: 'string', required: true, text: 'Names the group.' },
        { name: 'value', type: 'string', text: 'The chosen tool, when you keep it yourself.' },
        { name: 'defaultValue', type: 'string', text: 'The tool chosen at the start.' },
        { name: 'onValueChange', type: '(value: string) => void', text: 'Called with the tool that was chosen.' },
      ],
    },
    {
      name: 'ToolbarItem',
      text: 'One tool of such a group. It takes the five props of ToolbarButton and this one.',
      props: [{ name: 'value', type: 'string', required: true, text: 'What the group gets when the tool is chosen.' }],
    },
    {
      name: 'ToolbarMenu',
      text: 'A tool that opens a menu. It takes the five props of ToolbarButton and this one.',
      props: [{ name: 'children', type: 'ReactNode', required: true, text: 'Items of Menu.' }],
    },
  ],
  keys: [
    ['Tab', 'Goes into the bar, to the tool used last, and out of it.'],
    ['Arrow left, Arrow right', 'The previous or the next tool; at the end back to the first. In a bar down: Arrow up, Arrow down.'],
    ['Home, End', 'The first or the last tool.'],
    ['Enter, Space', 'Runs, switches or chooses the tool. Moving alone changes nothing.'],
  ],
  pillars: [
    'Sliding: one highlight for the whole bar crosses separators and disabled tools without stopping. It stays on a menu tool while its menu is open.',
    'Shape: the tools are capsules and the bar goes around them at the same distance everywhere.',
    'Color: gray icons, the color of text under the pointer, the reverse on the solid plate.',
    'Size: a bar longer than its parent scrolls without a bar of its own.',
  ],
}
