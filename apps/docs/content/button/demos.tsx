'use client'

import { Button } from '@mattymroz/tessera/button'
import ArrowRight from 'lucide-react/icons/arrow-right'
import Plus from 'lucide-react/icons/plus'
import Trash2 from 'lucide-react/icons/trash-2'
import { useState } from 'react'

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const SAVING = 1500

export function Preview() {
  return (
    <>
      <Button variant="solid">Save changes</Button>
      <Button variant="soft">Cancel</Button>
      <Button variant="outline" icon={<Plus />}>
        Add item
      </Button>
      <Button variant="raised">Share</Button>
      <Button>Skip</Button>
      <Button variant="soft" tone="danger" icon={<Trash2 />}>
        Delete
      </Button>
    </>
  )
}

export function Solid() {
  return (
    <>
      <Button variant="solid">Save changes</Button>
      <Button variant="solid" iconEnd={<ArrowRight />}>
        Continue
      </Button>
    </>
  )
}

export function Soft() {
  return (
    <>
      <Button variant="soft">Save changes</Button>
      <Button variant="soft" iconEnd={<ArrowRight />}>
        Continue
      </Button>
    </>
  )
}

export function Outline() {
  return (
    <>
      <Button variant="outline">Save changes</Button>
      <Button variant="outline" iconEnd={<ArrowRight />}>
        Continue
      </Button>
    </>
  )
}

export function Raised() {
  return (
    <>
      <Button variant="raised">Save changes</Button>
      <Button variant="raised" iconEnd={<ArrowRight />}>
        Continue
      </Button>
    </>
  )
}

export function Sizes() {
  return SIZES.map((size) => (
    <Button key={size} size={size} variant="soft" icon={<Plus />}>
      {size}
    </Button>
  ))
}

export function Tones() {
  return (
    <>
      <Button variant="solid" tone="danger">Delete</Button>
      <Button variant="soft" tone="danger">Delete</Button>
      <Button variant="soft" tone="success">Approve</Button>
      <Button variant="soft" tone="info">Details</Button>
    </>
  )
}

export function Busy() {
  const [busy, setBusy] = useState(false)
  const save = () => {
    setBusy(true)
    window.setTimeout(() => setBusy(false), SAVING)
  }
  return (
    <Button variant="solid" busy={busy} onClick={save}>
      Save changes
    </Button>
  )
}
