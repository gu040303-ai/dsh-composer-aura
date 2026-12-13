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
}

@media (forced-colors: active) {
  .dsh-aura-glow,
  .dsh-aura-ring,
  .dsh-aura-pressure {
    display: none;
  }
}
`

