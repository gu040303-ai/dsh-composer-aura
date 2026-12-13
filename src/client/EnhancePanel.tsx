import type { AuraKey } from './locale.ts'
import { resetEnhanceView, useEnhanceView } from './store.ts'

/** Result surface for one rewrite, anchored above the composer card. */
export function EnhancePanel(props: { t(key: AuraKey): string }) {
  const view = useEnhanceView()
  if (view.phase !== 'done' && view.phase !== 'error') return null
  const { t } = props

  if (view.phase === 'error') {
    return (
      <div className="dsh-aura-panel" data-kind="error" role="alert">
        <div className="dsh-aura-panel-head">
          <span className="dsh-aura-panel-title">{t('enhance.title')}</span>
          <span className="dsh-aura-panel-meta">{t('enhance.failed')}</span>
        </div>
        <p className="dsh-aura-panel-note">{view.error}</p>
        <div className="dsh-aura-panel-actions">
          <button type="button" className="dsh-aura-btn" onClick={resetEnhanceView}>{t('enhance.close')}</button>
        </div>
      </div>
    )
  }

  const seconds = (view.ms / 1000).toFixed(1)
  const held = !view.applied && view.missing.length > 0
  const undone = !view.applied && view.undo === null && view.missing.length === 0

  return (
    <div className="dsh-aura-panel" data-kind="done" role="status">
      <div className="dsh-aura-panel-head">
        <span className="dsh-aura-panel-title">{t('enhance.title')}</span>
        <span className="dsh-aura-panel-meta">
          {undone ? t('enhance.undone') : held ? t('enhance.review') : t('enhance.applied')} · {seconds}s · {view.chars} {t('enhance.chars')}
        </span>
      </div>
      {held ? <div className="dsh-aura-panel-body">{view.result}</div> : null}
      {held ? (
        <p className="dsh-aura-panel-note">
          {t('enhance.missing')}：{view.missing.join('、')}
        </p>
      ) : null}
      <div className="dsh-aura-panel-actions">
        {held ? (
          <button type="button" className="dsh-aura-btn dsh-aura-btn-primary" onClick={() => view.apply?.()}>{t('enhance.apply')}</button>
        ) : null}
        {view.undo !== null ? (
          <button type="button" className="dsh-aura-btn" onClick={() => view.undo?.()}>{t('enhance.undo')}</button>
        ) : null}
        <button type="button" className="dsh-aura-btn" onClick={resetEnhanceView}>{t('enhance.close')}</button>
      </div>
    </div>
  )
}
