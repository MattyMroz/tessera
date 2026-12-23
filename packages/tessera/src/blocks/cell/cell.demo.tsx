import { Box } from '@mattymroz/tessera/blocks/box'
import ChevronDown from 'lucide-react/icons/chevron-down'
import Languages from 'lucide-react/icons/languages'

export function Preview() {
  return (
    <Box look="soft" icon={<Languages />} end="12" iconEnd={<ChevronDown />}>
      Every place of a cell
    </Box>
  )
}

export function Trimmed() {
  return (
    <div style={{ inlineSize: 'var(--ts-layout-tile)' }}>
      <Box look="soft" icon={<Languages />} end="12">
        A name that is longer than its cell
      </Box>
    </div>
  )
}
