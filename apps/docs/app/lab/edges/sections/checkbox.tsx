import { Checkbox, CheckboxGroup } from '@mattymroz/tessera/checkbox'
import { Edge, LONG } from '../edge'

const FILES = ['cover', 'pages', 'notes', 'fonts']

export function CheckboxEdge() {
  return (
    <Edge data-edge-component="checkbox" title="Checkbox">
      <Checkbox size="xs" aria-label="Extra small" defaultChecked />
      <Checkbox size="xl" aria-label="Extra large" indeterminate />
      <Checkbox aria-label="Invalid" aria-invalid />
      <Checkbox defaultChecked>Keep the original page under the translated text when the export runs</Checkbox>
      <Checkbox size="xs" defaultChecked>
        A
      </Checkbox>
      <Checkbox size="xl" aria-invalid>
        {LONG}
      </Checkbox>
      <Checkbox disabled defaultChecked>
        {LONG}
      </Checkbox>
      <CheckboxGroup aria-label="Files" allValues={FILES} defaultValue={['cover']}>
        <Checkbox parent>{LONG}</Checkbox>
        {FILES.map((file) => (
          <Checkbox key={file} value={file}>
            {file}
          </Checkbox>
        ))}
      </CheckboxGroup>
    </Edge>
  )
}
