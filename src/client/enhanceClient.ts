import type { EnhanceRequest, EnhanceResult } from '../remote.ts'

interface Selection {
  readonly provider: string
  readonly model: string
  readonly reasoningEffort?: string
}

interface ModelDirectory {
  load(): Promise<{ current?: Selection }>
}

interface RemoteResult<T> {
  readonly ok: boolean
  readonly value?: T
  readonly error?: { readonly message?: string }
}

export interface EnhancerDeps {
  directoryFor(sessionId: string): ModelDirectory
  call(request: EnhanceRequest, signal: AbortSignal): Promise<RemoteResult<EnhanceResult>>
}

let deps: EnhancerDeps | null = null

/** Wire the Client half to the mounted Remote and the composer's model directory. */
export function configureEnhancer(next: EnhancerDeps): void {
  deps = next
}

/** Resolve the session's current model and run one rewrite. */
export async function requestRewrite(sessionId: string, text: string, signal: AbortSignal): Promise<EnhanceResult> {
  if (!deps) throw new Error('灵光还没有准备好，请稍后再试。')
  let selection: Selection | undefined
  try {
    selection = (await deps.directoryFor(sessionId).load()).current
  } catch {
    selection = undefined
  }
  if (!selection?.provider || !selection.model) throw new Error('当前会话还没有选定模型，无法改写。')
  let response: RemoteResult<EnhanceResult>
  try {
    response = await deps.call({
      sessionId,
      text,
      provider: selection.provider,
      model: selection.model,
      ...(selection.reasoningEffort === undefined ? {} : { reasoningEffort: selection.reasoningEffort }),
    }, signal)
  } catch (error) {
    throw new Error(error instanceof Error && error.message ? error.message : '改写请求失败，草稿没有改动。')
  }
  if (!response.ok || !response.value) throw new Error(response.error?.message || '改写失败，草稿没有改动。')
  return response.value
}
