import { useSyncExternalStore } from 'react'

/** What the composer's spark consent button and the result panel share. */
export type EnhancePhase = 'idle' | 'running' | 'done' | 'error'

export interface EnhanceView {
  phase: EnhancePhase
  original: string
  result: string
  /** True when the rewrite already replaced the draft. */
  applied: boolean
  ms: number
  chars: number
  /** Facts from the draft the rewrite dropped; empty means a faithful rewrite. */
  missing: readonly string[]
  error: string
  /** Replace the draft back with the original text, once a rewrite landed. */
  undo: (() => void) | null
  /** Write a rewrite that was held back for review. */
  apply: (() => void) | null
}

const IDLE: EnhanceView = {
  phase: 'idle', original: '', result: '', applied: false, ms: 0, chars: 0, missing: [], error: '', undo: null, apply: null,
}

let view: EnhanceView = IDLE
const listeners = new Set<() => void>()

export function getEnhanceView(): EnhanceView {
  return view
}

export function setEnhanceView(patch: Partial<EnhanceView>): void {
  view = { ...view, ...patch }
  for (const listener of listeners) listener()
}

export function resetEnhanceView(): void {
  setEnhanceView(IDLE)
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useEnhanceView(): EnhanceView {
  return useSyncExternalStore(subscribe, getEnhanceView, getEnhanceView)
}

const FACT_PATTERNS: readonly RegExp[] = [
  /https?:\/\/[^\s)）】]+/g,
  /[A-Za-z]:\\[^\s"'<>|]+|(?:[\w.-]+\/)+[\w.-]+\.[A-Za-z0-9]{1,8}/g,
  /(?<![\w.-])\d+(?:\.\d+)?%?(?![\w.-])/g,
]

/** Extract the brittle facts a rewrite must not silently drop. */
export function factsOf(text: string): string[] {
  const found = new Set<string>()
  for (const pattern of FACT_PATTERNS) {
    for (const match of text.matchAll(pattern)) {
      const value = match[0].trim()
      if (value.length > 1) found.add(value)
    }
  }
  return [...found]
}

/** Facts present in the draft but absent from the rewrite, deduplicated and capped. */
export function missingFacts(original: string, next: string): string[] {
  return factsOf(original).filter(fact => !next.includes(fact)).slice(0, 6)
}
