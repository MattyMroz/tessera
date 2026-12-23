export type Budget = { readonly limit: number; readonly unit: 'ms' | 'kB' | 'times' | 'pieces'; readonly rule: string }

export const SLOWER = 4

export const BUDGETS = {
  motionCauses: { limit: 0, unit: 'pieces', rule: 'Q1' },
  motionFrame: { limit: 0, unit: 'ms', rule: 'Q1' },
  handFrameSlow: { limit: 16, unit: 'ms', rule: 'Q1' },
  hoverCommits: { limit: 0, unit: 'times', rule: 'Q2' },
  pressCommits: { limit: 1, unit: 'times', rule: 'Q2' },
  choiceCommits: { limit: 1, unit: 'times', rule: 'Q2' },
  themeCommits: { limit: 0, unit: 'times', rule: 'Q2' },
  layers: { limit: 0, unit: 'pieces', rule: 'Q3' },
  sharedListeners: { limit: 0, unit: 'pieces', rule: 'Q3' },
  modeChange: { limit: 50, unit: 'ms', rule: 'Q4' },
  modeChangeSlow: { limit: 250, unit: 'ms', rule: 'Q4' },
  sizeChange: { limit: 50, unit: 'ms', rule: 'Q4' },
  sizeChangeSlow: { limit: 250, unit: 'ms', rule: 'Q4' },
  answerSlow: { limit: 200, unit: 'ms', rule: 'Q4' },
  styles: { limit: 30, unit: 'kB', rule: 'Q5' },
  ownCode: { limit: 3, unit: 'kB', rule: 'Q5' },
} as const satisfies Readonly<Record<string, Budget>>

export type BudgetName = keyof typeof BUDGETS

export type Numbers = Readonly<Partial<Record<BudgetName, number>>>

export type Breach = { readonly subject: string; readonly name: BudgetName; readonly value: number; readonly limit: number }

export function findBreaches(subject: string, numbers: Numbers, allowed: Numbers): readonly Breach[] {
  return listBudgets().flatMap((name) => {
    const value = numbers[name]
    const limit = allowed[name] ?? BUDGETS[name].limit
    return value === undefined || value <= limit ? [] : [{ subject, name, value, limit }]
  })
}

function listBudgets(): readonly BudgetName[] {
  return Object.keys(BUDGETS).filter((name) => isBudget(name))
}

function isBudget(name: string): name is BudgetName {
  return name in BUDGETS
}
