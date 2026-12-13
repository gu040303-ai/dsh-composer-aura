import type { Context } from '@deepseek-ai/cordis'
import type {} from '@deepseek-ai/dsh-client-ui-renderer/client'
import type {} from '@deepseek-ai/dsh-client-locale/client'
import type {} from '@deepseek-ai/dsh-client-ui-conversation/client'
import type {} from '@deepseek-ai/dsh-client-ui-session-status/client'
import type {} from '@deepseek-ai/dsh-token-meter/client'
import { Aura } from './Aura.tsx'
import { dictionaries, NAMESPACE } from './locale.ts'
import { AURA_CSS } from './styles.ts'

export const name = 'composer-aura'

export const inject = ['slots', 'locale'] as const

/** Client half: one overlay entry, one stylesheet, one locale dictionary. */
export function apply(ctx: Context): void {
  ctx.effect(() => ctx.locale.register(NAMESPACE, dictionaries))

  ctx.effect(() => {
    const style = document.createElement('style')
    style.dataset.dshComposerAura = ''
    style.textContent = AURA_CSS
    document.head.append(style)
    return () => style.remove()
  })

  ctx.slots.inject('conversation.input.overlay', () =>
    ctx.slots.register(
      { name: 'conversation.input.overlay', id: 'composer-aura', order: 0, locale: NAMESPACE },
      Aura,
    ))
}

export default { name, inject, apply }

