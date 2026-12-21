'use client'

import { Badge } from '@mattymroz/tessera/badge'
import { Button } from '@mattymroz/tessera/button'
import { Card, CardActions, CardHeader } from '@mattymroz/tessera/card'
import { Field, FieldLabel } from '@mattymroz/tessera/field'
import { Input } from '@mattymroz/tessera/input'
import { Text } from '@mattymroz/tessera/text'

export function Preview() {
  return (
    <div className="w-full max-w-80">
      <Card>
        <CardHeader
          level={2}
          title="Weekly report"
          description="Mondays at 9:00, to 4 people"
          action={
            <Badge size="sm" tone="success" dot>
              On
            </Badge>
          }
        />
        <Text as="p">Sales, refunds and the pages people left most often.</Text>
        <CardActions>
          <Button>Edit</Button>
          <Button variant="solid">Send now</Button>
        </CardActions>
      </Card>
    </div>
  )
}

export function Raised() {
  return (
    <div className="w-full max-w-72">
      <Card>
        <CardHeader level={3} title="Weekly report" description="Mondays at 9:00, to 4 people" />
        <CardActions>
          <Button>Edit</Button>
          <Button variant="solid">Send now</Button>
        </CardActions>
      </Card>
    </div>
  )
}

export function Base() {
  return (
    <div className="w-full max-w-72">
      <Card level="base">
        <CardHeader level={3} title="Weekly report" description="Mondays at 9:00, to 4 people" />
        <CardActions>
          <Button>Edit</Button>
          <Button variant="solid">Send now</Button>
        </CardActions>
      </Card>
    </div>
  )
}

export function Corner() {
  return (
    <div className="w-full max-w-72">
      <Card>
        <CardHeader
          level={3}
          title="Weekly report"
          description="Mondays at 9:00, to 4 people"
          action={
            <Button size="sm" variant="soft">
              Edit
            </Button>
          }
        />
      </Card>
    </div>
  )
}

export function Whole() {
  return (
    <div className="w-full max-w-72">
      <Card href="#variants">
        <CardHeader level={3} title="Weekly report" description="Mondays at 9:00, to 4 people" />
      </Card>
    </div>
  )
}

export function Fields() {
  return (
    <div className="w-full max-w-md">
      <Card container>
        <CardHeader level={4} title="Invoice details" description="Printed at the top of every invoice." />
        <Field>
          <FieldLabel>Company</FieldLabel>
          <Input defaultValue="Northwind" />
        </Field>
        <Field>
          <FieldLabel>Tax number</FieldLabel>
          <Input defaultValue="525 000 81 27" />
        </Field>
        <CardActions>
          <Button>Reset</Button>
          <Button variant="solid">Save</Button>
        </CardActions>
      </Card>
    </div>
  )
}

export function Links() {
  return (
    <div className="grid w-full max-w-lg grid-cols-1 gap-group sm:grid-cols-2">
      <Card href="/components/dialog">
        <CardHeader level={4} title="Dialog" description="Asks and waits for an answer." />
      </Card>
      <Card href="/components/alert">
        <CardHeader level={4} title="Alert" description="Says what went wrong." />
      </Card>
    </div>
  )
}

export function Narrow() {
  return (
    <div className="w-full max-w-60">
      <Card container>
        <CardHeader level={4} title="Leave the project?" description="You will need a new invitation to come back." />
        <CardActions>
          <Button variant="soft">Stay</Button>
          <Button variant="solid">Leave</Button>
        </CardActions>
      </Card>
    </div>
  )
}
