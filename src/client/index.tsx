import type { Context } from '@deepseek-ai/cordis'
import type {} from '@deepseek-ai/dsh-client-ui-renderer/client'
import type {} from '@deepseek-ai/dsh-client-locale/client'
import type {} from '@deepseek-ai/dsh-client-ui-conversation/client'
import type {} from '@deepseek-ai/dsh-client-ui-session-status/client'
import type {} from '@deepseek-ai/dsh-client-ui-model-selection/client'
import type {} from '@deepseek-ai/dsh-token-meter/client'
import { Aura } from './Aura.tsx'
import { EnhanceButton } from './EnhanceButton.tsx'
import { configureEnhancer } from './enhanceClient.ts'
import { dictionaries, NAMESPACE } from './locale.ts'
import { AURA_CSS } from './styles.ts'
import { DESCRIPTORS, PACKAGE } from '../remote.ts'
import type { EnhanceRequest, EnhanceResult } from '../remote.ts'

export const name = 'composer-aura'

export const inject = ['slots', 'locale', 'remote', 'modelDirectories'] as const

interface RemoteResult<T> {
  readonly ok: boolean
  readonly value?: T
  readonly error?: { readonly message?: string }
}

/** Client half: the aura overlay, the spark button, one stylesheet, one dictionary. */
export async function apply(ctx: Context): Promise<void> {
  ctx.effect(() => ctx.locale.register(NAMESPACE, dictionaries))

  ctx.effect(() => {
    const style = document.createElement('style')
    style.dataset.dshComposerAura = ''
    style.textContent = AURA_CSS
    document.head.append(style)
    return () => style.remove()
  })

  await mountRemote(ctx)

  ctx.slots.inject('conversation.input.overlay', () =>
    ctx.slots.register(
      { name: 'conversation.input.overlay', id: 'composer-aura', order: 0, locale: NAMESPACE },
      Aura,
    ))

  ctx.slots.inject('conversation.input.right', () =>
    ctx.slots.register(
      { name: 'conversation.input.right', id: 'composer-aura-spark', order: 0, locale: NAMESPACE },
      EnhanceButton,
    ))
}

/**
 * Mount the host half's typert face and hand the editor a stable caller.
 * The dotted remote property is traced, so it is resolved here through the
 * registry and never read inside a render callback.
 */
async function mountRemote(ctx: Context): Promise<void> {
  let service: { $mount?: (contribution: { package: string; descriptors: readonly unknown[] }) => Promise<unknown> } | undefined
  try {
    service = ctx.get('remote') as typeof service
  } catch {
    service = undefined
  }
  if (service?.$mount) {
    try {
      await service.$mount({ package: PACKAGE, descriptors: DESCRIPTORS })
    } catch {
      // The button still renders without the host face; it reports the failure.
    }
  }

  let api: { enhance?: (request: EnhanceRequest, signal: AbortSignal) => Promise<RemoteResult<EnhanceResult>> } | undefined
  try {
    api = ctx.get('remote.composerAura') as typeof api
  } catch {
    api = undefined
  }

  const call = api?.enhance
    ? (request: EnhanceRequest, signal: AbortSignal) => api!.enhance!(request, signal)
    : async () => ({ ok: false, error: { message: '灵光服务还没就绪，请重启桌面端后再试。' } })

  let directories: { directoryFor(sessionId: string): unknown } | undefined
  try {
    directories = ctx.get('modelDirectories') as typeof directories
  } catch {
    directories = undefined
  }

  configureEnhancer({
    directoryFor(sessionId) {
      if (!directories) throw new Error('模型目录不可用。')
      return directories.directoryFor(sessionId) as { load(): Promise<{ current?: { provider: string; model: string; reasoningEffort?: string } }> }
    },
    call,
  })
}

export default { name, inject, apply }
