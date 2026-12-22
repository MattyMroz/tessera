import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'dropzone',
  title: 'Dropzone',
  group: 'Inputs',
  summary: 'A place for files: dropped, chosen or pasted, checked before they are taken, and listed with their progress.',
  use: [
    'Many files at once: the pages of a chapter, photos, attachments.',
    'Files that people already have open in another window.',
    'An upload that takes a while and may fail for one file.',
  ],
  avoid: [
    'A picture of a person that is changed once a year. A button is enough.',
    'A page made only for phones. Nothing can be dropped there.',
    'Moving things inside the app. This one takes files only.',
  ],
  variants: [
    {
      id: 'A',
      demo: 'Fill',
      title: 'A grey area',
      good: ['The same grey as an empty field, so it reads as “put something here”.', 'Calm on a page that has cards and lines of its own.'],
      bad: ['Without the words it could pass for a card.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Dashed',
      title: 'A dashed line',
      good: ['A sign for dropping files that everybody knows.', 'The line turns solid while a file is held over it.'],
      bad: ['The only dashed line in the library.', 'Many short strokes draw the eye more than the words do.'],
    },
    {
      id: 'C',
      demo: 'Row',
      title: 'One low row',
      good: ['Fits between two fields of a form.', 'The button stands at the end, where the other buttons are.'],
      bad: ['A small target for a hand that holds a file.'],
    },
    {
      id: 'D',
      demo: 'Thumbnails',
      title: 'Pictures first',
      good: ['The order and a wrong page are seen at a glance.', 'The cross appears on the picture under the pointer, so the grid stays quiet.'],
      bad: ['Takes four times the height of the list.', 'The reason of a failure has little room.'],
    },
  ],
  examples: [
    { demo: 'InSheet', title: 'A chapter in a sheet', text: 'Twenty-four files, one after another. Only the list scrolls, and the count at the top says how far it is.' },
    {
      demo: 'WholePage',
      title: 'The whole window',
      text: 'Turn the switch on and drag a picture over any part of the page, or paste one. A drop on another dropzone still belongs to that one.',
    },
  ],
  parts: [
    {
      name: 'Dropzone',
      text: 'The place itself. It hands over the files that fit and explains the others; the upload is up to the app.',
      props: [
        { name: 'title', type: 'ReactNode', required: true, text: 'What goes here.' },
        { name: 'browseLabel', type: 'string', required: true, text: 'The button that opens the file dialog.' },
        { name: 'dropLabel', type: '(count: number, fits: boolean) => string', required: true, text: 'Takes the place of the title while files are held over it. fits is false when none of them has an accepted type.' },
        { name: 'addedLabel', type: '(count: number) => string', required: true, text: 'Read by a screen reader after files were taken.' },
        {
          name: 'rejectionLabel',
          type: '(rejections: readonly FileRejection[]) => string',
          required: true,
          text: "Takes the place of the description until the next files. A rejection is { file, name, problem }, and problem is 'folder', 'type', 'size' or 'count'.",
        },
        { name: 'onFiles', type: '(files: readonly File[]) => void', required: true, text: 'The files that fit.' },
        { name: 'onReject', type: '(rejections: readonly FileRejection[]) => void', text: 'The files that do not.' },
        { name: 'description', type: 'ReactNode', text: 'The limits in words.' },
        { name: 'accept', type: 'string', text: 'Types, image/* or extensions, separated by commas, as in a file input. The first two are written on the sheets.' },
        { name: 'maxSize', type: 'number', text: 'Bytes per file.' },
        { name: 'maxFiles', type: 'number', text: 'Files per drop. With 1 the file dialog takes one file too.' },
        { name: 'variant', type: "'area' | 'row'", default: "'area'", text: 'A tall area or one low row.' },
        { name: 'dashed', type: 'boolean', default: 'false', text: 'A dashed line instead of the fill.' },
        { name: 'page', type: 'boolean', default: 'false', text: 'Takes files dropped or pasted anywhere in the window.' },
        { name: 'disabled', type: 'boolean', default: 'false', text: 'Takes nothing. A file dropped on it does not open in the tab.' },
      ],
    },
    {
      name: 'DropzoneFiles',
      text: 'The list of files.',
      props: [
        { name: 'aria-label', type: 'string', required: true, text: 'Names the list.' },
        { name: 'layout', type: "'list' | 'grid'", default: "'list'", text: 'Rows, or large thumbnails.' },
      ],
    },
    {
      name: 'DropzoneFile',
      text: 'One file in the list.',
      props: [
        { name: 'name', type: 'string', required: true, text: 'Cut in the middle when it does not fit, so the number and the extension stay.' },
        { name: 'preview', type: 'string | File', text: 'An address, or the file itself. Anything that is not a picture shows its extension.' },
        { name: 'detail', type: 'ReactNode', text: 'One line under the name: the size, how much is sent, or what went wrong.' },
        { name: 'progress', type: 'number', text: 'From 0 to 1.' },
        { name: 'done', type: 'boolean', default: 'false', text: 'A check after the name, no bar.' },
        { name: 'failed', type: 'boolean', default: 'false', text: 'The detail and the bar turn red.' },
        { name: 'onRetry, retryLabel', type: '() => void, string', text: 'A button that starts again. The label names the file.' },
        { name: 'onRemove, removeLabel', type: '() => void, string', text: 'A button that removes the file. The label names it.' },
      ],
    },
  ],
  keys: [
    ['Tab', 'To the button, then to the buttons of every file.'],
    ['Enter, Space', 'On the button: opens the file dialog. On a cross: removes the file; the focus goes to the next one, and after the last one back to the button.'],
    ['Ctrl V, ⌘ V', 'With the focus in the zone, or anywhere with page: takes the pasted files.'],
  ],
  pillars: [
    'State: the fill gets one step darker under the pointer and two under a file, in one frame, and fades back in 150 ms.',
    'Motion: the sheets fan out in 350 ms by moving and turning only. The new words come after the old ones are gone.',
    'Depth: the sheets and the button are the same paper, always lighter than the area they lie on.',
    'Space: there is room for a message of two lines from the start, so an error moves nothing under the zone.',
  ],
}
