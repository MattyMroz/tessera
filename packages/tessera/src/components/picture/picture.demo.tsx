'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Group } from '@mattymroz/tessera/group'
import { Picture } from '@mattymroz/tessera/picture'
import { useEffect, useState } from 'react'

const LAKE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 480 320' preserveAspectRatio='xMidYMid slice'%3E%3Cpath fill='%23dcdce1' d='M0 0h480v240H0z'/%3E%3Ccircle cx='352' cy='84' r='30' fill='%23f8f8fa'/%3E%3Cpath fill='%23b9b9c1' d='m0 206 92-88 58 52 74-94 92 104 62-46 102 72v34H0z'/%3E%3Cpath fill='%23f8f8fa' d='m224 76 34 38-18 8-14-10-20 14-12-14z'/%3E%3Cpath fill='%2386868f' d='m0 226 70-40 96 40 88-52 86 52 72-30 68 30v14H0z'/%3E%3Cpath fill='%233c3c43' d='M0 226h480v94H0z'/%3E%3Cpath fill='%2364646d' d='M60 246h360v3H60zm40 20h260v3H100zm70 20h150v3H170z'/%3E%3C/svg%3E"
const STREET =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 480 320' preserveAspectRatio='xMidYMid slice'%3E%3Cpath fill='%23c9c9d0' d='M0 0h480v280H0z'/%3E%3Cpath fill='%23a0a0a9' d='M0 96h84V52h70v44h60V30h88v66h64V64h70v32h44v184H0z'/%3E%3Cpath fill='%233c3c43' d='M24 150h96v-34h72v34h84v-54h80v54h100v130H24z'/%3E%3Cpath fill='%23ececf0' d='M44 176h18v24H44zm36 0h18v24H80zm56-32h18v24h-18zm0 44h18v24h-18zm164-60h16v22h-16zm28 0h16v22h-16zm-28 44h16v22h-16zm28 0h16v22h-16zm64 6h18v24h-18zm34 0h18v24h-18z'/%3E%3Cpath fill='%23141417' d='M0 268h480v52H0z'/%3E%3Cpath fill='%23f8f8fa' d='M32 290h48v5H32zm92 0h48v5h-48zm92 0h48v5h-48zm92 0h48v5h-48zm92 0h48v5h-48z'/%3E%3C/svg%3E"
const TABLE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 480 320' preserveAspectRatio='xMidYMid slice'%3E%3Cpath fill='%2364646d' d='M0 0h480v210H0z'/%3E%3Cpath fill='%233c3c43' d='M0 196h480v124H0z'/%3E%3Cellipse cx='214' cy='226' rx='128' ry='30' fill='%23f0f0f3'/%3E%3Cpath fill='%23dcdce1' d='M120 160h188c0 48-36 74-94 74s-94-26-94-74z'/%3E%3Cellipse cx='214' cy='160' rx='94' ry='18' fill='%23f8f8fa'/%3E%3Cellipse cx='214' cy='161' rx='82' ry='13' fill='%2386868f'/%3E%3Cpath fill='none' stroke='%23dcdce1' stroke-width='13' d='M304 172c44-12 46 40-14 40'/%3E%3Cpath fill='none' stroke='%23a0a0a9' stroke-width='6' stroke-linecap='round' d='M186 128c-18-24 18-34 0-60m34 60c-18-24 18-34 0-60'/%3E%3C/svg%3E"
const BROKEN = 'data:image/png;base64,AAAA'

const [PHOTO, WIDE, PAGE] = [3 / 2, 16 / 9, 2 / 3]
const ON_THE_WAY = 1800

export function Preview() {
  return (
    <Card
      media={<Picture src={LAKE} alt="A lake under snowy mountains" ratio={PHOTO} />}
      title="The lake"
      description="Three days on foot, two huts."
      actions={<Button>Open the route</Button>}
    />
  )
}

export function Captioned() {
  return <Picture src={TABLE} alt="A cup of coffee on a table" ratio={WIDE} caption="Four in the morning, before the first tray" />
}

export function Together() {
  return (
    <Card title="Three evenings">
      <Group columns={3}>
        <Picture src={LAKE} alt="A lake under snowy mountains" ratio={1} caption="The lake" />
        <Picture src={STREET} alt="Houses along a wide street" ratio={1} caption="Long street" />
        <Picture src={TABLE} alt="A cup of coffee on a table" ratio={1} caption="Four in the morning" />
      </Group>
    </Card>
  )
}

export function Loading() {
  const [src, setSrc] = useState<string>()
  useEffect(() => {
    if (src !== undefined) return undefined
    const timer = setTimeout(() => setSrc(STREET), ON_THE_WAY)
    return () => clearTimeout(timer)
  }, [src])
  return (
    <Card title="Long street" actions={<Button onClick={() => setSrc(undefined)}>Load again</Button>}>
      <Picture src={src} alt="Houses along a wide street" ratio={PHOTO} />
    </Card>
  )
}

export function Extremes() {
  return (
    <Group columns={2}>
      <Picture src={undefined} alt="A picture on the way" ratio={PHOTO} caption="On the way" />
      <Picture src={BROKEN} alt="The oven" ratio={PHOTO} caption="It could not be loaded" />
      <Picture src={LAKE} alt="A lake under snowy mountains" ratio={PAGE} fit="contain" caption="The whole picture in a place that has another shape" />
      <Picture src={STREET} alt="Houses along a wide street" ratio={PAGE} caption="The same place, filled" />
    </Group>
  )
}
