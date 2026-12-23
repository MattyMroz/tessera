import { readPillar, type PillarName } from '../../../src/behavior/pillar'

const NAMES: readonly PillarName[] = ['--ts-size-cell', '--ts-motion-gone']

function read(name: PillarName): string {
  try {
    return String(readPillar(document.body, name))
  } catch (error) {
    return String(error)
  }
}

function tell(title: string): void {
  const line = document.createElement('p')
  line.title = title
  line.textContent = NAMES.map(read).join(' | ')
  document.body.append(line)
}

tell('without styles')
const styles = document.createElement('style')
styles.textContent = ':root { --ts-size-cell: 36px }'
document.head.append(styles)
tell('with styles')
