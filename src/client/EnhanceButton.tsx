import { useRef } from 'react'
import { requestRewrite } from './enhanceClient.ts'
import type { AuraKey } from './locale.ts'
import { missingFacts, setEnhanceView, useEnhanceView } from './store.ts'

/** Structural view of the composer input snapshot the slot hook exposes. */
export interface ComposerSnapshot {
  readonly draft: string
  readonly draftRev: number
  readonly phase?: string
  readonly occurrences?: readonly unknown[]
}

export interface InputActions {
  insertText(text: string, span: { start: number; end: number; draftRev: number }): boolean
  setDraft(text: string): void
}

export interface EnhanceButtonProps {
  sessionId: string
  t(key: AuraKey): string
  useInput<T>(select: (value: ComposerSnapshot) => T): T
  inputActions: InputActions
}

/** The spark control in the composer's trailing toolbar. */
export function EnhanceButton(props: EnhanceButtonProps) {
  const input = props.useInput(value => value)
  const view = useEnhanceView()
  const running = view.phase === 'running'
  const pending = useRef<AbortController | null>(null)

  const draft = input?.draft ?? ''
  const plain = input?.phase === undefined || input?.phase === 'plain'
  const disabled = running || !plain || !draft.trim() || (input?.occurrences?.length ?? 0) > 0

  const run = () => {
    if (disabled) return
    const text = draft
    const revision = input.draftRev
    const actions = props.inputActions
    pending.current?.abort()
    const controller = new AbortController()
    pending.current = controller
    setEnhanceView({
      phase: 'running', original: text, result: '', applied: false, missing: [], error: '', undo: null, apply: null,
    })
    const write = (next: string) => {
      if (!actions.insertText(next, { start: 0, end: text.length, draftRev: revision })) actions.setDraft(next)
    }
    void requestRewrite(props.sessionId, text, controller.signal)
      .then(result => {
        if (controller.signal.aborted) return
        const missing = missingFacts(text, result.text)
        const keepReviewed = missing.length > 0
        setEnhanceView({
          phase: 'done', original: text, result: result.text, ms: result.ms, chars: result.chars,
          missing,
          applied: !keepReviewed,
          apply: keepReviewed ? () => { write(result.text); setEnhanceView({ applied: true, apply: null, undo: () => actions.setDraft(text) }) } : null,
          undo: keepReviewed ? null : () => {
            actions.setDraft(text)
            setEnhanceView({ applied: false, undo: null, apply: null })
          },
        })
        if (!keepReviewed) write(result.text)
      })
      .catch(error => {
        if (controller.signal.aborted) return
        setEnhanceView({ phase: 'error', error: error instanceof Error ? error.message : String(error) })
      })
  }

  return (
    <button
      type="button"
      className="dsh-aura-spark"
      data-running={running ? 'true' : undefined}
      onClick={run}
      disabled={disabled && !running}
      aria-label={props.t('enhance.action')}
      title={props.t('enhance.hint')}
    >
      <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
        <g transform="translate(10 10) scale(1.34) translate(-10 -10)">
          <path d="M10 2.4c.35 3.4 1.75 5.35 4.9 5.7-3.15.35-4.55 2.3-4.9 5.7-.35-3.4-1.75-5.35-4.9-5.7 3.15-.35 4.55-2.3 4.9-5.7Z" />
          <path d="M15.3 12.2c.18 1.15.62 1.86 1.75 2.3-1.13.44-1.57 1.15-1.75 2.3-.18-1.15-.62-1.86-1.75-2.3 1.13-.44 1.57-1.15 1.75-2.3Z" opacity=".72" />
        </g>
      </svg>
    </button>
  )
}
