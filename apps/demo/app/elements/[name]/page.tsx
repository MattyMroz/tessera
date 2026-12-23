import { Heading } from '@mattymroz/tessera/heading'
import { Text } from '@mattymroz/tessera/text'
import { LiveExample } from '../../../site/example/live-example'
import { findElement, LIBRARY } from '../../../site/library/library'

type PageProps = { readonly params: Promise<{ readonly name: string }> }

export function generateStaticParams(): { readonly name: string }[] {
  return LIBRARY.elements.map(({ name }) => ({ name }))
}

export default async function ElementPage({ params }: PageProps) {
  const { name } = await params
  const { title, summary, examples } = findElement(name)
  const names = ['Preview', ...examples.map(({ demo }) => demo)]
  return (
    <>
      <Heading level={1}>{title}</Heading>
      <Text>{summary}</Text>
      {names.map((example) => (
        <LiveExample key={example} floor="components" name={name} example={example} />
      ))}
    </>
  )
}
