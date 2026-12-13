/**
 * All geometry is token- or variable-driven: nothing here reads the host's
 * layout directly, so the aura tracks the composer through CSS variables the
 * component writes from a ResizeObserver.
 */
export const AURA_CSS = `
@property --dsh-aura-angle {
  syntax: '<angle>';
  inherits: false;
  initial-value: 0deg;
}

.dsh-aura {
  position: absolute;
  inset: 0 0 auto 0;
  height: var(--dsh-aura-h, 0px);
  box-sizing: border-box;
  border-radius: var(--dsw-radius-panel, 18px);
  pointer-events: none;
  z-index: 2;
  --dsh-aura-color: var(--dsw-alias-state-business-primary, #3b74f0);
  --dsh-aura-pressure-color: var(--dsw-alias-state-business-primary, #3b74f0);
}

.dsh-aura-glow,
.dsh-aura-ring,
.dsh-aura-pressure-clip {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
}

.dsh-aura-glow {
  box-shadow: 0 0 18px -2px var(--dsh-aura-color), 0 0 1px 0 var(--dsh-aura-color);
  opacity: 0;
  transition: opacity 420ms ease;
}

.dsh-aura-ring {
  inset: 0;
  padding: 1.5px;
  background: conic-gradient(
    from var(--dsh-aura-angle),
    transparent 0deg,
    transparent 18deg,
    color-mix(in oklab, var(--dsh-aura-color) 82%, transparent) 52deg,
    var(--dsh-aura-color) 74deg,
    color-mix(in oklab, var(--dsh-aura-color) 55%, transparent) 96deg,
    transparent 128deg,
    transparent 198deg,
    transparent 214deg,
    color-mix(in oklab, var(--dsh-aura-color) 70%, transparent) 246deg,
    var(--dsh-aura-color) 264deg,
    transparent 300deg,
    transparent 360deg
  );
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  mask-composite: exclude;
  opacity: 0;
  transition: opacity 420ms ease;
}

.dsh-aura-pressure-clip {
  overflow: hidden;
}

.dsh-aura-pressure {
  position: absolute;
  left: 0;
  bottom: 0;
  height: 2px;
  width: var(--dsh-aura-pressure, 0%);
  border-radius: 0 2px 2px 0;
  background: var(--dsh-aura-pressure-color);
  opacity: var(--dsh-aura-pressure-opacity, 0);
  transition: width 700ms cubic-bezier(.2, .8, .2, 1), opacity 320ms ease, background-color 320ms ease;
}

.dsh-aura-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}

.dsh-aura[data-phase='running'] {
  --dsh-aura-color: var(--dsw-alias-state-business-primary, #3b74f0);
}

.dsh-aura[data-phase='waiting'] {
  --dsh-aura-color: var(--dsw-alias-state-warn-primary, #d97706);
}

.dsh-aura[data-phase='done'] {
  --dsh-aura-color: var(--dsw-alias-state-success-primary, #16a34a);
}

.dsh-aura[data-phase='failed'] {
  --dsh-aura-color: var(--dsw-alias-state-error-primary, #dc2626);
}

.dsh-aura[data-tone='normal'] {
  --dsh-aura-pressure-color: var(--dsw-alias-state-business-primary, #3b74f0);
}

.dsh-aura[data-tone='warn'] {
  --dsh-aura-pressure-color: var(--dsw-alias-state-warn-primary, #d97706);
}

.dsh-aura[data-tone='error'] {
  --dsh-aura-pressure-color: var(--dsw-alias-state-error-primary, #dc2626);
}

.dsh-aura[data-phase='running'] .dsh-aura-ring {
  opacity: 0.95;
  animation: dsh-aura-turn 9s linear infinite;
}

.dsh-aura[data-phase='running'] .dsh-aura-glow {
  animation: dsh-aura-breathe 3.6s ease-in-out infinite;
}

.dsh-aura[data-phase='waiting'] .dsh-aura-ring {
  opacity: 0.95;
  animation: dsh-aura-turn 14s linear infinite;
}

.dsh-aura[data-phase='waiting'] .dsh-aura-glow {
  animation: dsh-aura-breathe 1.8s ease-in-out infinite;
}

.dsh-aura[data-phase='done'] .dsh-aura-ring {
  animation: dsh-aura-sweep 1400ms cubic-bezier(.22, .8, .24, 1) both;
}

.dsh-aura[data-phase='failed'] .dsh-aura-ring {
  animation: dsh-aura-flicker 1400ms ease-out both;
}

@keyframes dsh-aura-turn {
  to { --dsh-aura-angle: 360deg; }
}

@keyframes dsh-aura-breathe {
  0%, 100% { opacity: 0.22; }
  50% { opacity: 0.55; }
}

@keyframes dsh-aura-sweep {
  0% { --dsh-aura-angle: 0deg; opacity: 0; }
  12% { opacity: 0.95; }
  60% { --dsh-aura-angle: 360deg; opacity: 0.85; }
  100% { --dsh-aura-angle: 360deg; opacity: 0; }
}

@keyframes dsh-aura-flicker {
  0% { opacity: 0; }
  8% { opacity: 0.95; }
  18% { opacity: 0.3; }
  30% { opacity: 0.9; }
  46% { opacity: 0.55; }
  100% { opacity: 0; }
}

/* Enhance: a violet surge while a draft is being rewritten. */
.dsh-aura[data-phase='enhancing'] {
  --dsh-aura-color: #8b5cf6;
}

.dsh-aura[data-phase='enhancing'] .dsh-aura-ring {
  opacity: 0.95;
  animation: dsh-aura-turn 2.6s linear infinite;
}

.dsh-aura[data-phase='enhancing'] .dsh-aura-glow {
  animation: dsh-aura-breathe 1.2s ease-in-out infinite;
}

@keyframes dsh-aura-spark-pulse {
  0%, 100% { transform: scale(1); opacity: .78; }
  50% { transform: scale(1.14); opacity: 1; }
}

@keyframes dsh-aura-panel-in {
  from { opacity: 0; transform: translateY(6px) scale(.995); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

button.dsh-aura-spark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  padding: 0;
  border: 0;
  border-radius: 9px;
  background: transparent;
  color: var(--dsw-alias-brand-primary, #3b74f0) !important;
  cursor: pointer;
  pointer-events: auto;
  transition: background-color 180ms ease, transform 180ms ease;
}

button.dsh-aura-spark:hover:not(:disabled) {
  background: color-mix(in oklab, var(--dsw-alias-brand-primary, #3b74f0) 12%, transparent);
  transform: translateY(-1px);
}

button.dsh-aura-spark:active:not(:disabled) {
  transform: translateY(0) scale(.96);
}

button.dsh-aura-spark:disabled {
  opacity: 0.46;
  cursor: default;
}

button.dsh-aura-spark:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary, #3b74f0);
  outline-offset: 1px;
}

button.dsh-aura-spark svg,
button.dsh-aura-spark svg path {
  fill: var(--dsw-alias-state-business-primary, #2f6bff);
}

button.dsh-aura-spark svg {
  width: 17px;
  height: 17px;
}

button.dsh-aura-spark:hover:not(:disabled) svg {
  fill: currentColor;
}

button.dsh-aura-spark[data-running='true'] {
  opacity: 1;
  cursor: progress;
}

button.dsh-aura-spark[data-running='true'] svg {
  transform-origin: 50% 50%;
  animation: dsh-aura-spark-pulse 1.4s ease-in-out infinite;
}

.dsh-aura-panel {
  position: absolute;
  left: 0;
  right: 0;
  bottom: calc(100% + 10px);
  z-index: 4;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 16px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, .08));
  border-radius: var(--dsw-radius-panel, 18px);
  background: var(--dsw-alias-bg-overlay, #fff);
  box-shadow: var(--dsw-elevation-soft, 0 14px 40px rgba(15, 23, 42, .18));
  color: inherit;
  pointer-events: auto;
  animation: dsh-aura-panel-in 200ms cubic-bezier(.2, .8, .2, 1) both;
}

.dsh-aura-panel-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}

.dsh-aura-panel-title {
  font-size: 13px;
  font-weight: 600;
  letter-spacing: .01em;
}

.dsh-aura-panel-meta {
  font-size: 11.5px;
  opacity: .55;
  font-variant-numeric: tabular-nums;
}

.dsh-aura-panel-body {
  max-height: 168px;
  overflow: auto;
  white-space: pre-wrap;
  font-size: 13px;
  line-height: 1.62;
  opacity: .92;
}

.dsh-aura-panel-note {
  margin: 0;
  font-size: 12px;
  line-height: 1.55;
  color: var(--dsw-alias-state-warn-primary, #d97706);
}

.dsh-aura-panel[data-kind='error'] .dsh-aura-panel-note {
  color: var(--dsw-alias-state-error-primary, #dc2626);
}

.dsh-aura-panel-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

.dsh-aura-btn {
  height: 30px;
  padding: 0 12px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, .1));
  border-radius: 9px;
  background: transparent;
  color: inherit;
  font-size: 12.5px;
  cursor: pointer;
  transition: background-color 160ms ease, border-color 160ms ease;
}

.dsh-aura-btn:hover {
  background: color-mix(in oklab, currentColor 8%, transparent);
}

.dsh-aura-btn-primary {
  border-color: transparent;
  background: var(--dsw-alias-button-primary-fill, #3b74f0);
  color: #fff;
}

.dsh-aura-btn-primary:hover {
  background: var(--dsw-alias-button-primary-hover, #2f63d8);
}

@media (prefers-reduced-motion: reduce) {
  .dsh-aura-ring,
  .dsh-aura-glow {
    animation: none !important;
    transition: none !important;
  }

  .dsh-aura[data-phase='running'] .dsh-aura-ring,
  .dsh-aura[data-phase='waiting'] .dsh-aura-ring {
    opacity: 0.85;
  }

  .dsh-aura[data-phase='running'] .dsh-aura-glow,
  .dsh-aura[data-phase='waiting'] .dsh-aura-glow {
    opacity: 0.35;
  }

  .dsh-aura[data-phase='done'] .dsh-aura-ring,
  .dsh-aura[data-phase='failed'] .dsh-aura-ring {
    opacity: 0.8;
    transition: opacity 420ms ease !important;
  }

  .dsh-aura-pressure {
    transition: none;
  }

  .dsh-aura-spark,
  .dsh-aura-spark[data-running='true'] svg,
  .dsh-aura-panel {
    animation: none !important;
    transition: none !important;
  }

  .dsh-aura[data-phase='enhancing'] .dsh-aura-ring {
    opacity: .9;
  }

  .dsh-aura[data-phase='enhancing'] .dsh-aura-glow {
    opacity: .4;
  }
}

@media (forced-colors: active) {
  .dsh-aura-glow,
  .dsh-aura-ring,
  .dsh-aura-pressure {
    display: none;
  }
}
`

