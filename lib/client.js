window.__ModuleLoader__.load({id:"dsh-composer-aura",factory:(require)=>{var module={exports:{}};var exports=module.exports;
"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.tsx
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  default: () => index_default,
  inject: () => inject,
  name: () => name
});
module.exports = __toCommonJS(index_exports);

// src/client/Aura.tsx
var import_react2 = require("react");

// src/client/locale.ts
var NAMESPACE = "composer-aura";
var zh = {
  "aura.idle": "\u7A7A\u95F2",
  "aura.running": "\u6B63\u5728\u8FD0\u884C",
  "aura.waiting": "\u7B49\u5F85\u4F60\u7684\u64CD\u4F5C",
  "aura.done": "\u672C\u8F6E\u5B8C\u6210",
  "aura.failed": "\u672C\u8F6E\u5931\u8D25",
  "aura.enhancing": "\u7075\u5149\u6539\u5199\u4E2D",
  "enhance.action": "\u7075\u5149\u6539\u5199",
  "enhance.hint": "\u7528\u5F53\u524D\u6A21\u578B\u628A\u8349\u7A3F\u6539\u5199\u6210\u66F4\u6E05\u6670\u7684\u63D0\u793A\u8BCD",
  "enhance.title": "\u7075\u5149",
  "enhance.failed": "\u6539\u5199\u672A\u5B8C\u6210",
  "enhance.applied": "\u5DF2\u5199\u56DE",
  "enhance.review": "\u5F85\u786E\u8BA4",
  "enhance.chars": "\u5B57",
  "enhance.missing": "\u6539\u5199\u53EF\u80FD\u6F0F\u6389\u8FD9\u4E9B\u539F\u6587\u5185\u5BB9",
  "enhance.apply": "\u91C7\u7528",
  "enhance.undo": "\u64A4\u9500",
  "enhance.undone": "\u5DF2\u64A4\u9500",
  "enhance.close": "\u5173\u95ED"
};
var en = {
  "aura.idle": "Idle",
  "aura.running": "Running",
  "aura.waiting": "Waiting for you",
  "aura.done": "Finished",
  "aura.failed": "Failed",
  "aura.enhancing": "Rewriting",
  "enhance.action": "Enhance draft",
  "enhance.hint": "Rewrite the draft into a clearer prompt with the current model",
  "enhance.title": "Spark",
  "enhance.failed": "Rewrite failed",
  "enhance.applied": "Written back",
  "enhance.review": "Needs review",
  "enhance.chars": "chars",
  "enhance.missing": "The rewrite may have dropped",
  "enhance.apply": "Use it",
  "enhance.undo": "Undo",
  "enhance.undone": "Undone",
  "enhance.close": "Close"
};
var dictionaries = { zh, en };

// src/client/store.ts
var import_react = require("react");
var IDLE = {
  phase: "idle",
  original: "",
  result: "",
  applied: false,
  ms: 0,
  chars: 0,
  missing: [],
  error: "",
  undo: null,
  apply: null
};
var view = IDLE;
var listeners = /* @__PURE__ */ new Set();
function getEnhanceView() {
  return view;
}
function setEnhanceView(patch) {
  view = { ...view, ...patch };
  for (const listener of listeners) listener();
}
function resetEnhanceView() {
  setEnhanceView(IDLE);
}
function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
function useEnhanceView() {
  return (0, import_react.useSyncExternalStore)(subscribe, getEnhanceView, getEnhanceView);
}
var FACT_PATTERNS = [
  /https?:\/\/[^\s)）】]+/g,
  /[A-Za-z]:\\[^\s"'<>|]+|(?:[\w.-]+\/)+[\w.-]+\.[A-Za-z0-9]{1,8}/g,
  /(?<![\w.-])\d+(?:\.\d+)?%?(?![\w.-])/g
];
function factsOf(text2) {
  const found = /* @__PURE__ */ new Set();
  for (const pattern of FACT_PATTERNS) {
    for (const match of text2.matchAll(pattern)) {
      const value = match[0].trim();
      if (value.length > 1) found.add(value);
    }
  }
  return [...found];
}
function missingFacts(original, next) {
  return factsOf(original).filter((fact) => !next.includes(fact)).slice(0, 6);
}

// src/client/EnhancePanel.tsx
var import_jsx_runtime = require("react/jsx-runtime");
function EnhancePanel(props) {
  const view2 = useEnhanceView();
  if (view2.phase !== "done" && view2.phase !== "error") return null;
  const { t } = props;
  if (view2.phase === "error") {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-aura-panel", "data-kind": "error", role: "alert", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-aura-panel-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dsh-aura-panel-title", children: t("enhance.title") }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dsh-aura-panel-meta", children: t("enhance.failed") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "dsh-aura-panel-note", children: view2.error }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-aura-panel-actions", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "dsh-aura-btn", onClick: resetEnhanceView, children: t("enhance.close") }) })
    ] });
  }
  const seconds = (view2.ms / 1e3).toFixed(1);
  const held = !view2.applied && view2.missing.length > 0;
  const undone = !view2.applied && view2.undo === null && view2.missing.length === 0;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-aura-panel", "data-kind": "done", role: "status", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-aura-panel-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dsh-aura-panel-title", children: t("enhance.title") }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "dsh-aura-panel-meta", children: [
        undone ? t("enhance.undone") : held ? t("enhance.review") : t("enhance.applied"),
        " \xB7 ",
        seconds,
        "s \xB7 ",
        view2.chars,
        " ",
        t("enhance.chars")
      ] })
    ] }),
    held ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-aura-panel-body", children: view2.result }) : null,
    held ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "dsh-aura-panel-note", children: [
      t("enhance.missing"),
      "\uFF1A",
      view2.missing.join("\u3001")
    ] }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-aura-panel-actions", children: [
      held ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "dsh-aura-btn dsh-aura-btn-primary", onClick: () => view2.apply?.(), children: t("enhance.apply") }) : null,
      view2.undo !== null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "dsh-aura-btn", onClick: () => view2.undo?.(), children: t("enhance.undo") }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "dsh-aura-btn", onClick: resetEnhanceView, children: t("enhance.close") })
    ] })
  ] });
}

