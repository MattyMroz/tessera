'use client'

import { ActionButton } from '@mattymroz/tessera/action-button'
import { Button } from '@mattymroz/tessera/button'
import { Card, CardActions, CardHeader } from '@mattymroz/tessera/card'
import { ChoiceCard, ChoiceCardGroup } from '@mattymroz/tessera/choice-card'
import { Field, FieldLabel } from '@mattymroz/tessera/field'
import { Link } from '@mattymroz/tessera/link'
import { OtpField, type OtpFieldStatus } from '@mattymroz/tessera/otp-field'
import { Text } from '@mattymroz/tessera/text'
import { useId, useState } from 'react'

const CODE = '246810'
const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const

const cellLabel = (place: number, length: number) => `Digit ${place} of ${length}`

const wait = (time: number) => new Promise<void>((resolve) => setTimeout(resolve, time))

function useCheck() {
  const [code, setCode] = useState('')
  const [status, setStatus] = useState<OtpFieldStatus>()
  const [wrong, setWrong] = useState(false)
  const check = async (typed: string) => {
    setStatus('checking')
    await wait(1200)
    if (typed === CODE) {
      setStatus('verified')
      return
    }
    setStatus(undefined)
    setWrong(true)
    setCode('')
  }
  return {
    status,
    wrong,
    clear: () => {
      setCode('')
      setStatus(undefined)
      setWrong(false)
    },
    field: {
      cellLabel,
      status,
      value: code,
      onValueChange: (next: string) => {
        setCode(next)
        setWrong(false)
      },
      onValueComplete: (typed: string) => void check(typed),
    },
  }
}

export function Preview() {
  const { status, wrong, clear, field } = useCheck()
  const news = useId()
  const told = {
    checking: 'One moment, we are checking it.',
    verified: 'This is the code. You can go on.',
  }
  return (
    <div className="w-88 max-w-full">
      <Card>
        <CardHeader level={3} title="Check your phone" description="We have sent a code to +48 600 700 800." />
        <div className="@container flex flex-col gap-group">
          <Field invalid={wrong}>
            <FieldLabel>Code from the message</FieldLabel>
            <OtpField {...field} size="xl" aria-describedby={news} />
          </Field>
          <Text id={news} as="p" role="status" variant={wrong ? 'error' : 'description'}>
            {wrong ? 'This is not the code. Type it again.' : status ? told[status] : `Type ${CODE}, or anything else for a mistake.`}
          </Text>
        </div>
        <CardActions>
          <ActionButton
            variant="soft"
            workingLabel="Sending"
            doneLabel="Sent"
            failedLabel="Try again"
            onAction={async () => {
              await wait(900)
              clear()
            }}
          >
            Send a new code
          </ActionButton>
          <Button variant="solid" disabled={status !== 'verified'} onClick={clear}>
            Go on
          </Button>
        </CardActions>
      </Card>
    </div>
  )
}

export function Cells() {
  return <OtpField aria-label="Code" cellLabel={cellLabel} defaultValue="24" />
}

export function Groups() {
  return <OtpField aria-label="Code" cellLabel={cellLabel} groups={[3, 3]} defaultValue="24" />
}

export function OneField() {
  return <OtpField aria-label="Code" variant="field" cellLabel={cellLabel} defaultValue="24" />
}

export function Hidden() {
  return <OtpField aria-label="PIN" mask length={4} cellLabel={cellLabel} defaultValue="24" />
}

export function SignIn() {
  const [way, setWay] = useState('message')
  const { status, wrong, clear, field } = useCheck()
  return (
    <div className="flex w-96 max-w-full flex-col gap-card">
      <ChoiceCardGroup
        variant="slide"
        columns={2}
        aria-label="Where the code goes"
        value={way}
        onValueChange={(next) => {
          setWay(next)
          clear()
        }}
      >
        <ChoiceCard value="message" title="Message" description="+48 600 700 800" />
        <ChoiceCard value="mail" title="E-mail" description="anna@example.com" />
      </ChoiceCardGroup>
      <div className="flex flex-col items-center gap-group">
        <OtpField {...field} aria-label="Code" variant="field" groups={[3, 3]} />
        <Text role="status" variant={wrong ? 'error' : 'description'}>
          {wrong ? (
            'This is not the code. Type it again.'
          ) : status === 'verified' ? (
            'Welcome back, Anna.'
          ) : (
            <>
              No code yet?{' '}
              <Link href="#examples" variant="draw">
                Ask us for help
              </Link>
            </>
          )}
        </Text>
      </div>
    </div>
  )
}

export function Letters() {
  return (
    <div className="flex flex-col items-center gap-group">
      <OtpField
        aria-label="Code of the gift card"
        length={8}
        groups={[4, 4]}
        validationType="alphanumeric"
        normalizeValue={(value) => value.toUpperCase()}
        cellLabel={(place, length) => `Character ${place} of ${length}`}
      />
      <Text variant="description">Paste kx4f 92ta</Text>
    </div>
  )
}

export function States() {
  return (
    <div className="grid grid-cols-1 items-center gap-card sm:grid-cols-2">
      <Text>Checking</Text>
      <OtpField aria-label="Checking" cellLabel={cellLabel} status="checking" defaultValue={CODE} />
      <Text>Verified</Text>
      <OtpField aria-label="Verified" cellLabel={cellLabel} status="verified" defaultValue={CODE} />
      <Text>Wrong</Text>
      <Field invalid>
        <OtpField aria-label="Wrong" cellLabel={cellLabel} defaultValue="13" />
      </Field>
      <Text>Disabled</Text>
      <OtpField aria-label="Disabled" cellLabel={cellLabel} disabled defaultValue="24" />
    </div>
  )
}

export function Sizes() {
  return (
    <div className="flex flex-col items-center gap-group">
      {SIZES.map((size) => (
        <div key={size} className="flex flex-wrap items-center justify-center gap-group">
          <OtpField size={size} aria-label={`Code, ${size}`} cellLabel={cellLabel} length={4} defaultValue="24" />
          <OtpField size={size} aria-label={`Code in one field, ${size}`} variant="field" cellLabel={cellLabel} length={4} defaultValue="24" />
          <Button size={size} variant="solid">
            Verify
          </Button>
        </div>
      ))}
    </div>
  )
}
