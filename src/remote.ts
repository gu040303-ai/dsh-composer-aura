/** Wire contract for the one Host call this bundle owns. */
export const PACKAGE = 'dsh-composer-aura'

/** Longest draft the Host will rewrite; the composer itself allows more. */
export const MAX_INPUT_CHARS = 24000

export interface EnhanceRequest {
  readonly sessionId: string
  readonly text: string
  readonly provider: string
  readonly model: string
  readonly reasoningEffort?: string
}

export interface EnhanceResult {
  /** The rewritten prompt, already trimmed. */
  readonly text: string
  /** Wall-clock duration of the model call in milliseconds. */
  readonly ms: number
  /** Character count of the rewrite. */
  readonly chars: number
}

/** A refusal the Client renders as a short, actionable sentence. */
export class RejectError extends Error {
  constructor(readonly reason: string) {
    super(reason)
    this.name = 'RejectError'
  }
}

function record(value: unknown, field: string): Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new Error(`${field} must be an object`)
  }
  return value as Record<string, unknown>
}

function text(value: unknown, field: string, max: number, optional = false): string {
  if (value === undefined && optional) return ''
  if (typeof value !== 'string') throw new Error(`${field} must be a string`)
  const trimmed = value.trim()
  if (!trimmed) throw new Error(`${field} must not be empty`)
  if (trimmed.length > max) throw new Error(`${field} is longer than ${max} characters`)
  return trimmed
}

export function parseRequest(value: unknown): EnhanceRequest {
  const raw = record(value, 'request')
  const reasoning = raw.reasoningEffort
  return {
    sessionId: text(raw.sessionId, 'sessionId', 256),
    text: text(raw.text, 'text', MAX_INPUT_CHARS),
    provider: text(raw.provider, 'provider', 128),
    model: text(raw.model, 'model', 256),
    ...(reasoning === undefined || reasoning === null || reasoning === ''
      ? {}
      : { reasoningEffort: text(reasoning, 'reasoningEffort', 64) }),
  }
}

export function parseResult(value: unknown): EnhanceResult {
  const raw = record(value, 'result')
  if (typeof raw.ms !== 'number' || !Number.isFinite(raw.ms) || raw.ms < 0) throw new Error('result.ms is invalid')
  if (typeof raw.chars !== 'number' || !Number.isInteger(raw.chars) || raw.chars <= 0) throw new Error('result.chars is invalid')
  return { text: text(raw.text, 'result.text', 262144), ms: Math.round(raw.ms), chars: raw.chars }
}

/** One cancellable, tool-free method: rewrite a draft with the caller's own model. */
export const DESCRIPTORS = Object.freeze([
  {
    id: `${PACKAGE}#composerAura/enhance`,
    service: 'composerAura',
    namespace: 'composerAura',
    method: 'enhance',
    invocation: { kind: 'direct' },
    result: {
      mode: 'strict',
      typeSymbol: `${PACKAGE}#EnhanceResult`,
      create: () => ({ parse: parseResult }),
    },
    parameters: [
      {
        name: 'request',
        wire: 'request',
        source: 'json',
        codec: {
          mode: 'strict',
          typeSymbol: `${PACKAGE}#EnhanceRequest`,
          create: () => ({ parse: parseRequest }),
        },
      },
    ],
    cancellation: { parameter: 'signal' },
  },
])
