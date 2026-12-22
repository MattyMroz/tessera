import { length, letters } from '../value-samples'
import type { ValueTableProps } from '../value-table'

const size = letters('fontSize', 'font-size')
const leading = letters('lineHeight', 'line-height')
const family = letters('fontFamily', 'font-family')
const weight = letters('fontWeight', 'font-weight')
const tracking = letters('letterSpacing')
const spacing = letters('letterSpacing', 'letter-spacing')
const share = letters('lineHeight')

export const TYPE_VALUES: Omit<ValueTableProps, 'pillar'> = {
  groups: [
    {
      title: 'Headings',
      values: {
        '--ts-type-hero-size': { draw: size, text: 'The one great line of a landing page. It grows with the window.', used: 'heading' },
        '--ts-type-hero-leading': { draw: share, text: 'Its line, as a share of the size. The larger the text, the closer its lines.', used: 'heading' },
        '--ts-type-hero-tracking': { draw: tracking, text: 'Large letters stand a little closer.', used: 'heading' },
        '--ts-type-display-size': { draw: size, text: 'The title of a page.', used: 'heading' },
        '--ts-type-display-leading': { draw: leading, text: 'The line of a page title.', used: 'heading' },
        '--ts-type-screen-title-size': { draw: size, text: 'The title of a screen or a section.', used: 'heading' },
        '--ts-type-screen-title-leading': { draw: leading, text: 'The line of a screen title.', used: 'heading' },
        '--ts-type-title-size': { draw: size, text: 'The title of a card, a window, a group.', used: 'card' },
        '--ts-type-title-leading': { draw: leading, text: 'The line of a card title.', used: 'card' },
      },
    },
    {
      title: 'Text',
      values: {
        '--ts-type-lead-size': { draw: size, text: 'The first sentences of a page.', used: 'text' },
        '--ts-type-lead-leading': { draw: leading, text: 'The line of a lead. It has the most air, because it is read as a whole.', used: 'text' },
        '--ts-type-body-size': { draw: size, text: 'Everything you read, and the labels of controls.', used: 'text' },
        '--ts-type-body-leading': { draw: leading, text: 'The line of the text.', used: 'text' },
        '--ts-type-detail-size': { draw: size, text: 'A description under a title.', used: 'table' },
        '--ts-type-detail-leading': { draw: leading, text: 'The line of a description.', used: 'table' },
        '--ts-type-small-size': { draw: size, text: 'A label in a small control, a shortcut.', used: 'kbd' },
        '--ts-type-small-leading': { draw: leading, text: 'The line of a small label.', used: 'kbd' },
        '--ts-type-mini-size': { draw: size, text: 'A label in the smallest control. Never a sentence.', used: 'badge' },
        '--ts-type-mini-leading': { draw: leading, text: 'The line of the smallest label.', used: 'badge' },
      },
    },
    {
      title: 'Letters',
      values: {
        '--ts-type-family-sans': { draw: family, text: 'Everything but code.', used: 'text' },
        '--ts-type-family-heading': { draw: family, text: 'Headings. The same family today, with a name of its own.', used: 'heading' },
        '--ts-type-family-mono': { draw: family, text: 'Code, keys and numbers that must stand in columns.', used: 'code' },
        '--ts-type-weight-regular': { draw: weight, text: 'Text.', used: 'text' },
        '--ts-type-weight-medium': { draw: weight, text: 'The label of a control.', used: 'button' },
        '--ts-type-weight-semibold': { draw: weight, text: 'Headings.', used: 'heading' },
        '--ts-type-tracking': { draw: spacing, text: 'The space between letters, counted from their size. Zero for every size until you choose it above.', used: '' },
        '--ts-type-tracking-caps': { draw: tracking, text: 'A name of a group in capitals needs a little air.', used: 'nav' },
      },
    },
    {
      title: 'Widths',
      values: {
        '--ts-type-measure': { draw: length, text: 'The longest line of a message.', used: 'toast' },
        '--ts-type-measure-narrow': { draw: length, text: 'The longest line in the middle of an empty page and in a tooltip.', used: 'empty-state' },
        '--ts-type-measure-min': { draw: length, text: 'The shortest title before the button beside it moves down.', used: 'card' },
      },
    },
    {
      title: 'Links',
      values: {
        '--ts-type-line-offset': { draw: length, text: 'From the letters to the line under a link.', used: 'link' },
        '--ts-type-line-width': { draw: length, text: 'The line under a link.', used: 'link' },
      },
    },
  ],
}