// src/client/state.ts
var PRESSURE_VISIBLE_AT = 35;
var PRESSURE_WARN_AT = 70;
var PRESSURE_ERROR_AT = 90;
var FLASH_SOLID_MS = 900;
var FLASH_FADE_MS = 500;
var FLASH_TOTAL_MS = FLASH_SOLID_MS + FLASH_FADE_MS;
var DEMO_VALUES = {
  idle: "idle",
  running: "running",
  waiting: "waiting",
  done: "done",
  failed: "failed",
  enhancing: "enhancing"
};
function normalizeDemo(raw) {
  if (typeof raw !== "string") return null;
  return DEMO_VALUES[raw.trim().toLowerCase()] ?? null;
}
function completionPhase(status) {
  if (!status) return null;
  return status.completionFailed === true ? "failed" : "done";
}
function resolvePhase({ status, demo, flash, enhancing }) {
  if (demo) return demo;
  if (status && status.pendingInteraction != null) return "waiting";
  if (enhancing === true) return "enhancing";
  if (status && status.running === true) return "running";
  if (flash) return flash;
  return "idle";
}
function contextPercent(pressure) {
  if (!pressure) return null;
  const window2 = pressure.contextWindow;
  if (typeof window2 !== "number" || !Number.isFinite(window2) || window2 <= 0) return null;
  const used = pressure.projectedTokens ?? pressure.pressureTokens;
  if (typeof used !== "number" || !Number.isFinite(used)) return null;
  return Math.min(100, Math.max(0, Math.round(used / window2 * 100)));
}
function pressureTone(percent) {
  if (percent !== null && percent >= PRESSURE_ERROR_AT) return "error";
  if (percent !== null && percent >= PRESSURE_WARN_AT) return "warn";
  return "normal";
}
function pressureOpacity(percent) {
  if (percent === null || percent < PRESSURE_VISIBLE_AT) return 0;
  if (percent >= PRESSURE_ERROR_AT) return 0.95;
  if (percent >= PRESSURE_WARN_AT) return 0.7;
  return 0.4;
}

