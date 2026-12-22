'use client'

import { Button } from '@mattymroz/tessera/button'
import { Field, FieldDescription, FieldError, FieldLabel } from '@mattymroz/tessera/field'
import { OtpField } from '@mattymroz/tessera/otp-field'
import { Edge, LONG } from '../edge'

const cellLabel = (place: number, length: number) => `Digit ${place} of ${length}`

export function OtpFieldEdge() {
  return (
    <Edge data-edge-component="otp-field" title="One-time code">
      <OtpField aria-label="Empty" cellLabel={cellLabel} />
      <OtpField aria-label="One digit" cellLabel={cellLabel} length={1} defaultValue="1" />
      <OtpField aria-label="Eight digits" cellLabel={cellLabel} length={8} groups={[4, 4]} defaultValue="12345678" />
      <OtpField aria-label="Eight digits in one field" variant="field" cellLabel={cellLabel} length={8} groups={[4, 4]} defaultValue="1234" />
      <OtpField aria-label="Hidden" cellLabel={cellLabel} mask defaultValue="4817" />
      <OtpField aria-label="Checking" cellLabel={cellLabel} status="checking" defaultValue="481756" />
      <OtpField aria-label="Verified" cellLabel={cellLabel} variant="field" status="verified" defaultValue="481756" />
      <OtpField aria-label="Disabled" cellLabel={cellLabel} disabled defaultValue="48" />
      <OtpField aria-label="Read only" cellLabel={cellLabel} variant="field" readOnly defaultValue="481756" />
      <OtpField aria-label="Smallest" size="xs" cellLabel={cellLabel} groups={[3, 3]} defaultValue="4817" />
      <OtpField aria-label="Largest" size="xl" cellLabel={cellLabel} defaultValue="4817" />
      <OtpField aria-label="Beside a button" cellLabel={cellLabel} length={4} defaultValue="48" />
      <Button variant="solid">Verify</Button>
      <Field invalid>
        <FieldLabel>{LONG}</FieldLabel>
        <FieldDescription>{LONG}</FieldDescription>
        <OtpField cellLabel={cellLabel} defaultValue="4817" />
        <FieldError match>{LONG}</FieldError>
      </Field>
      <div dir="rtl" className="w-full">
        <OtpField aria-label="Right to left" cellLabel={cellLabel} groups={[3, 3]} defaultValue="4817" />
      </div>
    </Edge>
  )
}
