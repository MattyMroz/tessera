import { ROLE_GROUPS, type RoleFact } from './color-facts'
import { Ground, HAIRLINE, Look, PAINTED_WITH } from './color-look'
import { Painted } from './paint'
import type { ValueNote, ValueTableProps } from './value-table'

function noteOf({ name, look, on, job, used }: RoleFact): ValueNote {
  return {
    text: job,
    used,
    draw: (variable) => (
      <Painted className="block h-10 w-14 overflow-clip" values={HAIRLINE} paint={{ borderRadius: '--ts-space-group', boxShadow: '--_hairline' }}>
        <Ground on={on}>
          <Look look={look} name={name} data-value={variable} data-read={PAINTED_WITH[look]} />
        </Ground>
      </Painted>
    ),
  }
}

export const COLOR_VALUES: Omit<ValueTableProps, 'pillar'> = {
  groups: ROLE_GROUPS.map(({ title, roles }) => ({
    title,
    values: Object.fromEntries(roles.map((fact) => [`--ts-color-${fact.name}`, noteOf(fact)])),
  })),
}
