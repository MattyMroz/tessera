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
        <Textarea maxRows={8} defaultValue={NOTES} />
      </Field>
    </div>
  )
}

export function Limited() {
  return (
    <div className="grid w-full max-w-72">
      <Textarea aria-label="Notes" maxRows={4} defaultValue="Keep the honorifics and leave small sounds in the drawing." />
    </div>
  )
}

export function Free() {
  return (
    <div className="grid w-full max-w-72">
      <Textarea aria-label="Notes" defaultValue={NOTES} />
    </div>
  )
}

export function Small() {
  return (
    <div className="grid w-full max-w-72">
      <Textarea aria-label="Notes" size="sm" defaultValue={NOTES} />
    </div>
  )
}

export function Counter() {
  const [text, setText] = useState(SUMMARY)
  const over = text.length - LIMIT
  return (
    <div className="w-full max-w-80">
      <Field invalid={over > 0}>
        <FieldLabel>Summary</FieldLabel>
        <FieldDescription>{`${text.length} of ${LIMIT} characters`}</FieldDescription>
        <Textarea maxRows={6} value={text} onChange={(event) => setText(event.currentTarget.value)} />
        <FieldError match={over > 0}>{`Too long by ${over}.`}</FieldError>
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
