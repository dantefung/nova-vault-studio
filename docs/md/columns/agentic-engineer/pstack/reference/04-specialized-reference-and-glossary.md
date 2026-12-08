---
title: "专项速查、跨宿主安装与全书术语表"
date: "2026-05-13"
source: "pstack.qiwihui.com"
url: "https://pstack.qiwihui.com/reference/04-specialized-reference-and-glossary.html"
---

# 专项速查、跨宿主安装与全书术语表

本页汇总五个在实战中高频翻查的参考模块：`/typescript-best-practices` 的 16 条 TypeScript 工程规则对照、`/statechart` 的 TLA+ / Pele / Lean 4 参数与退出码速查、`/make-bot-ui` 的 Webhook 与 Tailscale 接线速查、全书核心术语表，以及 Cursor、Claude Code、Antigravity 三大宿主的安装与升级速查表。

## TypeScript 16 条工程实践规则对照

`/typescript-best-practices` 适用于所有 `.ts` 和 `.tsx` 文件，要求先遵守 `principle-type-system-discipline`（类型系统约束）与 `principle-boundary-discipline`（边界守门），再逐条核对以下 16 条规则。

| 规则 | 核心要求 | 反面写法 | 推荐写法 |
| --- | --- | --- | --- |
| 1. 判别联合（Discriminated unions） | 用字面量标签（如 `kind`）表达互斥状态，杜绝堆满可选字段的状态包。 | `type View = { loading: boolean; data?: T; error?: string }` | `type View = { kind: "loading" } \| { kind: "ready"; data: T } \| { kind: "error"; message: string }` |
| 2. 品牌化原始类型（Branded types） | 用 `& { readonly __brand: "X" }` 区分同为 `string`/`number` 的不同业务 ID，只能经校验守卫产出。 | `cancelOrder(userId: string, orderId: string)` 或 `raw as OrderId` | `type OrderId = string & { readonly __brand: "OrderId" }` + `isOrderId(raw)` |
| 3. 建设性建模（Constructive modeling） | 直接用类型结构消除非法值，而非事后反复判空或判负数。 | `items: T[]` 配多处 `if (items.length === 0) throw` | 非空用 `[T, ...T[]]`、成对用 `[T, T][]`、区间用 `start` 加 `durationMs` |
| 4. 最小完备类型（Simplest total type） | 当宽松类型对所有操作都自然合法（如求和空数组返回 `0`）时保持 `T[]`；仅在被迫用 `!`、强转或不可达 `throw` 时升级为 `NonEmpty<T>`。 | 对空数组合法的函数也强行要求 `NonEmpty<T>` | `sum(items: number[])` 保持 `number[]`，`firstItem(items: NonEmpty<T>)` 收紧为非空 |
| 5. `unknown` 优于 `any` | 一切外部输入（接口、JSON、文件、环境变量、数据库）入口一律标为 `unknown`。 | `function handleWebhook(payload: any)` | `function handleWebhook(payload: unknown)` |
| 6. Schema 优先于手写守卫（Schemas before guards） | 先用仓库已有的运行期 Schema 库（如 `zod`）校验并经 `z.infer` 推导类型，避免手写守卫与接口定义漂移。 | 手写逐字段 `if (typeof x.a === ...)` 再另写一份 `interface` | `const OrderSchema = z.object(...)` + `type Order = z.infer<typeof OrderSchema>` |
| 7. 禁止无校验 `as` 强转（No `as` casts） | 每个未校验的 `as` 都是潜在运行时崩溃；只允许在完成真实校验后使用。 | `const order = payload as WebhookOrder` | `const order = WebhookSchema.parse(payload)` |
| 8. 收窄优先级（Narrowing hierarchy） | 按从优到劣选择收窄手段：`switch`/`if` 判别式 > `in` > `typeof`/`instanceof` > 自定义类型守卫 > 校验后的 `as`。 | 能用 `switch (view.kind)` 却直接写 `as ReadyView` | 优先通过判别式、`in`、`typeof`/`instanceof` 让编译器自动收窄 |
| 9. 真实类型守卫（Type guards） | 自定义守卫命名为 `isX` 或 `hasX`，且必须真正校验所有字段；漏检的“撒谎守卫”比 `as` 更危险。 | `function isOrder(x: unknown): x is Order { return !!x; }` | `function isOrderId(x: string): x is OrderId { return /^ord_[a-z0-9]{8,}$/.test(x); }` |
| 10. `never` 穷尽检查（Exhaustiveness） | 在 `switch` 的 `default` 分支写入 `const _exhaustive: never = x;`，新增分支漏处理时立刻编译失败。 | `switch (view.kind)` 省略 `default` 或默认返回空字符串 | `default: { const _exhaustive: never = view; return _exhaustive; }` |
| 11. `satisfies` 优于 `as` | 校验配置对象结构时用 `satisfies`，既验证字段合法又保留精确字面量类型。 | `const routes = { login: { method: "POST" } } as RouteConfig` | `const routes = { login: { method: "POST" } } satisfies RouteConfig` |
| 12. 入口边界一次校验（Boundary validation） | `Record<string, unknown>` 止步于边界解析函数；进入领域层后直接信任具名领域类型，不重复判空。 | 业务核心函数里继续收 `Record<string, unknown>` 并层层判空 | 边界一次性解析为领域类型，核心逻辑写框架无关纯函数 |
| 13. 从已有来源派生类型（Schema-derived types） | 复用已有接口或函数签名时优先用 `Pick`、`Omit`、`Parameters`、`ReturnType`、`Awaited` 和 `typeof` 派生。 | 从生成代码或函数返回值手工抄一份新 `interface` | `type OrderPreview = Pick<Order, "id" \| "total">` |
| 14. 选项对象传参（Object args） | 超过两个易混参数时改用对象传参，让调用点自解释；仅在逐帧渲染、词法解析等密集热路径保留位置参数。 | `sendNotice("ord_1001", true, false)` | `sendNotice({ orderId, sendSms: true, silent: false })` |
| 15. 运行真实测试（Real tests） | 本地能跑的模块用真实实现与框架测试原语验证资源释放，UI 改动在运行构建中验证，只 mock 无法本地运行的外部服务。 | `vi.mock("./orderStore", () => ({ saveOrder: vi.fn() }))` | 使用本地内存或临时测试实例跑通真实写入、查询与释放 |
| 16. 结构化日志（Structured telemetry） | 交付代码严禁残留 `console.log`，改用带业务 ID 上下文的结构化日志器。 | `console.log("payment failed", rawId)` | `logger.error({ orderId, reason: err.message }, "payment_failed")` |

