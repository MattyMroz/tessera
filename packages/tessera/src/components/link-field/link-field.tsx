'use client'

import type { Field as BaseField } from '@base-ui/react/field'
import ArrowRight from 'lucide-react/icons/arrow-right'
import ArrowUpRight from 'lucide-react/icons/arrow-up-right'
import Copy from 'lucide-react/icons/copy'
import Globe from 'lucide-react/icons/globe'
import LinkIcon from 'lucide-react/icons/link'
import Unlink from 'lucide-react/icons/unlink'
import X from 'lucide-react/icons/x'
import { useLayoutEffect, useRef, useState } from 'react'
import { composeRefs } from '../../parts/compose-refs'
import type { Unstyled } from '../../parts/unstyled'
import type { Choices } from '../../theme/theme'
import { ActionButton } from '../action-button/action-button'
import { Button } from '../button/button'
import { Input } from '../input/input'
import { Picture } from '../picture/picture'
import { FieldButton, keepFocus } from '../search-field/field-button'
import { eraseText } from '../search-field/search-field-erase'
import { Skeleton, SkeletonText } from '../skeleton/skeleton'
import { Spinner } from '../spinner/spinner'
import { Text } from '../text/text'
import { firstAddress, readAddress, type Address } from './link-field-address'

// ── Types ─────────────────────────────────────────────────────────────────────

export const LINK_FIELD_VARIANTS = ['field', 'pill', 'card'] as const

export type LinkFieldVariant = (typeof LINK_FIELD_VARIANTS)[number]

export type LinkPage = { readonly icon?: string; readonly title?: string; readonly description?: string; readonly image?: string }

export type LinkFieldLabels = {
  readonly paste: string
  readonly confirm: string
  readonly wrong: string
  readonly open: string
  readonly copy: string
  readonly copied: string
  readonly notCopied: string
  readonly remove: string
}

type InputProps = Unstyled<BaseField.Control.Props, 'size' | 'type' | 'value' | 'defaultValue' | 'onValueChange' | 'children' | 'placeholder'>

type EventOf<Name extends 'onKeyDown' | 'onPaste' | 'onDrop' | 'onBlur' | 'onFocus' | 'onMouseDown'> = Parameters<NonNullable<InputProps[Name]>>[0]

export type LinkFieldProps = InputProps & {
  readonly value?: string
  readonly defaultValue?: string
  readonly onValueChange?: (address: string) => void
  readonly placeholder: string
  readonly labels: LinkFieldLabels
  readonly page?: LinkPage | undefined
  readonly loading?: string | undefined
  readonly variant?: LinkFieldVariant
  readonly size?: Choices['size']
}

type SiteProps = { readonly address: Address; readonly page: LinkPage | undefined; readonly loading: string | undefined }

