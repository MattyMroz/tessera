'use client'

import { Box } from '@mattymroz/tessera/blocks/box'
import { Group } from '@mattymroz/tessera/blocks/group'
import { Mark } from '@mattymroz/tessera/blocks/mark'
import { Media, MEDIA_SIZES } from '@mattymroz/tessera/blocks/media'
import { ring } from '@mattymroz/tessera/blocks/ring'
import { Surface } from '@mattymroz/tessera/blocks/surface'
import { Text } from '@mattymroz/tessera/blocks/text'
import ChevronsLeftRight from 'lucide-react/icons/chevrons-left-right'

const [WIDE, TALL] = [2, 0.75]
const SHARES = [0, 0.02, 0.5, 1]
const HUES = ['#ff0000', '#ffff00', '#00ff00', '#00ffff', '#0000ff', '#ff00ff', '#ff0000']
const SHADES = ['transparent', 'black']
const KNOB = { ...ring('around'), role: 'slider', tabIndex: 0, 'aria-valuemin': 0, 'aria-valuemax': 100 } as const

export function Preview() {
  return (
    <Group>
      {MEDIA_SIZES.map((size) => (
        <Media key={size} shape="circle" size={size} fallback="A" cut over={<Mark look="dot" height="dot" tone="success" />} />
      ))}
    </Group>
  )
}

export function Drawing() {
  return (
    <Surface level="card" width="side">
      <Media
        as="div"
        shape="none"
        ratio={WIDE}
        drawing={
          <svg viewBox="0 0 80 40" fill="none" stroke="currentColor" strokeLinejoin="round" role="img" aria-label="Pages a week">
            <path d="M2 34 16 26 30 29 44 14 58 18 78 5" />
          </svg>
        }
      />
    </Surface>
  )
}

export function Shares() {
  return SHARES.map((share) => (
    <Media
      key={share}
      as="div"
      ratio={WIDE}
      share={share}
      photo={<Media as="div" ratio={WIDE} fallback="Before" />}
      fallback={<Media as="div" ratio={WIDE} waiting />}
      grip={<Box look="raised" icon={<ChevronsLeftRight />} data-press="" />}
    />
  ))
}

export function Paints() {
  return (
    <Surface level="popup" width="narrow">
      <Media
        as="div"
        ratio={WIDE}
        paints={['white', '#0080ff']}
        shades={SHADES}
        share={0.7}
        down={0.25}
        grip={<span {...KNOB} aria-label="Color" aria-valuenow={70} />}
      />
      <Media as="div" paints={HUES} share={0.58} grip={<span {...KNOB} aria-label="Hue" aria-valuenow={58} />} />
      <Group columns={2}>
        {[0, 1].map((share) => (
          <Media key={share} as="div" ratio={WIDE} paints={['white', '#ffd60a']} shades={SHADES} share={share} down={share} grip={<span />} />
        ))}
        {[0, 1].map((share) => (
          <Media key={share} as="div" paints={['transparent', '#0080ff']} share={share} grip={<span />} />
        ))}
      </Group>
    </Surface>
  )
}

export function Waiting() {
  return (
    <Surface level="card" width="narrow">
      <Group columns={['hug', 'fill']}>
        <Media shape="circle" waiting />
        <Media as="div" ratio={WIDE} waiting />
      </Group>
      <Media
        as="div"
        shape="none"
        waiting
        drawing={
          <Group axis="column" gap="gap">
            <Text kind="title">A drawing that waits</Text>
            <Text as="p">It gives the shapes of its things: every line of the words, the button and the picture.</Text>
            <Text as="p" lines={2} />
            <Box look="solid">Button</Box>
          </Group>
        }
      />
      <Group columns={4}>
        {MEDIA_SIZES.slice(1).map((size) => (
          <Media key={size} as="div" ratio={TALL} waiting />
        ))}
      </Group>
    </Surface>
  )
}
