import { stripVTControlCharacters } from 'node:util'
import type { FullResult, Reporter, TestCase, TestError, TestResult } from '@playwright/test/reporter'

const LONGEST_LIST = 60
const FIRST_LINES = 4

function findReasons(message: string): string[] {
  const lines = stripVTControlCharacters(message).split('\n').filter((line) => line.trim() !== '')
  const listed = lines.filter((line) => /^\+\s+"/.test(line)).map((line) => line.replace(/^\+\s+/, ''))
  return listed.length > 0 ? listed : lines.slice(0, FIRST_LINES)
}

export default class ShortReporter implements Reporter {
  private readonly names = new Map<string, string[]>()
  private passed = 0
  private failed = 0

  onStdOut(chunk: string | Buffer): void {
    process.stdout.write(chunk)
  }

  onError({ message = '' }: TestError): void {
    this.names.set(findReasons(message).join(' '), ['no test'])
  }

  onTestEnd(test: TestCase, { status, errors }: TestResult): void {
    if (status === 'skipped') return
    if (status === 'passed') this.passed += 1
    else this.failed += 1
    const name = `[${test.parent.project()?.name}] ${test.titlePath().slice(2).join(' > ')}`
    for (const reason of errors.flatMap(({ message }) => findReasons(message ?? ''))) {
      this.names.set(reason, [...(this.names.get(reason) ?? []), name])
    }
  }

  onEnd({ duration }: FullResult): void {
    const reasons = [...this.names].toSorted((first, second) => second[1].length - first[1].length)
    const lines = reasons.slice(0, LONGEST_LIST).map(([reason, names]) => `${names.length}x ${reason}  <- ${names[0]}`)
    process.stdout.write(`${[...lines, `${this.passed} passed, ${this.failed} failed in ${(duration / 1000).toFixed(1)} s`].join('\n')}\n`)
  }
}
