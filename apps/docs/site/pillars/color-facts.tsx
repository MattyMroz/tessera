// ── Types ─────────────────────────────────────────────────────────────────────

export type RoleLook = 'plane' | 'ink' | 'line' | 'fill' | 'code'

export type RoleFact = {
  readonly name: string
  readonly look: RoleLook
  readonly job: string
  readonly why: string
  readonly used: string
  readonly on?: string
  readonly pair?: string
}

export type RoleGroup = { readonly title: string; readonly text: string; readonly roles: readonly RoleFact[] }

// ── Roles ─────────────────────────────────────────────────────────────────────

const ON_STATUS = 'White, like on the accents. Black steps in only where white falls below 2.2:1.'
const STATE_LADDER = 'The state pillar lays its own step over every button, so a second ladder has no work.'
const ONE_TONE = 'Every element takes the accent itself, so one color stays one color.'

export const ROLE_GROUPS: readonly RoleGroup[] = [
  {
    title: 'Backgrounds',
    text: 'Planes, from the page to a window. Gray belongs on controls, not on large planes.',
    roles: [
      { name: 'background', look: 'plane', used: 'toast', job: 'The page, and everything that frames it.', why: 'Softer than pure white, because a large white plane glares. Black enough to stay dark, light enough not to look like a hole.' },
      { name: 'secondary-background', look: 'plane', used: '', job: 'The stage: a work area, a sample.', why: 'One quiet step from the page. A bigger step would turn a large plane gray.' },
      { name: 'raised-background', look: 'plane', used: 'card', job: 'What cards, menus and windows are made of.', why: 'White in the light mode, where a shadow does the lifting. Lighter than the page in the dark mode, where a shadow is hard to see.' },
      { name: 'inverse-background', look: 'plane', used: 'button', job: 'The main button, as long as the accent is black and white.', why: 'The ink of the text, so the strongest button is as strong as the words and no stronger.' },
      { name: 'chip', look: 'plane', used: 'kbd', job: 'A key cap.', why: 'A step above the card in the dark mode, so a key stands out in a line of text. In the light mode its shadow is enough.' },
      { name: 'tooltip', look: 'plane', used: 'tooltip', job: 'A tooltip.', why: 'The opposite of the page, so a short hint is found at once.' },
      { name: 'scrim', look: 'plane', used: 'dialog', job: 'The veil between the page and a window.', why: 'Dims the page and keeps it readable, so nobody forgets where they were.' },
    ],
  },
  {
    title: 'Text',
    text: 'Two grays for words and two only for marks.',
    roles: [
      { name: 'label', look: 'ink', used: 'text', pair: 'Text', job: 'Words, and icons that mean something.', why: 'Almost black, almost white. Pure black on pure white is 21:1 and tires the eyes.' },
      { name: 'secondary-label', look: 'ink', used: 'nav', pair: 'Description', job: 'Descriptions, rows of a list, an icon in a field.', why: 'About a quarter quieter than the text, and by the same share in both modes.' },
      { name: 'hint-label', look: 'ink', used: 'code', pair: 'Comment in code', job: 'Comments and signs in code, the days of another month.', why: 'One step quieter than a description, and still easy to read.' },
      { name: 'tertiary-label', look: 'ink', used: 'slider', pair: 'Grip, arrow between links', job: 'Grips, arrows and dots. Never words.', why: 'Strong enough to find, too pale to read.' },
      { name: 'quaternary-label', look: 'ink', used: 'scroll-area', pair: 'Scrollbar, line of a tree', job: 'Scrollbars and the lines of a tree. Never words.', why: 'There when you look for it, gone when you read.' },
      { name: 'inverse-label', look: 'ink', used: 'button', on: 'inverse-background', pair: 'Label of a solid neutral button', job: 'Words on the main button in black and white.', why: 'The color of the page, so the button looks cut out of it.' },
      { name: 'tooltip-label', look: 'ink', used: 'tooltip', on: 'tooltip', pair: 'Tooltip', job: 'Words in a tooltip.', why: 'The color of the page on its opposite.' },
    ],
  },
  {
    title: 'Lines',
    text: 'A line is the last resort. Space and a shadow come first.',
    roles: [
      { name: 'separator', look: 'line', used: 'separator', pair: 'Separator', job: 'A line between rows and sections.', why: 'Half transparent, so one line fits every plane.' },
      { name: 'opaque-separator', look: 'line', used: 'tabs', pair: 'Edge of a sheet', job: 'The edge of a folder tab and its sheet.', why: 'Solid, because two of them meet and a see-through line would double there.' },
      { name: 'control-border', look: 'line', used: 'checkbox', pair: 'Edge of an empty checkbox', job: 'The edge of an empty checkbox.', why: 'Nothing else shows that the box is there, so it has the contrast of an icon.' },
    ],
  },
  {
    title: 'Accent',
    text: 'One color with one rule for all hues. No hue gets a way around it.',
    roles: [
      { name: 'tint', look: 'fill', used: 'button', pair: 'Accent fill: button, checked box, bar', job: 'The main button, a checked box, a switch, progress and the keyboard ring.', why: 'The same color in both modes. Lighter in the dark it looks faded, darker in the light it looks dirty.' },
      { name: 'on-tint', look: 'ink', used: 'button', on: 'tint', pair: 'Label of a solid accent button', job: 'Words and marks on the accent.', why: 'White. Black steps in only where white falls below 2.2:1, so on amber, yellow and lime.' },
      { name: 'thumb-on', look: 'fill', used: 'switch', on: 'tint', pair: 'Knob of a switch that is on', job: 'The knob of a switch that is on.', why: 'White on every accent, also on yellow. Only the black and white accent turns it around.' },
      { name: 'thumb', look: 'fill', used: 'switch', on: 'opaque-separator', pair: 'Knob of a switch that is off', job: 'The knob of a switch that is off.', why: 'Always white. A dark knob looks broken.' },
      { name: 'glow', look: 'fill', used: 'switch', job: 'The light around the accent when neon is on.', why: 'The accent itself, made thin. Thinner still in the light mode, where a light is hard to see anyway.' },
    ],
  },
  {
    title: 'Statuses',
    text: 'Four colors with a meaning. Each has its own tone in each mode, and a word or an icon always says the same.',
    roles: [
      { name: 'success', look: 'fill', used: 'badge', pair: 'Word in color: success', job: 'Done, saved, healthy.', why: 'Green in the middle of its range, away from lime and away from teal.' },
      { name: 'warning', look: 'fill', used: 'alert', pair: 'Word in color: warning', job: 'Look at this before you go on.', why: 'Orange, because a yellow dark enough to read turns brown.' },
      { name: 'danger', look: 'fill', used: 'alert-dialog', pair: 'Word in color: danger', job: 'Failed, or will be lost.', why: 'A calmer red than the accent. A pure one burns the eyes on a whole button.' },
      { name: 'info', look: 'fill', used: 'alert', pair: 'Word in color: info', job: 'Good to know.', why: 'The blue people know from links, so it promises more to read.' },
      { name: 'on-success', look: 'ink', used: 'badge', on: 'success', pair: 'Label of a solid button: success', job: 'Words on a solid green button or badge.', why: ON_STATUS },
      { name: 'on-warning', look: 'ink', used: 'badge', on: 'warning', pair: 'Label of a solid button: warning', job: 'Words on a solid orange button or badge.', why: ON_STATUS },
      { name: 'on-danger', look: 'ink', used: 'button', on: 'danger', pair: 'Label of a solid button: danger', job: 'Words on a solid red button or badge.', why: ON_STATUS },
      { name: 'on-info', look: 'ink', used: 'badge', on: 'info', pair: 'Label of a solid button: info', job: 'Words on a solid blue button or badge.', why: ON_STATUS },
    ],
  },
  {
    title: 'Code',
    text: 'Four hues with one lightness and one strength, so no word shouts.',
    roles: [
      { name: 'code-word', look: 'code', used: 'code', pair: 'Word in code', job: 'Words of the language.', why: 'Violet stands furthest from the three hues below.' },
      { name: 'code-name', look: 'code', used: 'code', pair: 'Name in code', job: 'Names of functions and elements.', why: 'Blue is the calmest hue, and names come most often.' },
      { name: 'code-string', look: 'code', used: 'code', pair: 'String in code', job: 'Text in quotes.', why: 'Green, as in most editors, so nobody has to learn it.' },
      { name: 'code-number', look: 'code', used: 'code', pair: 'Number in code', job: 'Numbers.', why: 'Orange works in the dark mode. In the light mode it has to be so dark that it turns brown, so it waits for another hue.' },
    ],
  },
  {
    title: 'Without a job',
    text: 'No element reads these five. They can leave the pillar.',
    roles: [
      { name: 'tertiary-background', look: 'plane', used: '', job: 'A plane on the stage.', why: 'Left from an older ladder of planes. The depth pillar took over its work.' },
      { name: 'tint-bright', look: 'fill', used: '', job: 'A lighter tone of the accent.', why: ONE_TONE },
      { name: 'tint-dim', look: 'fill', used: '', job: 'A darker tone of the accent.', why: ONE_TONE },
      { name: 'inverse-hover', look: 'fill', used: '', job: 'Hover of the black and white button.', why: STATE_LADDER },
      { name: 'inverse-press', look: 'fill', used: '', job: 'Press of the black and white button.', why: STATE_LADDER },
    ],
  },
]
