import { Card } from '@mattymroz/tessera/card'
import { Checkbox } from '@mattymroz/tessera/checkbox'
import { SliderRange } from '@mattymroz/tessera/slider'
import { Switch } from '@mattymroz/tessera/switch'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import { PercentSlider } from '../percent-slider'

const RANGES = ['Day', 'Week', 'Month'] as const

const dollars = (value: number) => `$${value}`

export function Controls() {
  return (
    <Card>
      <div className="flex flex-col gap-card">
        <ToggleGroup aria-label="Range" defaultValue="Week">
          {RANGES.map((range) => (
            <ToggleGroupItem key={range} value={range}>
              {range}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <PercentSlider label="Volume" value={60} />
        <SliderRange label="Price" min={0} max={500} step={10} defaultValue={[120, 340]} format={dollars} ends={['$0', '$500']} gripLabels={['Lowest price', 'Highest price']} />
        <Switch defaultChecked>Show local time</Switch>
        <Checkbox defaultChecked>Play a sound for new pages</Checkbox>
      </div>
    </Card>
  )
}
