import type { Context } from '@deepseek-ai/cordis'
import { enhanceDraft, type LlmLike } from './enhance.ts'
import { DESCRIPTORS, PACKAGE, type EnhanceRequest, type EnhanceResult } from './remote.ts'

/** Host half: owns the rewrite call and publishes one cancellable Remote. */
export const name = 'composer-aura'

const SERVICE_KEY = 'composerAura'
const NAMESPACE = 'composerAura'

/** The two services the rewrite needs, as this bundle uses them. */
interface HostScope {
  provide(name: string, value: unknown): void
  typert: { register(contribution: unknown): void }
  llm: LlmLike
}

/**
 * A plain service is not enough: the Typert gateway only calls a service that
 * advertises its own binding, and the binding must point at the same object.
 */
interface ComposerAuraService {
  enhance(request: EnhanceRequest, signal: AbortSignal): Promise<EnhanceResult>
  readonly typertRemote?: unknown
}

export function apply(ctx: Context): void {
  ctx.inject(['typert', 'llm'], scope => {
    const host = scope as unknown as HostScope
    const service: ComposerAuraService = {
      enhance(request: EnhanceRequest, signal: AbortSignal): Promise<EnhanceResult> {
        return enhanceDraft(host.llm, request, signal)
      },
    }
    Object.defineProperty(service, 'typertRemote', {
      value: Object.freeze({ service, serviceKey: SERVICE_KEY, namespace: NAMESPACE }),
    })
    host.provide(SERVICE_KEY, service)
    host.typert.register({
      package: PACKAGE,
      face: 'host',
      schemas: [],
      model: { services: [], events: [], objects: [] },
      invocations: DESCRIPTORS,
    })
  })
}