// src/client/Aura.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
var LABEL_KEY = {
  idle: "aura.idle",
  running: "aura.running",
  waiting: "aura.waiting",
  done: "aura.done",
  failed: "aura.failed",
  enhancing: "aura.enhancing"
};
function Aura(props) {
  if (typeof props.useSessionStatus !== "function") return null;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(AuraLayer, { ...props });
}
function AuraLayer(props) {
  const { sessionId, t } = props;
  const status = props.useSessionStatus((snapshot) => snapshot.get(sessionId));
  const pressure = props.useProjection("contextPressure");
  const demo = useDemoPhase();
  const flash = useCompletionFlash(status?.running === true, status);
  const enhancing = useEnhanceView().phase === "running";
  const phase = resolvePhase({ status, demo, flash, enhancing });
  const percent = contextPercent(pressure);
  const tone = pressureTone(percent);
  const { ref: auraRef, height } = useComposerGeometry();
  const label = t(LABEL_KEY[phase]);
  const style = {
    "--dsh-aura-h": `${height}px`,
    "--dsh-aura-pressure": `${percent ?? 0}%`,
    "--dsh-aura-pressure-opacity": String(pressureOpacity(percent))
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
    "div",
    {
      ref: auraRef,
      className: "dsh-aura",
      "data-phase": phase,
      "data-tone": tone,
      style,
      role: "status",
      "aria-live": "polite",
      "aria-atomic": "true",
      "aria-label": label,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dsh-aura-glow" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dsh-aura-ring" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dsh-aura-pressure-clip", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dsh-aura-pressure" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(EnhancePanel, { t }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dsh-aura-sr", children: label })
      ]
    }
  );
}
function useDemoPhase() {
  const read = () => normalizeDemo(document.documentElement.dataset.auraDemo);
  const [demo, setDemo] = (0, import_react2.useState)(read);
  (0, import_react2.useEffect)(() => {
    const observer = new MutationObserver(() => setDemo(read()));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-aura-demo"] });
    return () => observer.disconnect();
  }, []);
  return demo;
}
function useCompletionFlash(running, status) {
  const [flash, setFlash] = (0, import_react2.useState)(null);
  const wasRunning = (0, import_react2.useRef)(false);
  (0, import_react2.useEffect)(() => {
    if (wasRunning.current && !running) setFlash(completionPhase(status));
    wasRunning.current = running;
  }, [running, status?.completionFailed]);
  (0, import_react2.useEffect)(() => {
    if (!flash) return;
    const timer = window.setTimeout(() => setFlash(null), FLASH_TOTAL_MS);
    return () => window.clearTimeout(timer);
  }, [flash]);
  return flash;
}
function useComposerGeometry() {
  const ref = (0, import_react2.useRef)(null);
  const [height, setHeight] = (0, import_react2.useState)(0);
  (0, import_react2.useLayoutEffect)(() => {
    const self = ref.current;
    if (!self) return;
    const anchor = self.closest("[data-composer-overlay]") ?? self;
    const card = anchor.parentElement;
    if (!card) return;
    const measure = () => {
      const next = Math.round(card.getBoundingClientRect().height);
      setHeight((current) => current === next ? current : next);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(card);
    return () => observer.disconnect();
  }, []);
  return { ref, height };
}

// src/client/EnhanceButton.tsx
var import_react3 = require("react");

// src/client/enhanceClient.ts
var deps = null;
function configureEnhancer(next) {
  deps = next;
}
async function requestRewrite(sessionId, text2, signal) {
  if (!deps) throw new Error("\u7075\u5149\u8FD8\u6CA1\u6709\u51C6\u5907\u597D\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5\u3002");
  let selection;
  try {
    selection = (await deps.directoryFor(sessionId).load()).current;
  } catch {
    selection = void 0;
  }
  if (!selection?.provider || !selection.model) throw new Error("\u5F53\u524D\u4F1A\u8BDD\u8FD8\u6CA1\u6709\u9009\u5B9A\u6A21\u578B\uFF0C\u65E0\u6CD5\u6539\u5199\u3002");
  let response;
  try {
    response = await deps.call({
      sessionId,
      text: text2,
      provider: selection.provider,
      model: selection.model,
      ...selection.reasoningEffort === void 0 ? {} : { reasoningEffort: selection.reasoningEffort }
    }, signal);
  } catch (error) {
    throw new Error(error instanceof Error && error.message ? error.message : "\u6539\u5199\u8BF7\u6C42\u5931\u8D25\uFF0C\u8349\u7A3F\u6CA1\u6709\u6539\u52A8\u3002");
  }
  if (!response.ok || !response.value) throw new Error(response.error?.message || "\u6539\u5199\u5931\u8D25\uFF0C\u8349\u7A3F\u6CA1\u6709\u6539\u52A8\u3002");
  return response.value;
}

// src/client/EnhanceButton.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
function EnhanceButton(props) {
  const input = props.useInput((value) => value);
  const view2 = useEnhanceView();
  const running = view2.phase === "running";
  const pending = (0, import_react3.useRef)(null);
  const draft = input?.draft ?? "";
  const plain = input?.phase === void 0 || input?.phase === "plain";
  const disabled = running || !plain || !draft.trim() || (input?.occurrences?.length ?? 0) > 0;
  const run = () => {
    if (disabled) return;
    const text2 = draft;
    const revision = input.draftRev;
    const actions = props.inputActions;
    pending.current?.abort();
    const controller = new AbortController();
    pending.current = controller;
    setEnhanceView({
      phase: "running",
      original: text2,
      result: "",
      applied: false,
      missing: [],
      error: "",
      undo: null,
      apply: null
    });
    const write = (next) => {
      if (!actions.insertText(next, { start: 0, end: text2.length, draftRev: revision })) actions.setDraft(next);
    };
    void requestRewrite(props.sessionId, text2, controller.signal).then((result) => {
      if (controller.signal.aborted) return;
      const missing = missingFacts(text2, result.text);
      const keepReviewed = missing.length > 0;
      setEnhanceView({
        phase: "done",
        original: text2,
        result: result.text,
        ms: result.ms,
        chars: result.chars,
        missing,
        applied: !keepReviewed,
        apply: keepReviewed ? () => {
          write(result.text);
          setEnhanceView({ applied: true, apply: null, undo: () => actions.setDraft(text2) });
        } : null,
        undo: keepReviewed ? null : () => {
          actions.setDraft(text2);
          setEnhanceView({ applied: false, undo: null, apply: null });
        }
      });
      if (!keepReviewed) write(result.text);
    }).catch((error) => {
      if (controller.signal.aborted) return;
      setEnhanceView({ phase: "error", error: error instanceof Error ? error.message : String(error) });
    });
  };
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
    "button",
    {
      type: "button",
      className: "dsh-aura-spark",
      "data-running": running ? "true" : void 0,
      onClick: run,
      disabled: disabled && !running,
      "aria-label": props.t("enhance.action"),
      title: props.t("enhance.hint"),
      children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("svg", { viewBox: "0 0 20 20", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("g", { transform: "translate(10 10) scale(1.34) translate(-10 -10)", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M10 2.4c.35 3.4 1.75 5.35 4.9 5.7-3.15.35-4.55 2.3-4.9 5.7-.35-3.4-1.75-5.35-4.9-5.7 3.15-.35 4.55-2.3 4.9-5.7Z" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M15.3 12.2c.18 1.15.62 1.86 1.75 2.3-1.13.44-1.57 1.15-1.75 2.3-.18-1.15-.62-1.86-1.75-2.3 1.13-.44 1.57-1.15 1.75-2.3Z", opacity: ".72" })
      ] }) })
    }
  );
}

