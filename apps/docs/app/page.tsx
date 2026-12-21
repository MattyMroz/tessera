import { Heading } from '@mattymroz/tessera/heading'
import { Text } from '@mattymroz/tessera/text'
import { PAGES, SIDEBAR } from '../content'
import { Header } from '../site/header'
import { LinkButton } from '../site/link-button'
import { Showcase } from '../site/showcase/showcase'

export default function HomePage() {
  return (
    <>
      <Header groups={SIDEBAR} />
      <main className="mx-auto flex max-w-380 flex-col gap-16 px-6 py-20">
        <div className="mx-auto flex max-w-180 flex-col items-center gap-8 text-center">
          <Heading level={1} variant="hero">
            Tiles that already fit
          </Heading>
          <Text as="p" variant="lead">{`${PAGES.length} React elements for desktop apps and websites. One scale of sizes, one set of corners, one way of moving.`}</Text>
          <div className="flex flex-wrap justify-center gap-group">
            <LinkButton href="/components" variant="solid" size="xl">
              See the elements
            </LinkButton>
            <LinkButton href="/docs" variant="outline" size="xl">
              Read the docs
            </LinkButton>
          </div>
        </div>
        <Showcase />
      </main>
    </>
  )
}
