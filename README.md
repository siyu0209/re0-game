# Re:0 从零人生模拟器 · Re0 Life Simulator

> 如果死亡可以重来，你会选择怎样的人生？

[![HTML5](https://img.shields.io/badge/HTML5-zero--build-orange?logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![Tailwind](https://img.shields.io/badge/Tailwind-CDN-38bdf8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![离线可玩](https://img.shields.io/badge/offline-localStorage-brightgreen)](#存档)
[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

---

## 这是什么

一个基于《Re:从零开始的异世界生活》世界观的**纯前端人生模拟器**：抽天赋、掷属性、逐岁经历事件、在死亡到来时结算结局，并把每一条人生收进图鉴。

没有后端、没有账号、没有广告、没有付费点。所有数据都写死在 JS 里，进度存在你自己的浏览器里，断网也能玩（首次加载 Tailwind CDN 除外）。

> 本作为**基于 Re:0 世界观的二次创作 · 非官方作品**，与原作者及版权方无关联。

---

## 玩法

```
抽天赋   →   掷属性   →   逐阶段经历事件   →   死亡   →   结算结局   →   收入图鉴
（8 选 1~3）  （可重掷）      （每年一次选择）        （判定条件）    （55 种结局）
```

1. **抽天赋**：每局随机展示 **8 张**天赋卡，最多选 **3 张**（至少 1 张）。部分天赋互斥（如出身类不能同时拥有），冲突时会提示冲突项。可无限重抽。
2. **掷属性**：灵力 / 体能 / 心智 / 名望 / 厄运值，每项基础值随机 **5–34**，叠加所选天赋的加成后封顶 **99**。不满意可「重掷」。
3. **经历人生**：按 8 个人生阶段推进，每步给出事件与若干选项（共 **196 个选项**）。不同选择改变属性、触发后续连锁，部分选项存在前置条件。
4. **死亡**：厄运值偏高、属性不足或事件判定失败都会导致死亡；死亡即结束本世，进入结算。
5. **结算结局**：依据属性、天赋、关键事件与死因，在 **55 个结局**中匹配合适的那一个，并给出结局评级与评语。
6. **图鉴**：已解锁结局永久保存在本地，可反复查看未解锁项的条件提示。
7. **存档**：随时保存 / 读取 / 清档，单机多周目互不干扰。

### 五维属性

| 属性 | 图标 | 含义 | 阈值分档（0–19 / 20–49 / 50–79 / 80–999） |
| --- | --- | --- | --- |
| 灵力 | 🔮 | 玛那储量与魔法天赋 | 无法使用魔法 → 基础魔法 → 高阶魔法 → 大魔法使潜质 |
| 体能 | ⚔️ | 肉身强度与生存能力 | 体弱多病 → 普通人水平 → 正规士兵 → 剑圣潜质 |
| 心智 | 🧠 | 精神韧性与判断力 | 易被精神污染 → 普通人水平 → 抵抗低级凝视 → 承受多次轮回 |
| 名望 | 👑 | 社会地位与他人好感 | 被人轻视 → 普通市民 → 有一定声望 → 影响王国决策 |
| 厄运值 | 💀 | 被命运与魔女关注的程度（**逆向属性，越高越危险**） | 平安顺遂 → 偶有小灾 → 危机四伏 → 九死一生 |

把鼠标悬停在属性卡上（手机上点一下）即可查看该属性的解释与当前档位的风险说明。

### 人生阶段

| # | 阶段 | 年龄 | 事件数 |
| --- | --- | --- | --- |
| 1 | 襁褓期 | 0–2 | 6 |
| 2 | 幼童期 | 3–6 | 11 |
| 3 | 孩童期 | 7–11 | 15 |
| 4 | 少年期 | 12–16 | 23 |
| 5 | 青年前期 | 17–22 | 25 |
| 6 | 青年后期 | 23–30 | 23 |
| 7 | 中年期 | 31–45 | 9 |
| 8 | 晚年期 | 46–100 | 7 |

---

## 内容规模

以下数字直接取自源码中的数组长度，不是宣传口径：

| 数据 | 数量 | 细分 |
| --- | --- | --- |
| 天赋 | **70** | 普通 15 / 优良 15 / 稀有 15 / 史诗 12 / 传说 8 / 负面 5 |
| 事件 | **119** | 日常 42 / 剧情 37 / 死亡 20 / 搞笑 20 |
| 事件选项 | **196** | 平均每事件 1.6 个分支 |
| 属性 | **5** | 灵力 / 体能 / 心智 / 名望 / 厄运值 |
| 人生阶段 | **8** | 襁褓期 ~ 晚年期 |
| 结局 | **55** | 普通 13 / 优良 6 / 稀有 15 / 史诗 5 / 悲剧 1 / 传说 9 / 搞笑 6 |

按结局类型分：平民归宿 11、骑士武斗 9、魔法异能 8、正统剧情 7、悲剧 8、搞笑 7、隐藏终极 5。

天赋卡带 6 个等级标签与各自配色，每条天赋都有 `desc`（描述）、`effects`（属性增减）、`tags`（分类）与 `tip`（玩法提示），例如：

```js
{
  id: 'farmer', name: '村落农户', grade: 'common',
  desc: '你出生在一个普通的农户家庭，从小帮家里干农活。',
  effects: { 体能: 5, 名望: 3 },
  tags: ['农业'],
  tip: '普通农户出身。体能+5、名望+3，更容易触发农业相关事件。'
}
```

---

## 目录结构

```
.
├── index.html                  # 页面骨架：加载页、首页、天赋页、属性页、人生页、结算页、图鉴页
├── css/
│   └── style.css               # 自绘卡片 / 属性条 / 抽卡翻转 / 抖动等动画与主题色
└── js/
    ├── tailwind.config.js      # Tailwind CDN 运行时配置（Re:0 主题色板）
    ├── data/                   # ——— 纯数据层，改这里就能加内容 ———
    │   ├── talents.js          # TALENTS（70）+ TALENT_GRADE（6 个等级定义）
    │   ├── attributes.js       # ATTR_DEFS：五维属性、图标、配色、阈值与风险文案
    │   ├── ages.js             # AGE_STAGES：8 个人生阶段
    │   ├── events.js           # EVENTS：119 个事件及其选项 / 效果 / 条件
    │   └── endings.js          # ENDINGS：55 个结局及其判定条件
    ├── core/
    │   ├── explanations.js     # 术语与属性解释文本
    │   ├── state.js            # GameState：当前人生的运行期状态
    │   └── save.js             # SaveManager：localStorage 存档 / 读档 / 清档
    ├── systems/
    │   ├── talent.js           # 抽卡（8 选 1–3）、互斥判定、重抽
    │   ├── attributes.js       # 掷点（5–34）、天赋加成、封顶 99、重掷、渲染
    │   ├── event-engine.js     # 事件池筛选、按阶段推进、条件判定、效果结算
    │   ├── death.js            # 死亡判定与死因记录
    │   ├── ending.js           # 结局匹配与评级
    │   ├── collection.js       # 结局图鉴（解锁记录与进度）
    │   └── game.js             # 主控制器：页面切换、开始 / 结束 / 重开 / 重置
    ├── ui/
    │   └── tooltip.js          # 解释弹窗：PC 悬停 + 手机点击
    └── main.js                 # 入口：DOMContentLoaded 后初始化各系统并隐藏加载页
```

模块按 **data → core → systems → ui → main** 顺序加载，全部挂在全局，无打包、无构建。

---

## 运行方式

纯静态，**双击 `index.html` 即可运行**。

想用本地服务器（推荐，避免个别浏览器的本地存储限制）：

```bash
python -m http.server 8000
# 打开 http://localhost:8000
```

部署到 GitHub Pages / Vercel / Netlify 等静态托管无需任何构建步骤。

> ⚠️ 样式依赖 Tailwind 的 CDN（`https://cdn.tailwindcss.com`）。首次加载需要联网；若需完全离线，可自行把 Tailwind 编译成静态 CSS 并替换 `index.html` 里的 CDN `<script>`。

---

## 存档

| 键 | 内容 |
| --- | --- |
| `re0_game_save` | 当前人生状态、已解锁结局图鉴、游玩次数等（JSON） |

存档只在本地浏览器，不联网、不上传。清除站点数据即等于开新档。

---

## 已知限制

- **样式依赖 Tailwind CDN**，断网时布局会退化（逻辑仍可运行）。
- **属性靠掷点而非自由分配**，每局起点随机性较大，重掷次数不限。
- **事件触发为带权随机 + 条件筛选**，同一阶段不保证遍历所有事件；119 个事件单局通常只能见到其中一部分。
- **结局判定基于属性阈值与关键事件标记的组合匹配**，存在优先级，部分隐藏结局需要特定天赋 + 特定死亡条件同时满足。
- **无音效、无配乐**，纯文本与 CSS 动画表现。
- **无移动端手势优化**，小屏上以点击为主。

---

## 版权与免责

- 本项目为《Re:从零开始的异世界生活》世界观的**爱好者二次创作**，非官方作品，与原作作者、出版社及动画制作方无任何关联。
- 角色名、设定名词等归原权利方所有；本项目仅用于学习与交流，不含任何商业用途。
- 代码以 MIT 协议开源，可自由学习、修改、二次开发。

---

## License

[MIT](LICENSE) © 2026 siyu0209

---

## English

**Re0 Life Simulator** is a zero-build, fully offline life simulator set in the *Re:Zero* universe. Each run: draw **8 talent cards and keep 1–3** (some are mutually exclusive), roll five attributes (灵力 mana / 体能 physique / 心智 mind / 名望 renown / 厄运值 misfortune — the last one is inverted, higher is deadlier), then live through **8 life stages** while choosing among **196 options across 119 events**. Death ends the run and resolves one of **55 endings**, which are collected in a permanent in-browser compendium.

Content volume is exactly what the source arrays contain: 70 talents (15/15/15/12/8/5 by grade), 119 events (42 daily / 37 story / 20 death / 20 comedic), 55 endings across 7 categories.

Open `index.html` directly, or serve it with `python -m http.server 8000`. All state lives in `localStorage` under `re0_game_save`; nothing is uploaded. Styling uses the Tailwind CDN, so a network connection is needed on first paint.

This is an unofficial fan work based on *Re:Zero*; all original IP belongs to its rights holders.
