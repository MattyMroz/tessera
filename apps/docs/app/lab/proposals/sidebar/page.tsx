'use client'

import * as demos from '../../../../content/sidebar/demos'

export default function SidebarDraft() {
  return (
    <div className="flex flex-col gap-10 p-10">
      {Object.entries(demos).map(([name, Demo]) => (
        <section key={name} aria-label={name} data-draft={name} className="mx-auto w-full max-w-190">
          <div data-recipe="surface" data-variant="stage" data-surface="">
            <Demo />
          </div>
        </section>
      ))}
    </div>
  )
}
