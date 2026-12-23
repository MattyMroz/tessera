import { TEXT_KINDS, Text } from '@mattymroz/tessera/blocks/text'

export function Kinds() {
  return TEXT_KINDS.map((kind) => (
    <Text key={kind} as="p" kind={kind}>
      {`Every ${kind} keeps its line`}
    </Text>
  ))
}

export function Voices() {
  return (
    <>
      <Text as="p">The ink of the content</Text>
      <Text as="p" quiet>
        A quieter line
      </Text>
      <Text as="p" tone="danger">
        A line about an error
      </Text>
      <Text as="p" numeric>
        11:11 and 48:80 take the same room
      </Text>
      <Text as="a" link href="#voices">
        A link with g and y
      </Text>
      <Text as="p" lines={2}>
        A long line that stops after two rows, because the place under it belongs to something else and nobody wants the text to push that thing
        away while it is being read by a person who came here for one number only.
      </Text>
    </>
  )
}
