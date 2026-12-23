import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Toolbar',
  group: 'Tracks',
  summary: 'Tools on one floating bar, with a short line between groups. What does not fit waits in a menu at its end.',
  inRow: true,
  parts: {
    Toolbar: {
      label: 'What the tools work on, for screen readers.',
      items:
        'The tools: { id, title } with icon, shortcut and disabled. With onSelect a tool does something, with checked and onCheckedChange it is on or off, and without them it is one of the tools of which one is chosen. A group is { title, items }.',
      moreLabel: 'The name of the button with the tools that do not fit.',
      value: 'The id of the chosen tool, when the app decides.',
      defaultValue: 'The id of the tool that is chosen at the start.',
      onValueChange: 'Runs with the id of the newly chosen tool.',
    },
  },
  examples: [
    { demo: 'Formatting', title: 'In a narrow card', text: 'Tools that are on or off beside a choice. The rest goes into the menu.' },
    { demo: 'Words', title: 'Words', text: 'A tool without an icon shows its name.' },
    { demo: 'Extremes', title: 'Edges', text: 'One tool, tools that are off and far too many of them.' },
  ],
  keyboard: [
    { keys: 'Tab', does: 'Comes to the bar once and leaves it.' },
    { keys: 'Left and Right', does: 'Go from tool to tool and around the ends.' },
    { keys: 'Home and End', does: 'Go to the first and the last tool.' },
    { keys: 'Enter or Space', does: 'Uses the tool.' },
  ],
  sources: [
    { title: 'Rezailmi on a floating toolbar', url: 'https://x.com/rezailmi/status/2020667598170452244', took: 'A floating bar, a short line between groups, and the rest behind three dots.' },
    { title: 'Eli Akuratli on tools', url: 'https://x.com/eliakuratli/status/2131676445084983698', took: 'The line is half as high as the bar.' },
    { title: 'Base UI toolbar', url: 'https://base-ui.com/react/components/toolbar', took: 'One stop of Tab, arrows inside, and a tool that is off can still be reached.' },
  ],
  exceptions: [{ what: 'measures', file: 'toolbar-drive.ts', reason: 'Home and End go to the first and the last tool that is not in the menu.' }],
}
