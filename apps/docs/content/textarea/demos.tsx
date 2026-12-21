'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card, CardActions } from '@mattymroz/tessera/card'
import { Field, FieldDescription, FieldError, FieldLabel } from '@mattymroz/tessera/field'
import { Textarea } from '@mattymroz/tessera/textarea'
import { useState } from 'react'

const NOTES = 'Keep the honorifics. Write loud sounds in capitals and leave the small ones in the drawing. Names stay in the Japanese order, family name first.'
const SUMMARY = 'A translator finds a letter in an old book. It leads her to a town that is missing from every map.'
const LIMIT = 80

export function Preview() {
  return (
    <div className="w-full max-w-96">
      <Field>
        <FieldLabel>Notes for the translator</FieldLabel>
        <FieldDescription>Sent with every page of the chapter.</FieldDescription>
        <Textarea resizable resizeLabel="Drag to resize, double-click to fit" limit={240} defaultValue={NOTES} />
      </Field>
    </div>
  )
}

export function Growing() {
  return (
    <div className="w-full max-w-72">
      <Textarea aria-label="Notes" maxRows={6} defaultValue={NOTES} />
    </div>
  )
}

export function Pulled() {
  return (
    <div className="w-full max-w-72">
      <Textarea aria-label="Notes" resizable resizeLabel="Drag to resize, double-click to fit" defaultValue={NOTES} />
    </div>
  )
}

export function Counted() {
  return (
    <div className="w-full max-w-72">
      <Textarea aria-label="Notes" limit={150} defaultValue={NOTES} />
    </div>
  )
}

export function TooLong() {
  const [text, setText] = useState(SUMMARY)
  const over = text.length - LIMIT
  return (
    <div className="w-full max-w-80">
      <Field>
        <FieldLabel>Summary</FieldLabel>
        <Textarea limit={LIMIT} value={text} onChange={(event) => setText(event.currentTarget.value)} />
        <FieldError match={over > 0}>{`Too long by ${over}.`}</FieldError>
      </Field>
    </div>
  )
}

export function Words() {
  return (
    <div className="w-full max-w-80">
      <Field>
        <FieldLabel>About you</FieldLabel>
        <Textarea limit={120} formatCount={(count, limit) => `${count} of ${limit} characters`} defaultValue="Letterer and cleaner, mostly at night." />
      </Field>
    </div>
  )
}

export function Comment() {
  const [text, setText] = useState('')
  const send = () => setText('')
  return (
    <div className="w-full max-w-80">
      <Card>
        <Textarea
          aria-label="Comment"
          placeholder="Write a comment"
          maxRows={6}
          value={text}
          onChange={(event) => setText(event.currentTarget.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && event.ctrlKey) send()
          }}
        />
        <CardActions>
          <Button variant="solid" disabled={text.trim() === ''} onClick={send}>
            Send
          </Button>
        </CardActions>
      </Card>
    </div>
  )
}