// src/client/styles.ts
var AURA_CSS = `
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
`;

// src/remote.ts
var PACKAGE = "dsh-composer-aura";
var MAX_INPUT_CHARS = 24e3;
function record(value, field) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new Error(`${field} must be an object`);
  }
  return value;
}
function text(value, field, max, optional = false) {
  if (value === void 0 && optional) return "";
  if (typeof value !== "string") throw new Error(`${field} must be a string`);
  const trimmed = value.trim();
  if (!trimmed) throw new Error(`${field} must not be empty`);
  if (trimmed.length > max) throw new Error(`${field} is longer than ${max} characters`);
  return trimmed;
}
function parseRequest(value) {
  const raw = record(value, "request");
  const reasoning = raw.reasoningEffort;
  return {
    sessionId: text(raw.sessionId, "sessionId", 256),
    text: text(raw.text, "text", MAX_INPUT_CHARS),
    provider: text(raw.provider, "provider", 128),
    model: text(raw.model, "model", 256),
    ...reasoning === void 0 || reasoning === null || reasoning === "" ? {} : { reasoningEffort: text(reasoning, "reasoningEffort", 64) }
  };
}
function parseResult(value) {
  const raw = record(value, "result");
  if (typeof raw.ms !== "number" || !Number.isFinite(raw.ms) || raw.ms < 0) throw new Error("result.ms is invalid");
  if (typeof raw.chars !== "number" || !Number.isInteger(raw.chars) || raw.chars <= 0) throw new Error("result.chars is invalid");
  return { text: text(raw.text, "result.text", 262144), ms: Math.round(raw.ms), chars: raw.chars };
}
var DESCRIPTORS = Object.freeze([
  {
    id: `${PACKAGE}#composerAura/enhance`,
    service: "composerAura",
    namespace: "composerAura",
    method: "enhance",
    invocation: { kind: "direct" },
    result: {
      mode: "strict",
      typeSymbol: `${PACKAGE}#EnhanceResult`,
      create: () => ({ parse: parseResult })
    },
    parameters: [
      {
        name: "request",
        wire: "request",
        source: "json",
        codec: {
          mode: "strict",
          typeSymbol: `${PACKAGE}#EnhanceRequest`,
          create: () => ({ parse: parseRequest })
        }
      }
    ],
    cancellation: { parameter: "signal" }
  }
]);

