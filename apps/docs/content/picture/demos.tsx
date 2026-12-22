'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card, CardActions, CardHeader } from '@mattymroz/tessera/card'
import { Picture } from '@mattymroz/tessera/picture'
import { Text } from '@mattymroz/tessera/text'
import { useEffect, useState } from 'react'

const LAKE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 480 320' preserveAspectRatio='xMidYMid slice'%3E%3Cpath fill='%23dcdce1' d='M0 0h480v320H0z'/%3E%3Ccircle cx='352' cy='84' r='30' fill='%23f8f8fa'/%3E%3Cpath fill='%23b9b9c1' d='m0 206 92-88 58 52 74-94 92 104 62-46 102 72v114H0z'/%3E%3Cpath fill='%23f8f8fa' d='m224 76 34 38-18 8-14-10-20 14-12-14z'/%3E%3Cpath fill='%2386868f' d='m0 226 70-40 96 40 88-52 86 52 72-30 68 30v94H0z'/%3E%3Cpath fill='%233c3c43' d='M0 226h480v94H0z'/%3E%3Cpath fill='%2364646d' d='M60 246h360v3H60zm40 20h260v3H100zm70 20h150v3H170z'/%3E%3C/svg%3E"
const STREET =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 480 320' preserveAspectRatio='xMidYMid slice'%3E%3Cpath fill='%23c9c9d0' d='M0 0h480v320H0z'/%3E%3Cpath fill='%23a0a0a9' d='M0 96h84V52h70v44h60V30h88v66h64V64h70v32h44v224H0z'/%3E%3Cpath fill='%233c3c43' d='M24 150h96v-34h72v34h84v-54h80v54h100v170H24z'/%3E%3Cpath fill='%23ececf0' d='M44 176h18v24H44zm36 0h18v24H80zm56-32h18v24h-18zm0 44h18v24h-18zm164-60h16v22h-16zm28 0h16v22h-16zm-28 44h16v22h-16zm28 0h16v22h-16zm64 6h18v24h-18zm34 0h18v24h-18z'/%3E%3Cpath fill='%23141417' d='M0 268h480v52H0z'/%3E%3Cpath fill='%23f8f8fa' d='M32 290h48v5H32zm92 0h48v5h-48zm92 0h48v5h-48zm92 0h48v5h-48zm92 0h48v5h-48z'/%3E%3C/svg%3E"
const TABLE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 480 320' preserveAspectRatio='xMidYMid slice'%3E%3Cpath fill='%2364646d' d='M0 0h480v320H0z'/%3E%3Cpath fill='%233c3c43' d='M0 196h480v124H0z'/%3E%3Cellipse cx='214' cy='226' rx='128' ry='30' fill='%23f0f0f3'/%3E%3Cpath fill='%23dcdce1' d='M120 160h188c0 48-36 74-94 74s-94-26-94-74z'/%3E%3Cellipse cx='214' cy='160' rx='94' ry='18' fill='%23f8f8fa'/%3E%3Cellipse cx='214' cy='161' rx='82' ry='13' fill='%2386868f'/%3E%3Cpath fill='none' stroke='%23dcdce1' stroke-width='13' d='M304 172c44-12 46 40-14 40'/%3E%3Cpath fill='none' stroke='%23a0a0a9' stroke-width='6' stroke-linecap='round' d='M186 128c-18-24 18-34 0-60m34 60c-18-24 18-34 0-60'/%3E%3C/svg%3E"
const BROKEN = 'data:image/png;base64,AAAA'

const COVERS = [
  { title: 'The lake', src: LAKE },
  { title: 'Long street', src: STREET },
  { title: 'Four in the morning', src: TABLE },
]
const RATIOS = ['square', 'photo', 'wide', 'page'] as const

export function Preview() {
  return (
    <>
      <div className="w-72">
        <Card>
          <Picture edge src={LAKE} alt="A lake under snowy mountains" ratio="photo" />
          <CardHeader level={3} title="The lake" description="Three days on foot, two huts" />
          <CardActions>
            <Button variant="solid">Open the route</Button>
          </CardActions>
        </Card>
      </div>
      <div className="w-72">
        <Card>
          <Picture src={STREET} alt="Houses along a wide street" ratio="photo" />
          <CardHeader level={3} title="Long street" description="Twenty-four photos, one evening" />
          <CardActions>
            <Button variant="soft">See all</Button>
          </CardActions>
        </Card>
      </div>
    </>
  )
}

export function Inside() {
  return (
    <div className="w-64">
      <Card>
        <Picture src={LAKE} alt="A lake under snowy mountains" ratio="wide" />
        <CardHeader level={4} title="The lake" />
      </Card>
    </div>
  )
}

export function Edge() {
  return (
    <div className="w-64">
      <Card>
        <Picture edge src={LAKE} alt="A lake under snowy mountains" ratio="wide" />
        <CardHeader level={4} title="The lake" />
      </Card>
    </div>
  )
}

export function Caption() {
  return (
    <div className="w-64">
      <Picture src={TABLE} alt="A cup of coffee on a table" ratio="wide" caption="Four in the morning, before the first tray" />
    </div>
  )
}

export function Waiting() {
  const [src, setSrc] = useState<string>()
  useEffect(() => {
    if (src !== undefined) return
    const timer = setTimeout(() => setSrc(STREET), 1800)
    return () => clearTimeout(timer)
  }, [src])
  return (
    <div className="flex w-full flex-col items-center gap-card">
      <div className="grid w-full max-w-125 grid-cols-2 gap-card">
        <Picture src={src} alt="Houses along a wide street" ratio="photo" />
        <Picture src={BROKEN} alt="The oven" ratio="photo" />
      </div>
      <Button variant="soft" onClick={() => setSrc(undefined)}>
        Load again
      </Button>
    </div>
  )
}

export function Ratios() {
  return (
    <div className="flex w-full items-end gap-card">
      {RATIOS.map((ratio) => (
        <div key={ratio} className="flex-1">
          <Picture src={LAKE} alt="A lake under snowy mountains" ratio={ratio} caption={ratio} />
        </div>
      ))}
    </div>
  )
}

export function Shelf() {
  return (
    <ul className="grid w-full max-w-125 grid-cols-3 gap-card">
      {COVERS.map(({ title, src }) => (
        <li key={title} className="flex flex-col gap-group">
          <Picture src={src} alt="" ratio="page" />
          <Text>{title}</Text>
        </li>
      ))}
    </ul>
  )
}
