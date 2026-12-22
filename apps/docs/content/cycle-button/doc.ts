import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'cycle-button',
  title: 'Cycle button',
  group: 'Actions',
  summary: 'One button for two to four modes. Every press turns the icon and the name like a drum, and the button keeps its width.',
  use: ['Modes that people go through while working: repeat, playing speed, layout of a list.', 'There is no room to show all of them side by side.'],
  avoid: [
    'Five modes or more. Use Select.',
    'A wrong press would do harm, such as making a page public. Use Select.',
    'Room for all of them. Use Toggle group, it shows the choice before the click.',
    'A feature that is on or off. Use Toggle or Switch.',
  ],
  variants: [
    {
      id: 'A',
      demo: 'Dots',
      title: 'With dots',
      good: ['The dots say at first sight that there is more, how much and where you are.', 'They stand one above another, the way the drum turns.'],
      bad: ['The name is not in the middle of the button.', 'The smallest detail of the whole library at size xs.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'NameAlone',
      title: 'Name alone',
      good: ['The quietest one, for a row of a list or for a speed.', 'The name stands in the middle.'],
      bad: ['Looks like a plain button until it is pressed.'],
    },
    {
      id: 'C',
      demo: 'IconAlone',
      title: 'Icon alone',
      good: ['As small as any tool of a toolbar.', 'The name is one hover away, in a tooltip.'],
      bad: ['Works only with icons that everybody knows.', 'On a touch screen the name is never seen.'],
    },
  ],
  examples: [
    { demo: 'Player', title: 'In a player', text: 'Speed on one side, repeat on the other. 1× takes the room of 1.25×, so the row stays where it is.' },
    { demo: 'Rows', title: 'In rows', text: 'Two modes turn the same way every time, and Hidden takes the room of the longer name. The layers can be put in another order by their handles.' },
  ],
  parts: [
    {
      name: 'CycleButton',
      text: 'A button. Other props of a button work too.',
      props: [
        { name: 'aria-label', type: 'string', required: true, text: 'What the button switches. A screen reader hears it with the name of the mode.' },
        { name: 'modes', type: '{ value, label, icon? }[]', required: true, text: 'Two to four modes, in the order of the presses.' },
        { name: 'value, defaultValue', type: 'string', default: 'the first mode', text: 'Controlled or starting mode.' },
        { name: 'onValueChange', type: '(value: string) => void', text: 'The new mode.' },
        { name: 'dots', type: 'boolean', default: 'true', text: 'Dots at the end. Without them the name stands in the middle.' },
        { name: 'iconOnly', type: 'boolean', default: 'false', text: 'Only the icon, and the name in a tooltip. Every mode then needs an icon.' },
        { name: 'variant', type: "'solid' | 'soft' | 'outline' | 'raised' | 'ghost'", default: "'soft'", text: 'The looks of a button.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Height, text and icon together.' },
        { name: 'disabled', type: 'boolean', default: 'false', text: 'Dims the button and takes it out of the tab order.' },
      ],
    },
  ],
  keys: [
    ['Enter, Space', 'The next mode, after the last one the first.'],
    ['Arrow down', 'The next mode.'],
    ['Arrow up', 'The previous mode.'],
  ],
  pillars: [
    'Size: as wide as the longest name and as high as every button of the same size.',
    'Motion: the drum turns in 220 ms by translate and opacity alone, and a press in the middle of a turn takes over from there.',
    'State: hover and press are those of a button, the whole of it gives way by three percent.',
    'Color: the dots take the color of the text, so they fit every variant.',
  ],
}
