'use client'

import { Banner } from '@mattymroz/tessera/banner'
import { Button } from '@mattymroz/tessera/button'
import Megaphone from 'lucide-react/icons/megaphone'
import { useState } from 'react'

export function Preview() {
  const [shown, setShown] = useState(true)
  return (
    <div className="w-full">
      {shown ? (
        <Banner aria-label="News" icon={<Megaphone />} action={<Button variant="raised">See what is new</Button>} dismissLabel="Close the news" onDismiss={() => setShown(false)}>
          Voices are here: every chapter can be listened to.
        </Banner>
      ) : (
        <Button variant="soft" onClick={() => setShown(true)}>
          Show the news again
        </Button>
      )}
    </div>
  )
}

export function Island() {
  return (
    <Banner aria-label="Planned break" action={<Button variant="raised">Details</Button>}>
      A short break on Sunday at 2:00.
    </Banner>
  )
}

export function Edge() {
  return (
    <div className="w-full">
      <Banner variant="edge" aria-label="Planned break, at the top" action={<Button variant="raised">Details</Button>}>
        A short break on Sunday at 2:00.
      </Banner>
    </div>
  )
}
