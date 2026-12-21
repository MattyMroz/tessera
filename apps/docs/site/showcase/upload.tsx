import { Button } from '@mattymroz/tessera/button'
import { Card, CardActions, CardHeader } from '@mattymroz/tessera/card'
import { Progress } from '@mattymroz/tessera/progress'
import { ProgressRing } from '@mattymroz/tessera/progress-ring'

const CHAPTERS = 8

const percent = (value: number) => `${value}%`
const chapters = (value: number) => `${value} of ${CHAPTERS}`

export function Upload() {
  return (
    <Card>
      <CardHeader level={2} title="Publishing" description="About 4 minutes left" action={<ProgressRing size="lg" aria-label="Whole job" value={52} max={100} format={percent} />} />
      <div className="flex flex-col gap-card">
        <Progress label="Uploading 12 pages" value={64} max={100} format={percent} />
        <Progress label="Chapters translated" value={3} max={CHAPTERS} segments={CHAPTERS} format={chapters} />
      </div>
      <CardActions>
        <Button variant="soft">Cancel</Button>
        <Button variant="soft">Pause</Button>
      </CardActions>
    </Card>
  )
}
