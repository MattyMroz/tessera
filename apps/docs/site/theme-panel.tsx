'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card, CardActions, CardHeader } from '@mattymroz/tessera/card'
import { Checkbox } from '@mattymroz/tessera/checkbox'
import { Input } from '@mattymroz/tessera/input'
import { Select, SelectContent, SelectItem, SelectTrigger } from '@mattymroz/tessera/select'
import { Slider } from '@mattymroz/tessera/slider'
import { Switch } from '@mattymroz/tessera/switch'
import { Text } from '@mattymroz/tessera/text'
import { mangashift } from '@mattymroz/tessera/theme/mangashift'
import { THEME_CONFIG, type Axis, type Choices } from '@mattymroz/tessera/theme/theme'
import { useTheme } from '@mattymroz/tessera/theme/use-theme'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'

const SHORT = [
  { axis: 'mode', name: 'Mode' },
  { axis: 'corners', name: 'Corners' },
  { axis: 'curve', name: 'Curve' },
  { axis: 'density', name: 'Density' },
  { axis: 'size', name: 'Size' },
  { axis: 'sliding', name: 'Sliding' },
  { axis: 'motion', name: 'Motion' },
] as const satisfies readonly { axis: Axis; name: string }[]

const AXES: Readonly<Record<Axis, readonly string[]>> = THEME_CONFIG.axes
const ACCENTS = Object.fromEntries(THEME_CONFIG.axes.accent.map((accent) => [accent, accent]))

function isChoice<A extends Axis>(axis: A, value: string): value is Choices[A] {
  return AXES[axis].includes(value)
}

export function ThemePanel() {
  const { choices, setChoice, reset } = useTheme(mangashift)
  const pick = (axis: Axis, value: string) => {
    if (isChoice(axis, value)) setChoice(axis, value)
  }

  return (
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-5">
      <div className="flex min-w-0 flex-col items-start gap-card lg:col-span-3">
        {SHORT.map(({ axis, name }) => (
          <div key={axis} className="flex max-w-full flex-col items-start gap-inset">
            <Text variant="label">{name}</Text>
            <ToggleGroup aria-label={name} value={choices[axis]} onValueChange={(value) => pick(axis, value)}>
              {AXES[axis].map((value) => (
                <ToggleGroupItem key={value} value={value}>
                  {value}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>
        ))}
        <div className="flex flex-col items-start gap-inset">
          <Text variant="label">Accent</Text>
          <Select value={choices.accent} onValueChange={(value) => value !== null && pick('accent', value)}>
            <SelectTrigger variant="soft" placeholder="Accent" labels={ACCENTS} aria-label="Accent" />
            <SelectContent align="bottom">
              {THEME_CONFIG.axes.accent.map((accent) => (
                <SelectItem key={accent} value={accent}>
                  {accent}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Button variant="outline" onClick={reset}>
          Reset
        </Button>
      </div>
      <div className="lg:sticky lg:top-24 lg:col-span-2">
        <Card>
        <CardHeader level={3} title="Export chapter" description="The sample follows every choice at once." />
        <div className="flex flex-col gap-card py-group">
          <Input aria-label="File name" defaultValue="chapter-12.pdf" />
          <Slider label="Quality" min={0} max={100} defaultValue={80} format={(value) => `${value}%`} />
          <Switch defaultChecked>Include the cover</Switch>
          <Checkbox defaultChecked>Open when it is ready</Checkbox>
        </div>
        <CardActions>
          <Button variant="soft">Cancel</Button>
          <Button variant="solid">Export</Button>
        </CardActions>
        </Card>
      </div>
    </div>
  )
}
