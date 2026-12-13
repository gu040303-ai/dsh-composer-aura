import type { Context } from '@deepseek-ai/cordis'
import { enhanceDraft, type LlmLike } from './enhance.ts'
import { DESCRIPTORS, PACKAGE, type EnhanceRequest, type EnhanceResult } from './remote.ts'

/** Host half: owns the rewrite call and publishes one cancellable Remote. */
export const name = 'composer-aura'

/** The two services the rewrite needs, as this bundle uses them. */
interface HostScope {
  provide(name: string, value: unknown): void
  typert: { register(contribution: unknown): void }
  llm: LlmLike
}

export function apply(ctx: Context): void {
  ctx.inject(['typert', 'llm'], scope => {
    const host = scope as unknown as HostScope
    const service = {
      enhance(request: EnhanceRequest, signal: AbortSignal): Promise<EnhanceResult> {
        return enhanceDraft(host.llm, request, signal)
      },
    }
    host.provide('composerAura', service)
    host.typert.register({
      package: PACKAGE,
      face: 'host',
      schemas: [],
      model: { services: [], events: [], objects: [] },
      invocations: DESCRIPTORS,
    })
  })
}
