# 输入框光环 · 灵光

> 一个专为 DeepSeek Harness 0.3 写的 composer 插件。
> 光环让输入框自己告诉你：它在忙、在等你、还是刚干完活；灵光顺手把草稿改写成能直接交给 AI 的提示词。

![浅色主题下的蓝色光环](docs/preview-light.png)

![深色主题下的蓝色光环](docs/preview-dark.png)

## 它做什么

| 状态 | 你看到的 |
| --- | --- |
| 运行中 | 一段蓝色弧光沿卡片边缘缓慢巡游（9 秒一圈），外圈柔光 3.6 秒呼吸一次 |
| 等待你 | 转为琥珀色，脉冲加快到 1.8 秒一次（有交互待批准、或需要你补充输入） |
| 本轮完成 | 绿色光弧 900 ms 扫满整圈，再用 500 ms 淡出，不打断你 |
| 出错 | 红色短促闪动，同样 1.4 秒后消失 |
| 灵光改写中 | 转为紫色，转速加快；写完绿闪一下，衔接「本轮完成」 |
| 上下文压力 | 卡片底边 2 px 细线随占用增长：低于 35% 不显示，35–70% 淡蓝，70–90% 琥珀，90% 以上变红 |

状态优先级：**等待你 > 灵光改写中 > 运行中 > 完成/失败闪动 > 空闲**。
空闲时完全透明，不会在界面上留下任何多余的东西。

## 一键灵光

输入框右下角多了一颗小星光。写好草稿后点它：

1. 用**当前会话正在用的模型**把草稿改写成结构清晰的提示词（纯文本，不带 Markdown，能直接回车发送）；
2. 改写成功就直接写回输入框，并在输入框上方浮出结果面板：耗时、字数、「撤销」「关闭」；
3. 如果检出草稿里的链接、路径、数字在改写后**丢了**，不会自动覆盖——面板转为「待确认」，你点「采用」才写回；
4. 取消、超时或模型失败时草稿一个字都不动，面板只说明原因。

![深色主题下的灵光面板：已写回 · 用时 · 字数 · 撤销 / 关闭](docs/preview-spark-dark.png)

它只在你点按钮时工作：草稿不落盘、不发后台请求；改写走宿主侧 RPC（`composerAura/enhance`），鉴权与配额沿用当前会话的模型配置。

## 设计约束

- **零布局改动**：光环是绝对定位覆盖层，`pointer-events: none`，不占位；按钮与面板只占输入框已有的工具栏/浮层空间。
- **光环只读**：状态来自 Harness 已有的 `sessionStatus` 与 `contextPressure` 投影，不发请求、不写存储。
- **跟随主题**：只消费 `--dsw-*` 设计令牌（含 `--dsw-alias-state-*`），明暗主题自动适配。
- **无障碍**：`prefers-reduced-motion` 下关闭旋转、呼吸与脉冲；`forced-colors` 下退化为纯色描边。
- **轻**：客户端产物约 29 KB（React 由宿主提供，不打进产物）。

## 安装

需要 DeepSeek Harness `0.3.0-rc.1` 或更新版本。

1. 打开 **插件** 页面 → 从本地目录安装，选择本仓库目录；
2. 或者调用：

```js
plugin_manager({ action: 'install_bundle', target: '<本仓库绝对路径>' })
```

**装完或升级后重启一次桌面端**：宿主半侧（RPC 与模型调用）只在启动时加载；客户端改动之后可以靠 HMR 热更新。

## 卸载

插件页移除 `composer-aura`，或：

```js
plugin_manager({ action: 'remove_bundle', target: 'dsh-composer-aura' })
```

## 开发

```bash
npm install
npm run check   # 类型检查 + 单元测试 + 构建
```

结构：`src/index.ts` 是宿主半侧（Typert Remote + `ctx.llm.stream`），`src/client/` 是客户端半侧（光环、星光按钮、结果面板）。客户端入口会编译成 Harness 模块加载器的闭包工厂（`lib/client.js`），React 与框架包保持 external。`lib/` 是随仓库提交的构建产物，所以从仓库目录直接安装即可，不要求先在本机构建。

想直接看某个状态，可以在页面控制台打：

```js
document.documentElement.dataset.auraDemo = 'waiting'  // running | waiting | enhancing | done | failed
delete document.documentElement.dataset.auraDemo
```

## 兼容性

| 项 | 值 |
| --- | --- |
| DSH | `^0.3.0-rc.1` |
| 平台 | Web 客户端（桌面端 / 浏览器） |
| 插槽 | `conversation.input.overlay`、`conversation.input.right` |
| RPC | `composerAura/enhance`（Typert，可取消） |
| 语言 | 简体中文、English |

## English

An ambient status ring around the DeepSeek Harness composer: a slow blue arc
while the agent runs, amber pulses when it waits for you, a green sweep when a
turn completes, a red flicker on failure, and a 2 px context-pressure line along
the bottom edge. A violet surge marks the one-tap rewrite: the spark button asks
the session model to turn the draft into a cleaner prompt, writes it back, and
holds the rewrite for review when a link, path or number went missing. Tokens
only, no layout shift; the rewrite runs through a cancellable host RPC and never
stores your draft.

## License

MIT
