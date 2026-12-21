import { Button } from '@mattymroz/tessera/button'
import { Card, CardActions, CardHeader } from '@mattymroz/tessera/card'
import { Checkbox } from '@mattymroz/tessera/checkbox'
import { Input } from '@mattymroz/tessera/input'
import { Switch } from '@mattymroz/tessera/switch'
import { PercentSlider } from './percent-slider'
import { ThemeChoices } from './theme-choices'

export function ThemePanel() {
  return (
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-5">
      <div className="min-w-0 lg:col-span-3">
        <ThemeChoices full />
      </div>
      <div className="lg:sticky lg:top-24 lg:col-span-2">
        <Card>
          <CardHeader level={3} title="Export chapter" description="The sample follows every choice at once." />
          <div className="flex flex-col gap-card py-group">
            <Input aria-label="File name" defaultValue="chapter-12.pdf" />
            <PercentSlider label="Quality" value={80} />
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
