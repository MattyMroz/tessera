import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Sheet',
  group: 'Surfaces',
  summary: 'A panel at the edge of the window for details and settings that belong to the page under it.',
  inRow: false,
  parts: {
    Sheet: {
      trigger: 'The button that opens the panel. Without it the app leads the panel with open.',
      side: 'The edge the panel comes from. From the right it stands at the bottom of a phone, from the left it stays at its side, because that is where a list of places stands.',
      width: 'Side for a list of places, narrow for a note, medium for a form, wide for a working place. On a phone the panel at the bottom is as wide as the window.',
      title: 'The name of the panel.',
      description: 'What the panel shows, in one or two sentences.',
      children: 'The content. It scrolls between the title and the actions when the panel is too low.',
      actions: 'The buttons at the bottom, the main one last.',
      closeLabel: 'The name of the cross for screen readers.',
      open: 'Whether the panel is open, when the app keeps it.',
      defaultOpen: 'Whether the panel is open at the start, when it keeps that itself.',
      onOpenChange: 'Runs when the panel opens or closes.',
    },
    SheetClose: {
      variant: 'The look of the button, as in Button.',
      tone: 'Danger, as in Button.',
      children: 'What the button does before the panel closes.',
      icon: 'An icon before the label.',
      iconEnd: 'An icon after the label.',
      label: 'The name for screen readers. An icon alone needs it.',
      hug: 'Makes the button as narrow as its label.',
      busy: 'Waits for an answer, as in Button.',
      disabled: 'Takes the button out of use.',
      href: 'An address to go to.',
      onClick: 'Runs before the panel closes.',
    },
  },
  examples: [
    { demo: 'FromTheBottom', title: 'From the bottom', text: 'Near the thumb on a phone, in the middle of a wide window.' },
    { demo: 'FromTheLeft', title: 'From the left', text: 'A narrow list that stays at its side on a phone too.' },
    { demo: 'Long', title: 'Long content', text: 'The middle scrolls, the title and the actions stay.' },
    { demo: 'LedByTheApp', title: 'Led by the app', text: 'No trigger, only open and onOpenChange.' },
    { demo: 'Extremes', title: 'Edges', text: 'A long title and a word without spaces in a narrow panel.' },
  ],
  keyboard: [
    { keys: 'Escape', does: 'Closes the panel and gives the focus back to the trigger.' },
    { keys: 'Tab', does: 'Goes round inside the panel.' },
  ],
  sources: [
    { title: 'Base UI drawer', url: 'https://base-ui.com/react/components/drawer', took: 'The pull of a finger, the edges of a scrolled middle, and the way of the focus.' },
    { title: 'uiarc drawer', url: 'https://uiarc.dev/components/drawer', took: 'Round corners only on the side of the page, and leaving faster than coming.' },
    { title: 'uiarc bottom sheet', url: 'https://uiarc.dev/components/bottom-sheet', took: 'The short grip over the title.' },
    { title: 'Vaul', url: 'https://github.com/emilkowalski/vaul', took: 'A pull is never the only way to close.' },
  ],
  exceptions: [{ what: 'measures', file: 'sheet-drive.ts', reason: 'A finger pulls the panel towards the edge where it stands, and that edge changes with the width of the window.' }],
}