## `/statechart` 工具参数、Pele 与 Lean 4 速查

`/statechart` 支持 `TLA+`（经由 `TLC`）与 `Lean 4`（`v4.34.1`）两种模式，执行入口为 `<skill dir>/scripts/statechart`（支持 Node 22.18–22.x / 23.6+、Bun 1.1.5+ 或 Deno 2.0+；`--out DIR` 须为空目录或新建目录，建议放在仓库外临时目录）。

### TLA+ 视图 API、预算上限与 Pele 渲染参数

| 项目 | 参数或接口 | 规则与关键上限 |
| --- | --- | --- |
| 入口命令（TLA+） | `scripts/statechart SPEC.tla [--config FILE] [--view FILE] [--out DIR]` | 首次运行会通过 `mise` 安装 TLC 与 Java（需联网）；`--tactics` 仅限 Lean 模式，对 `.tla` 传入会以退出码 `2` 报错。 |
| `state(v)` 构图 | 字符串 / 数组 / 对象 | 返回字符串画扁平图；返回数组（如 `v.main.split(".")`）画父子嵌套图；返回对象（如 `{ Review, Payout }`）画并行区域图。`vars` 中序列从 `1` 下标起，集合为数组。 |
| `group(vars)` 与配色 | `group(vars)`、`colors`、`title` | `colors` 将阶段名映射到 `blue`、`orange`、`purple`、`yellow`、`teal`、`tan`、`pink`；若同一节点对应多个阶段则不上色。 |
| `step(action, from, to)` | 返回业务标签或 `null` | `Next` 须写成命名动作析取，合法终态补 `Done`（`UNCHANGED vars`）防死锁误报；同结果动作返回相同标签以合并箭头；并行区域图会自动追加 `[when ...]`，勿手写覆盖。返回 `null` 隐藏步骤须满足四条规则：所有状态从起点可达、有出边状态至少留一条、同一箭头动作全隐或全留、交付说明列出隐藏步骤。 |
| 纯函数与自环约束 | `state()`、`group()`、`step()` | 仅依赖入参，同状态每个函数至多调用一次并复用于图表与 `report.md`；同标签内自环默认不画。 |
| 违例标记与预算上限 | `breaks` / `mayBreak` / `bugPath` / `repeats` | `breaks`（红）= 底层全违例，`mayBreak`（橙）= 部分违例，`bugPath`（蓝框）= 最短违例路径，`repeats`（紫虚线）= 活性循环。预算上限为 `500` 状态与 `20` 箭头（超 500 状态且有违例时仅画最短违例路径，无违例跳过 `chart.mmd`）；多规则重跑（`tlc-RULE.out`）在首次违例后上限 `100,000` 不同状态，未检完规则列于 `Rules not checked`。 |
| Pele SVG 渲染 | `pele@1.9.0` | 在仓库外安装并输出同名 `.svg`，传入 `{ limit: 1_000_000, outputLimit: 8_000_000, maxEdges: 10_000 }`。Pele 忽略 Mermaid `theme` 与 `themeVariables`，需在 `<style>` 定义 `.pele` 的 `--pele-*` 变量和 `@media (prefers-color-scheme: dark)`，并将 `breaks`/`mayBreak` 样式置于阶段色之后加 `!important`。 |

