# 输入框状态光环

> Composer aura — 一个专为 DeepSeek Harness 0.3 写的客户端插件。
> 让输入框自己告诉你：它在忙、在等你、还是刚干完活。

![浅色主题下的蓝色光环](docs/preview-light.png)

![深色主题下的蓝色光环](docs/preview-dark.png)

## 它做什么

| 状态 | 你看到的 |
| --- | --- |
| 运行中 | 一段蓝色弧光沿卡片边缘缓慢巡游（9 秒一圈），外圈柔光 3.6 秒呼吸一次 |
| 等待你 | 转为琥珀色，脉冲加快到 1.8 秒一次（有交互待批准、或需要你补充输入） |
| 本轮完成 | 绿色光弧 900 ms 扫满整圈，再用 500 ms 淡出，不打断你 |
| 出错 | 红色短促闪动，同样 1.4 秒后消失 |
| 上下文压力 | 卡片底边 2 px 细线随占用增长：低于 35% 不显示，35–70% 淡蓝，70–90% 琥珀，90% 以上变红 |

状态优先级：**等待你 > 运行中 > 完成/失败闪动 > 空闲**。
空闲时完全透明，不会在界面上留下任何多余的东西。

## 设计约束

- **零布局改动**：绝对定位的覆盖层，`pointer-events: none`，不占位、不挡点击。
- **只读**：状态来自 Harness 已有的 `sessionStatus` 与 `contextPressure` 投影；不发网络请求、不写本地存储、没有设置项。
- **跟随主题**：只消费 `--dsw-*` 设计令牌（含 `--dsw-alias-state-*`），明暗主题自动适配。
- **无障碍**：`prefers-reduced-motion` 下关闭旋转与呼吸；`forced-colors` 下退化为纯色描边。
- **轻**：单个客户端模块约 12 KB（React 由宿主提供，不打进产物）。

## 安装

需要 DeepSeek Harness `0.3.0-rc.1` 或更新版本。

1. 打开 **插件** 页面 → 从本地目录安装，选择本仓库目录；
2. 或者调用：

```js
plugin_manager({ action: 'install_bundle', target: '<本仓库绝对路径>' })
```

若当前页面是在插件安装前打开的，刷新一次即可；之后的重新构建会通过 HMR 直接热更新到页面。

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

客户端入口会被编译成 Harness 模块加载器的闭包工厂（`lib/client.js`），React 与框架包保持 external。

想直接看某个状态，可以在页面控制台打：

```js
document.documentElement.dataset.auraDemo = 'waiting'  // running | done | failed
delete document.documentElement.dataset.auraDemo
```

## 兼容性

| 项 | 值 |
| --- | --- |
| DSH | `^0.3.0-rc.1` |
| 平台 | Web 客户端（桌面端 / 浏览器） |
| 插槽 | `conversation.input.overlay` |
| 语言 | 简体中文、English |

## English

An ambient status ring around the DeepSeek Harness composer: a slow blue arc
while the agent runs, amber pulses when it waits for you, a green sweep when a
turn completes, a red flicker on failure, plus a 2 px context-pressure line
along the bottom edge. Tokens only, no layout shift, no network, no settings.

## License

MIT
