import { Button } from '@mattymroz/tessera/button'
import { Group } from '@mattymroz/tessera/group'
import { Tessera } from '@mattymroz/tessera/tessera'
import { Text } from '@mattymroz/tessera/text'
import { useTheme } from '@mattymroz/tessera/theme/use-theme'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import { useLayoutEffect, useRef, useState } from 'react'

function Panel() {
  const { choices, mode, choose } = useTheme()
  return (
    <Group axis="column">
      <ToggleGroup label="Mode" value={choices.mode} onValueChange={(next) => choose({ mode: next })}>
        <ToggleGroupItem value="system">System</ToggleGroupItem>
        <ToggleGroupItem value="light">Light</ToggleGroupItem>
        <ToggleGroupItem value="dark">Dark</ToggleGroupItem>
      </ToggleGroup>
      <Group>
        <Button onClick={() => choose({ accent: '#0a7d55', corners: 'sm' })}>Choose a look</Button>
        <Button onClick={() => choose({ mode: undefined, accent: undefined })}>Forget</Button>
      </Group>
      <Text>{`Seen ${mode}`}</Text>
      <Text>{Object.values(choices).join(' ')}</Text>
    </Group>
  )
}

function FirstMeasure() {
  const place = useRef<HTMLOutputElement>(null)
  useLayoutEffect(() => {
    if (place.current) place.current.textContent = `Measured in ${document.documentElement.dataset.size}`
  }, [])
  return <output ref={place} />
}

function WipedDocument() {
  useLayoutEffect(() => {
    for (const { name } of [...document.documentElement.attributes]) document.documentElement.removeAttribute(name)
  }, [])
  return null
}

export function Page() {
  return <Panel />
}

export function Recovered() {
  return (
    <Tessera mode="dark" accent="blue">
      <WipedDocument />
      <Panel />
    </Tessera>
  )
}

export function App() {
  const [isChanged, change] = useState(false)
  return (
    <Tessera mode={isChanged ? 'light' : 'dark'} accent={isChanged ? 'rose' : 'blue'} size="lg">
      <Button onClick={() => change(!isChanged)}>Change the app</Button>
      <FirstMeasure />
      <Panel />
    </Tessera>
  )
}
