import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Toggle group',
  group: 'Tracks',
  summary: 'One choice out of a few that all stay in sight. The white tile slides to the chosen one.',
  inRow: true,
  parts: {
    ToggleGroup: {
      label: 'The name of the choice for screen readers, when no Field gives it.',
      value: 'The chosen value, when the app keeps it. Null means that nothing is chosen.',
      defaultValue: 'The value chosen at the start, when the group keeps it itself.',
      onValueChange: 'Runs with the new value after every choice.',
      share: 'Equal tiles, or content, where every tile is as wide as its name.',
      name: 'The name under which a form sends the value.',
      required: 'The form does not go without a choice.',
      disabled: 'Takes the whole group out of use.',
      children: 'The tiles.',
    },
    ToggleGroupItem: {
      value: 'What the group reports when this tile is chosen.',
      children: 'The name of the choice, one or two words.',
      icon: 'An icon before the name, or alone together with a label.',
      end: 'A quiet word or number after the name, for example a count.',
      label: 'The name for screen readers. An icon alone needs it.',
      disabled: 'Takes this one tile out of use.',
    },
  },
  examples: [
    { demo: 'BesideButtons', title: 'Beside buttons', text: 'The group is exactly as high as the buttons next to it, and its letters stand on their line.' },
    { demo: 'Icons', title: 'Icons', text: 'Icons alone or with names.' },
    { demo: 'Counts', title: 'Counts', text: 'Tiles as wide as their names, each with a quiet number.' },
    { demo: 'Extremes', title: 'Edges', text: 'Nothing chosen, a tile that is off, a group that is off and names that do not fit, so the track scrolls and fades at its edge.' },
  ],
  keyboard: [
    { keys: 'Tab', does: 'Comes to the chosen tile and leaves the group.' },
    { keys: 'Arrows', does: 'Choose the next or the previous tile and go round at the end.' },
    { keys: 'Space', does: 'Chooses the tile when nothing is chosen yet.' },
  ],
  sources: [
    { title: 'Jamie on toggles in one track', url: 'https://x.com/Jamie_Merrill/status/2133857409185484899', took: 'The track is as high as a control and the tile stands a little inside it.' },
    { title: 'CJ on a track with counts', url: 'https://x.com/CJfromJBW/status/2112532936847139122', took: 'A quiet count after the name.' },
    { title: 'uiarc toggle group', url: 'https://uiarc.dev/components/toggle-group', took: 'One plate that travels between the tiles.' },
    { title: 'Haz on the gap between two targets', url: 'https://x.com/diegohaz/status/2129995311670051095', took: 'The gap belongs to the tiles beside it, so no click falls into it.' },
  ],
}
