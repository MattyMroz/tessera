# Code

A name from code in a sentence (`Code`) and a block of code with a title and an action (`CodeBlock`). Import: `@mattymroz/tessera/code`.

## Props

`Code` takes the native `<code>` props except `className` and `style`.

`CodeBlock` takes the native `<pre>` props except `className` and `style`, and:

| Prop       | Type        | Default  | Notes                                                       |
| ---------- | ----------- | -------- | ----------------------------------------------------------- |
| `title`    | `ReactNode` | —        | file name or language at the start of the header            |
| `action`   | `ReactNode` | —        | control at the end of the header, for example a copy button |
| `children` | `ReactNode` | required | the code, as text or as tokens                              |

Without `title` and `action` the block has no header.

## Rendered attributes

- `<code data-recipe="code" data-variant="inline">`.
- `<div data-component="code" data-recipe="code" data-variant="block">` with `data-slot="header"`, `data-slot="title"` and `<pre data-slot="content" tabindex="0" data-focus="inset">`.
- A token is `<span data-slot="token" data-token="word | name | string | number | comment | sign">`. A word, a name, a string and a number have their own ink (`--ts-color-code-*`, one set per mode, one lightness and one saturation, contrast on the block at least 4.5); a comment and a sign are gray (`--ts-color-hint-label`). Tessera does not read the code, so the caller splits it.
- A title longer than the block ends with an ellipsis; the action keeps its size.

## Behaviour

- The block keeps its lines and scrolls sideways; it is a tab stop, so it scrolls with the arrow keys.
- `Code` breaks like the text around it. In a table it stays whole.

## Example

```tsx
import { Code, CodeBlock } from '@mattymroz/tessera/code'

<p>Press <Code>bun run dev</Code> once.</p>
<CodeBlock title="page.tsx" action={<CopyButton text={code} />}>{code}</CodeBlock>
```
