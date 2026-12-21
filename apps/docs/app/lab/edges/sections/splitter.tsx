import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Splitter, SplitterHandle, SplitterPanel } from '@mattymroz/tessera/splitter'
import { Text } from '@mattymroz/tessera/text'
import { Edge, LONG } from '../edge'

export function SplitterEdge() {
  return (
    <Edge data-edge-component="splitter" title="Splitter">
      <div className="h-64 w-full">
        <Splitter>
          <SplitterPanel share={1} min={96} collapsible>
            <Card>
              <CardHeader title="A" level={3} />
            </Card>
          </SplitterPanel>
          <SplitterHandle aria-label="A" />
          <SplitterPanel share={2} min={160}>
            <Card>
              <CardHeader title={LONG} level={3} description={LONG} />
            </Card>
          </SplitterPanel>
        </Splitter>
      </div>
      <div className="h-64 w-full">
        <Splitter orientation="vertical" variant="center">
          <SplitterPanel min={64}>
            <Card>
              <CardHeader title="Top" level={3} />
            </Card>
          </SplitterPanel>
          <SplitterHandle aria-label="Top" />
          <SplitterPanel min={64} collapsible defaultCollapsed>
            <Card>
              <CardHeader title="Closed" level={3} />
            </Card>
          </SplitterPanel>
          <SplitterHandle aria-label="Closed" />
          <SplitterPanel min={64}>
            <Card>
              <CardHeader title="Bottom" level={3} />
            </Card>
          </SplitterPanel>
        </Splitter>
      </div>
      <div className="h-24 w-full">
        <Splitter variant="line">
          <SplitterPanel min={0} collapsible defaultCollapsed>
            <Text>Closed</Text>
          </SplitterPanel>
          <SplitterHandle aria-label="Closed at the start" />
          <SplitterPanel min={64}>
            <Text>{LONG}</Text>
          </SplitterPanel>
          <SplitterHandle aria-label="Long text" />
          <SplitterPanel min={64}>
            <Text>B</Text>
          </SplitterPanel>
        </Splitter>
      </div>
    </Edge>
  )
}
