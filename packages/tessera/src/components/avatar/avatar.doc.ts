import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Avatar',
  group: 'Content',
  summary: 'The face of a person or the sign of a team. Without a picture it shows the initials.',
  inRow: true,
  parts: {
    Avatar: {
      label: 'The name of the person. The initials come from it.',
      src: 'The address of the picture. The initials stand there until it comes, and stay when it never does.',
      icon: 'A sign instead of initials, for a team.',
      size: 'Its own step. Without it the avatar is as high as the controls beside it.',
      status: 'A dot in a cut on the edge, with the word that says what it means.',
    },
    AvatarGroup: {
      label: 'Who these people are, for screen readers.',
      size: 'The step of all of them.',
      more: 'How many more there are. Above 99 it says 99+, and at 0 nothing.',
      children: 'The avatars.',
    },
  },
  examples: [{ demo: 'Extremes', title: 'Edges', text: 'Every step, a picture that never comes, a name in small letters, and groups with many more people and with nobody more.' }],
  keyboard: [],
  sources: [
    { title: 'Haz on a cut around a sign', url: 'https://x.com/diegohaz/status/2130820943236730979', took: 'The cut has the middle of the dot, so the gap is even.' },
    { title: 'uiarc avatar group', url: 'https://uiarc.dev/components/avatar-group', took: 'The gaps show the ground, so a pile works on every color.' },
  ],
}
