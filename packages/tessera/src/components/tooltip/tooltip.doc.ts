import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Tooltip',
  group: 'Surfaces',
  summary: 'One short sentence about the thing under the pointer. It rides to the neighbour instead of blinking.',
  inRow: false,
  parts: {
    Tooltip: {
      label: 'What it says.',
      shortcut: 'The keys that do the same, for example Mod+K. Mod is Ctrl, and Command on a Mac.',
      side: 'The side of the thing where it stands. It moves to the other side when there is no room.',
      children: 'The thing it is about, one element. A menu, a window and a select take it on their button.',
    },
  },
  examples: [
    { demo: 'Names', title: 'Names of signs', text: 'A control with only a sign says its name by itself. No tooltip has to be written.' },
    { demo: 'Sides', title: 'Sides', text: 'Under the thing, unless you say otherwise.' },
    { demo: 'Extremes', title: 'Edges', text: 'A long sentence, and a control that is off.' },
  ],
  keyboard: [
    { keys: 'Tab', does: 'Shows it at once under the control that has the focus.' },
    { keys: 'Escape', does: 'Hides it and leaves the focus and the window behind it alone.' },
    { keys: 'Enter or Space', does: 'Uses the control and hides it.' },
  ],
  sources: [
    { title: 'Grachev on tooltips', url: 'https://x.com/23grach/status/2118005504228069731', took: 'A dark capsule, lower than the button, that rides to the next one while the words change.' },
    { title: 'uiarc tooltip', url: 'https://uiarc.dev/components/tooltip', took: 'The first one waits, the next one comes at once.' },
  ],
  exceptions: [{ what: 'measures', file: 'tooltip-drive.ts', reason: 'The ride starts where the last tooltip stood, so its place has to be measured.' }],
}
