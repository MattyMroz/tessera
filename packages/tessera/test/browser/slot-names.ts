export const SLOT_NAMES = ['aside', 'name', 'fields', 'end', 'words', 'head', 'actions', 'alert'] as const

export type SlotName = (typeof SLOT_NAMES)[number]