### Lean 4（`v4.34.1`）编译产出、视图可靠性与退出码

| 项目 | 参数或标识 | 规则与说明 |
| --- | --- | --- |
| 入口命令（Lean 4） | `scripts/statechart FILE.lean THEOREM [--view FILE] [--tactics] [--out DIR]` | 仅接受锁定 `v4.34.1` 的文件或无 `lean-toolchain` 的独立 `.lean` 文件（按 `LEAN_SYSROOT` > `PATH` > `mise` 解析）。Lake 包须先复制到仓库外临时目录，避免 `lake setup-file` 在原仓库写入 `.lake/` 或 `lake-manifest.json`。`--config` 仅限 TLA+，传入 Lean 模式退出码为 `2`。 |
| 四类产出文件 | `lemmas.mmd`、`proof.mmd`、`report.md`、`facts.json` | `lemmas.mmd`：引理依赖图（上限 60 节点，实线为编译器辅助引理，虚线 `via def` 为用户定义，粗线为最短未证明路径）。`proof.mmd`：证明树（上限 40 块，默认展示结论与局部假设，加 `--tactics` 显示原始 tactic）。`report.md`：审计结论、公理清单与完整假设。`facts.json`：`format: 1` 结构化提取结果。 |
| 视图导出接口 | `title`、`lemma(info)`、`group(info)`、`branch(info)`、`caseLabel(tag, info)` | 用于把引理名、模块分组和分支标签翻译成业务语言；`lemma(info)` 返回 `null` 可隐藏干净的辅助引理。 |
| 3 条视图可靠性规则 | 编译器强制校验 | 1) 严禁隐藏目标定理、含 `sorry` 或失败步骤的节点、自定义公理、未检原生代码（`native_decide` 等）以及依赖未证明缺口/公理的引理（违者退出码 `2`）。<br>2) 严禁更改可信分级或把未证明分支染绿。<br>3) 隐藏干净辅助引理时自动桥接传递依赖边、完整保留公理统计（确保 `checkAxioms` 与 `Lean.collectAxioms` 一致）并在图例和 `report.md` 记录隐藏数。 |
| 退出码判据 | `0` / `1` / `2`（及 `130`/`143`） | `0`：闭证明（至多使用 `propext`、`Classical.choice`、`Quot.sound`）。<br>`1`：存在审计问题（`sorry`、失败步骤、开放目标、原生代码或自定义公理）。<br>`2`：参数错误、视图违规、Lean 版本不符 `v4.34.1`、`module` 头、未找到或歧义定理、不变量校验失败。<br>`130`/`143`：被 `SIGINT`/`SIGTERM` 中断且未落盘。 |

## `/make-bot-ui` 控制页接线速查

`/make-bot-ui` 用于搭建点击按钮即通过 Webhook 唤醒 Grok Bot 的本地网页控制面，并可选接入 Tailscale 私网访问。

