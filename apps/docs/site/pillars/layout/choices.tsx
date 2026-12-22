import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Splitter, SplitterHandle, SplitterPanel } from '@mattymroz/tessera/splitter'
import { Scope } from '../paint'
import { Versions } from '../versions'

function Islands({ gap }: { readonly gap: string }) {
  return (
    <Scope
      values={{ '--ts-layout-panel-gap': gap, '--_pad': gap }}
      paint={{ padding: '--_pad', background: '--ts-depth-sunken-bg', borderRadius: '--ts-shape-surface' }}
      data-surface=""
      data-inset="group"
      className="h-60 w-full"
    >
      <Splitter>
        <SplitterPanel share={2}>
          <Card>
            <CardHeader level={4} title="Layers" description="Drag an edge" />
          </Card>
        </SplitterPanel>
        <SplitterHandle aria-label="Layers" />
        <SplitterPanel share={3}>
          <Splitter orientation="vertical">
            <SplitterPanel share={3} min={72}>
              <Card>
                <CardHeader level={4} title="Page" description="24 pages, translated" />
              </Card>
            </SplitterPanel>
            <SplitterHandle aria-label="Page" />
            <SplitterPanel share={2} min={72}>
              <Card>
                <CardHeader level={4} title="Notes" />
              </Card>
            </SplitterPanel>
          </Splitter>
        </SplitterPanel>
      </Splitter>
    </Scope>
  )
}

export function LayoutChoices() {
  return (
    <Versions
      name="pillar-layout"
      question="How far apart do islands stand?"
      text="One number for panels and for leaves. Today a splitter has 8 px and the leaves have 6."
      versions={[
        {
          id: 'A',
          title: '4 px',
          good: 'Hardly any room is lost, and the window reads as one plate cut into parts.',
          bad: 'The edge you want to grab is thin.',
          sample: <Islands gap="4px" />,
        },
        {
          id: 'B',
          title: '6 px',
          good: 'Every island is a thing of its own, and the gap still belongs to the window. The leaves use it now.',
          bad: 'A little tight for a window with only two parts.',
          pick: true,
          sample: <Islands gap="6px" />,
        },
        {
          id: 'C',
          title: '8 px',
          good: 'Calm, and easy to grab. A splitter uses it now.',
          bad: 'With five or six islands the gaps take a whole column.',
          sample: <Islands gap="8px" />,
        },
        {
          id: 'D',
          title: '12 px',
          good: 'Airy, like cards on a website.',
          bad: 'The parts no longer look like one window.',
          sample: <Islands gap="12px" />,
        },
      ]}
    />
  )
}
