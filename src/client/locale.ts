import type {} from '@deepseek-ai/dsh-client-ui-slots/client'

/** Namespace owned by this plugin; also the locale dictionary registered at apply time. */
export const NAMESPACE = 'composer-aura' as const

const zh = {
  'aura.idle': '空闲',
  'aura.running': '正在运行',
  'aura.waiting': '等待你的操作',
  'aura.done': '本轮完成',
  'aura.failed': '本轮失败',
  'aura.enhancing': '灵光改写中',
  'enhance.action': '灵光改写',
  'enhance.hint': '用当前模型把草稿改写成更清晰的提示词',
  'enhance.title': '灵光',
  'enhance.failed': '改写未完成',
  'enhance.applied': '已写回',
  'enhance.review': '待确认',
  'enhance.chars': '字',
  'enhance.missing': '改写可能漏掉这些原文内容',
  'enhance.apply': '采用',
  'enhance.undo': '撤销',
  'enhance.undone': '已撤销',
  'enhance.close': '关闭',
} as const

const en: Record<keyof typeof zh, string> = {
  'aura.idle': 'Idle',
  'aura.running': 'Running',
  'aura.waiting': 'Waiting for you',
  'aura.done': 'Finished',
  'aura.failed': 'Failed',
  'aura.enhancing': 'Rewriting',
  'enhance.action': 'Enhance draft',
  'enhance.hint': 'Rewrite the draft into a clearer prompt with the current model',
  'enhance.title': 'Spark',
  'enhance.failed': 'Rewrite failed',
  'enhance.applied': 'Written back',
  'enhance.review': 'Needs review',
  'enhance.chars': 'chars',
  'enhance.missing': 'The rewrite may have dropped',
  'enhance.apply': 'Use it',
  'enhance.undo': 'Undo',
  'enhance.undone': 'Undone',
  'enhance.close': 'Close',
}

export type AuraKey = keyof typeof zh

declare module '@deepseek-ai/dsh-client-ui-slots/client' {
  interface LocaleNamespaceMap {
    'composer-aura': AuraKey
  }
}

export const dictionaries = { zh, en }

