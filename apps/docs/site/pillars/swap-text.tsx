import { Text } from '@mattymroz/tessera/text'

export function SwapText({ texts, shown }: { readonly texts: Readonly<Record<string, string>>; readonly shown: string }) {
  return (
    <div className="grid">
      {Object.entries(texts).map(([key, text]) => (
        <div key={key} className={`col-start-1 row-start-1 ${key === shown ? '' : 'invisible'}`}>
          <Text as="p">{text}</Text>
        </div>
      ))}
    </div>
  )
}
