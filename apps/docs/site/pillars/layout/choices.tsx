import { Scope } from '../paint'
import { Versions } from '../versions'
import { IN_A_CORNER, Islands } from './islands'

function Sample({ gap }: { readonly gap: string }) {
  return (
    <Scope values={{ '--ts-layout-leaf-gap': gap, '--ts-layout-leaf-rim': 'min(var(--ts-space-inset), var(--ts-layout-leaf-gap))' }} className="w-full">
      <Islands start={IN_A_CORNER} height="h-84" />
    </Scope>
  )
}

export function LayoutChoices() {
  return (
    <Versions
      name="pillar-layout"
      question="How far apart do islands stand?"
      text="One number for panels and for leaves. Today a splitter has 8 px and the leaves have 6. Drag an edge or a tab."
      versions={[
        {
          id: 'A',
          title: '4 px',
          good: 'Hardly any room is lost, and the window reads as one plate cut into parts.',
          bad: 'The islands almost touch, so their corners look crowded.',
          sample: <Sample gap="4px" />,
        },
        {
          id: 'B',
          title: '6 px',
          good: 'Every island is a thing of its own, and the gap still belongs to the window. The leaves use it now.',
          bad: 'A little tight for a window with only two parts.',
          pick: true,
          sample: <Sample gap="6px" />,
        },
        {
          id: 'C',
          title: '8 px',
          good: 'Calm, and the same as between tiles. A splitter uses it now.',
          bad: 'With five or six islands the gaps take a whole column.',
          sample: <Sample gap="8px" />,
        },
        {
          id: 'D',
          title: '12 px',
          good: 'Airy, like cards on a website.',
          bad: 'The parts no longer look like one window.',
          sample: <Sample gap="12px" />,
        },
      ]}
    />
  )
}
