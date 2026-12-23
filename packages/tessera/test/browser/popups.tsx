'use client'

import { Button } from '@mattymroz/tessera/button'
import { Group } from '@mattymroz/tessera/group'
import { Text } from '@mattymroz/tessera/text'
import X from 'lucide-react/icons/x'
import { useEffect, useState } from 'react'

function useSignal(name: string, answer: () => void): void {
  useEffect(() => {
    addEventListener(name, answer)
    return () => removeEventListener(name, answer)
  })
}

export function Leaving() {
  const [isThere, setThere] = useState(true)
  useSignal('leave', () => setThere(false))
  return (
    <Group>
      <Text>The app stands</Text>
      {isThere && <Button variant="soft" icon={<X />} label="Remove" />}
    </Group>
  )
}
