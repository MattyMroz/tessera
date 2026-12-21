'use client'

import { OVERFLOW_CASES } from './overflow-cases'
import { Popups } from './overflow-popups'
import { TEXTS } from './overflow-texts'

export function OverflowSample() {
  return (
    <>
      {OVERFLOW_CASES.map(([name, render]) => (
        <div key={name} data-overflow-component={name} className="flex flex-wrap items-start gap-inset">
          {TEXTS.map(([kind, text]) => (
            <div key={kind} data-overflow-case={kind} className="w-30">
              {render(text)}
            </div>
          ))}
        </div>
      ))}
      <Popups />
    </>
  )
}
