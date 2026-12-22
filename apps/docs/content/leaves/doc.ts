import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'leaves',
  title: 'Leaves',
  group: 'Layout',
  summary: 'The whole app as panels that people arrange for themselves. Take a panel by its tab and put it anywhere: into another leaf, in its place, beside it or along an edge.',
  use: ['A tool that stays open all day, such as an editor. The app gives its panels and a first layout, and people do the rest.', 'One main panel, such as a canvas, with smaller ones that help to work on it.'],
  avoid: ['Two or three parts that never change places. Use Splitter.', 'Views that are shown one at a time. Use Tabs.', 'A phone. There is no room for two panels side by side.'],
  variants: [
    {
      id: 'A',
      demo: 'Islands',
      title: 'Islands',
      good: ['Every leaf is a separate thing, so it is clear what moves.', 'The gap is the edge to drag. A bar shows there only under the pointer.'],
      bad: ['The gaps take 6 pixels around every leaf.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Joined',
      title: 'Joined',
      good: ['The most room for the content, because leaves touch and share one line.', 'Known from code editors.'],
      bad: ['The lines are on the screen all the time.', 'A leaf looks less like a thing to pick up.'],
    },
    {
      id: 'C',
      demo: 'Drawers',
      title: 'Drawers',
      good: ['The main panel takes the whole window under the others, so a big picture scrolls from edge to edge.'],
      bad: ['The other panels cover the sides of the main one.', 'Every panel has a deep shadow, so the screen is less calm.'],
    },
  ],
  examples: [
    {
      demo: 'App',
      title: 'The smallest app',
      text: 'All of it, ready to paste: three panels, a first layout and a place to keep it. Move something and reload the page. Window is only the frame of this preview, so in an app put Leaves in a parent as tall as the window.',
    },
    { demo: 'Layouts', title: 'Ready layouts and your own', text: 'A layout is plain data. An app can bring a few, keep the ones people make and always go back to the first.' },
    { demo: 'Panels', title: 'Closing and opening', text: 'A closed panel gives its room back. Opened again, it stands where it was, with the size it had. The menu of every leaf opens closed panels too.' },
    { demo: 'Kept', title: 'Nothing starts again', text: 'Press play, scroll the songs and write a line, then move the panels. The content is mounted once, so a move, a swap or a new tab changes nothing in it.' },
  ],
  parts: [
    {
      name: 'Leaves',
      text: 'The window. It fills its parent, so give the parent a height.',
      props: [
        { name: 'layout', type: 'LeavesLayout', required: true, text: 'The layout to show. The app keeps it, like the value of a field.' },
        { name: 'onLayoutChange', type: '(layout: LeavesLayout) => void', required: true, text: 'Once for a drop, a chosen tab, a closed panel or a released edge.' },
        { name: 'panes', type: 'Record<string, LeavesPane>', required: true, text: 'Every panel the layout may hold, by its id. Keep the object outside of the component.' },
        { name: 'labels', type: 'LeavesLabels', required: true, text: 'Every text of the element: the menus, the two choices in the middle of a leaf and the news for a screen reader.' },
        { name: 'look', type: "'islands' | 'joined' | 'drawers'", default: "'islands'", text: 'Separate islands, leaves that touch, or islands over the main panel.' },
      ],
    },
    {
      name: 'LeavesPane',
      text: 'One panel. Its content fills the leaf and is mounted once, so a move keeps typed text, scrolling and pictures.',
      props: [
        { name: 'title', type: 'string', required: true, text: 'The name on the tab and in the menus.' },
        { name: 'icon', type: 'ReactNode', required: true, text: 'The icon on the tab. A folded leaf shows only the icons.' },
        { name: 'children', type: 'ReactNode', required: true, text: 'The content. It is a size container, so it can follow its width with a container query.' },
        { name: 'min', type: '{ width: number; height: number }', default: '{ width: 160, height: 96 }', text: 'Smallest size of the content in pixels. A leaf that cannot have it folds to its icons.' },
        { name: 'closable', type: 'boolean', default: 'false', text: 'Adds Close to the menu of the panel.' },
        { name: 'dirty', type: 'boolean', default: 'false', text: 'A change that is not saved. The icon gets a dot and the name comes from labels.dirty.' },
      ],
    },
    {
      name: 'LeavesLayout',
      text: 'Where everything stands, as plain JSON. An app writes the first one by hand and saves the ones it gets.',
      props: [
        { name: 'version', type: '1', required: true, text: 'The version of this format.' },
        { name: 'main', type: 'string', required: true, text: 'The panel that is always there and gets the room that others leave. It moves like every other one.' },
        { name: 'root', type: 'LeafNode | SplitNode', required: true, text: 'A leaf, or a split: columns or rows of leaves and further splits, with sizes that add up to 1.' },
        { name: 'bar in a leaf', type: "'labels' | 'icons' | 'hidden'", required: true, text: 'Tabs with names, only icons, or no bar at all. A leaf without a bar shows a small handle instead and takes no tabs.' },
        { name: 'closed', type: 'Record<string, PaneHome>', text: 'Places of the closed panels. Leaves writes it.' },
        { name: 'complete', type: 'boolean', text: 'Every panel is named, open or closed. Leaves writes it, so a panel that is new to the app can be told from a closed one.' },
      ],
    },
    {
      name: 'repairLayout',
      text: 'Reads a saved layout. Whatever comes in, the result is safe to give to Leaves.',
      props: [
        { name: 'saved', type: 'unknown', required: true, text: 'The saved text or object. A panel the app does not know is left out, a panel that is missing goes where the first layout has it, and broken sizes, tabs and splits are mended.' },
        { name: 'first', type: 'LeavesLayout', required: true, text: 'The first layout. It is the result when nothing can be read.' },
        { name: 'ids', type: 'readonly string[]', required: true, text: 'Ids of the panels that the app has.' },
      ],
    },
    {
      name: 'openPane',
      text: 'Shows a panel. A closed one comes back to its place.',
      props: [{ name: 'layout, id', type: 'LeavesLayout, string', required: true, text: 'Gives a new layout and leaves the old one as it is, like every function here.' }],
    },
    {
      name: 'closePane',
      text: 'Closes a panel and gives its room back to the leaf it came from, or to the main panel.',
      props: [{ name: 'layout, id', type: 'LeavesLayout, string', required: true, text: 'The main panel stays.' }],
    },
    {
      name: 'dropPane',
      text: 'Moves a panel, the same way as a drop does.',
      props: [
        { name: 'layout, id', type: 'LeavesLayout, string', required: true, text: 'The layout and the panel to move.' },
        { name: 'target', type: "{ kind: 'into', leaf, index } | { kind: 'swap', leaf } | { kind: 'beside', leaf, side } | { kind: 'edge', side }", required: true, text: 'A tab in a leaf, the place of a leaf, a side of a leaf or an edge of the window.' },
      ],
    },
    {
      name: 'panesOf',
      text: 'Ids of the open panels, for a menu that opens and closes them.',
      props: [{ name: 'layout', type: 'LeavesLayout', required: true, text: 'The layout to read.' }],
    },
  ],
  keys: [
    ['F6, Shift F6', 'Goes to the next or the previous leaf.'],
    ['Tab', 'Goes from the tabs of a leaf to its content, then to the next leaf, then to the edges.'],
    ['Arrow left, Arrow right', 'Moves between the tabs of a leaf.'],
    ['Enter, Space', 'Shows the panel of the tab.'],
    ['Shift F10', 'On a tab, opens the menu that moves, swaps, closes and opens panels.'],
    ['Arrow on an edge', 'Moves the edge by 8 pixels, with Shift by 80.'],
    ['Home, End', 'On an edge, goes to its two ends.'],
    ['Escape', 'Puts back a carried panel or a dragged edge, and folds an opened leaf.'],
    ['Alt', 'While an edge is dragged, turns the magnets off until it goes up.'],
  ],
  pillars: [
    'Motion: the preview is one sliding pill. Its leading side arrives first, and up and down it goes stiffly.',
    'Space: the gap between leaves is the handle, so nothing extra is drawn.',
    'Shape: the corner of a leaf is concentric with its tabs.',
    'Color: every leaf has one color and only the main panel has another, so the work is found first.',
    'State: a place on offer has the gray of a chosen row, and the hand holds a raised control.',
  ],
}
