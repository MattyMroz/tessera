import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Tabs',
  group: 'Tracks',
  summary: 'Several sheets in one place, one of them open. The open tab and its sheet are one piece of paper.',
  inRow: true,
  parts: {
    Tabs: {
      label: 'The name of the whole set for screen readers.',
      tabs: 'The tabs: { id, title } and, when needed, icon, end, unsaved, disabled and content, which is the sheet. A strip without content stands alone in a row.',
      variant: 'Folder joins the open tab with its sheet. Track keeps equal tiles in a gray channel, with the content below.',
      value: 'The id of the open tab, when the app decides.',
      defaultValue: 'The id of the tab that is open at the start. Without it the first one is.',
      onValueChange: 'Runs with the id of the newly open tab, also when the open one was closed and its neighbor takes over.',
      onClose: 'Gives every tab a cross and runs with the id of the tab. The app takes it out of the list, or asks first.',
      closeLabel: 'The name of the cross of one tab, for example Close Script.',
      unsavedLabel: 'What a screen reader says after the name of a tab with a dot, for example Not saved.',
    },
  },
  examples: [
    { demo: 'Plain', title: 'Without crosses', text: 'The first name stands on the line of the content below it, on a page and on a card.' },
    { demo: 'Settings', title: 'With fields', text: 'Everything inside keeps the distances of a card.' },
    { demo: 'OnTrack', title: 'On a track', text: 'Equal tiles, as in a toggle group, above the content of a card.' },
    { demo: 'Many', title: 'More than fit', text: 'The strip scrolls, also with the wheel, and fades at its edges. The open tab always comes into view.' },
    { demo: 'Extremes', title: 'Edges', text: 'Names that do not fit, one tab, a tab that is off and two on the way out.' },
  ],
  keyboard: [
    { keys: 'Tab', does: 'Comes to the open tab, then to its sheet.' },
    { keys: 'Left and Right', does: 'Open the tab beside and go round at the ends.' },
    { keys: 'Home and End', does: 'Open the first and the last tab.' },
    { keys: 'Delete', does: 'Closes the tab, and the next one takes the focus. The middle button of the mouse does the same.' },
  ],
  sources: [
    { title: 'Haz on the curves of a tab', url: 'https://x.com/diegohaz/status/2129685221671113043', took: 'The hollow corner beside a tab is as large as its round one.' },
    { title: 'Haz on a tab near the edge', url: 'https://x.com/diegohaz/status/2122014119511703753', took: 'Without room for two corners the hollow takes half of the gap and the sheet the rest.' },
    {
      title: 'Visual Studio Code',
      url: 'https://code.visualstudio.com/docs/editing/getting-started/userinterface',
      took: 'The tab belongs to its sheet, and the dot of an unsaved change gives its place to the cross.',
    },
  ],
  exceptions: [{ what: 'measures', file: 'tabs-drive.ts', reason: 'The focus of a closed tab goes to its neighbor, and the wheel turns the strip sideways.' }],
}
