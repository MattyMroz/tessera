'use client'

import Copy from 'lucide-react/icons/copy'
import FileCode from 'lucide-react/icons/file-code'
import FileText from 'lucide-react/icons/file-text'
import SquareTerminal from 'lucide-react/icons/square-terminal'
import { useEffect, useState, type ReactNode } from 'react'
import { announce } from '../../behavior/announce'
import { readPillar } from '../../behavior/pillar'
import { LANGUAGE_NAMES } from '../../behavior/syntax/languages'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import { Mark } from '../../blocks/mark/mark'
import { Message } from '../../blocks/message/message'
import { Surface } from '../../blocks/surface/surface'
import { Swap } from '../../blocks/swap/swap'
import { colorWords, Text } from '../../blocks/text/text'
import { View } from '../../blocks/view/view'
import { Button } from '../button/button'

export const CODE_LANGUAGES = LANGUAGE_NAMES

type Copying =
  | { readonly copyLabel: string; readonly copiedLabel: string }
  | { readonly copyLabel?: undefined; readonly copiedLabel?: undefined }

type CodeOwn = Copying & {
  readonly language?: (typeof CODE_LANGUAGES)[number] | undefined
  readonly title?: string | undefined
  readonly children: string
}

export type CodeProps = NativeProps<'figure', CodeOwn>

export function Code({ language, title, copyLabel, copiedLabel, children, ...rest }: CodeProps) {
  const name = title ?? language
  return (
    <Surface aria-label={name} {...rest} {...BARE} as="figure" level="flat">
      {(title !== undefined || copyLabel !== undefined) && (
        <Message
          icon={
            <Mark look="icon" quiet>
              {signOf(language)}
            </Mark>
          }
          title={
            <Text as="p" kind="label" quiet lines={1}>
              {name}
            </Text>
          }
          close={copyLabel !== undefined && <CopyButton text={children} label={copyLabel} doneLabel={copiedLabel} />}
        />
      )}
      <View axis="x" dir="ltr">
        <Text as="pre" kind="code" language={language ?? 'text'}>
          {language ? colorWords(children, language) : children}
        </Text>
      </View>
    </Surface>
  )
}

function signOf(language: CodeProps['language']): ReactNode {
  if (language === undefined) return <FileText />
  return language === 'shell' ? <SquareTerminal /> : <FileCode />
}

type CopyButtonProps = { readonly text: string; readonly label: string; readonly doneLabel: string }

function CopyButton({ text, label, doneLabel }: CopyButtonProps) {
  const [isCopied, setCopied] = useState(false)

  useEffect(() => {
    if (!isCopied) return
    const timer = setTimeout(() => setCopied(false), readPillar(document.documentElement, '--ts-motion-done-stay'))
    return () => clearTimeout(timer)
  }, [isCopied])

  const copy = async (): Promise<void> => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    announce(doneLabel)
  }

  const sign = isCopied ? (
    <Mark key="copied" look="check" />
  ) : (
    <Mark key="copy" look="icon">
      <Copy />
    </Mark>
  )

  return <Button variant="ghost" label={label} icon={<Swap>{sign}</Swap>} onClick={() => void copy()} />
}
