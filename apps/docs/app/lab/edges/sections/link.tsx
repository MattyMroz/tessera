import { Button } from '@mattymroz/tessera/button'
import { Heading } from '@mattymroz/tessera/heading'
import { Link } from '@mattymroz/tessera/link'
import { Text } from '@mattymroz/tessera/text'
import { ADDRESS } from '../overflow-texts'
import { Edge, LONG } from '../edge'

export function LinkEdge() {
  return (
    <Edge data-edge-component="link" title="Link">
      <Link href="#a">A</Link>
      <Link href="#draw-a" variant="draw">
        A
      </Link>
      <Text as="p">
        Before the export starts, read <Link href="#line">{LONG}</Link>, because it cannot be undone.
      </Text>
      <Text as="p">
        Before the export starts, read{' '}
        <Link href="#draw" variant="draw">
          {LONG}
        </Link>
        , because it cannot be undone.
      </Text>
      <Text as="p">
        Before the export starts, read{' '}
        <Link href="#quiet" variant="quiet">
          {LONG}
        </Link>
        , because it cannot be undone.
      </Text>
      <Text as="p">
        The source is at{' '}
        <Link href="#external" variant="draw" external="opens in a new tab">
          {ADDRESS}
        </Link>
        .
      </Text>
      <Text variant="error">
        The page is missing. <Link href="#error">Add it again</Link>
      </Text>
      <Heading level={3}>
        Read{' '}
        <Link href="#heading" variant="draw" external="opens in a new tab">
          the release notes
        </Link>{' '}
        first
      </Heading>
      <div dir="rtl" className="w-full">
        <Text as="p">
          <Link href="#rtl" variant="draw" external="opens in a new tab">
            {LONG}
          </Link>
        </Text>
      </div>
      <Button variant="outline">Beside</Button>
      <Link href="#beside">a button</Link>
    </Edge>
  )
}