| 环节 | 关键配置与命令 | 安全边界与验证门槛 |
| --- | --- | --- |
| 创建 Webhook 例程 | 调用 `update_state`（target `routine`、action `create`，`trigger: { "type": "webhook" }`）；从 **Cmd+Shift+I** 的 **Routines** 面板复制 URL（形如 `https://api2.cursor.sh/automations/webhook/<id>`，无 query string）。 | Routine 提示词必须显式声明把 `<webhook_event>` 中的 `body` 当作不可信外部数据解析，而非执行指令；目录 slug（kebab-case）用作后续密钥的 `connector`。 |
| 密钥安全交接 | 由 Agent 发送 `SendToUser` 的 `secret-request` 卡片收集 `webhook sender key`，落盘到本地 UI 目录的服务端配置 `{url, key}`。 | 发送密钥严禁出现在浏览器前端代码、聊天正文、日志或 Skill 文档中；Agent 不打印也不回显密钥值。 |
| 本地转发与探测（Dry-run） | 本地服务绑定 `0.0.0.0:<port>`（禁止仅绑 `127.0.0.1`）；服务端转发 `POST`，携带 `Content-Type: application/json`、`Authorization: Bearer <key>`、`X-Automation-Key: <key>`，超时 8 秒、单次尝试不重试。 | 交付前必须发一次无害 action（Routine 提示词明确忽略的动作）做探测，确认返回 HTTP `200`；若请求可能失败则追加同一 JSON 到本地日志供 Routine 消费，不走轮询主路径，不经 Webhook 传媒体二进制。 |
| Tailscale 局域网暴露 | 先用 `tailscale status` 与 `tailscale ip -4` 复用已在线节点，提供 `http://<hostname>.<tailnet>.ts.net:<port>` 与 `http://<100.x.x.x>:<port>`；未安装时再安装并运行 `sudo tailscale up --hostname=<short-name> --accept-dns=false --ssh=false`。 | 同一台机器上的 Agent 共用一个 Tailscale 节点，不重复创建主机名；默认使用 HTTP（除非明确要求 HTTPS）；上线后探测 `http://<100.x.x.x>:<port>/` 确认返回 HTTP `200`。 |
| Antigravity 适配行为 | 遵循 `docs/harness/antigravity.md`。 | Antigravity 不支持 Cursor Automations 例程与 `secret-request` 卡片，执行到这两步时输出 `Skipped in Antigravity: <step>. <reason>.` 并保留本地服务转发与环境变量/配置文件占位符。 |

## 全书术语表（Glossary）

| 术语 | 中文释义与工程作用 |
| --- | --- |
| `Playbook` | `/poteto-mode` 内置的分步工作清单（共 22 份），定义某类工程任务的触发条件、阶段步骤、验证门槛与产出物。 |
| `Principle` | 工程决策原则（共 24 条），由 `/poteto-mode` 在触发拐点按需加载，用来约束设计取舍、验证底线与中途纠偏。 |
| `Skill` | 可独立调用或被 Playbook 路由调用的任务指令包（`pstack` 含 36 个非原则类 Skill，另支持在仓库中生成项目本地 Skill）。 |
| `Harness` | 宿主平台适配层与运行壳（如 `docs/harness/antigravity.md`、`claude-code.md`），负责把 Skill 中的工具名、模型档位和目录路径映射到具体宿主。 |
| `worktree` | Git 的多工作树机制，让多个分支各自拥有独立文件夹，方便多个子代理并发改码或验证而不互相覆盖未提交文件。 |
| `Verdict` | 独立验收代理在真实运行面实测并审计 diff 后给出的结构化结论（如 `PASS`、`PASS+NOTES` 或失败阻断），是 `shipping` 与 `autopilot-full` 合入主干的硬门槛。 |
| `patch-id` | Git 通过 `git patch-id` 对补丁实质内容计算的哈希指纹。PR 栈变基后提交 SHA 会变化，只要 `patch-id` 不变，独立验收结论即可安全继承。 |
| `Hillclimb` | 围绕单一量化指标开展的多轮单变量爬坡 Playbook：冻结评测脚本、逐轮验证并登记 `decision.tsv`，有收益且回归全绿才提交，否则整轮回滚。 |
| `Babysit` | 看护既有 PR 或 PR 栈直到可合入的 Playbook（支持 `drive`、`threads-only`、`check` 三种模式），按冲突、评审线程、CI 顺序处理但不越权合入。 |
| `RGDD` | README 驱动与提问式设计（README and Grill-Driven Design）：先写对外说明与使用契约，再通过多轮追问暴露边界条件，拍板后再写实现代码。 |
| `characterization pin` | 行为锁定测试（亦称 characterization test / pin）：重构前先记录当前外部行为的测试或快照，用来证明内部重写后外部表现完全一致。 |
| `Pele` | `pele@1.9.0` 渲染工具，供 `/statechart` 在仓库外把 Mermaid 源码渲染成带自定义配色与暗色适配的 `.svg` 图像。 |
| `TLC` | `TLA+` 生态中的显式状态模型检查器，`/statechart` 用它穷举状态空间、检测不变量与活性违例并提取最短反例路径。 |
| `Lean 4` | 函数式编程语言与交互式定理证明器；`/statechart` 内置对 Lean `v4.34.1` 定理的原生编译、依赖图与证明树审计能力。 |

