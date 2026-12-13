import assert from 'node:assert/strict'
import test from 'node:test'
import {
  completionPhase,
  contextPercent,
  normalizeDemo,
  PRESSURE_VISIBLE_AT,
  pressureOpacity,
  pressureTone,
  resolvePhase,
} from '../src/client/state.ts'

test('normalizeDemo maps the documented overrides and rejects everything else', () => {
  assert.equal(normalizeDemo('running'), 'running')
  assert.equal(normalizeDemo(' Waiting '), 'waiting')
  assert.equal(normalizeDemo('failed'), 'failed')
  assert.equal(normalizeDemo(''), null)
  assert.equal(normalizeDemo(undefined), null)
  assert.equal(normalizeDemo('nope'), null)
})

test('resolvePhase ranks waiting above running and demo above everything', () => {
  const waiting = { running: true, pendingInteraction: { kind: 'permission' } }
  assert.equal(resolvePhase({ status: waiting }), 'waiting')
  assert.equal(resolvePhase({ status: waiting, demo: 'idle' }), 'idle')
  assert.equal(resolvePhase({ status: { running: true } }), 'running')
  assert.equal(resolvePhase({ status: { running: false }, flash: 'failed' }), 'failed')
  assert.equal(resolvePhase({ status: null }), 'idle')
  assert.equal(resolvePhase({ status: { running: true }, flash: 'done' }), 'running')
})

test('an in-flight rewrite outranks running but yields to a pending prompt', () => {
  assert.equal(resolvePhase({ status: { running: true }, enhancing: true }), 'enhancing')
  assert.equal(resolvePhase({ status: { running: false }, enhancing: true }), 'enhancing')
  assert.equal(resolvePhase({ status: { running: true, pendingInteraction: {} }, enhancing: true }), 'waiting')
  assert.equal(resolvePhase({ status: { running: true }, enhancing: false }), 'running')
})

test('completionPhase reports failure only when the status says so', () => {
  assert.equal(completionPhase({ completionFailed: true }), 'failed')
  assert.equal(completionPhase({ completionFailed: false }), 'done')
  assert.equal(completionPhase(undefined), null)
})

test('contextPercent mirrors the composer meter and guards bad windows', () => {
  assert.equal(contextPercent({ pressureTokens: 50, contextWindow: 200 }), 25)
  assert.equal(contextPercent({ pressureTokens: 50, projectedTokens: 120, contextWindow: 200 }), 60)
  assert.equal(contextPercent({ pressureTokens: 400, contextWindow: 200 }), 100)
  assert.equal(contextPercent({ pressureTokens: 10, contextWindow: 0 }), null)
  assert.equal(contextPercent({ pressureTokens: 10, contextWindow: Number.NaN }), null)
  assert.equal(contextPercent({ pressureTokens: 10 }), null)
  assert.equal(contextPercent(undefined), null)
})

test('pressure tone and opacity follow the three documented thresholds', () => {
  assert.equal(pressureTone(34), 'normal')
  assert.equal(pressureTone(70), 'warn')
  assert.equal(pressureTone(90), 'error')
  assert.equal(pressureOpacity(34), 0)
  assert.equal(pressureOpacity(PRESSURE_VISIBLE_AT), 0.4)
  assert.equal(pressureOpacity(70), 0.7)
  assert.equal(pressureOpacity(95), 0.95)
  assert.equal(pressureOpacity(null), 0)
})

