import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import type { PropsLocale, PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots/client'
import type { SessionStatusSnapshot } from '@deepseek-ai/dsh-client-ui-session-status/client'
import type { AuraKey } from './locale.ts'
import { NAMESPACE } from './locale.ts'
import { EnhancePanel } from './EnhancePanel.tsx'
import { useEnhanceView } from './store.ts'
import {
  completionPhase,
  contextPercent,
  FLASH_TOTAL_MS,
  normalizeDemo,
  pressureOpacity,
  pressureTone,
  resolvePhase,
  type AuraPhase,
  type ContextPressureLike,
  type SessionStatusLike,
} from './state.ts'

/** Props of the overlay slot plus the locale seat for this plugin's namespace. */
export type AuraProps = PropsRuntime<'conversation.input.overlay'> & PropsLocale<typeof NAMESPACE>

const LABEL_KEY: Record<AuraPhase, AuraKey> = {
  idle: 'aura.idle',
  running: 'aura.running',
  waiting: 'aura.waiting',
  done: 'aura.done',
  failed: 'aura.failed',
  enhancing: 'aura.enhancing',
}

/**
 * Mounted inside the composer's zero-height overlay anchor, so the aura adds
 * no layout: it measures the card once and on every resize, then paints over
 * the card's rounded shape.
 */
export function Aura(props: AuraProps) {
  if (typeof props.useSessionStatus !== 'function') return null
  return <AuraLayer {...props} />
}

function AuraLayer(props: AuraProps) {
  const { sessionId, t } = props
  const status = props.useSessionStatus((snapshot: SessionStatusSnapshot) => snapshot.get(sessionId)) as SessionStatusLike | undefined
  const pressure = props.useProjection('contextPressure') as ContextPressureLike | undefined
  const demo = useDemoPhase()
  const flash = useCompletionFlash(status?.running === true, status)
  const enhancing = useEnhanceView().phase === 'running'

  const phase = resolvePhase({ status, demo, flash, enhancing })
  const percent = contextPercent(pressure)
  const tone = pressureTone(percent)
  const { ref: auraRef, height } = useComposerGeometry()
  const label = t(LABEL_KEY[phase])

  const style = {
    '--dsh-aura-h': `${height}px`,
    '--dsh-aura-pressure': `${percent ?? 0}%`,
    '--dsh-aura-pressure-opacity': String(pressureOpacity(percent)),
  } as CSSProperties

  return (
    <div
      ref={auraRef}
      className="dsh-aura"
      data-phase={phase}
      data-tone={tone}
      style={style}
      role="status"
      aria-live="polite"
      aria-atomic="true"
      aria-label={label}
    >
      <div className="dsh-aura-glow" />
      <div className="dsh-aura-ring" />
      <div className="dsh-aura-pressure-clip">
        <div className="dsh-aura-pressure" />
      </div>
      <EnhancePanel t={t} />
      <span className="dsh-aura-sr">{label}</span>
    </div>
  )
}

/** Watch the `data-aura-demo` attribute so the states can be inspected on demand. */
function useDemoPhase(): AuraPhase | null {
  const read = () => normalizeDemo(document.documentElement.dataset.auraDemo)
  const [demo, setDemo] = useState<AuraPhase | null>(read)
  useEffect(() => {
    const observer = new MutationObserver(() => setDemo(read()))
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-aura-demo'] })
    return () => observer.disconnect()
  }, [])
  return demo
}

/**
 * A completion flash starts on the running -> stopped edge and is cleared by a
 * timer matched to the CSS animation, so the phase returns to idle on its own.
 */
function useCompletionFlash(running: boolean, status: SessionStatusLike | undefined): 'done' | 'failed' | null {
  const [flash, setFlash] = useState<'done' | 'failed' | null>(null)
  const wasRunning = useRef(false)

  useEffect(() => {
    if (wasRunning.current && !running) setFlash(completionPhase(status))
    wasRunning.current = running
  }, [running, status?.completionFailed])

  useEffect(() => {
    if (!flash) return
    const timer = window.setTimeout(() => setFlash(null), FLASH_TOTAL_MS)
    return () => window.clearTimeout(timer)
  }, [flash])

  return flash
}

/**
 * Measure the composer card that hosts the overlay anchor.
 *
 * The slot renders into the composer's zero-height `.overlayAnchor
 * [data-composer-overlay]`; the rounded card is that anchor's parent. Reading
 * the anchor itself would always report 0, so walk one level up from it.
 */
function useComposerGeometry() {
  const ref = useRef<HTMLDivElement | null>(null)
  const [height, setHeight] = useState(0)

  useLayoutEffect(() => {
    const self = ref.current
    if (!self) return
    const anchor = self.closest('[data-composer-overlay]') ?? self
    const card = anchor.parentElement
    if (!card) return
    const measure = () => {
      const next = Math.round(card.getBoundingClientRect().height)
      setHeight(current => (current === next ? current : next))
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(card)
    return () => observer.disconnect()
  }, [])

  return { ref, height }
}

