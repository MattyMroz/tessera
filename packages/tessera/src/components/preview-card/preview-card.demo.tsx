'use client'

import { Media } from '@mattymroz/tessera/blocks/media'
import { Link } from '@mattymroz/tessera/link'
import { PreviewCard } from '@mattymroz/tessera/preview-card'
import { Text } from '@mattymroz/tessera/text'

const SNOW =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 126' preserveAspectRatio='xMidYMid slice'%3E%3Cpath fill='%23d4d4da' d='M0 0h240v102H0z'/%3E%3Ccircle cx='178' cy='34' r='15' fill='%23f6f6f8'/%3E%3Cpath fill='%2386868f' d='m0 98 66-64 38 38 26-22 75 52H0z'/%3E%3Cpath fill='%23f6f6f8' d='m66 34 21 21-11 5-10-7-13 9-7-8z'/%3E%3Cpath fill='%23232327' d='M0 98c60-20 150-18 240-4v32H0z'/%3E%3C/svg%3E"

const PICTURE = <Media shape="none" ratio={240 / 126} photo={<img src={SNOW} alt="" />} />

export function Preview() {
  return (
    <Text as="p">
      Chapter 12 is translated by{' '}
      <PreviewCard trigger={<Link href="#ada">Ada Lovelace</Link>} title="Ada Lovelace" description="Translator, Japanese to Polish">
        Works on the first draft and answers every question about a name.
      </PreviewCard>
      . It picks up where{' '}
      <PreviewCard trigger={<Link href="#snow">The first snow</Link>} media={PICTURE} title="The first snow" description="Two children wait for a train that does not come." /> ended.
    </Text>
  )
}

export function Extremes() {
  return (
    <PreviewCard
      defaultOpen
      trigger={<Link href="#long">A link with an open card</Link>}
      title="A title that is long enough to take two lines in a narrow card"
      description="Averyveryverylongwordwithoutasinglespaceinsideit"
    >
      The last sentence stands under everything else.
    </PreviewCard>
  )
}