// src/client/index.tsx
var name = "composer-aura";
var inject = ["slots", "locale", "remote", "modelDirectories"];
async function apply(ctx) {
  ctx.effect(() => ctx.locale.register(NAMESPACE, dictionaries));
  ctx.effect(() => {
    const style = document.createElement("style");
    style.dataset.dshComposerAura = "";
    style.textContent = AURA_CSS;
    document.head.append(style);
    return () => style.remove();
  });
  await mountRemote(ctx);
  ctx.slots.inject("conversation.input.overlay", () => ctx.slots.register(
    { name: "conversation.input.overlay", id: "composer-aura", order: 0, locale: NAMESPACE },
    Aura
  ));
  ctx.slots.inject("conversation.input.right", () => ctx.slots.register(
    { name: "conversation.input.right", id: "composer-aura-spark", order: 0, locale: NAMESPACE },
    EnhanceButton
  ));
}
async function mountRemote(ctx) {
  let service;
  try {
    service = ctx.get("remote");
  } catch {
    service = void 0;
  }
  if (service?.$mount) {
    try {
      await service.$mount({ package: PACKAGE, descriptors: DESCRIPTORS });
    } catch {
    }
  }
  let api;
  try {
    api = ctx.get("remote.composerAura");
  } catch {
    api = void 0;
  }
  const call = api?.enhance ? (request, signal) => api.enhance(request, signal) : async () => ({ ok: false, error: { message: "\u7075\u5149\u670D\u52A1\u8FD8\u6CA1\u5C31\u7EEA\uFF0C\u8BF7\u91CD\u542F\u684C\u9762\u7AEF\u540E\u518D\u8BD5\u3002" } });
  let directories;
  try {
    directories = ctx.get("modelDirectories");
  } catch {
    directories = void 0;
  }
  configureEnhancer({
    directoryFor(sessionId) {
      if (!directories) throw new Error("\u6A21\u578B\u76EE\u5F55\u4E0D\u53EF\u7528\u3002");
      return directories.directoryFor(sessionId);
    },
    call
  });
}
var index_default = { name, inject, apply };
return module.exports;}});
//# sourceMappingURL=client.js.map
