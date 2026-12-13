/** A phase the composer aura can display, ordered from most to least urgent. */
export type AuraPhase = 'idle' | 'running' | 'waiting' | 'done' | 'failed' | 'enhancing'

/** Context-pressure severity; `normal` covers everything below the warn threshold. */
export type PressureTone = 'normal' | 'warn' | 'error'

/** Structural view of one session-status entry as the client exposes it. */
export interface SessionStatusLike {
  readonly running?: boolean
  readonly pendingInteraction?: unknown
  readonly completionUnread?: boolean
  readonly completionFailed?: boolean
}

/** Structural view of the token-meter `contextPressure` projection. */
export interface ContextPressureLike {
  readonly pressureTokens?: number
  readonly projectedTokens?: number | null
  readonly contextWindow?: number
}

/** Below this percentage the pressure line stays hidden. */
export const PRESSURE_VISIBLE_AT = 35
/** From this percentage the pressure line switches to the warn tone. */
export const PRESSURE_WARN_AT = 70
/** From this percentage the pressure line switches to the error tone. */
export const PRESSURE_ERROR_AT = 90
/** How long a completion flash holds its accent before fading out. */
export const FLASH_SOLID_MS = 900
/** How long the completion flash takes to fade after the hold. */
export const FLASH_FADE_MS = 500
/** Total lifetime of one completion flash, matched by the CSS animation. */
export const FLASH_TOTAL_MS = FLASH_SOLID_MS + FLASH_FADE_MS

const DEMO_VALUES: Readonly<Record<string, AuraPhase>> = {
  idle: 'idle',
  running: 'running',
  waiting: 'waiting',
  done: 'done',
  failed: 'failed',
  enhancing: 'enhancing',
}

/** Map the `data-aura-demo` override on `<html>` to a phase, or null when unset. */
export function normalizeDemo(raw: string | null | undefined): AuraPhase | null {
  if (typeof raw !== 'string') return null
  return DEMO_VALUES[raw.trim().toLowerCase()] ?? null
}

/** The flash earned by a status entry once the session stops running. */
export function completionPhase(status: SessionStatusLike | null | undefined): 'done' | 'failed' | null {
  if (!status) return null
  return status.completionFailed === true ? 'failed' : 'done'
}

export interface PhaseInput {
  readonly status?: SessionStatusLike | null
  readonly demo?: AuraPhase | null
  readonly flash?: 'done' | 'failed' | null
  /** True while a draft rewrite is in flight; outranks a running agent. */
  readonly enhancing?: boolean
}

/**
 * Priority: demo override, waiting for input, running, completion flash, idle.
 * Waiting outranks running because an interaction request pauses the run.
 */
export function resolvePhase({ status, demo, flash, enhancing }: PhaseInput): AuraPhase {
  if (demo) return demo
  if (status && status.pendingInteraction != null) return 'waiting'
  if (enhancing === true) return 'enhancing'
  if (status && status.running === true) return 'running'
  if (flash) return flash
  return 'idle'
}

/** Same arithmetic as the composer's context meter, clamped and rounded. */
export function contextPercent(pressure?: ContextPressureLike | null): number | null {
  if (!pressure) return null
  const window = pressure.contextWindow
  if (typeof window !== 'number' || !Number.isFinite(window) || window <= 0) return null
  const used = pressure.projectedTokens ?? pressure.pressureTokens
  if (typeof used !== 'number' || !Number.isFinite(used)) return null
  return Math.min(100, Math.max(0, Math.round((used / window) * 100)))
}

export function pressureTone(percent: number | null): PressureTone {
  if (percent !== null && percent >= PRESSURE_ERROR_AT) return 'error'
  if (percent !== null && percent >= PRESSURE_WARN_AT) return 'warn'
  return 'normal'
}

export function pressureOpacity(percent: number | null): number {
  if (percent === null || percent < PRESSURE_VISIBLE_AT) return 0
  if (percent >= PRESSURE_ERROR_AT) return 0.95
  if (percent >= PRESSURE_WARN_AT) return 0.7
  return 0.4
}

