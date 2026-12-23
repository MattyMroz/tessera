import { colorWords, TEXT_KINDS, Text } from '@mattymroz/tessera/blocks/text'

const SAMPLES = [
  ['typescript', '// Two copies every Monday\nexport const weekly = <Report every="monday" copies={2}>Save for later</Report>'],
  ['json', '{ "name": "weekly-report", "copies": 2, "draft": false }'],
  ['css', '.report:hover { color: #fafafa; margin: calc(1.5em * 2) auto; }'],
  ['html', '<input type="text" value="Weekly report" disabled> <!-- the name -->'],
  ['python', 'def send(report, copies=2):\n    return f"{report.name} goes to {len(report.people)} people"  # every Monday'],
  ['rust', 'pub fn send(copies: u8) -> Result<(), Error> { println!("Sent"); Ok(()) }'],
  ['shell', 'curl -H "Authorization: Bearer $TOKEN" https://api.example.com/reports | jq .name'],
  ['yaml', 'name: weekly report\ncopies: 2 # both languages'],
  ['toml', '[report]\nname = "weekly"'],
] as const

export function Kinds() {
  return TEXT_KINDS.map((kind) => (
    <Text key={kind} as="p" kind={kind}>
      {`Every ${kind} keeps its line`}
    </Text>
  ))
}

export function Languages() {
  return SAMPLES.map(([language, code]) => (
    <Text key={language} as="pre" kind="code" language={language}>
      {colorWords(code, language)}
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
