// ── Types ─────────────────────────────────────────────────────────────────────

export type Source = { readonly author: string; readonly href: string; readonly idea: string; readonly elements: readonly string[] }

export type SourceGroup = { readonly id: string; readonly title: string; readonly sources: readonly Source[] }

const X = 'https://x.com'

// ── Sources ───────────────────────────────────────────────────────────────────

export const SOURCE_GROUPS: readonly SourceGroup[] = [
  {
    id: 'shape',
    title: 'Corners and text',
    sources: [
      { author: 'Haz', href: `${X}/diegohaz/status/2129685221671113043`, idea: 'The outward curves of a folder tab: one radius for the round corners, the hollow ones and the panel.', elements: ['tabs'] },
      { author: 'Haz', href: `${X}/diegohaz/status/2130820943236730979`, idea: 'A card that cuts its corner around the check. The cut is half of the check plus the gap.', elements: ['choice-card'] },
      { author: 'Haz', href: `${X}/diegohaz/status/2127073853612462480`, idea: 'A corner inside a corner: first the distance is taken away, then it stops at a half, then it grows back to its own.', elements: ['card', 'dialog'] },
      { author: 'Andreas', href: `${X}/andreaskruszaki/status/2129160854302323172`, idea: 'The line under a link stands clear of the letters, a fifth of their size away.', elements: ['link'] },
    ],
  },
  {
    id: 'sliders',
    title: 'Sliders',
    sources: [
      { author: 'Jamie Merrill', href: `${X}/Jamie_Merrill/status/2132209388937171436`, idea: 'The name and a value you can type stand above the track. Dots show the steps.', elements: ['slider'] },
      { author: 'Jamie Merrill', href: `${X}/Jamie_Merrill/status/2129152267467010553`, idea: 'The same slider in the dark, with an error for a value out of range.', elements: ['slider'] },
      { author: 'Jamie Merrill', href: `${X}/Jamie_Merrill/status/2130612513469276398`, idea: 'A range with two grips in one plate and the ends of the scale below.', elements: ['slider'] },
      { author: 'Jamie Merrill', href: `${X}/Jamie_Merrill/status/2131300643637952545`, idea: 'The range slider in the dark.', elements: ['slider'] },
      { author: 'Jamie Merrill', href: `${X}/Jamie_Merrill/status/2131851716190523519`, idea: 'An inset slider: the name and the value live inside the track.', elements: ['slider'] },
      { author: 'Jamie Merrill', href: `${X}/Jamie_Merrill/status/2130940593295798569`, idea: 'The inset slider in the dark.', elements: ['slider'] },
      { author: 'Oleg Frolov', href: `${X}/Volorf/status/2126272845973967125`, idea: 'A counter whose bar splits into more and more pieces as the amount grows.', elements: ['meter'] },
    ],
  },
  {
    id: 'buttons',
    title: 'Buttons and bars',
    sources: [
      { author: 'Jamie Merrill', href: `${X}/Jamie_Merrill/status/2133857409185484899`, idea: 'Groups of toggles: one of many, several at once, and a tooltip with the shortcut.', elements: ['toggle-group', 'toggle', 'toolbar'] },
      { author: 'Elia', href: `${X}/eliakuratli/status/2131676445084983698`, idea: 'One soft highlight glides along the whole bar.', elements: ['toolbar', 'button-group'] },
      { author: 'Anant Jain', href: `${X}/HeyAnantJ/status/2129296602762551708`, idea: 'A button that carries its work: save, saving, saved.', elements: ['action-button', 'button'] },
      { author: 'Pavel Grachev', href: `${X}/23grach/status/2118005504228069731`, idea: 'A small capsule names icon buttons and travels between them, the text in its full size.', elements: ['tooltip'] },
      { author: 'Malay', href: `${X}/pmalay694/status/2129837716343017784`, idea: 'One pill turns through four modes like a drum.', elements: ['cycle-button'] },
    ],
  },
  {
    id: 'fields',
    title: 'Fields',
    sources: [
      { author: 'Dmitrii Bunin', href: `${X}/buninux/status/2127691969023611068`, idea: 'Nine steps from a plain field to a finished one: the icon, the padding, the focus.', elements: ['input', 'field'] },
      { author: 'Jamie Merrill', href: `${X}/Jamie_Merrill/status/2128781667150266440`, idea: 'A text area that grows, counts, warns before the limit and is pulled by its corner.', elements: ['textarea'] },
      { author: 'Malay', href: `${X}/pmalay694/status/2133150924776644945`, idea: 'A number that is typed, dragged or stepped in one capsule.', elements: ['number-field'] },
      { author: 'Malay', href: `${X}/pmalay694/status/2131288254213480757`, idea: 'A one-time code whose highlight moves on to the next cell.', elements: ['otp-field'] },
      { author: 'Malay', href: `${X}/pmalay694/status/2132884757394718768`, idea: 'A field that turns into a card of the pasted link.', elements: [] },
      { author: 'dmytro', href: `${X}/pqoqubbw/status/2082123145763344492`, idea: 'A color field that takes any way of writing a color.', elements: ['color-picker'] },
      { author: 'Jamie Merrill', href: `${X}/Jamie_Merrill/status/2082323480981221495`, idea: 'A rule builder: tags, selects and buttons in rows that share one corner.', elements: ['tag-field', 'select'] },
    ],
  },
  {
    id: 'menus',
    title: 'Menus, messages and loading',
    sources: [
      { author: 'Best Designs On X', href: `${X}/bestdesignsonx/status/2129486002326831425`, idea: 'A submenu that stays open while the pointer crosses other rows on its way.', elements: ['menu', 'context-menu'] },
      { author: 'Emil Kowalski', href: `${X}/emilkowalski/status/2128144147479708045`, idea: 'Nothing jumps when the content arrives, because its room was kept.', elements: ['skeleton', 'pagination'] },
      { author: 'Nexvyn', href: `${X}/nexvyn/status/2127648003834187987`, idea: 'The page does not move sideways when a window locks the scroll.', elements: ['dialog', 'sheet'] },
      { author: 'Alvish', href: `${X}/alvish/status/2131375068093845790`, idea: 'A status that is quiet when you change it and loud when the system does.', elements: ['badge'] },
      { author: 'Sasha', href: `${X}/builtbysasha/status/2128905924794622075`, idea: 'A caption travels along a line and changes its words on the way.', elements: ['tooltip', 'stepper'] },
    ],
  },
  {
    id: 'layout',
    title: 'Layout and whole screens',
    sources: [
      { author: 'Arthur Monnet', href: `${X}/ArthurMonnet/status/2127842584005362088`, idea: 'Release to dock: a pale ghost shows where the panel will settle.', elements: ['leaves'] },
      { author: 'Reza', href: `${X}/rezailmi/status/2117627221812875415`, idea: 'Islands with a gap, a handle that shows only under the pointer, and a pull past the end that springs back.', elements: ['splitter', 'leaves'] },
      { author: 'David Mráz', href: `${X}/davidm_ml/status/2131830099188371942`, idea: 'A grid of cards that rearranges itself at every width.', elements: [] },
      { author: 'Roost', href: `${X}/roostmail/status/2128236962209538107`, idea: 'Counts at the side, a list, actions for many rows and a calm empty state.', elements: ['nav', 'empty-state', 'listbox', 'selection-bar'] },
      { author: 'Flo', href: `${X}/flohoeller/status/2128535042196709726`, idea: 'A run that forks and joins again on one time line.', elements: [] },
      { author: 'Malay', href: `${X}/pmalay694/status/2132749300694413405`, idea: 'A bar chart that is the slider of the hour.', elements: [] },
      { author: 'Malay', href: `${X}/pmalay694/status/2127416651717181849`, idea: 'A capsule with an address opens into a card with its code.', elements: [] },
    ],
  },
  {
    id: 'numbers',
    title: 'Rules with numbers',
    sources: [
      { author: 'Vercel', href: 'https://vercel.com/design/guidelines', idea: 'Sizes of a target, fields on a phone and the delay of a spinner, each with its number.', elements: [] },
      { author: 'Apple', href: 'https://developer.apple.com/videos/play/wwdc2023/10158/', idea: 'A spring told by its time and its bounce, not by mass and stiffness.', elements: [] },
      { author: 'Daniel Holden', href: 'https://theorangeduck.com/page/spring-roll-call', idea: 'Every spring worth knowing, with its formula. A move caught on the way keeps its speed.', elements: [] },
      { author: 'APCA', href: 'https://readtech.org/ARC/tests/bronze-simple-mode/', idea: 'How clear a text is, counted from the size of the letters and the two colors.', elements: [] },
      { author: 'Björn Ottosson', href: 'https://bottosson.github.io/posts/colorpicker/', idea: 'Lightness as the eye sees it, so two steps of gray look equally far apart.', elements: ['color-picker'] },
      { author: 'Lea Verou', href: 'https://lea.verou.me/blog/2024/contrast-color/', idea: 'When a colored button takes white letters and when black ones.', elements: ['button'] },
      { author: 'Rasmus Andersson', href: 'https://d.rsms.me/inter-website/v3/dynmetrics/', idea: 'The bigger the letters, the closer they stand.', elements: [] },
      { author: 'W3C', href: 'https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html', idea: 'The smallest target is 24 px, or has 24 px around its middle for itself.', elements: [] },
    ],
  },
  {
    id: 'libraries',
    title: 'Libraries and rules',
    sources: [
      { author: 'Arc UI', href: 'https://uiarc.dev/components', idea: 'Three columns, a page for every element, usage and props on each of them.', elements: ['calendar', 'carousel', 'rating', 'meter', 'stepper', 'navigation-menu', 'chip-group', 'selection-bar', 'sortable-list'] },
      { author: 'uibrik', href: 'https://uibrik.com', idea: 'Concentric plates of a color picker, a command menu and a field for tags.', elements: ['color-picker', 'command', 'tag-field'] },
      { author: 'shadcn/ui', href: 'https://ui.shadcn.com', idea: 'The list of parts most products need.', elements: ['item'] },
      { author: 'Base UI', href: 'https://base-ui.com', idea: 'The behavior and the keyboard under the elements that open, choose and drag.', elements: ['dialog', 'select', 'combobox', 'sheet', 'preview-card'] },
      { author: 'designparser', href: 'https://designparser.de', idea: 'Rules of good screens, told in our own words in the design-rules skill.', elements: [] },
      { author: 'Interfaces', href: 'https://interfaces.dev', idea: 'Small rules of a good interface, checked against the pillars. A thin edge on pictures and a lint rule against a second button come from here.', elements: ['picture'] },
    ],
  },
]

export function sourcesOf(element: string): readonly Source[] {
  return SOURCE_GROUPS.flatMap(({ sources }) => sources.filter(({ elements }) => elements.includes(element)))
}
