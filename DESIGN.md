# paper-blog 设计规范 v1.0

> 定位：一个前端程序员的手写稿博客 —— 真实揉皱白纸 + 铅笔黑字 + 稚拙手写字体 + 有间隙的蜡笔笔触 + 大面积留白。
> 观感关键词：**冷、白、安静、随意、有一点稚拙。**
>
> 本文档是全站唯一视觉事实源（single source of truth）。任何页面实现前先读它，实现后用它验收（§12、§13）。

---

## 目录

1. [设计原则](#1-设计原则)
2. [色彩系统](#2-色彩系统)
3. [字体系统](#3-字体系统)
4. [纸张背景规范](#4-纸张背景规范)
5. [蜡笔系统（核心）](#5-蜡笔系统核心)
6. [铅笔线与折痕](#6-铅笔线与折痕)
7. [版式与布局](#7-版式与布局)
8. [页面规格（4 页）](#8-页面规格4-页)
9. [文章页：Markdown 渲染与手写稿风格](#9-文章页markdown-渲染与手写稿风格)
10. [文章页：侧边目录](#10-文章页侧边目录)
11. [技术架构](#11-技术架构)
12. [明确禁止清单](#12-明确禁止清单违反即返工)
13. [验收 Checklist](#13-验收-checklist每页完成后逐项打勾)
14. [落地里程碑](#14-落地里程碑)
15. [资产生产指南](#15-资产生产指南)

---

## 1. 设计原则

| 关键词 | 含义 | 实现含义 |
| --- | --- | --- |
| Monochrome | 黑白灰，不用暖色 | 任何颜色取值都必须落在 §2 的 6 个 token 内 |
| Minimal | 装饰极少，内容优先 | 每屏最多 2～3 处蜡笔装饰；文章内容不加图标 |
| Handwritten | 像小学生写字，不追求整齐 | 标题用稚拙手写字体 + 微旋转；正文必须规整可读 |
| Organic | 线条自然，非标准几何 | 禁止纯 CSS 直线/正圆，一律 SVG 手绘路径 |
| Paper Texture | 真实纸张纹理，非 CSS 渐变 | 背景必须用真实照片资产（§4），禁止代码合成 |

一句话自检：**"这看起来像一张真的纸，还是像一个网页？"** —— 像网页就返工。

---

## 2. 色彩系统

### 2.1 调色板（唯一合法颜色）

```css
:root {
  --paper: #ffffff;      /* 页面背景基准（实际由纹理图承载） */
  --ink: #242424;        /* 主标题、正文重点、代码主色 */
  --pencil: #777777;     /* 日期、辅助文字、铅笔细线 */
  --crease: #d8dadd;      /* 折痕、淡线条、分隔线 */
  --crayon: #a5a8ac;     /* 蜡笔装饰 */
  --soft-gray: #eeeeef;  /* 代码块底色、轻微层次 */
}
```

### 2.2 使用规则

- **全站禁止出现上表以外的任何色相**（尤其：黄、奶油、米色、橘、绿、粉；设计稿里曾出现过的蓝色点缀也一并去掉，由 `--crayon` 代替）。
- 蜡笔类装饰只允许 `--ink` / `--crayon` / `--pencil` 三档灰。
- 半透明层从 token 派生，例如 `rgba(36, 36, 36, 0.75)`（ink 75%）用于代码块压纸；禁止引入新色值。
- 不做 dark mode 的"黑纸"反转，那是另一个主题。

### 2.3 中间调扩展（只用于文字墨色深浅）

文字允许在 ink → pencil 之间取中间值制造"下笔轻重"：`#3a3a3a`（重点段）、`#555`（次级）。除此之外不得新增灰色。

---

## 3. 字体系统

### 3.1 定稿方案（已确认）

| 用途 | 字体 | 风格描述 |
| --- | --- | --- |
| 中文大标题 / 导航 / 手写短句 | **沐瑶软笔手写体**（Muyao-Softbrush） | 软头毛笔写的可爱字，圆润稚拙，最接近"小学生写的大字" |
| 英文大标题 / 英文短句 | **Schoolbell** | 小学生的潦草笔迹，基线歪斜，乱而不做作 |
| 日期、页码、边注、分类 | **Caveat** | 快速记笔记的斜体手写，紧凑适合小字 |
| 中文正文 | 系统字体栈（PingFang SC / 微软雅黑 / Noto Sans SC 兜底） | 正常排版，保证阅读 |
| 英文正文 | 同上（-apple-system 栈） | 同上 |
| 代码 | **JetBrains Mono**（或 IBM Plex Mono） | 等宽清晰，是正文里唯一"冷静"的元素 |

选型理由：

- 沐瑶体 vs 站酷快乐体：快乐体更"儿童美术字海报"，沐瑶体更像**真人用软笔写出来的字**，稚拙但不做作，和"手写稿"定位更贴。快乐体作为备选（§3.3）。
- Schoolbell vs Caveat：Caveat 是连笔，偏"大人速记"；Schoolbell 是一笔一画、基线都歪的小孩字，"乱涂"感和沐瑶体最匹配（比 Patrick Hand 更不整齐，正合"随意稚拙"）。Caveat 保留，但降级到日期/小注。
- 全部免费可商用：沐瑶体（作者"春颜秋色"在站酷声明免费商用）、Patrick Hand / Caveat（Google Fonts, OFL）、JetBrains Mono（OFL）。

### 3.2 堆栈定义

```css
:root {
  --font-hand: "Muyao-Softbrush", "Schoolbell", "Kaiti SC", "STKaiti", "KaiTi", cursive;
  --font-note: "Caveat", "Muyao-Softbrush", cursive;
  --font-body: -apple-system, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei",
               "Noto Sans SC", sans-serif;
  --font-code: "JetBrains Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace;
}
```

注意 `--font-hand` 的兜底链：中文手写加载失败时落到系统楷体，依然保留"手写感"，不会突然变黑体。

### 3.3 备选字体（可替换主案，风格档位）

| 字体 | 风格 | 授权 | 适合 |
| --- | --- | --- | --- |
| 站酷快乐体 ZCOOL KuaiLe | 儿童美术字，更跳脱 | 免费商用 | 想要更"海报感"的标题 |
| 贤二体 | 禅意手写，结构松散重心不稳，笨拙感强 | 免费商用（汉仪 × 龙泉寺） | 想要更"歪"的字 |
| 悠哉字体 Yozai | 日系手写，笔画拙 | OFL 类，免费商用 | 清淡日记风 |
| 霞鹜文楷 LXGW WenKai | 认真楷书，太规整，但可读性最好 | OFL | 正文的"手写兜底"或长注释 |
| 英文：Patrick Hand | 比 Schoolbell 工整的 kid print | OFL | 想收敛一点时替换 |
| 英文：Gochi Hand | 马克笔 kid print，更高瘦 | OFL | 大写标题 |

### 3.4 手写感排版规则（稚拙的关键，比字体本身更重要）

手写字体只打 60 分，剩下 40 分靠这些：

1. **微旋转**：标题、日期、标签允许 `-2deg ~ +2deg` 旋转。规则：
   - 每个标题各自选一个随机角度，不要全部同角度（像排队就假了）。
   - 正文段落 **一律不旋转**。
   - 旋转值从固定档位随机：`-1.8, -1.2, -0.7, -0.3, 0, 0.4, 1.0, 1.5`（deg），用内容 hash 做种子保持稳定（同标题刷新不跳变）。
2. **基线抖动**：导航项、标签组内，各项允许 ±1~2px 的 `translateY` 错位。
3. **字号微差**：同一组内的同类元素（如导航三项）允许 ±1px 字号差。
4. **字距**：手写字体加 `letter-spacing: 0.02em`（小孩写字偏松）；正文正常。
5. **铅笔感**：主标题可加 `text-shadow: 0 0 0.6px rgba(36,36,36,0.35)` 制造铅笔颗粒晕边（只给标题加，正文不加）。
6. **手写字体只用于**：标题、导航、日期、短句、边注、按钮。**正文、代码、表格数据一律不用。**

### 3.5 加载方案（重点：中文字体必须分包）

中文手写字体原始 TTF 约 10MB 级，不能直接上。

- 用 **cn-font-split**（npm 包，中文网字计划）把 TTF 切成几十个 woff2 分包 + `unicode-range` CSS，浏览器只下载页面实际用到的分包。标题场景下通常首屏只拉几百 KB。
- 英文字体直接用 woff2（几十 KB），自托管（Google Fonts CDN 在国内不可靠）。
- 全部 `font-display: swap`；先显示楷体兜底，字体到位后切换。
- 目录：`public/fonts/muyao/`（分包产物）、`public/fonts/patrick-hand.woff2`、`caveat.woff2`、`jetbrains-mono.woff2`。
- 正文用系统栈（§3.2），**不加载 Noto Sans SC 网字**，省掉 2MB+。跨平台字形差异接受（本来就追求不整齐）。

---

## 4. 纸张背景规范

### 4.1 资产要求

- **真实拍摄或高保真生成的揉皱白纸照片**，禁止 CSS 渐变/纯代码合成。
- 宽度 ≥ 2400px（建议 3000px+），WebP，质量 80 左右，目标体积 ≤ 400KB。
- 纹理特征（对照设计稿参照图）：细密、低对比的多边形折痕网，凹处 `#d8d8d8` 一档浅灰，凸处接近纯白；**中性偏冷**，无米黄。
- 全站**一张统一资产**：`public/textures/paper-crumpled-tile.webp`（镜像拼接 tile，§4.2）。

**资产状态（已选定，2026-12-19）**：采用用户提供的一张实拍揉皱白纸照片，已入库为 `public/textures/paper-crumpled-source.jpg`（2121×1414，JPEG，119KB）。评估结论：中性冷白无色偏、折痕中等偏淡且均匀覆盖、无异物、黑色正文对比度 ≥ 15:1，可放心压字。偏差一处：宽 2121px 略低于 2400px 建议——1080p 级屏幕无感；4K 下 `cover` 会放大约 1.8 倍，以 §4.2 的微噪点叠层补偿。正式资产为镜像拼接 tile `paper-crumpled-tile.webp`（2121×2828，98KB，`npm run texture:tile` 从源图生成，见 §4.2）；JPEG 保留为源。图中几条贯穿性长折痕会形成"引导线"，黑字正文不受影响，但排版时避免把关键大标题压在主折痕线上。

### 4.2 铺法（长页面无缝的关键）

```css
/* 纸随文档滚动：铺在布局根元素上，纹理为上下镜像拼接的无缝 tile */
.paper-bg {
  --paper-veil: 0.22;
  background-image:
    linear-gradient(rgb(255 255 255 / var(--paper-veil)), rgb(255 255 255 / var(--paper-veil))),
    url('/textures/paper-crumpled-tile.webp');
  background-size: 100% 100%, 100vmax auto;
  background-repeat: no-repeat, repeat-y;
  background-position: center top;
}
```

- 背景**随页面滚动**（用户定稿 2026-12-19，推翻本节最初的 fixed 方案：fixed 时纸钉在视口上、字在另一平面滑过，视差让文字像悬空浮在纸面上方——"写在纸上"要求纸和字同一个平面一起动）。挂在 Layout 根元素上，天然覆盖整页高度。
- 长页无缝靠**镜像拼接 tile**：源图 2121×1414 → 上下镜像堆叠成 2121×2828（`scripts/make-paper-tile.mjs`，`npm run texture:tile` 生成），`repeat-y` 的循环边界两侧像素互为镜像、严格吻合——不违反"不把小尺寸纹理直接平铺"的禁令（重复周期 ≈ 2 倍原图高，折痕特征弱且对称，肉眼不可辨）。
- 宽度 `100vmax` 拉伸保证任意视口铺满（滚动条宽度造成的对称裁切可忽略）；4K 下放大 ~1.8 倍的柔和度可接受。
- 调淡纱改为**渐变背景层**（原 fixed ::after 方案随 fixed 一起废弃）：`--paper-veil` 0~0.45 可调，0.22 为当前定稿。
- `background-attachment: fixed` 仍然禁止（iOS bug，且会造成同样的"纸字分离"）。

### 4.3 可读性铁律

- **正文阅读区域不叠加不透明白色大面板。** 文字直接压在纸上。
- 唯一例外：代码块（小面积，soft-gray 90% 不透明度，见 §9.4），以及移动端目录抽屉（浮层）。
- 文章配图不加深色蒙层、不加卡片底；用"贴在纸上"的方式处理（§9.5）。

---

## 5. 蜡笔系统（核心）

> 我们要的是**蜡笔擦过纸面留下的斑驳笔触**：边缘锯齿、内部有纸纹透出的白点、起笔收笔渐虚。不是虚线，不是普通 SVG 描边，不是实心填充。

### 5.1 技术原理：SVG 手绘路径 + 双滤镜

```text
手绘路径(歪扭的 path)
  → filter#crayon-wobble   低频湍流置换：让直线变歪、圆变不规则
  → filter#crayon-grain    高频噪声打孔：笔触内部出现透纸白点（间隙）
  → 真实蜡笔质感
```

具体滤镜（全站统一定义一次，挂在 App 根部一个隐藏 SVG 里）：

```svg
<!-- 歪扭：低频噪声把几何"揉歪" -->
<filter id="crayon-wobble" x="-20%" y="-20%" width="140%" height="140%">
  <feTurbulence type="fractalNoise" baseFrequency="0.02 0.03" numOctaves="3" seed="7" result="n"/>
  <feDisplacementMap in="SourceGraphic" in2="n" scale="6"/>
</filter>

<!-- 颗粒：高频噪声生成 alpha 通道，把笔触"咬"出白点间隙 -->
<filter id="crayon-grain" x="-10%" y="-10%" width="120%" height="120%">
  <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" seed="3" result="g"/>
  <feColorMatrix in="g" type="matrix"
     values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.3 1.3 1.3 0 -0.6" result="grain"/>
  <feComposite in="SourceGraphic" in2="grain" operator="in"/>
</filter>
```

参数纪律：

- **歪扭**（wobble）负责"线不直"，**颗粒**（grain）负责"里面有洞"。两个都要，缺一个就露馅。
- `seed` 按组件实例变化（用内容 hash / useId 派生），否则所有下划线歪得一模一样，比直线更假。
- **双层叠涂**：关键笔画画两遍，第二遍 `opacity: 0.4~0.6` + `transform: translate(1px, -1px)` + 不同 seed，模拟蜡笔重涂的深浅。
- 基础路径必须是**手写贝塞尔**（控制点带随机小偏移），例如下划线不是 `M0,10 L100,10`，而是 `M0,11 C 20,8 35,13 60,9 S 90,12 100,10`；圆是起点终点故意错开 5~10% 的开放弧线（像小孩画圈接不上头）。
- `stroke-linecap: round`；`stroke-width` 6~10（粗蜡笔感），细铅笔线另走 §6。

### 5.2 组件清单

```text
components/doodles/
├── CrayonFilters.tsx     # 全局唯一的 <svg> 滤镜定义，App 挂载一次
├── CrayonUnderline.tsx   # 手绘下划线 single/double/zig（重点标题下、导航激活态、链接 hover）
├── CrayonCircle.tsx      # 不闭合的手绘圈（圈住分类词/页码）
├── CrayonHighlight.tsx   # 蜡笔涂抹高亮（灰系稀疏纹理垫在文字后）
├── CrayonStroke.tsx      # 自由笔触（波浪、螺旋、随手一笔、锯齿、连环圈、叉叉）
└── CrayonStrike.tsx      # 蜡笔删除线（划掉一段字，见 §9.3）
```

统一 Props 约定（草案）：

```ts
interface DoodleProps {
  color?: 'ink' | 'crayon' | 'pencil'   // 默认 crayon
  seed?: string                          // 缺省用 useId() 派生
  width?: string                         // 如 "100%"
  flip?: boolean                         // 水平镜像，避免同型装饰完全一样
}
```

### 5.3 使用纪律（违反任何一条 = 返工）

1. 只使用黑、深灰、浅灰蜡笔（§2.2）。
2. 不允许大面积实心填充（CrayonHighlight 只做"擦过一遍"的稀疏纹理，视觉浓度 ≤ 35%）。
3. **不允许整齐虚线代替蜡笔**（列表分隔线也不许用 dashed border，见 §6）。
4. 不是所有标题都装饰：一篇文章的 h2 里，挑重点的 1~2 个加下划线，其余裸奔。
5. **一屏内最多 2~3 处明显蜡笔装饰**。组件按需引入，不是每页必用。
6. 文章内容本身（段落、列表、代码）不配图标。

### 5.4 性能

- `feTurbulence` 有渲染成本：单页滤镜化 SVG 元素控制在个位数（装饰纪律天然保证了这点）。
- 禁止给蜡笔元素加 turbulence 动画（重绘极贵）。入场允许 `opacity` / 轻微 `transform` 过渡。
- `prefers-reduced-motion: reduce` 时关闭所有装饰动画。

---

## 6. 铅笔线与折痕

三个层级的"线"，别混用：

| 层 | 颜色 | 形态 | 用途 |
| --- | --- | --- | --- |
| 折痕 | `--crease` | 背景纹理自带 + 可选 SVG 淡线 | 区域分隔（导航下、页脚上） |
| 铅笔线 | `--pencil` 30~60% | 1~1.5px 手绘微歪 SVG 线 | 列表条目分隔、图片"贴纸"边框、TOC 下线 |
| 蜡笔 | `--crayon` / `--ink` | §5 完整笔触 | 仅装饰重点（下划线、圈、删除线） |

规则：

- 分隔线一律不用 `stroke-dasharray`，歪度来自路径本身；两端可渐细（模拟起笔收笔）。
- 全站禁止 `border: dashed / dotted`、`outline: dashed` 任何形式。

---

## 7. 版式与布局

### 7.1 全站尺寸表

| 属性 | 桌面端 | 移动端 |
| --- | --- | --- |
| 内容最大宽度 | **760px** | 100% |
| 导航高度 | **72px** | **64px** |
| 正文左右间距 | 24px | 20px |
| 页面顶部留白 | **32px**（用户定稿 2026-12-19：原 100px，两轮收紧） | 24px |
| 文章正文宽度 | **720px** | 100% |
| 页面底部留白 | **100px** | 64px |
| TOC 出现条件 | 视口 ≥ 1280px（§10） | 不出现（收进按钮） |

### 7.2 布局骨架（四页共用）

```html
<div class="paper-bg" />            ← fixed 纸
<header class="nav">…</header>     ← 72px，透明，无背景无圆角无阴影
<main class="page">                ← max-width 760px，居中，上下留白 100px
  <article class="prose">…</article>
</main>
<footer>…</footer>
```

- 文章详情页 `<main>` 允许加宽到 ~968px（720 内容 + 200 TOC + 48 gap），内容列仍 720px。
- 导航下方一条 `--crease` 色手绘折痕线（全宽，透明度 0.6）。
- 导航：左 logo（手写体 "my blog"，微旋转 -1deg）；右 HOME / BLOG / ABOUT（Patrick Hand 大写、`--ink`、基线错位 ±1px；激活项下加 CrayonUnderline）。**不做彩色背景、不做圆角容器、不做阴影卡片。** 导航**随页面自然滚走，不吸顶、不隐藏**（用户定稿 2026-12-19：试过吸顶+透明会让正文从导航字下穿过、吸顶+底色破坏"一整张纸"、下滑隐藏又引入额外动效——最终回到最初方案：不 sticky，滚上去就没了，丝滑不突兀；长文返回靠页面末尾的 `$ cd /blog` 与滚轮/滚回顶部）。
- 页脚：居中一行 `--font-note` 小字（如 "made with ♡" 手绘心形），灰色，算一处装饰额度。**钉在视口底部**（用户定稿 2026-12-19）：Layout 用 flex 列 + `min-h-dvh`，内容不足一屏时页脚也贴底，不浮在半中间。
- 站内所有交互反馈只用灰阶加深/蜡笔出现，不引入新颜色。

### 7.3 响应式断点

只维护三档，杜绝复杂适配：

- `<640px` 移动端（§7.1 右列）
- `640~1280px` 平板（按桌面处理，但 TOC 不出现）
- `≥1280px` 桌面（TOC 出现）

---

## 8. 页面规格（4 页）

> 设计稿版式（居中窄列、大标题 + 手绘小注、条目式列表）为基准；设计稿里的蓝/黄点缀一律映射为灰系（§2.2），圆角卡片一律去掉（§12）。

### 8.1 首页 Home

从上到下，全部左对齐：

1. **大标题**：`Hello, I'm …`（Patrick Hand，56~72px，`--ink`，微旋转）。
2. **副标题**：`一个喜欢写代码的人。`（沐瑶体，24px，`--pencil`，旋转角度与英文标题不同）。
3. **Hero 右侧放头像**（用户定稿 2026-12-19，替换原笔记本简笔画）：贴纸式处理（§9.5 同款：白边 + crease 铅笔框 + 微旋转 + 4px 极淡影），占位为手绘小脸 `public/avatar.svg`，换真头像改 Home.tsx 的 `src`。头像贴纸不计蜡笔装饰额度。
4. **GitHub 链接**（用户定稿 2026-12-19）：副标题下方一行——官方 GitHub mark（fill `--pencil`，hover 加深到 `--ink`）+ Schoolbell 手写 `github` + ↗，链接到本人主页。
5. **RECENT NOTES**：Caveat 小标 + CrayonUnderline（第 2 处装饰）。
6. **最近 3 篇**：条目式（同 8.2 条目样式）：日期（Caveat 灰）+ 标题（沐瑶体）+ 摘要（**可选**，无则不渲染）。**无卡片、无边框**。
7. 页脚上方留 100px 大空白。

### 8.2 文章列表 Blog

1. **标题**：`My Notes`（Schoolbell，44~56px），右上角斜放小注 `记录一些想法～`（沐瑶体，`--pencil`，旋转 +1.2deg）。
2. **按年分组归档**（用户定稿 2026-12-19）：年份降序，每年一组——年份标题（Schoolbell 手写大字，`--pencil`，微旋转）+ 下方 24px 宽铅笔短线，**不加蜡笔装饰**（保持安静）；当年文章竖排其下。组内条目日期只显示 `MM.DD`（`PostListItem` 的 `hideYear`），年份不重复。
3. **条目**（组件 `<PostListItem>`）：
   - 第一行：日期（Caveat，14px，`--pencil`）+ 分类（手写小字，全页仅第 1 条的分类被 CrayonCircle 圈住）；
   - 第二行：标题（沐瑶体，20px，`--ink`，hover 时出 CrayonUnderline）；
   - 第三行：摘要一行截断（正文体，14px，`--pencil`）；
   - 右侧：`→`（Caveat，hover 时向右蹭 4px）。
   - 条目之间：**铅笔线**（§6），不是虚线。
4. **分页已取消**（用户定稿 2026-12-19）：归档式列表一次看完，个人博客的文章量用不着翻页。

### 8.3 文章详情 Post

1. 顶部**不放返回按钮**——手写稿开头保持干净（用户定稿 2026-12-19）。
2. **标题**（沐瑶体，32~40px，微旋转，可配 1 条 CrayonUnderline）。
3. **元信息**：`2025.06.18 · TECH · 8 min`（Caveat，14px，`--pencil`）。
4. **正文**：§9。
5. **结尾**：**不做 prev/next 导航**；文章读完自然收尾，末尾放一行**终端风格返回链接**：`$ cd /blog`（JetBrains Mono 14px，命令 `--pencil`、`$` 前缀 `--crayon`，末尾一个块状闪烁光标，reduced-motion 时静止）。（用户定稿 2026-12-19："返回列表"字样太直白，改为 Linux 命令）
6. 装饰预算：标题下划线 1 条 + 正文内 1~2 处，**到顶**。

### 8.4 关于 About（"我的"）

1. **标题**：`Who am I?`（Schoolbell），左上角一组小涂鸦（心形 + 星星，铅笔灰，共 3 个笔画，算 1 处装饰）。
2. **两段自我介绍**：手写稿风格——**About 是个人页、不放技术正文，整页用手写字体**（用户定稿 2026-12-19）：中文沐瑶体、英文 Schoolbell（混排用 `--font-hand-mixed`：英文命中 Schoolbell、中文自动落到沐瑶体）；Caveat 不用于本页。关键的 2~4 个词用 CrayonHighlight（灰）或旋转手写短句强调。此例外只适用于纯个人页，技术文章页正文仍守 §3.4 规则 6。
3. **Skills**：小标 `Skills`（Schoolbell + 细铅笔线）。技能词**不做药丸标签**，改为每个词一根铅笔圈（`--pencil` 40%，Schoolbell 字体，同组算 1 处装饰）：React、TypeScript、CSS、Node.js…
4. **Contact Me →** GitHub / Email（Schoolbell，链接样式见 §9.6）。
5. 右上一只**手绘小猪**（用户定稿 2026-12-19，替换原铅笔小猫）：用户提供的手绘简笔画（源图 `assets/imgs/pig-sketch.png`）经 potrace 矢量化（`scripts/trace-sketch.mjs`：放大 1000px → 灰度 → 二值化 → 追踪），单路径 fill 版组件 `Pig.tsx`，`text-ink` 上色、微旋转 2deg，第 3 处装饰。源图已丢失时可用同脚本重新追踪。

### 8.5 路由映射

HOME → `/`，BLOG → `/blog`，ABOUT → `/about`；文章详情 `/blog/:slug`。

---

## 9. 文章页：Markdown 渲染与手写稿风格

### 9.1 内容源与 Front-matter

文章放 `content/posts/*.md`：

```markdown
---
title: 从零搭建自己的博客系统
date: 2025-06-18
category: TECH
tags: [React, Vite]
summary: 记录我把博客从 Next.js 搬到 Vite 的过程。（可选，用户定稿 2026-12-19：大部分文章不写摘要，列表页摘要行为空即不渲染）
draft: false
---

正文……
```

构建期用 `import.meta.glob` 读取，**无后端**。front-matter 用**自研轻量解析器**（约 30 行，只支持标量/行内数组/布尔）—— 不用 gray-matter（Node 库依赖 Buffer，进浏览器直接白屏）。

### 9.2 渲染管线

- `react-markdown` + `remark-gfm`（表格、任务列表、删除线）。
- 自定义 renderer 映射是本站风格的灵魂：

| Markdown 元素 | 渲染成 | 风格规则 |
| --- | --- | --- |
| h2 / h3 | 手写体标题 | 沐瑶体，微旋转；**只挑重点 h2 加下划线**（约定：`## 重点标题!` 感叹号后缀触发，或 front-matter 声明） |
| p | 正文体 | 16~17px / 行高 1.9，不旋转，`--ink` |
| a | 铅笔线链接 | §9.6 |
| `~~del~~` | **CrayonStrike** | 蜡笔删除线，§9.3 |
| `==highlight==` | **CrayonHighlight** | 自定义 remark 插件（非 GFM），灰蜡笔罩 |
| blockquote | 边注 | 左侧一根蜡笔竖笔触（`--crayon`，占装饰额度），文字 15px `--pencil` |
| ul li | 手写列表符 | 小铅笔短横（SVG 2px）代替 `list-style: disc` |
| 行内 code | `--soft-gray` 底 + JetBrains Mono | 小面积允许 |
| code fence | CodeBlock | §9.4 |
| img | 贴纸式图片 | §9.5 |
| table | 简笔线表 | 表头 `--crease` 手绘底线，单元格无背景 |
| hr | 手绘铅笔长线 | 带波动的 SVG 线，`--crease` |

### 9.3 蜡笔删除线 CrayonStrike（重点定制）

"文章里可以删除线抹去，但不是简单删除线，是蜡笔风格"：

- 触发：Markdown `~~被划掉的话~~`（GFM 原生 del）。
- 视觉：文字上叠 **3~4 道"涂抹了好几笔"的蜡笔笔触**（`--ink`）——各笔大致平行但角度独立（±4deg）、位置在文字中部散开、第一笔最重后续渐淡，叠加处自然加深，像越划越用力的随手涂抹；笔宽 3.5~5px 且走颗粒滤镜，缝隙里文字仍透得出（被"划掉"但还认得出——手写稿的可爱正在于此）。
- 实现：`CrayonStrike` = `span.relative` 包裹文字 + `position: absolute` 的 SVG，3~4 条种子化粗线（`stroke-width` 3.5~5、`stroke-linecap: round`、各笔独立旋转 ±4deg、走 §5.1 双滤镜）。
- 用途纪律：这是**语气工具**（自我涂改、碎碎念），一篇文章 ≤ 3 次，多了就是特效滥用。
- `==高亮==` 同理：CrayonHighlight 稀疏灰纹理垫底，文字保持 `--ink`。

### 9.4 代码块 CodeBlock

- 底色：`rgba(238,238,239,0.9)`（soft-gray 90%，透出 10% 纸纹）。
- 边框：≤ 2px 微圆角；无大阴影，最多底部 1px `--crease` 沉淀线。
- 语法高亮：**灰度主题**（shiki 自定义 token 色板，全部取 §2 灰阶 + 深浅变化：关键字 `--ink`、字符串 `#3a3a3a`、注释 `--crayon`、数字 `--pencil`…）。禁止彩色主题。
- 标题栏：**不做 mac 三色圆点**（彩色违规），可放一个 Caveat 小文件名标注，或什么都不放。
- 字体：JetBrains Mono 13~14px / 1.7 行高。允许整块旋转 0~0.4deg（极轻，不给阅读添乱）。
- 复制按钮：右上角 `copy` Caveat 小字，hover 变 `--ink`，点击后变 `copied ✓`。

### 9.5 文章图片（贴在纸上）

- `max-width: 100%`，不加圆角卡片、不加深色蒙层。
- "贴纸"处理：外包 8~10px 白边（`--paper`）+ 1px `--crease` 铅笔框 + 整图旋转 `-0.6~0.8deg`（按文件名 hash，稳定）。
- 不加胶带贴纸、大投影（最多 4px 极淡灰影）。
- caption：沐瑶体/Caveat 12px，`--pencil`，居中。

### 9.6 链接样式

- 默认：文字 `--ink` + 1px `--pencil` 底线（`text-decoration: underline`）。
- hover：底线替换为 CrayonUnderline（灰，scaleX 快速出现）。
- 访问过/激活不引入新颜色。

### 9.7 手写稿语气（写内容时也遵守）

- 段落之间允许一句"旁白式"短句单独成行，用沐瑶体（如"这一步我卡了半小时。"）。
- 允许 `~~涂改~~`、`==重点==` 表达自我修正。
- 技术叙述保持专业可读——**随意感是排版给的，不是把内容写乱**。
- 正文不用 emoji。

---

## 10. 文章页：侧边目录

位置：**内容列右侧留白区**（"页面偏侧边"），不挤占正文 720px。

### 10.1 桌面（≥1280px）

```text
|←—————— 视口 ——————→|
  [留白]   [760px 正文列·居中]   [TOC 在留白里]  [留白]
```

- 布局（用户定稿 2026-12-19，修正原 grid 方案）：**正文列与其他页一样 760px 真正居中**——不再用 `720+48+200` 的 grid 整体居中（那会把正文挤向左侧）；TOC 改为**绝对定位放进右侧留白**：容器 `position: absolute; inset-block: 0; left: calc(50% + 396px); width: 200px`，纵贯 main 全高作为 sticky 轨道。
- TOC：内层 `position: sticky; top: 120px;`（导航高度 + 间距）。1280px 视口下 TOC 右缘距视口右缘 44px，够放。
- 外观：
  - **不设"目录"标题文字**（用户定稿 2026-12-19：太直白）——顶部一根 16px 宽铅笔短线作视觉锚，下方直接是条目列表；
  - 条目：正文体 13px，`--pencil`，层级缩进 10px/级；
  - 激活项：`--ink` + 左侧一根 3px 蜡笔小短横（占文章页装饰预算）；
  - hover：铅笔底线。
- 数据：react-markdown 渲染时收集 h2/h3（自定义 slugify id），`IntersectionObserver` scroll-spy（`rootMargin: '-20% 0px -70% 0px'`）。
- 点击平滑滚动，滚动偏移 96px（避开导航）。

### 10.2 移动 / 窄屏

- 元信息行下方一个**终端风格按钮 `$ ls`**（JetBrains Mono，`$` 用 `--crayon`，带手绘小箭头；用户定稿 2026-12-19）。
- 点击展开全宽抽屉：底色 `rgba(255,255,255,0.96)`（唯一允许的大面积浅面板——它是浮层不是阅读区）；抽屉顶部左侧显示 `$ ls ./` 提示符（JetBrains Mono，`--crayon`）+ 右侧 close ✕；条目样式同上。
- 阅读中不悬浮（避免遮挡正文）。

---

## 11. 技术架构

### 11.1 选型（指定：React + TS + Tailwind，不用 Next.js）

| 层 | 选择 | 理由 |
| --- | --- | --- |
| 构建 | **Vite** | 纯静态、快；这个博客没有 SSR 收益 |
| UI | React 18 + TypeScript | 指定 |
| 样式 | **Tailwind CSS v4** | `@theme` 定义 §2 tokens，CSS-first；少量 `@layer` 处理复杂选择器 |
| 路由 | react-router-dom | 静态托管友好；若上 GitHub Pages 用 `createHashRouter` 免路径配置 |
| Markdown | react-markdown + remark-gfm + 自研 front-matter 解析 | §9（gray-matter 依赖 Buffer 不能进浏览器，故自研） |
| 代码高亮 | **rehype-highlight**（+ prose.css 自定义灰度 hljs 主题） | 定稿：体积远小于 shiki 的 WASM 方案，灰度主题纯 CSS 化，颜色仍全部取 §2 灰阶（§9.4） |
| 字体分包 | cn-font-split | §3.5 |
| 动效 | 原生 CSS transition + 少量 IntersectionObserver | 不引动画库 |

**不引入**：状态管理库、UI 组件库（Ant/MUI 风格会杀死手写感）、CSS-in-JS。

### 11.2 目录结构

```text
paper-blog/
├── public/
│   ├── textures/paper-crumpled.webp      # §4
│   └── fonts/                            # §3.5 产物
├── content/posts/*.md                    # 文章源
├── scripts/split-fonts.mjs               # cn-font-split 任务
├── src/
│   ├── main.tsx  App.tsx
│   ├── routes/               # Home, Blog, About, PostDetail
│   ├── components/
│   │   ├── doodles/          # §5.2 六个文件
│   │   ├── layout/           # Nav, Footer, PaperBackground
│   │   ├── post/             # PostListItem, PostMeta, Toc, PrevNext
│   │   └── markdown/         # MarkdownRenderer, CodeBlock, 元素映射
│   ├── lib/                  # posts.ts, toc.ts, hash.ts(旋转种子)
│   └── styles/               # tokens.css, base.css, prose.css
└── vite.config.ts
```

### 11.3 关键实现草图

#### posts.ts（无后端文章源）

```ts
// front-matter：自研轻量解析（gray-matter 依赖 Buffer，浏览器不可用）
const files = import.meta.glob('/content/posts/*.md', { query: '?raw', import: 'default', eager: true });
export const posts = Object.entries(files)
  .map(([path, raw]) => parsePost(path, raw))  // 剥 --- 块，逐行解析标量/行内数组/布尔
  .filter(p => !p.draft && p.date)
  .sort((a, b) => (a.date < b.date ? 1 : -1)); // ISO 日期字符串字典序 = 时间序
```

#### Tailwind v4 tokens

```css
@import "tailwindcss";
@theme {
  --color-paper: #ffffff;
  --color-ink: #242424;
  --color-pencil: #777777;
  --color-crease: #d8dadd;
  --color-crayon: #a5a8ac;
  --color-soft-gray: #eeeeef;
  --font-hand: "Muyao-Softbrush", "Schoolbell", "Kaiti SC", cursive;
  --font-note: "Caveat", cursive;
  --font-body: -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif;
  --font-code: "JetBrains Mono", monospace;
  --content-max: 760px;
  --nav-h: 72px;
}
```

之后工具类自然可用：`text-ink bg-paper font-hand max-w-(--content-max)`。

#### 旋转种子（稳定随机，§3.4）

```ts
const TILT = [-1.8, -1.2, -0.7, -0.3, 0, 0.4, 1.0, 1.5];
export const tiltOf = (s: string) => {
  let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0;
  return TILT[Math.abs(h) % TILT.length];
};
// <h1 style={{ transform: `rotate(${tiltOf(title)}deg)` }}>
```

---

## 12. 明确禁止清单（违反即返工）

| 禁止项 | 原因 |
| --- | --- |
| 米黄色、奶油色背景 | 偏暖，不符合冷淡风 |
| §2 色板之外的任何颜色（含设计稿里的蓝、黄） | 破坏黑白视觉 |
| 大面积彩色/实心蜡笔 | 破坏黑白视觉与纸感 |
| 每篇文章配图标 | 不必要的视觉噪声 |
| 大量星星、箭头、贴纸 | 过于儿童绘本 |
| 彩色文章卡片 | 破坏纸上目录的感觉 |
| 大面积圆角面板 | 太像常规 SaaS 网站 |
| 复杂阴影和渐变 | 破坏纸张真实感 |
| 全文手写字体 | 影响技术文章阅读 |
| 满屏内容布局 | 失去中间窄版留白 |
| **CSS 渐变模拟揉皱纸** | 不能代替真实纹理 |
| `border: dashed / dotted` 冒充蜡笔或分隔线 | 虚线≠蜡笔 |
| `background-attachment: fixed` | iOS bug，改用 fixed div（§4.2） |
| mac 三色圆点代码窗 | 彩色违规 |
| 药丸形标签 | SaaS 感，换手绘圈（§8.4） |
| 正文内 emoji | 破坏纸感，用手绘小元素代替 |

---

## 13. 验收 Checklist（每页完成后逐项打勾）

- [ ] 第一眼看上去是白色揉皱纸，不是普通白色网页。
- [ ] 纸张折痕真实但非常淡。
- [ ] 整体是冷白、黑、灰，没有明显暖色（吸管检查：所有像素都能在 §2 色板 + §2.3 中间调里对上号）。
- [ ] 标题像自然手写，不像普通系统字体。
- [ ] 蜡笔有颗粒和间隙，不是实心填充（放大 300% 检查笔触内部有透纸白点）。
- [ ] 内容位于页面中间，两侧留白充足（桌面 ≥ 25% 视口留白）。
- [ ] 装饰很少，不抢内容（明显蜡笔装饰 ≤ 3 处）。
- [ ] 长页面滚动时纸张无缝（滚 3 屏以上，纹理无跳变、无平铺感）。
- [ ] 旋转只出现在标题/日期/标签，正文零旋转。
- [ ] 375px 宽下不破版，间距按 §7.1 右列。
- [ ] 四个页面视觉语言一致（同一张纸、同一套字体、同一套线）。

---

## 14. 落地里程碑

| # | 里程碑 | 交付物 | 验收 |
| --- | --- | --- | --- |
| M1 | 脚手架 + tokens + 纸背景 | Vite 项目、§2/§3 CSS、`paper-crumpled.webp`、PaperBackground | §13 前 3 项 |
| M2 | 蜡笔系统 | doodles/ 6 组件 + CrayonFilters | §5.3 纪律；放大看间隙 |
| M3 | 导航 + 布局骨架 | Nav / Footer / 760px 骨架 + 四页空路由 | §7.1 尺寸逐项 |
| M4 | 首页 + 关于页 | §8.1 / §8.4 | §13 全项 |
| M5 | 列表页 + 文章管线 | posts.ts、PostListItem、MarkdownRenderer | §9.2 映射表 |
| M6 | 文章详情页 | CodeBlock、CrayonStrike、贴纸图片、prev/next | §9 全部 |
| M7 | 侧边 TOC | 桌面 sticky TOC + 移动抽屉 | §10 |
| M8 | 打磨 | 动效、reduced-motion、性能、a11y | §13 + Lighthouse |

每步只做对应里程碑，M2 未验收前不碰页面。

---

## 15. 资产生产指南

### 15.1 揉皱纸纹理

> ✅ **资产已选定**：用户提供了实拍照片，已入库，详见 §4.1"资产状态"。以下流程保留作为换资产时的备查规范。

1. 取一张 A4 复印纸（**白色，不要做旧牛皮纸**）。
2. 用力揉成团，摊开，用手掌抚平——要"皱过又摊开"的网状细折痕，不要大山峰折痕。
3. 拍摄：自然阴天窗边光（避免直射反光和色温偏差）；俯拍铺满画面；拍 3~5 张选纹理最均匀的。
4. 后期（目标：中性偏冷白）：
   - 白平衡校准到中性灰（不许泛黄）；
   - 轻微降对比（折痕要"非常淡"）；
   - 裁切到 3200px 宽以上；
   - 导出 WebP q80，≤ 400KB。
5. 自查：放大 100% 看暗部，应是 `#d8d8d8` 一档浅灰；眯眼看整体，是"一张安静的白纸"。
6. 备选：AI 生图（提示词：`crumpled white paper texture, flat lay, soft even lighting, very subtle wrinkles, neutral cool white, high resolution photograph, no color cast`），成图必须过 §13 第一项。

### 15.2 简笔画资产（笔记本电脑、小猫、心形、星星）

- 一律 SVG 手写路径（纸上画好再描），线宽 1.5~2px，颜色 `--pencil` 或 `--ink`。
- 收进 `components/doodles/` 对应组件；**不要用 iconfont / 图标库**（图标库线条太"设计感"，会破坏稚拙）。
- 画不好的图形宁缺毋滥。

### 15.3 字体获取

- 沐瑶软笔手写体：站酷原帖 / 猫啃网（可生成授权证书）。
- Patrick Hand、Caveat、JetBrains Mono：Google Fonts 下载 woff2 自托管（OFL）。
- cn-font-split 处理沐瑶体 TTF → `public/fonts/muyao/`。

---

*实现中任何与本文档冲突的临时决定，必须先回来改文档，再写代码。*
