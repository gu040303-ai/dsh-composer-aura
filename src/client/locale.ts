import type {} from '@deepseek-ai/dsh-client-ui-slots/client'

/** Namespace owned by this plugin; also the locale dictionary registered at apply time. */
export const NAMESPACE = 'composer-aura' as const

const zh = {
  'aura.idle': '空闲',
  'aura.running': '正在运行',
  'aura.waiting': '等待你的操作',
  'aura.done': '本轮完成',
  'aura.failed': '本轮失败',
} as const

const en: Record<keyof typeof zh, string> = {
  'aura.idle': 'Idle',
  'aura.running': 'Running',
  'aura.waiting': 'Waiting for you',
  'aura.done': 'Finished',
  'aura.failed': 'Failed',
}

export type AuraKey = keyof typeof zh

declare module '@deepseek-ai/dsh-client-ui-slots/client' {
  interface LocaleNamespaceMap {
    'composer-aura': AuraKey
  }
}

export const dictionaries = { zh, en }