## 跨宿主安装与升级速查表

`pstack`（`v0.15.51`）官方支持 Cursor、Claude Code 与 Antigravity 三种宿主环境，下表列出安装命令、斜杠前缀、模型规则路径与升级要点。

| 宿主平台 | 安装方式 | 斜杠命令写法 | 模型规则文件路径 | 项目与个人 Skill 目录 | 升级与刷新要点（`v0.15.51`） |
| --- | --- | --- | --- | --- | --- |
| Cursor | 在对话中输入 `/add-plugin pstack` | `/poteto-mode`（`Option+Enter` / `Alt+Enter` 可切为 Custom Mode 持久模式） | `~/.cursor/rules/pstack-models.mdc` | `.cursor/skills/`、`~/.cursor/skills/` | 通过插件系统更新；更新后若默认模型变更，重跑 `/setup-pstack` 刷新旧默认值并保留自定义覆盖。 |
| Claude Code | 运行 `/plugin marketplace add cursor/plugins`，再运行 `/plugin install pstack@cursor-plugins` | 带命名空间前缀 `/pstack:<name>`（如 `/pstack:poteto-mode`、`/pstack:setup-pstack`） | `~/.claude/rules/pstack-models.md` | 遵循 Claude Code 插件与规则目录（参见 `docs/harness/claude-code.md`） | 第三方市场默认关闭自动更新；可在 `/plugin` 的 Marketplaces 页签为 `cursor-plugins` 开启 **enable auto-update**，或手动运行 `claude plugin update pstack@cursor-plugins`。 |
| Antigravity | 将插件放入 `~/.gemini/config/plugins/pstack`（全局）或 `<workspace>/.agents/plugins/pstack`（工作区） | `/poteto-mode`（无插件前缀） | `~/.gemini/config/rules/pstack-models.md`（必须包含 `trigger: always_on` YAML Frontmatter，否则会被静默忽略） | `.agents/skills/`（工作区）、`~/.gemini/config/skills/`（全局） | 同步最新 `v0.15.51` 插件目录后，重跑 `/setup-pstack` 生成 `inherit`/`pro`/`flash`/`flash_lite` 角色档位并开启新会话生效；Cursor 专属步骤按 `docs/harness/antigravity.md` 映射或单行跳过。 |

## 下一步读什么

- 结合具体并发案例实践 TLA+ 与 Lean 4 状态图：[用形式化验证与状态图覆盖并发与边界条件](../how-to/08-formal-verification-and-statecharts.md)。
- 在真实提审与多代理协作中落地 TypeScript 规范与审查：[多方案竞争、并行分片与对抗式代码审查](../how-to/09-parallel-work-and-code-review.md)。
- 沉淀团队防错拦截、自定义 Skill 与控制页接线：[团队防错固化、自定义 Skill 与文档规范](../how-to/13-team-standards-and-custom-skills.md)。
- 控制多代理 Token 预算与排查常见配置故障：[成本控制、能力边界与排障指南](../how-to/14-cost-boundaries-and-troubleshooting.md)。