const PLAIN_TEXT = 'text/plain'
const ADDRESS_LIST = 'text/uri-list'
const ANOTHER_TAB = { target: '_blank', rel: 'noreferrer' } as const
const MOVING: ReadonlySet<string> = new Set(['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'F2'])

// ── Clipboard ─────────────────────────────────────────────────────────────────

async function readClipboard(): Promise<string> {
  try {
    return await navigator.clipboard.readText()
  } catch {
    return ''
  }
}

// ── Site ──────────────────────────────────────────────────────────────────────

function SiteIcon({ src }: { readonly src: string | undefined }) {
  const [broken, setBroken] = useState<string | null>(null)
  if (src === undefined || src === broken) return <Globe />
  return <img src={src} alt="" decoding="async" draggable={false} onError={() => setBroken(src)} data-link-field="icon" />
}

function Site({ address, page, loading, open }: SiteProps & { readonly open: string }) {
  return (
    <Button
      hug
      variant="raised"
      href={address.value}
      {...ANOTHER_TAB}
      aria-label={open}
      icon={loading === undefined ? <SiteIcon src={page?.icon} /> : <Spinner aria-hidden />}
      iconEnd={<ArrowUpRight />}
      data-link-field="site"
    >
      {address.site}
    </Button>
  )
}

function Page({ address, page, loading }: SiteProps) {
  const waiting = loading !== undefined && page === undefined
  return (
    <a href={address.value} {...ANOTHER_TAB} aria-label={page?.title === undefined ? address.value : undefined} tabIndex={-1} data-slot="page">
      {(waiting || page?.image !== undefined) && <Picture src={page?.image} alt="" ratio="wide" />}
      {(waiting || page?.title !== undefined || page?.description !== undefined) && (
        <Skeleton loading={waiting} data-slot="lines">
          <SkeletonText>{page?.title === undefined ? undefined : <Text variant="label">{page.title}</Text>}</SkeletonText>
          <SkeletonText>{page?.description === undefined ? undefined : <Text variant="description">{page.description}</Text>}</SkeletonText>
        </Skeleton>
      )}
    </a>
  )
}

// ── Field ─────────────────────────────────────────────────────────────────────

export function LinkField({
  value,
  defaultValue,
  onValueChange,
  placeholder,
  labels,
  page,
  loading,
  variant,
  size,
  onKeyDown,
  onPaste,
  onDrop,
  onBlur,
  onFocus,
  onMouseDown,
  readOnly,
  ref,
  ...props
}: LinkFieldProps) {
  const input = useRef<HTMLInputElement>(null)
  const [own, setOwn] = useState(defaultValue ?? '')
  const [draft, setDraft] = useState<string | null>(null)
  const [wrong, setWrong] = useState(false)
  const look = variant ?? 'field'
  const address = value ?? own
  const text = draft ?? address
  const read = readAddress(text)
  const site = draft === null ? read : null
  const settled = site !== null
  const known = page?.image !== undefined || page?.title !== undefined || page?.description !== undefined
  const attached = look === 'card' && settled && (known || loading !== undefined)

  useLayoutEffect(() => {
    const node = input.current
    if (settled && node && node.ownerDocument.activeElement === node) node.select()
  }, [settled, address])

  const judge = (message: string): void => {
    input.current?.setCustomValidity(message)
    setWrong(message !== '')
  }
  const write = (next: string): void => {
    judge('')
    setDraft(next)
  }
  const put = (next: string): boolean => {
    const found = readAddress(next)
    if (!found && next.trim() !== '') return false
    const saved = found?.value ?? ''
    judge('')
    setDraft(null)
    if (saved !== address) {
      setOwn(saved)
      onValueChange?.(saved)
    }
    return true
  }
  const take = (next: string): boolean => next.trim() !== '' && put(next)
  const settle = (): void => {
    if (draft !== null && !put(draft)) judge(labels.wrong)
  }
  const remove = (): void => {
    if (input.current) eraseText(input.current)
    put('')
  }
  const pasteIn = async (): Promise<void> => {
    const copied = await readClipboard()
    if (take(copied)) return
    input.current?.focus()
    if (copied.trim() === '') return
    setDraft(copied.trim())
    judge(labels.wrong)
  }

  const press = (event: EventOf<'onKeyDown'>): void => {
    onKeyDown?.(event)
    if (event.defaultPrevented || event.nativeEvent.isComposing) return
    if (settled && MOVING.has(event.key)) setDraft(address)
    if (draft === null) return
    if (event.key === 'Enter') {
      event.preventDefault()
      settle()
    }
    if (event.key !== 'Escape' || (draft === '' && address === '')) return
    event.preventDefault()
    event.stopPropagation()
    event.nativeEvent.stopImmediatePropagation()
    judge('')
    setDraft(null)
  }
  const paste = (event: EventOf<'onPaste'>): void => {
    onPaste?.(event)
    const { selectionStart, selectionEnd, value: written } = event.currentTarget
    const whole = selectionStart === 0 && selectionEnd === written.length
    if (!event.defaultPrevented && !readOnly && whole && take(event.clipboardData.getData(PLAIN_TEXT))) event.preventDefault()
  }
  const drop = (event: EventOf<'onDrop'>): void => {
    onDrop?.(event)
    const { dataTransfer, currentTarget: node } = event
    const dropped = firstAddress(dataTransfer.getData(ADDRESS_LIST)) || dataTransfer.getData(PLAIN_TEXT)
    if (event.defaultPrevented || readOnly || node.disabled || !take(dropped)) return
    event.preventDefault()
    node.focus()
  }
  const reveal = (event: EventOf<'onMouseDown'>): void => {
    onMouseDown?.(event)
    if (event.defaultPrevented || !settled || event.currentTarget.disabled) return
    event.preventDefault()
    event.currentTarget.focus()
    setDraft(address)
  }
  const enter = (event: EventOf<'onFocus'>): void => {
    onFocus?.(event)
    if (settled) event.currentTarget.select()
  }
  const leave = (event: EventOf<'onBlur'>): void => {
    onBlur?.(event)
    if (event.currentTarget.ownerDocument.activeElement !== event.currentTarget) settle()
  }

  const lead = read || text === '' ? <LinkIcon /> : <Unlink />
  const start = site && (
    <>
      <Site address={site} page={page} loading={loading} open={`${site.site}, ${labels.open}`} />
      {look !== 'pill' && (
        <span data-link-field="rest" aria-hidden="true">
          {(look === 'field' ? page?.title : undefined) ?? site.rest}
        </span>
      )}
    </>
  )
  const end = site ? (
    <>
      <ActionButton
        hug
        aria-label={labels.copy}
        workingLabel={labels.copy}
        doneLabel={labels.copied}
        failedLabel={labels.notCopied}
        icon={<Copy />}
        tabIndex={-1}
        onMouseDown={keepFocus}
        onAction={() => navigator.clipboard.writeText(site.value)}
        data-search-field="button"
        data-link-field="copy"
      />
      {!readOnly && <FieldButton aria-label={labels.remove} icon={<X />} tabIndex={-1} onMouseDown={keepFocus} onClick={remove} data-link-field="remove" />}
    </>
  ) : readOnly ? undefined : text === '' ? (
    <FieldButton tabIndex={-1} onMouseDown={keepFocus} onClick={() => void pasteIn()} data-link-field="paste">
      {labels.paste}
    </FieldButton>
  ) : (
    <FieldButton
      aria-label={labels.confirm}
      variant={read ? 'solid' : 'ghost'}
      icon={<ArrowRight />}
      tabIndex={-1}
      onMouseDown={keepFocus}
      onClick={() => {
        input.current?.blur()
        if (!read) input.current?.focus()
      }}
      data-link-field="confirm"
    />
  )

  return (
    <div data-component="link-field" data-recipe="link-field" data-variant={look} data-size={size} data-settled={settled ? '' : undefined} data-join={attached ? 'y' : undefined}>
      <Input
        autoCapitalize="none"
        autoComplete="off"
        enterKeyHint="done"
        inputMode="url"
        {...props}
        {...(size ? { size } : {})}
        {...(wrong ? { 'aria-invalid': true } : {})}
        {...(readOnly ? { readOnly } : {})}
        ref={composeRefs(ref, input)}
        type="text"
        placeholder={placeholder}
        value={text}
        onValueChange={(next) => write(next)}
        onKeyDown={press}
        onPaste={paste}
        onDrop={drop}
        onMouseDown={reveal}
        onFocus={enter}
        onBlur={leave}
        data-link-field="input"
        start={start ?? lead}
        end={end}
      />
      {attached && <Page address={site} page={page} loading={loading} />}
      <span role="status" data-slot="spoken">
        {settled && loading}
      </span>
    </div>
  )
}
