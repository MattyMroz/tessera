import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'slider',
  title: 'Slider',
  group: 'Inputs',
  summary: 'Pick a value or a range on a track. The grip runs first and the fill catches up with it.',
  use: ['An approximate value: volume, opacity, a price range.', 'A short scale with named steps, such as reasoning effort.'],
  avoid: ['The exact number matters more than its place on a scale. Use Input.', 'The value only informs. Use Progress.'],
  variants: [
    {
      id: 'A',
      demo: 'Above',
      title: 'Text above',
      good: ['The name and the value stay readable at every position.', 'The value can be typed in place.'],
      bad: ['Takes two lines of height.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Inside',
      title: 'Value inside',
      good: ['One line, so a stack of sliders fits a narrow panel.', 'The value stands in the part that moves, so the eye stays in one place.'],
      bad: ['The fill starts as wide as the longest value, so a low value looks bigger than it is.', 'The value cannot be typed.'],
    },
    {
      id: 'C',
      demo: 'Bare',
      title: 'Track alone',
      good: ['The quietest one, for a player or a toolbar.'],
      bad: ['Shows no value, so the effect has to be visible elsewhere.'],
    },
  ],
  examples: [
    { demo: 'Steps', title: 'Named steps', text: 'A slider of at most 12 steps shows a dot for each step and stops on it. A changed word blurs into the next one, a number changes at once.' },
    { demo: 'Controlled', title: 'Controlled', text: 'The page holds the value and hears every change.' },
  ],
  parts: [
    {
      name: 'Slider',
      text: 'One value.',
      props: [
        { name: 'min, max', type: 'number', required: true, text: 'Ends of the range.' },
        { name: 'step', type: 'number', default: '1', text: 'Distance between two values.' },
        { name: 'value, defaultValue', type: 'number', default: 'min', text: 'Controlled or starting value.' },
        { name: 'onValueChange', type: '(value: number) => void', text: 'Every change, also while dragging.' },
        { name: 'onValueCommit', type: '(value: number) => void', text: 'Once, when the grip is released or a key is pressed.' },
        { name: 'label', type: 'ReactNode', text: 'Visible name. Without it, aria-label or aria-labelledby is required.' },
        { name: 'layout', type: "'above' | 'inside' | 'bare'", default: "'above'", text: 'Where the value stands: over the track, in the fill or nowhere. Without a label the default is inside.' },
        { name: 'format', type: '(value: number) => string', default: 'String', text: 'The value as people read it, on screen and in a screen reader.' },
        { name: 'editLabel', type: 'string', text: 'Turns the value over the track into a field and names that field.' },
        { name: 'ends', type: '[ReactNode, ReactNode]', text: 'Texts under the two ends of the track.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Height of the fill, the same scale as a button.' },
        { name: 'sliding', type: "'stretch' | 'glide' | 'bounce' | 'off'", default: 'inherited', text: 'How the fill travels after a click or a key.' },
        { name: 'disabled', type: 'boolean', default: 'false', text: 'Dims the slider and takes it out of the tab order.' },
      ],
    },
    {
      name: 'SliderRange',
      text: 'Two values with one fill between them. Takes the props of Slider with pairs instead of numbers.',
      props: [
        { name: 'layout', type: "'above' | 'bare'", default: "'above'", text: 'Without a label the default is bare.' },
        { name: 'value, defaultValue', type: '[number, number]', default: '[min, max]', text: 'The low and the high value.' },
        { name: 'gripLabels', type: '[string, string]', required: true, text: 'Names of the two grips for a screen reader.' },
        { name: 'editLabels', type: '[string, string]', text: 'Turns both values into fields and names them.' },
      ],
    },
  ],
  keys: [
    ['Arrow right, Arrow up', 'One step up.'],
    ['Arrow left, Arrow down', 'One step down.'],
    ['Page up, Page down', 'A tenth of the range.'],
    ['Home, End', 'The first or the last value.'],
  ],
  pillars: [
    'Size: the fill has the height of a button of the same size.',
    'Shape: the track is concentric with the fill at every corner setting.',
    'Sliding: the grip leads, the fill follows 60 ms behind it; a drag follows the pointer exactly.',
    'Depth: the fill is a raised surface in a sunken track, the same pair as in a toggle group.',
  ],
}
