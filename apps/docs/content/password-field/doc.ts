import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'password-field',
  title: 'Password field',
  group: 'Inputs',
  summary: 'A hidden text you can look at without losing your place in it. It tells you when Caps Lock is on.',
  use: ['Signing in, signing up and changing a password.', 'A key or a token that should not be read over the shoulder.'],
  avoid: ['A short code from a message or an app. Use OTP field.', 'Anything that is not secret. Dots only make typing harder. Use Input.'],
  variants: [
    {
      id: 'A',
      demo: 'Eye',
      title: 'Eye',
      good: ['Known from every other password field.', 'The smallest one, and the text stays visible while you correct it.'],
      bad: ['An eye and a crossed eye are easy to mix up.', 'The password stays on the screen until you hide it.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Word',
      title: 'Show and Hide',
      good: ['Says in words what the press will do, so nobody has to guess.'],
      bad: ['Takes the room of four more dots.', 'The words have to be translated, and some languages need longer ones.'],
    },
    {
      id: 'C',
      demo: 'WhileHeld',
      title: 'Shown while held',
      good: ['Cannot be left open by mistake, which matters on a shared screen.'],
      bad: ['The password cannot be corrected while it is visible.', 'Holding is new to most people and hard for some hands.'],
    },
  ],
  examples: [
    { demo: 'SignIn', title: 'Signing in', text: 'Enter or the button sends the form, and the password hides itself on the way.' },
    { demo: 'Rules', title: 'Rules of the app', text: 'The app checks the text, and the circle next to every rule gets a check when it is met.' },
    { demo: 'Secret', title: 'A key instead of a password', text: 'Password managers are asked to leave this field alone, because the key is not a login.' },
    { demo: 'Sizes', title: 'Sizes, wrong, off', text: 'The five heights of every control, then a wrong value and a disabled field.' },
  ],
  parts: [
    {
      name: 'PasswordField',
      text: 'One password. Takes the props of Input, except its type and end.',
      props: [
        { name: 'showLabel', type: 'string', required: true, text: 'Name of the button that shows the text. With variant="word" it is the visible word.' },
        { name: 'capsLockLabel', type: 'string', required: true, text: 'What a screen reader says when Caps Lock is on.' },
        { name: 'variant', type: "'eye' | 'word' | 'hold'", default: "'eye'", text: 'An icon, two words, or an icon that works while it is held.' },
        { name: 'hideLabel', type: 'string', text: 'The word that hides the text. Only with variant="word".' },
        { name: 'value, defaultValue', type: 'string', text: 'Controlled or starting text.' },
        { name: 'onValueChange', type: '(value: string) => void', text: 'The text after every change.' },
        { name: 'revealed, defaultRevealed', type: 'boolean', default: 'false', text: 'Whether the text shows, controlled or at the start.' },
        { name: 'onRevealedChange', type: '(revealed: boolean) => void', text: 'The text was shown or hidden, also by sending the form.' },
        { name: 'autoComplete', type: 'string', default: "'current-password'", text: "Use 'new-password' where a new one is made." },
        { name: 'start', type: 'ReactNode', text: 'An icon before the text.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Height, text and icons together.' },
      ],
    },
  ],
  keys: [
    ['Tab', 'Enters the field, then the button.'],
    ['Space, Enter', 'On the button they show or hide the text. With variant="hold" the text shows while the key is down.'],
    ['Enter', 'In the field it sends the form and hides the text.'],
    ['Caps Lock', 'A key cap appears next to the eye.'],
  ],
  pillars: [
    'Size: the height and the text of Input. The eye and the key cap leave the same rim on every side.',
    'Shape: the plate of the eye shares its center with the round end of the field.',
    'State: the eye is gray while the text is hidden and black while it shows.',
    'Motion: one eye fades into the other, the key cap grows in from nine tenths. Nothing changes its place.',
  ],
}
