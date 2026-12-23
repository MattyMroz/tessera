import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Tree',
  group: 'Lists',
  summary: 'Rows inside rows, with a thin line under the chevron of every open branch. One highlight rides over all of them.',
  inRow: false,
  parts: {
    Tree: {
      label: 'The name of the tree for a screen reader.',
      items: 'The rows: id, title, icon, end, disabled, and items for what stands inside. A branch can show another icon while it is open, in iconOpen.',
      openItems: 'The ids of the open branches, when the app decides.',
      defaultOpenItems: 'The ids of the branches that are open at the start.',
      onOpenItemsChange: 'Runs with all open ids when a branch opens or closes.',
      value: 'The id of the chosen row, when the app decides. null means nothing.',
      defaultValue: 'The id of the row that is chosen at the start.',
      onValueChange: 'Runs with the id of the row that was chosen.',
      actions: 'Controls at the end of a row, made for each item. They show under the pointer and with the focus, over the words of end.',
      empty: 'The sentence of a tree without rows.',
    },
  },
  examples: [
    { demo: 'Actions', title: 'A menu in every row', text: 'The button waits at the end of the row. After a removal the next row takes the focus.' },
    { demo: 'Controlled', title: 'The app opens branches', text: 'The open branches are a list of ids, so one button can open all of them.' },
    { demo: 'Extremes', title: 'Edges', text: 'Twelve levels, a long name, rows out of use, a folder without files and a tree without rows.' },
  ],
  keyboard: [
    { keys: 'Tab', does: 'Goes into the tree, to the last used or the chosen row, then to the controls of that row.' },
    { keys: '↑ ↓ Home End', does: 'Go from row to row, past the ones that are out of use.' },
    { keys: '→', does: 'Opens a closed branch, then goes inside. Right to left it is ←.' },
    { keys: '←', does: 'Closes an open branch, or goes from a row to its branch.' },
    { keys: 'Enter', does: 'Chooses the row, and opens or closes a branch.' },
    { keys: 'Space', does: 'Chooses the row.' },
    { keys: '*', does: 'Opens all closed branches of the same level.' },
    { keys: 'Letters', does: 'Go to the next row with a name that starts with them.' },
  ],
  sources: [
    {
      title: 'uiarc tree view',
      url: 'https://uiarc.dev/components/tree-view',
      took: 'The lines of the branches, the chevron that turns, one highlight that rides from row to row, and long names that end with dots.',
    },
    {
      title: 'disarto_max, a full sidebar',
      url: 'https://x.com/disarto_max/status/2112944618559910363',
      took: 'The same rows with quiet numbers at the end, and lines that hold the levels together.',
    },
    {
      title: 'React Aria Tree',
      url: 'https://react-aria.adobe.com/Tree',
      took: 'The focus of a row that is gone goes to the closed branch, and the controls of a row are one Tab away from it.',
    },
    {
      title: 'WAI-ARIA tree view',
      url: 'https://www.w3.org/WAI/ARIA/apg/patterns/treeview/',
      took: 'All keys, and the level, the place and the number of the siblings of every row.',
    },
  ],
  exceptions: [{ what: 'size', kilobytes: 4, reason: 'Base UI has no tree, so the keys, the levels and the way of the focus are written here.' }],
}
