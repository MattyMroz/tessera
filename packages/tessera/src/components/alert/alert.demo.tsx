import { Alert } from '@mattymroz/tessera/alert'
import { Button } from '@mattymroz/tessera/button'
import { Group } from '@mattymroz/tessera/group'
import WifiOff from 'lucide-react/icons/wifi-off'

export function Preview() {
  return <Alert tone="warning" title="The page is only 1200 px wide" description="Small letters may be hard to read. Ask the publisher for a larger scan." />
}

export function Tones() {
  return (
    <Group axis="column">
      <Alert title="A new version waits" description="It starts the next time you open the app." />
      <Alert tone="success" title="Chapter 12 is out" />
      <Alert tone="warning" title="Two bubbles have no text" />
      <Alert tone="danger" title="The chapter was not sent" description="The server did not answer. Nothing was lost." />
    </Group>
  )
}

export function WithActions() {
  return (
    <Alert
      icon={<WifiOff />}
      title="You are working offline"
      description="Changes stay on this computer until the connection comes back."
      actions={
        <>
          <Button variant="soft">Try again</Button>
          <Button variant="ghost">Work offline</Button>
        </>
      }
    />
  )
}

export function Extremes() {
  return (
    <Alert
      tone="danger"
      title="Averyveryverylongwordwithoutasinglespaceinsideit and a title that goes on until it takes more than one line of the alert"
      description="https://tessera.example/chapters/12/pages/3/bubbles/14/history/2026-12-23"
    />
  )
}
