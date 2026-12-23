import { Select } from './select'

const LANGUAGES = [
  { id: 'en', title: 'English' },
  { id: 'pl', title: 'Polish' },
]

export function Preview() {
  return <Select placeholder="Choose a language" items={LANGUAGES} value="pl" />
}
