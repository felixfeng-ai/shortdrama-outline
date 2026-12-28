<div align="center">

# VeyaTV

**AI 短剧生产平台：从一句想法或已有原文，到分镜、镜头视频与时间线成片**

**VeyaTV — AI short drama production platform.**

面向独立短剧创作者的 AI 创作、镜头资产与成片生产平台。**打开网页就用，不装任何东西。**

[![线上体验](https://img.shields.io/badge/🌐_线上体验-veyatv.com-2ea44f?style=for-the-badge)](https://veyatv.com)
[![使用教程](https://img.shields.io/badge/📘_使用教程-veyatv.com%2Fdocs-C4D98A?style=for-the-badge)](https://veyatv.com/docs)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tests](https://img.shields.io/badge/tests-node%3Atest-2ea44f?style=for-the-badge)](#测试)
[![参考图不上传](https://img.shields.io/badge/本地参考图-不上传-important?style=for-the-badge)](#三条硬指标)
[![License](https://img.shields.io/badge/license-AGPL--3.0-blue?style=for-the-badge)](LICENSE)

</div>

---

## 平台定位与产品概览

### 一句话定位

VeyaTV 是面向独立短剧创作者的 **AI 短剧生产平台**，不是单纯的“AI 生图/生视频工具”：

> 把一个想法、小说或已有剧本，拆成可以修改、可以追踪、可以继续生产、最后可以交付的短剧资产与成片。

它解决的核心问题不是“AI 能不能生成”，而是创作者如何在一部多集短剧中持续控制人物一致性、剧情结构、版本、返修范围和制作成本。

### 完整生产链

```text
一句想法 / 小说 / 剧本
        ↓
核心人物 → 三幕大纲 → 分集剧情
        ↓
角色定妆 → 场次剧本 → 分镜
        ↓
镜头首帧 → 镜头视频
        ↓
台词 / BGM / 字幕 / 时间线
        ↓
MP4 成片 / 外部平台交付包 / 可选小说稿
```

后三步产出的**不是剧本，是资产**：角色视觉锚点、每场戏的时空、每个镜头的提示词与首帧。
角色参考图始终存在你自己的硬盘上，**不会上传给 VeyaTV 图像服务**。
用户主动生成关键帧或镜头视频时，平台只保存新生成的结果；已采用首帧可以继续生成镜头视频，
再进入按集时间线完成 TTS、BGM、SRT、MP4 和无损导出，也可以继续交给即梦、可灵或剪映精修。

### 主要功能

| 能力层 | 当前能力 | 对用户的作用 |
|---|---|---|
| 项目工作台 | 项目总览、当前任务、阻断项、下一步、项目脉搏，以及样片、小批、整季生产模式 | 始终知道项目做到哪里、现在卡在哪里、下一步该做什么 |
| 创作层 | 核心人物、三幕大纲、分集剧情、场次剧本、分镜；每一步可编辑、可单独重新生成 | 不让 AI 一次吐出一大段无法修改的内容，人始终保留判断权 |
| 视觉资产层 | 角色定妆、地点场景图、镜头首帧、视觉锚点、本地参考图挂载和批量生图 | 保证同一角色、同一地点跨镜头和跨集尽量保持一致 |
| 快速创作 | 一句话输入，默认生成 5 镜动态分镜，也可切到故事或单镜头视频；开始前统一展示额度、预算和预计时间 | 先拿到可播放结果，再进入六步精修，同时不建立第二套项目事实 |
| Agent 与 Skill | 识别快速出片、小说改编、继续制作、生产检查、画布编排等意图；提供执行计划、项目上下文和确定性检查 | 可以用自然语言操作项目，但执行前能知道会改什么、消耗多少额度 |
| 镜头视频 | 使用已采用首帧生成镜头视频，支持模型、画幅、时长、预算、候选视频和批量任务 | 分镜不只停留在提示词，可以直接往成片推进 |
| 时间线与成片 | 按集组织镜头、角色音色、TTS、BGM、SRT；支持一键智能成片、预览版 / 交付版、平台画幅、转场、字幕、BGM ducking、审核与 MP4 下载 | 在平台内形成从分镜到可审、可交付成片的闭环 |
| 交付与发布 | 单集 / 整季发布包、字幕烧录、封面、发布文案、AI 声明、轻量审片链接、手动发布记录与播放数据回填 | 把成片整理成可以真正交付和上传的文件，并把结果带回台账 |
| 画布与追踪 | 生产画布、自由画布、快照、版本、血缘、影响分析、分支、Agent 执行与回滚 | 修改人物、定妆或场次时，能知道影响了哪些下游内容，避免越改越乱 |
| 产物与交付 | 导出交付包、完整备份、提示词表、执行单、采用图片，并支持重新导入 | 既能继续在平台制作，也能交给即梦、可灵、剪映等外部工具 |
| 可选小说稿 | 复用人物、分集、场次、Canon 和项目原文生成小说，默认不自动生成 | 同一套故事资产可以多产出一个内容形态，而不是重新写一遍 |

### 用户获得的价值

1. **从“有想法”到“能生产”**

   平台把人物、三幕、分集钩子、场次和镜头这些中间产物明确拆开，用户可以逐段检查，而不是面对一份无法修改的长文本。

2. **多集、多镜头之间的一致性**

   角色视觉锚点、角色参考图、地点图、Look Book 和镜头提示词之间形成约束。对于 10 集、30 集甚至更长内容，这种一致性比单张图片是否漂亮更重要。

3. **生产控制权，而不是把项目交给黑盒**

   平台保留分步确认、候选版本、采用状态、额度预算、生产阻断、影响分析和非破坏式扩集。用户可以只重做受影响的部分，不必整部重来。

4. **更低的工具切换成本和返工成本**

   用户可以在平台内生成镜头视频并完成最小成片，也可以把执行单和图片交付给即梦、可灵或剪映。平台不强迫用户二选一，而是让两种生产方式共用同一套项目资产。

5. **数据与产物不被平台锁死**

   打开网页即可开始；本地参考图像素不上传；项目既能导出交付包，也能完整备份并重新导入；图片、视频、音频、字幕和成片都保留项目归属与版本关系。

### 核心竞争位置

平台真正的核心不是“接了哪个文本、图片或视频模型”，而是：

> **跨集一致性 + 版本可追踪 + 改动影响可计算 + 生产状态可视化 + 可平台内成片，也可交付外部平台。**

即梦、可灵更擅长单条生成质量和模型能力；Flova、LibTV 更强调快速生成和创意画布。VeyaTV 更适合占据另一个位置：

> **不是帮用户多生成几条素材，而是帮用户把一部多集短剧稳定做完，并在返修时少丢内容、少返工、少花冤枉钱。**

### 当前边界

- 视频和成片仍以按集、按镜推进，并保留人工采用与确认，不是无人值守的 30 集自动短剧工厂。
- 单条视频的绝对质量仍受上游模型限制。
- “快速创作”已统一故事、动态分镜和单镜头视频三档范围；默认动态分镜通过单个并发 2 的持久批次补齐前 5 镜首帧，并在开始前展示统一预算。
- 生产画布目前更擅长展示生产状态，距离直接在画布上处理所有阻断和批量返修仍有差距。
- 团队权限、正式支付和完整原生 App 仍属于后续阶段。

## 当前界面与导航

当前工作台以 `design-previews/2026-11-05-veyaframe-final-compare/one-workspace.html` 为最终视觉与信息架构准绳：

- **大屏桌面（>1080px）**：232px 完整工作区侧栏，按“工作区 / 当前项目 / 项目工具”分组；顶栏显示项目面包屑、保存状态、导出、更多工具和账号。
- **中等桌面（961–1080px）**：侧栏收为 76px 图标轨，保留真实状态点和底部导航。
- **平板与手机（≤960px）**：完整侧栏变为抽屉，并提供首页、项目、待办、技能、我的五项底部导航；页面不产生横向滚动。
- **模式**：总览、创作、画布位于同一层；总览以“继续创作 / 当前工作 / 项目脉搏”为主，创作复用技能库，画布内嵌真实编排画布。
- **第 6 步的三个工作区**：分镜、镜头视频、时间线成片是平级页签，各自只展示当前任务；页头另有“镜头视频”直达入口，点击后定位并切换，不再要求用户翻到分镜长页面中段寻找。
- **视频候选与时间线**：镜头视频工作区直接展示本集真实视频候选，采用后才成为时间线素材；旧时间线草稿可显式同步已采用视频，不自动覆盖镜头顺序、静音或裁剪。
- **成片交付与编辑**：时间线默认进入成片状态，先显示可播放、可下载的结果或当前唯一下一步，并明确区分成功、排队、渲染中、失败、待同步与阻断；成片状态、镜头轨道、声音配乐改为三个工具页签。支持“一键智能成片 / 重新智能成片”：自动采用每镜最新候选、补齐缺失 TTS、匹配系统 BGM、固化时间线并加入渲染队列。输出可选预览版 480P 或交付版 1080P，并支持竖屏、横屏、方形三种平台画幅；基础后期包含淡入淡出、字幕风格和对白触发 BGM ducking。成片记录可提交审核、通过或退回修改。配乐提供智能推荐、20 首平台自制原创系统曲库和用户上传三个入口，支持搜索、分类、试听、收藏、BPM、波形、音量与淡入淡出。
- **交付中心**：从成功成片进入 `/delivery/[projectId]`，按单集或整季生成发布包。包内包含 clean MP4、烧录字幕 MP4、SRT、ASS、封面、metadata、manifest、AI 声明和 ZIP；平台预检覆盖抖音、快手、视频号、TikTok、Reels、Shorts、B站和 YouTube。审片使用一次性 Token 链接，小团队无需注册即可添加时间点批注并通过或退回；发布后回填作品链接和播放数据。
- **小说工作台**：项目导出菜单进入 `/novels/[projectId]`，默认不生成、不导出；用户确认篇幅、章数、Token、额度和耗时后才按低优先级排队。小说不增加第七步，也不占主导航。
- **教程入口**：工作台和创作技能页都提供“教程”，完整说明见 [`/docs`](https://veyatv.com/docs)。

![VeyaTV 工作台：完整目录、当前步骤与 AI 场记](public/docs/tutorial/01-quick-start.png)

## 三条硬指标

这个工具只有一个主张：**最轻**。以下三条不是卖点，是可以当场验证的约束。

| | 指标 | 具体到什么程度 | 怎么验 |
|---|---|---|---|
| 🚀 | **零部署** | 从打开 [veyatv.com](https://veyatv.com) 到拿到第 1 个镜头，**不需要安装任何东西**——不要 Docker、不要本机跑服务；不登录也能开始，登录后项目可跨设备找回 | 打开即用，全程只需一个浏览器 |
| 🔒 | **参考图零上传** | 本地参考图**从不经过服务端**。服务端只存 `vaultKey`（图在你硬盘上的路径）+ `fileHash`（校验指纹），不存这些图的像素 | `/api/refs` 收到带 `data`/`base64`/`file`/`image` 字段的请求会**直接 400 拒绝** |
| 📦 | **零锁定** | 全部资产可导出为自包含 zip；交付包适合下游执行，完整备份可重新导入继续编辑 | 交付包含采用图与执行文件；完整备份含全部快照、任务、候选图、本地参考图、意图、视觉宪法、判断日志与小说稿 |

> 为什么把「零部署」放在第一位：同类开源方案（Jellyfish 等）能力更强，但要走
> Docker + MySQL + Redis，**得先会运维才能开始写剧本**。编剧不该为了用工具先变成工程师。
> 详见下面的[竞争格局](#竞争格局为什么这件事还值得做)。

### 图存在哪

| 浏览器 | 路径 | 说明 |
|---|---|---|
| Chrome / Edge | **目录直连**（File System Access API） | 选一个文件夹当素材库，授权一次，刷新后自动恢复；按目录名自动挂到同名角色 |
| Safari 等 | **浏览器本地存储**（IndexedDB） | 不支持目录 API 时的降级路径，同样不上传 |

两条路径的共同点：**服务端拿不到图片，只有引用和指纹。** ✅

<details>
<summary><b>关于名字</b></summary>

「成剧」既读作「一句话成为一部剧」，也谐音「成句」——产品的输入恰好就是一句话。
短剧这行靠钩子活着，但钩子只有放进完整结构里才成立，所以名字落在「剧」上，不落在「钩」上。

`VeyaTV` 是平台主品牌：`Veya` 承担长期技术品牌与产品家族，`TV` 指向视频、剧集和内容生产。
「成剧」保留为中文辅助名，用于中文 SEO、法律说明和必要的中文解释；主界面与 Logo 只显示 `VeyaTV`。

> 正式域名是 `veyatv.com`。旧域名 `chenju.work` 继续保留 HTTPS，访问时通过
> 一次性会话交接迁移到新域，已有匿名项目和登录态不会因跨域 Cookie 丢失。

</details>

---

## 目录

- [平台定位与产品概览](#平台定位与产品概览)
- [当前界面与导航](#当前界面与导航)
- [我解决的问题](#我解决的问题)
- [这个工具不做什么](#这个工具不做什么)
- [竞争格局：为什么这件事还值得做](#竞争格局为什么这件事还值得做)
- [为什么选这个方向](#为什么选这个方向)
- [产品设计：为什么分两步、六步](#产品设计为什么分两步六步)
- [快速开始](#快速开始)
- [技术实现](#技术实现)
- [项目结构](#项目结构)
- [接口与数据结构](#接口与数据结构)
- [认证与项目归属](#认证与项目归属)
- [生成任务与恢复](#生成任务与恢复)
- [PWA 与通知](#pwa-与通知)
- [测试](#测试)
- [稳健性与恢复设计](#稳健性与恢复设计)
- [AI 编程怎么参与开发](#ai-编程怎么参与开发)
- [路线图](#路线图)
- [App 产品方向](APP.md)
- [许可证与自建](#许可证与自建)
- [部署](#部署)
- [常见问题](#常见问题)

---

## 我解决的问题

独立短剧编剧（1-3 人小团队）最常见的四个问题：

### 一、有灵感但写不出结构

脑子里有个好点子，但不知道怎么拆成 30 集、60 集。一个想法到一份能开拍的大纲之间，隔着人物、结构、节奏三道坎，很多人卡在第一道就放弃了。

### 二、人物立不住

写着写着人物就崩了，前后矛盾。第 3 集还是精于算计的人，第 7 集突然变成恋爱脑——因为没有一份写死的「动机 + 弧光」在约束后面的剧情。

### 三、每集没钩子

不知道每集结尾怎么留悬念让人想看下一集。短剧是 1-3 分钟一集、靠完播率和追更活着的品类，**没有钩子就没有下一集**。

### 四、分镜之后，图像、视频和成片之间还是断的（真正的卡点）

这是独立创作者最实际的一道坎：分镜写完了，接下来还要分别找工具出图、生成视频、配音和剪辑，但——

- 每个镜头的提示词得**自己编**，还要保证同一角色在几十个镜头里长得一样
- 角色一多，「这一镜该拿哪几张参考图」全靠记，**双人同框必串脸**
- 首帧、视频、台词、字幕和配乐散在不同平台，**版本对不上，返修也找不回来**
- 换个平台、换个工具，之前攒的角色设定和参考图**全部重建**

市面上的方案有的只解决出图，有的只做无人值守成片；独立创作者真正需要的是既能保留判断权，
又不用在十个工具之间手工搬素材。

**所以 VeyaTV 做了三件事：**

1. **把创作拆成六步工作流**，每一步单独编辑、单独重生成，人始终保留判断权（而不是一次性吐一大段文本）
2. **把资产层做成本地优先**——角色锚点逐字注入每个镜头提示词保证一致；参考图存在你自己的文件夹，服务端连上传通道都没有
3. **把镜头接到成片**——首帧可以直接生成镜头视频，再进入按集时间线完成 TTS、BGM、SRT 和 MP4；需要外部模型时仍可导出即梦、可灵或剪映交付包
4. **把已有分集变成附赠小说稿**——人物、三观、分集、场次、分镜动作与对白、Canon 和项目原文可复用；小说任务低于图片、视频和成片渲染，章节正文 append-only，上游变化只标记过期而不自动覆盖

---

## 这个工具不做什么

写清楚边界，比堆功能更能说明它是什么：

| 不做 | 为什么 |
|---|---|
| **不承诺无人值守跑完 30 集** | 平台内视频与最小成片按集、按镜推进；每个付费动作先确认，单实例逐集串行渲染，关键节点保留人工采用与返修 |
| **不把模型部署成本转嫁给编剧** | 关键帧默认由平台通义万相服务生成；用户不需要理解 Provider、模型或 API Key |
| **不做无人值守的一键成片与自动发布** | 时间线负责可控成片，是否采用视频、如何修剪和何时发布仍由创作者决定 |
| **不做团队协作 / 重型账号体系** | 不登录也能开始；手机号账号只负责找回项目和跨端归属，不做组织、成员和权限后台 |
| **不做跨项目云图库 / 素材托管** | 跨项目只复用角色、地点和视觉宪法文本；本地参考图像素不进入服务端 |
| **不做模型基础设施与私域发布后台** | 平台负责创作和执行链路，不自建通用模型云、买量后台或平台私有上传 API |

---

## 竞争格局：为什么这件事还值得做

写这一节是为了避免自我安慰。**分镜、角色一致性、角色资产这套能力，开源社区已经做了，而且做得比我们强。**

> 更细的版本在 [COMPETITION.md](COMPETITION.md)：竞品 issue 里的真实抱怨、用户痛点分层、
> 以及六个值得深耕的方向（结论是「别加面积，加深度」）。

| 项目 | Stars | 形态 | 和我们重叠的部分 |
|---|---|---|---|
| [huobao-drama](https://github.com/chatfire-AI/huobao-drama) | ~16k | 一句话到**成片**全自动 | 不同赛道：它追求无人值守全自动；我们保留逐镜确认、预算与可回退版本 |
| [Jellyfish](https://github.com/Forget-C/Jellyfish) | ~6.7k | Docker 自部署工作台 | **几乎全覆盖**：拆镜头、抽角色/场景/道具、一致性管理、资产复用、批量生成 |
| [drama-skills](https://github.com/zenstory-ai/drama-skills) | ~2.8k | Claude Code / Codex 技能包 | 剧本、角色资产、storyboard、提示词，**且自带跨文档校验脚本** |

Jellyfish 是绕不开的对手：它的 README 明确写了「拆章节剧本为镜头」「抽取角色/场景/道具/服装」「**consistency management**」「资产与实体管理、鼓励复用已有资产」「参考图与视频提示词管理」。这份清单和我们的能力表基本重合。

**所以差异化不在功能清单上，在「谁在维护这套东西」。**

| 维度 | Jellyfish | drama-skills | **VeyaTV** |
|---|---|---|---|
| 部署 | Docker + MySQL + Redis + RustFS，要运维 | 需装 agent 会用 Claude Code | **零部署，浏览器打开就用** |
| 图存哪 | 服务端对象存储（因为要跑视频生成，**必须**托管） | 本地，但需装环境 | **用户自己的文件夹，服务端无上传通道** |
| 面向谁 | 会 Docker 的技术人 | 会用 AI agent 的开发者 | **编剧本人** |
| 强度 | 重（全流程 + 出视频） | 重（十一技能流水线） | **轻（从创作到可控成片）** |

### 一句话说清我们的赌注

> 不是「没人做」，是**已经有人做了，但都做得重**。我们赌的是「轻」这一侧：
> **零部署 + 图在用户自己硬盘 + 分镜到成片可确认 + 用的人是编剧而不是工程师。**

这是一个**更窄**的定位，也确实成立——但风险很明确：

**如果目标用户「编剧」本身就不抗拒装个 Docker，那这个差异化就不存在。**

### 我们主动放弃的东西

放弃是为了守住「轻」：

- ❌ **不做无人值守的一键全剧**——平台内视频和最小成片按集推进，付费、采用和渲染都保留人工确认
- ❌ **不做重型组织与投放后台**（团队权限、买量、自动发布、支付运营）
- ❌ **不做跨项目图片托管**（本地参考图零上传，跨项目只复用文本设定）
- ❌ **不做通用模型基础设施**——把精力放在创作判断、版本恢复和可控成片，而不是训练或托管基础模型

---

## 为什么选这个方向

- **短剧是现在 AI 内容创作最成熟的赛道，验证最快**——需求明确、节奏标准、好坏有客观标准（完播率）
- **大纲是创作第一步，也是 AI 最能帮上忙的环节**——大纲对了，后面写正文才不会跑偏；大纲错了，后面写得再顺也是白写
- **不贪多，先把「灵感 / 原文 → 分镜 → 视频 → 成片」这条主链做稳**

---

## 产品设计：为什么分两步、六步

### 一键生成的大纲，用户不知道从哪改起

让 AI 一口气吐 5000 字大纲，结果是一坨无法下手的文本。用户只有两个选择：全盘接受，或者全部重来。

所以整条链路拆成**两层、六步**，每一步都能单独编辑、单独重新生成：

```
① 核心人物    3-5 个角色：姓名 / 身份 / 性格 / 动机 / 弧光
   ↓  ← 可以改字段、删角色、「换一个」单独重生成
② 三幕大纲    铺垫 / 冲突 / 结局，每幕带关键情节点
   ↓  ← 可以改梗概、增删情节点
③ 分集剧情    N 集（10 / 30 / 60 可选，可自定义 6-120），每集：标题 / 剧情梗概 / 结尾钩子
   ↓  ← 可以改任意一集
──────────  以上是创作层：产出给人看的文本  ──────────
   ↓
④ 视觉定妆    每个角色 6 个视觉字段 + 一段可复用的英文锚点串
   ↓  ← 可以改任意字段，改完能算出影响了哪些镜头
⑤ 场次剧本    把分集拆成「一场戏 = 一个连续时空」的场次
   ↓  ← 一场戏是分镜的输入单位
⑥ 分镜        每镜：场景 / 出场角色 / 动作 / 运镜 / 英文提示词
               并标注「本镜该带哪几张角色参考图」
──────────  以上是资产层：产出给出图工具的提示词  ──────────
   ↓
镜头视频      已采用首帧 → 模型 / 分辨率 / 时长 / 预算 → 候选视频
   ↓
时间线成片    TTS / BGM / SRT / 镜头顺序 → MP4 / 外部交付
```

**这就是创作工具和「聊天机器人」的区别——人始终保留判断权。** 每一小步的结果都摆在台面上，用户改哪一步、重生成哪一步，自己说了算。

**为什么后三步单独算一层**：前三步产出的是「给人读的文本」，后三步产出的是「给机器用的资产」——锚点串要逐字进提示词，镜头参数要直接填进出图平台。两种产物的正确性标准不一样，混在一起讲不清楚，界面上也用不同的颜色区分两层。

**界面是深色创作工作台**：大屏左侧是完整目录，中间是按步骤展开的完整工作面；Veya Agent 默认收起为右下角对话气泡图标，点击后才以浮层侧舱展开，不再永久挤压内容。进入分镜后侧舱提供“镜头预览 / Veya Agent / 镜头属性”，三步之外不再把视频和成片塞回分镜长页面，而是在第 6 步平级提供“分镜 / 镜头视频 / 时间线成片”。中等桌面收为图标轨，平板与手机把六步放回顶栏，Veya 折成底部抽屉。设计规范见 [DESIGN.md](DESIGN.md)。

**下一步不是加功能，是加判断**：基座模型是公共的，情绪、审美、判断才是差异。判断层（意图卡、双版本选择、Look Book、判断日志、审片人）的目标与路线见 [JUDGMENT.md](JUDGMENT.md)；正确性与交付侧的方向见 [COMPETITION.md](COMPETITION.md)。

### 判断层怎么落地

- **导演意图卡**：核心情绪、目标观众、参考气质和红线，作为人物、三幕、分集、定妆等步骤的统一约束；不填写时不改变旧行为。Brief、LookBook 和集数保存在服务端项目上下文，支持跨设备恢复。
- **A/B 选择**：人物、三幕和第一集可以一次生成两个方向，用户选一版并可选填理由；第一集确定后可从第 2 集续写。
- **视觉宪法（Look Book）**：色调、光线、镜头语言和禁用元素逐镜注入分镜提示词，和角色锚点互补。
- **判断日志**：记录“换一个 / 重生成 / 否决”的原因，同步到服务端项目资产；本地保留缓存，只把最近 10 条作为后续生成的上下文。
- **节奏曲线与审片**：每集可标 1-5 强度，曲线用于发现中段塌陷；AI 审片只读诊断钩子和平线，不直接改稿。

产品里有几个细节是围绕「判断权在人」做的：

- **「换一个」**：对某个角色不满意，只换他一个，其余阵容不动（新角色会被要求与现有角色形成新的冲突关系，避免功能重复）
- **过期提示，不自动清空**：改了人物之后，三幕大纲区域会提示「当前大纲基于旧人物生成，建议重新生成」；改了定妆之后，分镜区域同样会提示，但**都不会偷偷清空你已经改好的内容**
- **改一处，算得出影响了谁**：定妆或场次改动后，面板会显示「本次改动影响 N 个下游结果，其中 M 个镜头的提示词已过期」，由血缘图反查得出（见「资产链」一节）

---

## 快速开始

### 方式一：直接用（推荐，零安装）

打开 **<https://veyatv.com>** 即可。不需要注册、不需要安装。
第一次使用可先看 **[VeyaTV 教程](https://veyatv.com/docs)**：从一句想法或已有原文开始，
依次完成人物、分集、定妆、场次、分镜、镜头视频、时间线成片和外部交付。

### 方式二：本地跑（要改代码 / 离线用）

> 需要 **Node.js ≥ 22.5**（依赖内置的 `node:sqlite`，本地库用的是它，所以零额外依赖）

```bash
git clone https://github.com/felixfeng-ai/shortdrama-outline.git chengju
cd chengju

npm install
cp .env.example .env.local   # 填入 DEEPSEEK_API_KEY
npm run dev                  # → http://localhost:3000
```

```bash
npm test    # 全量 node:test 用例，零测试框架依赖
npm run build
```

### 环境变量

| 变量 | 必填 | 默认值 | 说明 |
|------|------|--------|------|
| `DEEPSEEK_API_KEY` | 是 | — | DeepSeek API Key，在 https://platform.deepseek.com/api_keys 申请 |
| `DEEPSEEK_BASE_URL` | | `https://api.deepseek.com/v1` | 兼容 OpenAI 协议的服务地址 |
| `DEEPSEEK_MODEL` | | `deepseek-chat` | 模型名 |
| `ALIYUN_DASHSCOPE_API_KEY` | 是 | — | 阿里云百炼 Key，仅服务端使用，编剧端无感知 |
| `ALIYUN_IMAGE_MODEL` | | `wanx2.1-t2i-turbo` | 通义万相文生图模型 |
| `ALIYUN_IMAGE_EDIT_MODEL` | | `qwen-image-2.0-pro` | 带项目关键帧参考时的通义多图编辑模型 |
| `VIDEO_GENERATION_ENABLED` | | `0` | 设为 `1` 开启平台内镜头视频 |
| `MINIMAX_API_KEY` | 视频开启时必填 | — | 镜头视频服务端密钥，前端不可见 |
| `MINIMAX_VIDEO_MODEL` | | `MiniMax-H3-Lite` | 默认视频模型 |
| `MINIMAX_VIDEO_RESOLUTION` | | `768P` | 默认视频分辨率 |
| `TTS_ENABLED` | | `0` | 设为 `1` 开放在线 TTS |
| `MINIMAX_TTS_API_KEY` | TTS 开启时必填 | — | 可复用 `MINIMAX_API_KEY`，也可单独配置 |
| `MINIMAX_TTS_PRICE_MICROS_PER_1K_CHARS` | TTS 开启时必填 | — | 每千字符采购价，单位微元，用于预算与预估 |
| `FFMPEG_PATH` / `FFPROBE_PATH` | | 内置二进制 | 可选覆盖为系统 FFmpeg / FFprobe |
| `WEB_PUSH_PUBLIC_KEY` | 通知功能必填 | — | Web Push VAPID 公钥，可以返回浏览器 |
| `WEB_PUSH_PRIVATE_KEY` | 通知功能必填 | — | Web Push VAPID 私钥，只允许存在服务端 |
| `WEB_PUSH_SUBJECT` | | `mailto:admin@chengju.work` | VAPID 联系主体 |
| `AUTH_SECRET` | 登录功能必填 | — | 验证码散列所需的强随机服务端密钥 |
| `RESEND_API_KEY` | 邮箱登录必填 | — | Resend 邮件 API Key，只存在服务端 |
| `AUTH_EMAIL_FROM` | 邮箱登录必填 | — | 已验证发件域名下的发件人，例如 `VeyaTV <login@chenju.work>` |
| `CHENGJU_SITE_URL` | 生产必填 | `https://veyatv.com` | canonical 站点地址，用于 metadata、sitemap 与分享链接 |
| `CHENGJU_ALLOWED_ORIGINS` | 生产必填 | 见 `.env.example` | Web/App 跨域白名单；迁移期同时保留新旧域 |
| `AUTH_CODE_IP_10M_LIMIT` | | `5` | 同一 IP 每 10 分钟最多请求验证码次数 |
| `AUTH_CODE_IP_DAILY_LIMIT` | | `20` | 同一 IP 每连续 24 小时最多请求验证码次数 |
| `AUTH_CODE_GLOBAL_DAILY_LIMIT` | | `200` | 全站每连续 24 小时验证码发送预算 |
| `AUTH_ALLOW_DEV_CODE` | | `0` | 仅 localhost 联调时设为 `1` 返回开发验证码；生产域名永远拒绝 |
| `CHENGJU_DATA_DIR` | | `./data` | SQLite 与生成文件的数据目录；生产环境建议放在仓库外 |
| `CHENGJU_GENERATED_DIR` | | `<CHENGJU_DATA_DIR>/generated` | 平台生成的图片、视频、TTS 与成片目录 |
| `CHENGJU_CLAIM_LEGACY_PROJECTS` | | 关闭 | 升级后把旧版无 owner 项目认领给首次访问会话时可设为 `1` |

> `.env.local` 已在 `.gitignore` 中，不会被提交。密钥只在服务端使用，前端拿不到。

---

## 技术实现

| | 层 | 选型 | 说明 |
|---|---|---|---|
| ⚛️ | 前端 | Next.js 16 App Router、React 19、TypeScript 5.5、Tailwind CSS 3 | 纯手写样式，没有引入 UI 组件库；包含工作台、创作技能、教程、项目画布与 PWA |
| 🔌 | 后端 | Next.js Route Handlers + `proxy.ts` | 全栈一体；代理层负责匿名浏览器会话，业务路由统一读取 owner |
| 🧠 | 文本模型 | DeepSeek（`deepseek-chat`） | OpenAI 兼容协议；结构化 JSON、SSE 流式、function calling |
| 🎨 | 图像模型 | 阿里云通义万相 | 服务端托管密钥；文生图与多图参考编辑，浏览器不接触模型密钥 |
| 🎬 | 视频模型 | MiniMax（默认 `MiniMax-H3-Lite`） | 首帧驱动的图生视频、任务轮询、失败重试、候选采用与费用预估 |
| 🔊 | 声音 | MiniMax 系统音色 TTS + 项目 BGM | 按角色绑定系统音色，批量生成对白音频；不支持声音克隆，BGM 需确认授权 |
| 🗄️ | 存储 | SQLite + 私有数据目录 | 项目、快照、血缘、图台账、账号、图片/视频任务、时间线、渲染结果、推送订阅、额度和检查点 |
| 🔐 | 账号 | 邮箱验证码优先，保留手机号验证码 + HttpOnly Refresh Session + 15 分钟 Access Token | Web 与 App 共用同一账号和项目归属；App 用短期 Bearer 访问、用 30 天 refresh token 换新 |
| 📲 | PWA / 通知 | Manifest、Service Worker、Web Push、VAPID | 可安装、离线兜底、关键帧完成通知；不缓存 API 和个人图片 |
| 📦 | 依赖 | 框架依赖 + `dotenv`、`web-push` | 功能层没有引入 UI 组件库、ORM、状态库或测试框架；ZIP 打包手写 |

> 当前不再是“零第三方运行时依赖”。准确口径是：**框架之外只保留了部署所需的
> `dotenv` 和 Web Push 所需的 `web-push`，没有引入 UI 组件库、ORM 或状态管理库。**

### 架构总览

```text
浏览器 / PWA / App
├─ React 工作台：完整目录、六步、项目画布、任务中心、判断层
├─ 第 6 步工作区：分镜 / 镜头视频 / 时间线成片
├─ 本地图库：File System Access API / IndexedDB
├─ AI 场记：前端 ReAct 循环，工具只读或只产出待确认卡片
└─ Service Worker：离线页、安装与通知点击回跳
        │
        ├─ JSON API
        └─ SSE（分集 / 分镜）
                │
Next.js Route Handlers
├─ proxy：匿名会话 Cookie
├─ auth：验证码登录、Web Refresh Cookie、App Access/Refresh
├─ project shares：只读审阅 token、撤销与文本快照
├─ 项目归属校验：项目 / 快照 / 任务 / 关键帧 / 推送订阅
├─ DeepSeek：结构化生成、流式生成、工具调用
├─ 通义万相：关键帧任务、轮询、下载与落盘
├─ MiniMax：镜头视频任务、下载、重试与 TTS
├─ 时间线：按集镜头顺序、音色、BGM、SRT 与不可变版本
├─ FFmpeg：按集拼接镜头、混音并输出 MP4
├─ 生成检查点：长文分批续跑
└─ 推送服务：成功 / 失败通知，失败不影响生成结果
        │
SQLite + 私有数据目录
├─ projects / snapshots / lineage / ref_images
├─ users / login_codes / email_login_codes / auth_sessions
├─ auth_rate_limits：验证码发送 IP 与全站窗口
├─ generation_tasks / generated_assets
├─ timeline_drafts / timeline_versions
├─ voice_profiles / project_bgm_tracks / video_renders
├─ canvas_graphs / agent_action_runs
├─ project_shares
├─ text_generation_checkpoints
├─ push_subscriptions / usage_log
└─ data/generated：仅保存用户主动生成的图片、视频、音频与成片
```

### 核心数据模型

| 表 / 模块 | 作用 |
|---|---|
| `projects` | 项目标题、所有者、创建与更新时间；所有业务数据都挂在项目下 |
| `snapshots` / `lineage` | 每一步产物的版本、父快照和影响范围；用于过期判断与回溯 |
| `ref_images` | 本地参考图台账，只存 `vaultKey`、SHA-256、归属和元数据 |
| `generation_tasks` / `generated_assets` | 图片与视频任务状态、历史候选、采用状态和私有媒体文件 |
| `generation_batches` | 图片/视频批次、媒体类型、优先级、并发、暂停状态、预算预留和幂等关系 |
| `timeline_drafts` / `timeline_versions` | 按集时间线草稿与确认后的不可变版本 |
| `voice_profiles` / `project_bgm_tracks` | 项目角色系统音色绑定与已确认授权的配乐轨 |
| `video_renders` | MP4、SRT、manifest 的渲染状态、版本和私有文件记录 |
| `video_delivery_*` | 发布包、交付项、审片链接、时间点批注和审片结论 |
| `video_publish_*` | 人工发布记录、作品链接、播放、互动和成本快照 |
| `canvas_graphs` / `agent_action_runs` | 编排画布状态与 Agent 执行/回滚记录 |
| `text_generation_checkpoints` | 分集/分镜的输入签名、批次游标、已生成内容和稳定 stamp |
| `users` / `login_codes` / `email_login_codes` / `auth_sessions` | 邮箱或手机号用户、验证码哈希和可撤销会话 |
| `project_context` | 项目级 Brief、视觉宪法、集数与乐观锁版本 |
| `project_decisions` | 结构化创作决策、候选方案、理由、状态、锁定和影响范围 |
| `project_judgments` | 项目级判断日志与决策关联 |
| `canon_entities` | 项目内角色、地点、道具和关系实体 |
| `canon_facts` | 实体在指定集数区间内成立的连续性事实 |
| `schema_migrations` | 数据库迁移版本记录 |
| `auth_rate_limits` | 验证码发送的 IP、全站窗口起点与计数；跨服务重启保留 |
| `project_shares` | 只读审阅 token 哈希、有效期、撤销与最后访问时间 |
| `push_subscriptions` | 当前 owner 的设备推送订阅，endpoint 幂等更新 |
| `personal_skills` / `personal_skill_versions` | 个人创作方法主表与不可变版本；项目只绑定明确版本 |
| `project_skill_bindings` | 项目采用的 Skill 版本与采用人，避免升级 Skill 后历史项目被静默改写 |
| `entity_comments` | 锚定角色、地点、分集或镜头稳定 id 的批注与处理状态 |
| `reusable_assets` | 跨项目角色、地点和视觉宪法文本资产；剔除图片二进制与本地路径 |
| `project_agent_threads` / `project_agent_messages` | 同项目多会话与消息隔离，项目事实仍共享 |
| `project_branches` | 从真实快照创建的分支记录与基线血缘 |
| `project_branch_context` | 海外分支的市场、平台、评级、字幕规则、改编 Brief 与乐观锁版本 |
| `project_branch_glossary` | 分支级术语、人物译名、锁定状态和备注 |
| `project_branch_canon_facts` | 市场专属 Canon 事实，与全球 Canon 分开保存 |
| `localization_runs` | 本地化长任务输入签名、游标、已产内容与恢复状态 |
| `localization_audits` | 术语、红线、字幕、Canon 等本地化审校报告 |
| `usage_log` | 按身份、步骤、日期的额度流水与全站熔断依据 |

**为什么是 DeepSeek**，只看两条：

- **上下文**。第三步的输入是「一句话想法 + 全部角色（每人 6 个字段）+ 三幕大纲（含情节点）」，
  输出总集数由用户选择（6–120，默认 30）、每集三个字段。这里要防的是**输出被 `max_tokens`
  截断、JSON 只写了一半**——所以服务端按**每批 10 集**生成（10 是内部批次大小，不是总集数上限），
  单批预算随集数增长（封顶 8000），后一批带上前文摘要承接；路由的 `maxDuration` 给到
  600s（60 集约 6 批）。
- **成本**。一次完整生成（三步全走）在万级 token，按官网单价折下来是分币级别。
  单价低是「入参硬上限」这条敢成立的前提（见「稳健性设计」第 7 条）：
  单次成本压得住，才敢不做限流、只卡单次入参规模。

**没做的事**：没做多模型路由，没给每一步挑不同的模型，没做 RAG。
这个阶段要验证的是「分层工作流」这个产品假设，不是模型能力上限；
每加一层抽象都得有对应的验证收益才值得。

**为什么把模型名抽成配置**：调用走 OpenAI 兼容协议，供应商地址和模型名全在环境变量里。

```bash
# 例如换成火山方舟的豆包，改 .env.local 这两项即可
# 具体服务地址与模型名以火山方舟控制台为准
DEEPSEEK_BASE_URL="https://ark.cn-beijing.volces.com/api/v3"
DEEPSEEK_MODEL="<你的推理接入点 ID>"
```

这个决定后来被现实验证了一次：上线后 DeepSeek 官网把 `deepseek-chat` 换成了遗留别名
（当前文档里列的是 `deepseek-flash` 和 `deepseek-v4-pro`），线上暂时还跑得通，
但真要切，改一个环境变量重启即可，代码一行不用动。

### 六个 Prompt

前三个在 `lib/prompts.ts`（创作层），后三个在 `lib/assets/prompts.ts`（资产层）。改提示词不用碰路由和界面代码。

| Prompt | 设计要点 |
|---|---|
| **人物生成** | 要求角色之间有**天然的对立关系**（利益/立场/情感冲突），动机必须能被剧情推动，性格用**行为倾向**描述而不是「善良」「勇敢」这类空词 |
| **三幕大纲** | 按标准三幕结构给每一幕定死功能：第一幕结尾把主角推进无法回头的境地，第二幕中点必须有反转、结尾是最大低谷，第三幕用成长后的方式解决核心矛盾 |
| **分集剧情** | 强调短剧节奏：每集必须有冲突推进、**钩子必须是「未解决的问题」**（新危机爆发/秘密揭开/决定被打断）；冲突强度按选定集数递进：开头抓人、中段升级、末段连续高潮 |
| **视觉定妆** | 把角色外貌、发型、服装、配饰、辨识特征与整体气质编译成稳定英文锚点；字段顺序固定、编译幂等，不重新发明人物，只负责“上妆” |
| **场次剧本** | 按“一场戏 = 一个连续时空”拆分，带集号、地点、出场人物、本场剧情和动作；保证每集有足够场次承接分镜 |
| **分镜** | 每镜带集号、场次、地点、出场角色、动作、景别、运镜、画幅、时长、台词与提示词；逐字注入角色和地点锚点，模型不得重复改写外貌 |

还有一个变体 Prompt 用于「换一个」和「+ 添加角色」——只生成一个角色，并把现有阵容传给模型要求它互补。

判断层不会额外启动一套生成链，而是把结构化上下文注入既有 Prompt：

- 导演意图卡注入人物、三幕、分集等步骤；空表单产生零 prompt 片段，保证与旧行为一致。
- 视觉宪法只注入分镜步骤，和角色锚点互补。
- 第一集 A/B 会额外调用一次；用户选定后才从第 2 集续写。
- 判断日志只取最近 10 条，避免把整段历史塞进上下文。

---

## 项目结构

```
chengju/
├── app/
│   ├── layout.tsx                  # 根布局、字体、元信息、PWA 声明
│   ├── manifest.ts                  # PWA Manifest
│   ├── globals.css                 # 全局基础样式与旧组件兼容层
│   ├── workspace-shell.css         # 确认稿工作区、侧栏、首页、画布与响应式
│   ├── page.tsx                    # 工作台状态编排：六步、项目、任务、恢复、判断层
│   ├── docs/page.tsx               # 使用教程：快速开始、六步、视频、时间线、导出
│   ├── skills/page.tsx             # 创作技能库
│   ├── login/page.tsx              # 邮箱 / 手机号登录
│   ├── localize/[projectId]/       # 短剧出海本地化工作区
│   ├── share/[token]/page.tsx      # 无需登录的只读项目审阅页
│   └── api/
│       ├── auth/                   # 验证码登录、refresh、设备会话、logout
│       ├── characters/             # ① 核心人物
│       ├── acts/                   # ② 三幕大纲
│       ├── episodes/               # ③ 分集：分批、SSE、断点续跑
│       ├── visual/                 # ④ 视觉定妆
│       ├── scenes/                 # ⑤ 场次与地点锚点
│       ├── shots/                  # ⑥ 分镜：按场次分批、SSE、断点续跑
│       ├── projects/               # 项目创建 / 列表 / 改名 / 删除
│       ├── snapshots/              # 快照读取与手工保存
│       ├── impact/                 # 上游改动影响范围
│       ├── refs/                   # 本地参考图台账，只收引用与指纹
│       ├── generations/            # 关键帧任务、历史资产、回选
│       ├── generated-assets/       # 私有图片 / 视频 / 音频响应
│       ├── video/generations/      # 镜头视频任务、批量提交与轮询
│       ├── video/renders/          # 时间线渲染、MP4/SRT/manifest 下载
│       ├── audio/tts/              # 对白 TTS 与批量 TTS
│       ├── audio/bgm/              # 项目配乐轨与文件
│       ├── audio/voice-profiles/   # 角色系统音色绑定
│       ├── timelines/              # 按集时间线草稿、版本与素材顺序
│       ├── push/subscription/      # Web Push 订阅
│       ├── agent/                  # AI 场记的一次模型往返
│       ├── assistant/              # 单镜助手
│       ├── asset-match/            # 无名图片的 AI 认图兜底
│       ├── ideas/                  # 想法联想与题材推荐
│       ├── sample/                 # 示例项目
│       ├── project-shares/         # 创建只读审阅链接
│       ├── share/[token]/          # 公开读取审阅文本，不返回私有资产
│       ├── export/                 # 导出清单
│       ├── quota/                  # 额度查询
│       └── health/                 # 健康检查
├── components/
│   ├── SideNav.tsx                 # 大屏完整目录 / 中等桌面图标轨
│   ├── DocsGuide.tsx               # 工作型教程与真实界面标注
│   ├── SignalOverview.tsx          # 项目状态总览
│   ├── ProjectCanvas.tsx           # 项目画布与搜索/筛选
│   ├── IdeaPanel.tsx               # 想法输入与生成入口
│   ├── StepPills.tsx               # 顶部六步胶囊
│   ├── StepSection.tsx             # 步骤外壳与运行态
│   ├── CharacterList.tsx           # 人物行
│   ├── ActList.tsx                 # 三幕大纲
│   ├── EpisodeList.tsx             # 分集、A/B 与续写
│   ├── SceneList.tsx               # 场次与地点
│   ├── ShotList.tsx / ShotCard.tsx # 分镜卡片、台词、景别、运镜、参考图
│   ├── ShotVideoPanel.tsx          # 镜头视频、候选采用与批量任务
│   ├── EpisodeTimelinePanel.tsx    # 时间线、TTS、BGM、SRT 与成片渲染
│   ├── KeyframePanel.tsx           # 通义关键帧、历史回选、任务状态
│   ├── GenerationTaskPanel.tsx     # 任务中心、单条/批量重试
│   ├── VisualAnchorPanel.tsx       # 定妆与批量出图工具箱
│   ├── BriefCard.tsx               # 导演意图卡
│   ├── LookBookCard.tsx            # 视觉宪法
│   ├── VariantPicker.tsx           # A/B 选择
│   ├── JudgmentLogPanel.tsx        # 判断日志
│   ├── PacingCurve.tsx             # 节奏曲线
│   ├── AgentDock.tsx               # AI 场记
│   ├── VaultPanel.tsx              # 本地图库
│   ├── AuthButton.tsx              # 登录与账号
│   ├── ProjectReview.tsx           # 只读审阅页
│   ├── PwaInstallButton.tsx        # PWA 安装入口
│   └── PushNotificationButton.tsx  # 通知开关
├── lib/
│   ├── auth/                       # 验证码、用户、会话、项目认领
│   ├── agent/                      # ReAct 循环、工具 schema、消息协议
│   ├── assets/                     # 资源、锚点、血缘、本地图库、审阅分享、SQLite 读写
│   ├── generation/                 # 通义关键帧、任务、文件、检查点、导出
│   ├── video/                      # MiniMax 视频任务、下载、重试与渲染
│   ├── audio/                      # TTS、系统音色与 BGM
│   ├── timeline/                   # 按集时间线草稿、版本与 FFmpeg 渲染计划
│   ├── push/                       # 订阅、通知内容、发送与失效清理
│   ├── deepseek.ts                 # JSON / 流式 / 工具调用 / 超时 / 重试
│   ├── partial-json.ts             # 从半截 JSON 中提取已闭合元素
│   ├── prompts.ts                  # 创作层 Prompt
│   ├── brief.ts / look.ts          # 意图卡与视觉宪法
│   ├── pacing.ts / judgment-log.ts # 节奏曲线与判断日志
│   ├── session.ts                  # 匿名会话 owner
│   ├── quota.ts                    # 额度权重、日切与全站熔断
│   └── api.ts / validate.ts        # 统一信封、入参校验、SSE 客户端
├── specs/                          # 能力规格：认证、检查点、任务恢复、PWA、推送等
├── tests/                          # 全量 node:test 回归与协议测试
├── public/                         # sw.js、offline.html、图标等静态资源
├── proxy.ts                        # 匿名会话 Cookie 注入（Next.js 16 代理层）
├── deploy/
│   ├── nginx-veyatv.com.conf      # Nginx 站点配置（香港服务器，反代 3001）
│   └── cicd-deploy.sh              # 服务器端部署脚本：停服 → 构建 → 启动
├── .github/workflows/deploy.yml    # push main 自动部署
├── ecosystem.config.cjs            # PM2 进程配置（应用跑在 3001）
└── .env.example                    # 环境变量模板
```

---

## 接口与数据结构

除 SSE 和私有图片响应外，业务接口统一返回信封格式：

```jsonc
// 成功
{ "success": true, "data": { ... }, "error": null }
// 失败
{ "success": false, "data": null, "error": "给用户看的中文提示" }
```

| 方法 | 路径 | 请求体 | 返回 |
|------|------|--------|------|
| GET | `/api/projects/[id]/context` | — | 项目 Brief、LookBook、集数和版本；无记录时为 null |
| PUT | `/api/projects/[id]/context` | `{ brief, look, episodeCount, version? }` | 创建或更新项目上下文；过期 version 返回 409 |
| GET / POST | `/api/projects/[id]/decisions` | `GET` 无；`POST` 决策对象 | 读取决策与判断日志；创建结构化决策 |
| PATCH | `/api/projects/[id]/decisions/[decisionId]` | `{ status, chosenValue, reason, locked, unlock? }` | 更新状态；锁定决策需显式 unlock |
| GET / POST | `/api/projects/[id]/judgments` | `{ step, action, reason? }` | 读取或追加判断日志 |
| GET / POST | `/api/projects/[id]/canon` | `{ kind, name, field, value, validFromEpisode, validToEpisode }` | 读取 Canon、冲突并创建事实 |
| GET / POST | `/api/personal-skills` | `POST` 名称、主文档、验收标准等 | 列举或创建个人 Skill v1 |
| POST | `/api/personal-skills/[id]/versions` | 新一版主文档、规则与验收标准 | 发布不可变新版本 |
| GET / PUT | `/api/projects/[id]/skill` | `{ skillId, version }` | 读取或绑定项目采用的 Skill 版本；变化写判断日志 |
| GET / POST | `/api/projects/[id]/comments` | `{ targetType, targetId, body }` | 按稳定实体读取或创建批注 |
| PATCH | `/api/projects/[id]/comments/[commentId]` | `{ status, body? }` | 处理或更新批注 |
| GET / POST | `/api/asset-library` | `{ projectId, assetType, name, sourceAssetId, content }` | 跨项目保存角色、地点、视觉宪法文本资产 |
| GET / POST | `/api/projects/[id]/threads` | `{ title? }` | 列举或新建项目 Agent 会话 |
| GET | `/api/projects/[id]/threads/[threadId]` | — | 读取单个会话和消息 |
| POST | `/api/projects/[id]/threads/[threadId]/messages` | `{ role, content }` | 追加用户或 Agent 消息 |
| GET / POST | `/api/projects/[id]/branches` | `{ name, baseSnapshotId, note? }` | 读取或创建版本分支记录 |
| GET / POST | `/api/projects/[id]/localization/branches` | `{ name, baseSnapshotId, market, locale }` | 读取或创建真实海外工作分支 |
| GET / PUT | `/api/projects/[id]/localization/branches/[branchId]/context` | 市场、平台、评级、改编 Brief、字幕规则 | 保存分支级本地化上下文，带乐观锁 |
| GET / PUT | `/api/projects/[id]/localization/branches/[branchId]/glossary` | `{ source, target, kind, locked }` | 读取或更新 Localization Bible |
| GET / POST | `/api/projects/[id]/localization/branches/[branchId]/canon` | Canon 事实 | 读取全球继承事实和分支事实，或保存市场 Canon |
| POST | `/api/projects/[id]/localization/branches/[branchId]/localize` | `{ sourceSnapshotId, resume? }` | SSE 分批本地化，支持断点恢复，不自动写快照 |
| POST | `/api/projects/[id]/localization/branches/[branchId]/confirm` | `{ sourceSnapshotId, items }` | 用户确认后写入海外分支快照 |
| GET / POST | `/api/projects/[id]/localization/branches/[branchId]/audit` | `{ sourceSnapshotId, items }` | 读取最新或运行本地化审校 |
| POST | `/api/projects/[id]/localization/branches/[branchId]/visual` | `{ commit?, suggestions? }` | 分析或确认视觉本地化修正 |
| POST | `/api/projects/[id]/localization/branches/[branchId]/delivery` | `{ title, sourceSnapshotId, items }` | 生成字幕、配音稿、术语表和本地化 manifest |
| GET | `/api/projects/[id]/localization/backup` | — | 完整备份海外分支、Context、术语、Canon、运行和审计 |
| GET | `/api/projects/[id]/acceptance` | — | 10 集生产链只读验收：人物、分集、定妆、场次、分镜、首帧、视频、渲染、交付、任务健康及按顺序排列的修复队列 |
| GET | `/api/projects/[id]/storyboard-preview` | — | 用已采用视频和首帧生成 30～45 秒动态分镜计划；不足时返回真实缺口和验收修复动作 |
| GET / POST | `/api/projects/[id]/storyboard-exports` | `{ includeNarration, includeBgm }` | 导出带自动配音、系统 BGM、字幕和 MP4 的动态分镜；不可用能力明确降级 |
| GET | `/api/projects/[id]/progress` | — | 统一返回六步、生产阶段、完成度、唯一阻断和下一步 |
| POST | `/api/projects/[id]/agent-commands` | `{ command, payload, confirmed }` | 用户确认后执行快速试片、图像批量、批量返修或画布动作 |
| POST | `/api/mcp` | MCP JSON-RPC：`initialize`、`tools/list`、`tools/call` | 仅提供项目摘要和只读能力，不开放写入 |
| POST | `/api/auth/email/request-code` | `{ email }` | 发送邮箱验证码；仅本机开发且显式开启时返回 `devCode` |
| POST | `/api/auth/email/verify-code` | `{ email, code, client?, deviceName? }` | Web 设置 HttpOnly Cookie；App 返回 Access/Refresh Token |
| POST | `/api/auth/request-code` | `{ phone }` | 发送登录验证码；仅本机开发且显式开启时返回 `devCode` |
| POST | `/api/auth/verify-code` | `{ phone, code, client?, deviceName? }` | Web 设置 HttpOnly Cookie；App 返回 15 分钟 `accessToken` 与 30 天 `refreshToken` |
| GET | `/api/auth/session` | — | `{ user }`；未登录为 `null` |
| POST | `/api/auth/logout` | — | 撤销当前会话并清除 Cookie |
| POST | `/api/auth/refresh` | `{ refreshToken }` | App 换取新的短期 access token，同时轮换 refresh token；旧 refresh token 立即失效 |
| GET | `/api/auth/sessions` | — | 按最后活跃时间返回当前账号的设备会话 |
| DELETE | `/api/auth/sessions` | `{ sessionId }` | 撤销指定设备会话 |
| GET | `/api/admin/product-metrics` | — | 管理账号只读查看快速试片耗时、失败/卡住状态及交付、发布转化；不返回想法或项目标题 |
| POST | `/api/ideas` | `{ idea, genre, count? }` | 想法联想与题材推荐 |

| POST | `/api/characters` | `{ idea, mode?, existing? }` | `{ characters: Character[] }` |
| POST | `/api/acts` | `{ idea, characters }` | `{ acts: Act[] }` |
| POST | `/api/episodes` | `{ idea, characters, acts, count, start?, resume? }` | **SSE 事件流**，支持分批与断点续跑 |
| POST | `/api/visual` | `{ projectId?, idea, characters }` | `{ visualCharacters, imagePrompts }` |
| POST | `/api/scenes` | `{ projectId?, idea, characters, episodes }` | `{ scenes: Scene[] }` |
| POST | `/api/shots` | `{ projectId?, idea, characters, acts, scenes, visualCharacters, resume? }` | **SSE 事件流**，按场次分批并保持镜号连续 |
| POST | `/api/assistant` | `{ shot, question }` | 单镜改写建议，可选择应用 |
| POST | `/api/agent` | `{ messages, tools? }` | AI 场记的一次模型往返 |
| POST | `/api/asset-match` | `{ characters, files, genre }` | 文件名到角色的 AI 认图建议，不接收图片 |
| POST | `/api/projects` | `{ title }` | `{ project }` |
| GET | `/api/projects` | — | 当前 owner 可访问的项目 |
| PATCH | `/api/projects` | `{ id, title }` | 项目改名 |
| DELETE | `/api/projects?id=` | — | 删除项目并级联清理快照、任务、台账与文件 |
| GET | `/api/snapshots` | `?projectId=&kind=` | `{ snapshots: Snapshot[] }`（version 倒序） |
| POST | `/api/snapshots` | `{ projectId, kind, payload, parents? }` | 手工保存一版快照并连接血缘 |
| GET | `/api/impact` | `?snapshotId=` | `{ affected: Snapshot[] }`（含多层下游） |
| GET | `/api/refs` | `?projectId=` | `{ refs: RefImageMeta[] }` |
| POST | `/api/refs` | `{ projectId, refs: [{ vaultKey, fileHash, ownerType, ownerId, ... }] }` | `{ refs, saved }`；**带二进制字段直接 400** |
| GET | `/api/generations` | `?projectId=&targetType=&targetId=` | `{ tasks, assets }`；先恢复超时任务，再返回当前 owner 数据 |
| POST | `/api/generations` | `{ projectId, targetType, targetId, prompt, aspect }` | `{ task, asset, referenceCount }`；服务端自动选择项目已采用关键帧，不接受浏览器密钥或模型配置 |
| PATCH | `/api/generations` | `{ projectId, assetId }` | `{ asset }`；在历史关键帧里回选一版 |
| POST | `/api/generation-batches/image` | `{ projectId, targets, look, idempotencyKey, priority? }` | 创建持久化图像批次；整批额度预检后立即返回批次，由服务端 Worker 消费 |
| GET / PATCH | `/api/generation-batches/:batchId` | `GET ?projectId=`；`PATCH { projectId, action }` | 读取进度、队列位置和剩余时间；支持暂停、恢复、取消、失败重试和调整优先级 |
| GET | `/api/generated-assets/:id` | — | 私有图片响应；校验项目归属后返回 PNG/JPEG/WebP |
| GET | `/api/video/generations` | `?projectId=&targetId=` | 视频任务、候选资产与批次；读取前会收敛供应商状态 |
| POST | `/api/video/generations` | `{ projectId, targetId, prompt, model?, resolution?, duration?, sourceAssetId?, maxBudgetMicros }` | 提交首帧驱动或文生视频任务，返回任务与批次；付费前校验预算 |
| PATCH | `/api/video/generations` | `{ projectId, action, assetId? / taskId? }` | 采用候选、取消任务或重试失败任务 |
| GET / POST | `/api/timelines/[episode]` | `GET ?projectId=`；`POST { projectId }` | 读取时间线草稿与历史版本，或按集初始化时间线 |
| PUT | `/api/timelines/[episode]/draft` | `{ projectId, expectedRevision, payload }` | 保存按集时间线草稿；revision 冲突返回 409 |
| GET / POST | `/api/audio/tts` | `GET ?projectId=`；`POST { projectId, shotId, maxBudgetMicros }` | 读取对白音频任务，或为指定镜头生成 TTS |
| POST | `/api/audio/tts/batch` | `{ projectId, episode, maxBudgetMicros }` | 按集批量生成有台词镜头的对白音频 |
| GET / POST | `/api/audio/voice-profiles` | `{ projectId, characterId, voiceId }` | 读取或绑定角色系统音色；不支持声音克隆 |
| POST | `/api/video/renders` | `{ projectId, episode, timelineVersionId, qualityProfile?, exportPreset? }` | 按预览版 / 交付版和竖屏 / 横屏 / 方形提交 MP4/SRT/manifest 渲染 |
| POST | `/api/video/smart-render` | `{ projectId, episode, qualityProfile, exportPreset }` | 自动采用视频、补齐 TTS、匹配 BGM、固化新版本并加入渲染队列 |
| GET | `/api/video/renders/[id]` | — | 渲染状态；完成后可分别下载 MP4、SRT 和 manifest |
| POST | `/api/video/renders/[id]/approval` | `{ projectId, action, note? }` | 提交审核、审核通过或退回修改 |
| POST | `/api/video/delivery-packages` | `{ projectId, title, scope, platform, subtitleMode, items }` | 创建单集或整季发布包，后台生成字幕、封面和 ZIP |
| GET | `/api/video/delivery-packages/[id]` | `?projectId=` | 读取交付包、发布记录、审片状态和播放汇总 |
| GET | `/api/video/delivery-packages/[id]/file` | `?projectId=&kind=&itemId=` | 下载交付 ZIP、manifest、视频、字幕或封面 |
| POST | `/api/video/delivery-packages/[id]/review-links` | `{ projectId, reviewerName, roleLabel }` | 生成一次性审片链接，Token 只存哈希 |
| GET / POST | `/api/reviews/[token]` | GET 审片数据；POST feedback / decision | 公开审片、时间点批注与通过 / 退回 |
| POST | `/api/video/delivery-packages/[id]/publish-records` | `{ projectId, itemId, platform, status, publishedUrl? }` | 保存真实发布记录 |
| POST | `/api/video/publish-records/[id]/metrics` | `{ views, views3s, completionRate, costUnits }` | 回填播放与成本数据 |
| GET | `/api/push/subscription` | — | 返回 VAPID 公钥与当前设备订阅状态 |
| POST | `/api/push/subscription` | `{ subscription }` | 保存或幂等更新当前设备订阅 |
| DELETE | `/api/push/subscription` | `{ endpoint }` | 关闭当前设备通知 |
| POST | `/api/sample` | — | 创建/载入示例项目，不消耗额度 |
| GET | `/api/export` | `?projectId=` | `{ manifest: { project, latest, refs, exportedAt } }` |
| POST | `/api/project-shares` | `{ projectId }` | 生成 7 天只读审阅链接，并撤销该项目旧链接 |
| GET | `/api/share/[token]` | — | 无需登录读取故事 + 六步文本快照；不返回本地图库、生成文件或 owner |
| GET | `/api/quota?episodeCount=30` | — | 统一额度快照、三档集数估算、媒体成本与价格版本 |
| GET | `/api/health` | — | 服务健康检查 |

登录界面使用独立页面 `/login?next=...`，不从工作台弹出覆盖内容的 modal。`next` 只接受站内路径，登录成功后返回原来的步骤。

项目条可生成 `/share/:token` 只读审阅链接。token 只保存哈希、7 天有效、重新生成会撤销旧链接；审阅页只开放故事和六步文本产物，不提供编辑或私有资产。

`mode` 为 `'single'` 时只生成 1 个角色（用于「换一个」和「添加角色」），此时需要传 `existing` 作为已有阵容，让模型避开功能重复。

### 分集与分镜走 SSE

一次性接口返回 JSON 信封；分集和分镜返回 `text/event-stream`。总集数仍由用户选择（6–120，默认 30）；服务端分集每批处理 10 集，分镜按场次分批，二者都支持中断后续跑：

| 事件 | 载荷 | 说明 |
|------|------|------|
| `episodes` / `shots` | `{ episodes?: Episode[]; shots?: Shot[] }` | 已生成的部分结果，每次都是**全量**，不是增量 |
| `done` | 同对应步骤的全量结果 | 最终结果，以这一份为准 |
| `error` | `{ error: string }` | 生成中途失败，按普通错误提示处理 |
| `resume` | `{ available, cursor }` | 当前请求从检查点恢复，告知下一批起点 |

**为什么每次都推全量**，而不是只推新增的那几集：`normalizeEpisodes` 按数组下标定集数，只喂新增部分的话每批都会从第 1 集重新编号。

**错误分两段**：入参校验失败时流还没建立，返回的仍是普通 JSON 信封（HTTP 4xx）；流已经开始之后才失败，才走 `error` 事件。`lib/api.ts` 的 `postSse` 把这两种情况都归一成抛异常，调用方的 catch 写法和 `postJson` 一致。

**断点续跑**：分集和分镜各自保存一份 checkpoint，记录输入签名、下一批游标、已生成内容和稳定 stamp。只有项目、生成类型和输入签名都一致时才复用；全部成功或用户主动重新生成后，旧 checkpoint 失效。checkpoint 只是恢复机制，不进入正式快照和版本血缘。

```ts
interface Character {
  id: string
  name: string         // 姓名
  identity: string     // 身份
  personality: string  // 性格
  motivation: string   // 核心动机
  arc: string          // 人物弧光
}

interface Act {
  id: string
  key: 'setup' | 'conflict' | 'resolution'
  title: string        // 如「第一幕 · 铺垫」
  summary: string      // 剧情梗概
  beats: string[]      // 关键情节点
}

interface Episode {
  id: string
  number: number       // 集数
  title: string        // 标题
  synopsis: string     // 剧情梗概
  hook: string         // 结尾钩子
}
```

---

## 认证与项目归属

不登录也能完整使用，但匿名数据需要绑定到一个浏览器身份：

- `proxy.ts` 为首次访问设置高熵 `chengju_sid` Cookie；本地开发使用稳定会话，避免重启后项目丢失。
- Web 默认使用邮箱验证码登录；验证码只保存哈希，5 分钟有效，并有发送冷却和小时上限。
- 邮箱登录不依赖短信供应商。生产环境通过 Resend 发信，发件域名必须完成 SPF、DKIM 和 DMARC 配置；未配置或发送失败时不会返回开发验证码。
- 验证码发送另有持久化风控：只信任 Nginx 写入的 `X-Real-IP`，同一 IP 每 10 分钟最多 5 次、每 24 小时最多 20 次，全站每 24 小时最多 200 次；窗口计数写入 SQLite，服务重启不清零。
- 手机号验证码接口保留兼容，短信供应商未接入时不对外展示为默认入口。
- Web 使用 HttpOnly refresh session；App 使用 15 分钟 access token 访问业务接口，过期后用 refresh token 换新。每次刷新都会轮换 refresh token，旧值立即失效。两者读取同一批项目。
- 账号页列出当前账号的活跃设备，可单独撤销其他会话；撤销后对应 access 与 refresh token 都立即失效。
- 首次登录只认领当前匿名会话的项目和推送订阅，不会碰其他匿名会话的数据。
- 项目、快照、关键帧任务、生成资产和推送订阅都按 owner 校验；未登录时 owner 是匿名会话，登录后是用户 id。

当前边界：邮箱登录代码已完成，生产发件密钥和真实收件验收待完成；正式短信通道仍未接入；没有团队成员、组织、角色权限后台；本地图库和相册原图不跨设备同步。

---

## 生成任务与恢复

### 长文生成：checkpoint 续跑

分集和分镜都可能跑几分钟，因此不能只靠一次 HTTP 请求完成：

- 用户选择的总集数可以是 6–120；分集只把每批 10 集作为内部生成单位，分镜按场次分批，前一批的摘要会传给下一批。
- 每批成功后写入 `text_generation_checkpoints`，记录输入签名、下一批游标、已生成内容和稳定 stamp。
- 中途失败、取消或连接断开时保留 checkpoint；用户再次点生成时，前端带上 `resume` 标记，从已完成批次之后继续。
- 人物、大纲、场次等输入变化后，签名不一致，旧 checkpoint 自动失效并从头上生成。
- checkpoint 不是正式快照，不参与版本和血缘；正式结果仍只在全部完成后落快照。

### 关键帧任务：状态机与超时恢复

通义关键帧使用 `queued → running → succeeded / failed / canceled` 状态机：

- 生成任务、模型、Prompt hash、参考图数量和输出资产都入库；历史关键帧可以回选和采用。
- 取消只会停止等待，不会把未完成的远端任务写进项目；远端可能仍会完成，文案会明确说明。
- 读取任务列表时会把超过安全时限的 `queued / running` 任务标成失败，避免刷新后永远停在“运行中”。
- 任务中心支持目标去重、单条重试和确认后的串行批量重试。
- 成功和失败都会触发 Web Push；用户主动取消不推送，推送失败不影响生成结果落库。

---

## PWA 与通知

- `manifest.webmanifest`、Service Worker、离线页和六步深链已经接入；可以安装到桌面或主屏。
- Service Worker 不缓存 `/api/`、个人图片或生成资产，只缓存同源静态资源和离线兜底页。
- 通知权限必须由用户点击后请求，不会自动弹窗。
- VAPID 私钥只在服务端；订阅按 owner 保存，endpoint 幂等更新，404/410 会清理失效订阅。
- 通知只包含任务结果和可跳转的步骤，不包含 API Key、Prompt 全文或服务器路径。

---

## 测试

```bash
npm test        # 全量用例，全部通过
```

测试使用 Node 内置的 `node:test`，没有引入 Jest、Vitest 等测试框架。`tests/run.mjs`
统一启动测试进程；`tests/loader.mjs` 补上 Next 的裸模块说明符、`@/` 路径别名和
TypeScript 省略扩展名，所以可以直接测试路由导出函数，不必为了可测性改业务代码。

测试还覆盖测试库隔离和生成目录清理，避免并行测试互相污染。

| 覆盖区域 | 代表用例 |
|---|---|
| 模型协议 | `agent-loop`、`agent-tools`、`agent-wire`、`assistant`、`ideas`、`asset-match` |
| 资产一致性 | `anchors`、`shots`、`place-anchor`、`place-ref`、`auto-attach` |
| 版本与血缘 | `graph`、`impact`、`assets`、`kinds`、`resume` |
| 生成任务 | `generation-api`、`generation-repo`、`generation-checkpoint`、`generation-task-recovery`、`generation-task-center` |
| 关键帧与导出 | `generation-aliyun`、`generation-files`、`generation-export`、`export`、`workorder`、`chaining` |
| 认证与隔离 | `auth-api`、`auth-service`、`auth-ui`、`session`、`project-access`、`projects` |
| PWA 与推送 | `pwa`、`web-push-api`、`web-push-repo`、`web-push-service`、`web-push-ui` |
| 交互与回归 | `step-isolation`、`steps-six`、`signal-desk`、`home-layout`、`canvas-view`、`information-hierarchy` |
| 数据安全与分享 | `project-share`、`project-share-api`、`refs-export`、`vault`、`test-isolation`、`run-artifacts` |

---

## 稳健性与恢复设计

大模型、长任务和本地资产都不稳定，系统在以下位置做了兜底：

1. **JSON 解析兜底**（`lib/deepseek.ts`）：直接解析 → 去代码围栏 → 截取最外层对象/数组；解析失败会自动重试一次，Key 错误、429、超时这类重试无意义的问题直接返回。
2. **字段整形**（`lib/normalize.ts`）：漏字段、错误枚举、被多包一层的数组、非法集号和镜号都在纯函数层补齐；集数和镜号优先按数组下标重算，不信任模型自报编号。
3. **锚点安全网**：Prompt 禁止模型复述角色外貌，`normalizeShots` 仍会把角色锚点逐字注入；地点锚点只在名称精确命中时注入，宁可没有，也不挂错房间。
4. **token 与批次预算**：场次 16000、分镜按场次分批、分集每批 10 集。这里踩过真实事故：`maxTokens` 太小会把 JSON 拦腰截断，表现为“模型不听话”，实际是输出预算不足。
5. **SSE 两段式错误**：流建立前失败返回普通 JSON 信封；流建立后失败补发 `error` 事件。响应头带 `X-Accel-Buffering: no`，Nginx 不能压缩 `text/event-stream`。
6. **请求取消与请求纪元**：每个长任务有 `AbortController`；清空、切换项目或重新生成后，旧请求返回的结果按 epoch 丢弃，不会把新页面覆盖回旧内容。
7. **断点续跑**：分集和分镜每批成功后保存 checkpoint；输入签名不一致自动失效，成功完成后清理；用户主动“重新生成”不续跑旧批次。
8. **快照与血缘**：每一步正式产物落快照，下游记录父快照 id；过期不等于清空，影响范围沿血缘反向查询。
9. **关键帧任务恢复**：读取任务列表时把超过安全时限的 queued/running 任务恢复为 failed；活跃任务不误判，终态任务不重复处理。
10. **持久化图像生产队列**：批量定妆、场景图和首帧先写入 `generation_batches` / `generation_tasks`，服务端 Worker 按批次优先级和全局/模型并发消费。上游 429、5xx 和网络错误自动退避重排；页面关闭后任务继续，服务重启后恢复 queued/running 任务。批次可暂停、恢复、取消和重试失败项。
11. **入参与额度硬上限**（`lib/validate.ts` / `lib/quota.ts`）：所有生成动作共用一个余额；文本、Agent、小说、图片、视频、TTS 与成片统一预扣，成功结算，供应商失败、超时或取消时释放。普通 Agent 每轮最多 3 单位，额度按北京时间切日并有全站熔断。图像短时限流按“批次提交次数”计算，不按图片张数卡住大批次。
12. **身份与数据隔离**：匿名会话和登录用户都解析成统一 owner；项目、快照、任务、关键帧、批次操作和推送订阅按 owner 校验。本地参考图像素不进入服务端。
13. **PWA 与推送边界**：Service Worker 不缓存 `/api/`、个人图片和生成资产；推送订阅只接受 HTTPS 浏览器端点，失效订阅会被清理，推送失败不影响生成结果。

---

## AI 编程怎么参与开发

这个项目的代码**主要由 AI 编程助手完成**，我的工作是定方案、写 Prompt、验收纠偏。

**我定的部分：**

- **产品方案**：为什么拆成两层六步、每步之间靠什么传递上下文、哪些地方必须留人工判断
- **Prompt 设计**：每一步给模型什么角色、什么约束、什么输出格式，全部集中在 `lib/prompts.ts`
- **交互取舍**：上游改了只提示过期、不自动清空下游；生成中允许「清空重来」，用请求纪元把过期响应丢掉

**实现交给 AI，我负责验收。** 需求描述清楚之后，项目搭建、界面、接口调用、状态管理由 Claude Code 一次写出，我在跑通和审查的过程中发现问题再让它改。

**验收中发现并修掉的问题：**

- **Prompt 太泛，人物立不住**：第一版角色动机写出来是「想要成功」这种正确的废话。改法是要求动机必须说明「最想要什么、为什么」，性格必须写成能指导表演的**行为倾向**（「遇事先算成本，被逼到绝路才肯拼命」），而不是形容词
- **模型会用描述性的话糊弄钩子**：分集 Prompt 加了一条硬约束——钩子要写清最后一秒发生了什么，**不许写「留下悬念」「引发观众好奇」这种描述钩子的话**。不写死这条，模型会用一句套话把任务标记成完成
- **上线才暴露的问题**：Nginx 的 `proxy_read_timeout` 默认 60s，小于应用里 240s 的单批模型超时，本地怎么跑都正常、长分集一上线就 504；`git reset --hard` 会覆盖正在执行的部署脚本，所以脚本先把自己复制到 `/tmp` 再 `exec`。
- **批量任务的状态黑洞**：前端刷新后，原来处于 running 的任务会永远显示“运行中”。后来在读取任务列表时加入超时恢复，并让 checkpoint 负责长文续跑，避免重复消耗前几批 token。

**我的判断**：AI 把「写代码」这一步压缩到几乎不花时间，但**需求描述不清、验收不严，出来的就是能跑但不能用的东西**。上面这些问题没有一个是写完就对的——都是我实际跑起来、看到输出不对才回头改的。

---

## 路线图

「已完成」这一栏会越积越长，所以这里只留**还没做**的，以及明确不做的。

| 方向 | 状态 | 说明 |
|---|---|---|
| 角色定妆图 / 地点场景图 / 镜头首帧 P0 | ✅ 已完成 | 地点场景图可从锚点直接生成，并作为地点重生成与镜头首帧的一致性参考；生成任务入库、历史、采用状态、会话隔离，删除项目时清理文件 |
| 关键帧任务控制 | ✅ 已完成 | 支持停止等待、取消状态和失败重试；取消不会写入关键帧资产 |
| 项目生成任务中心 | ✅ 已完成 | 汇总等待、运行、成功、失败与取消任务；支持目标去重、单条重试和确认后串行批量重试 |
| 持久化图像生产队列 | ✅ 已完成 | 单张快速预览与批量定妆、地点场景、镜头首帧统一通过服务端队列执行；关页继续、刷新恢复、暂停/恢复/取消、优先级、队列位置、预计耗时、失败项重试和上游 429 自动退避均已接入 |
| 分镜制作工作台 | ✅ 已完成 | 集场镜树、镜头卡流、右侧检查器；桌面与手机共用同一镜头数据 |
| 实时编排画布 | ✅ 已完成 | 在制作地图、六步流程之外新增通用编排视图；支持系统/人工节点、拖动、连线、自动保存、revision 冲突保护和同浏览器标签页实时同步；不复制六步正文，也不宣称跨设备协作 |
| 镜头生产质检与批量返修 | ✅ 已完成 | 镜头卡直接标出缺锚点、旧参考、缺图与参数问题；可筛选问题镜头、确定性修复 Prompt 并进入批量返修 |
| 平台导出适配层 | ✅ 已完成 | 通用、即梦、可灵、剪映和结构化 JSON 五种目标；各自提供 Profile、操作说明、纯提示词粘贴文件与差异预检；剪映输出镜头顺序、台词字幕表和稳定 manifest，不伪造私有 `.draft` 工程，不接平台私有 API |
| 生成任务超时恢复 | ✅ 已完成 | 刷新任务列表时把超过安全时限的 queued/running 任务转为 failed；活跃任务和终态任务不误处理 |
| 长剧集分批与断点续跑 | ✅ 已完成 | 总集数支持 6–120（默认 30）；分集内部每批 10 集、分镜按场次分批；checkpoint 记录输入签名和游标，失败后从下一批继续 |
| 分镜按集审阅 | ✅ 已完成 | 分镜按集分组，集头显示镜头数、时长合计、缺图与返修；未标注镜头集中置顶，并可在镜头卡内直接修正集号 |
| 创作上下文服务端持久化 | ✅ 已完成 | Brief、LookBook、集数进入 `project_context`，带版本迁移、项目归属校验、旧 localStorage 自动迁移与 409 乐观锁 |
| 结构化决策与判断日志 | ✅ 已完成 | `project_decisions` / `project_judgments` 落库；Agent 可读历史决策并生成待确认决策卡；锁定决策需显式解锁 |
| Agent Plan / Act / 回滚 | ✅ 已完成 | 镜头与实体修改先显示执行计划；执行时原子写入 before/after 快照和 `agent_action_runs`；Agent 可查看运行记录并回滚，目标已有新版本时返回 409，不覆盖用户后续修改 |
| Canon 连续性事实 | ✅ 已完成 | 角色认知、人物关系、地点和道具按集数区间建模；重叠区间不同值报 error；Agent 可调用 `audit_canon`，项目状态区提供只读冲突面板 |
| Skill 2.0 个人方法包 | ✅ 已完成 | 个人 Skill 支持主文档、参考、阶段规则和验收标准；发版不可变，项目绑定明确版本，变化写判断日志；Agent 可读当前方法 |
| 实体级批注与受控修改 | ✅ 已完成 | 批注锚定角色、地点、分集和镜头稳定 id；Agent 读评论后只生成待确认修改卡，确认后写回对应字段并解决相关批注 |
| 跨项目资产库 | ✅ 已完成 | 角色、地点和视觉宪法可按 owner 跨项目复用；同名保存递增版本，服务端递归剔除图片二进制与本地路径 |
| 多会话与版本分支 | ✅ 已完成 | 同项目可建多个 Agent 会话，消息隔离、项目事实共享；可从真实快照创建带基线版本的分支记录 |
| 全局产物中心 | ✅ 已完成 | 项目条汇总八类产物的最新版本、条目数和更新时间；按真实快照 payload 比较结构/值变化；确认队列同步当前 Agent 会话的待确认卡，点击只打开 Agent，不在抽屉内写入 |
| MCP 只读连接 | ✅ 已完成 | `/api/mcp` 提供 initialize、tools/list 与项目摘要读取；不开放远程写、图片路径、密钥或其它 owner 数据 |
| 短剧出海本地化工作区 | ✅ 已完成 | 独立 `/localize/[projectId]`，支持真实海外分支、市场 Context、术语、分支 Canon、SSE 改编、确认快照、视觉检查、审计和本地化交付包 |
| 海外完整备份与恢复 | ✅ 已完成 | v2 项目包新增可选 `localization` 数据；旧包缺少该字段仍可导入，海外分支快照 ID 与血缘在恢复时重建 |
| PWA 安装基础 | ✅ 已完成 | Manifest、Service Worker、离线兜底、条件安装入口、项目与步骤深链和浏览器历史恢复；不缓存 API、个人图片或生成资产 |
| 只读项目审阅链接 | 🟡 本地完成，待发布 | 7 天有效、重新生成撤销旧链接、无需登录；只开放文本快照，不暴露本地图库、生成文件、额度或任务 |
| Web Push 生成通知 | 🟡 代码完成，待配置 | 用户授权后推送生成成功/失败，点击回到定妆或分镜；VAPID 私钥只在服务端，生产环境需配置密钥 |
| 手机号账号与项目归属 | 🟡 第二阶段完成 | 验证码登录、HttpOnly Web 会话、15 分钟 App Access Token、30 天 Refresh Session、设备会话撤销与项目认领；正式短信通道与 App 真机联调尚未完成 |
| 本地参考图零上传 | ✅ 保持 | 本地图库原图、路径和二进制不上传；仅使用平台已生成且当前项目已采用的关键帧做一致性参考 |
| 本地图库目录直连 | 🟡 自动化通过 | OPFS 目录句柄已验证扫描、缩略图、中文名自动挂图、刷新恢复、移除/恢复、断开后持久化；真实系统目录授权弹窗仍待人工确认 |
| 可灵首尾帧衔接清单 | 📋 计划中 | **通用版已上线**（导出包的 `chaining.txt` + 「复制衔接清单」按钮，即梦/可灵都适用）；可灵界面特有的字段还没摸清，不凭猜测做 |
| 项目包 V3 与导入迁移 | ✅ 已完成 | `chengju.project v3` 统一客户端与服务端结构；v2 → v3 有显式迁移报告，v1 与未来版本安全拒绝；交付包 / 完整备份双模式，含导出报告、可读资产路径、离线分镜与 ZIP 导入 |
| 项目附赠小说稿 | ✅ 已完成 | 中篇 / 标准长篇 / 长连载三档，默认不选择；复用短剧事实，按章低优先级生成，支持暂停恢复、章节版本、去 AI 味候选修订、Markdown / TXT / DOCX / EPUB / ZIP 导出；完整备份默认包含并可恢复 |
| 多项目切换界面 | ✅ 已完成 | 项目条支持新建、切换、重命名、删除与导出备份；未登录按浏览器匿名会话隔离，登录后归属账号 |
| 镜头成本估算 | 🧪 本地实验 | 已实现按可用率、时长、参考图数量估算单镜与整剧成本；尚未进入线上 UI 和正式 Roadmap |
| 多实例与跨节点任务队列 | 📋 待做 | 单机 SQLite 持久图像队列已完成；扩容前仍需迁移 Postgres、跨节点 Worker、Redis 原子限流和多实例任务认领 |
| 导出 PDF | 📋 待定 | 目前是 Markdown + 离线 HTML + CSV，PDF 要不要做还没定 |
| LangGraph 重写执行层 | ❌ 不做 | 六步已是可独立重跑的调用，改成图收益不抵复杂度 |
| 本地参考图服务端存储 | ❌ **永不做** | 违反参考图零上传 |
| 云端关键帧存储 | ✅ **只存生成结果** | 用户主动触发通义万相生成后，新图片存入 `CHENGJU_DATA_DIR/generated`；本地参考图仍不进服务端 |

> 「不做」和「永不做」是认真的。这个项目的生存空间在于**窄**，
> 每加一块都是拿「轻」去换「全」，而「全」已经有人做得更好了（见[竞争格局](#竞争格局为什么这件事还值得做)）。

### 正式上线缺口

状态口径：`✅` 已上线；`🟡` 代码完成但尚未配置、验收或发布；`📋` 尚未开发；`🧪` 仅本地实验；`❌` 明确不做。创作功能和正式上线能力分开判断，避免把“流程能跑通”误认为“产品可以公开运营”。

| 范围 | 状态 | 尚未完成与验收标准 |
|---|---|---|
| 邮箱验证码登录 | 🟡 | 代码、数据库迁移和安全测试已完成；仍需配置 Resend、验证发件域名并完成 QQ/163/Gmail 等真实收件、垃圾箱和延迟验收 |
| 生产短信登录 | 🟡 | 验证码与会话代码已完成；仍需接短信供应商、生产密钥、发送限流、短信防刷、失败告警，并用真实手机号完成登录与退出验收 |
| 验证码发送风控 | ✅ | 邮箱与手机号验证码共用 IP 十分钟/24 小时限额和全站 24 小时预算，计数持久化到 SQLite；代理来源只信任 `X-Real-IP` |
| 通用调用风控与告警 | ✅ | 文本生成、场记、图像、导出、导入统一按 IP、账号与全站窗口持久化限流；429 带 Retry-After，超限写结构化安全日志。Redis 原子限流留给多实例阶段 |
| Web Push 生产通知 | 🟡 | 本地代码闭环已完成；生产 VAPID 密钥、真实浏览器订阅、通知到达、点击回跳和失效订阅清理仍待线上验收 |
| 只读项目审阅链接 | 🟡 | 本地功能与测试已完成；仍需提交、部署，并验证匿名访问、7 天过期、重新生成撤销、私有资产不泄露 |
| 本地目录系统授权 | 🟡 | 扫描、缩略图、中文名挂图和刷新恢复已自动化验证；仍需在真实 Chrome/Edge 的系统目录授权弹窗中完成人工验收 |
| 多实例与跨节点任务队列 | 📋 | 单机 SQLite 持久图像队列、优先级、暂停恢复、失败重试和服务重启恢复已完成；扩容前仍需要 Postgres、跨节点 Worker、Redis 原子限流、任务幂等和多实例恢复 |
| 运维与可观测性 | 🟡 | 已有 SQLite `busy_timeout`、一致性数据库快照、生成媒体备份、SHA-256 manifest、非覆盖恢复 CLI 和部署前完整备份；系统 cron、异地备份、容量监控、服务告警、崩溃监控和正式恢复演练仍待配置 |
| 内容安全与合规 | 🟡 | 已有下载响应 AI 标识、导出包来源清单、可见 AI 声明、本地内容风险预检、隐私/条款/内容规则与举报入口；正式内容审核、人工处置 SLA、版权授权记录与法律文本终审仍待完成 |
| 团队协作 | 🟡 | 个人实体批注、多 Agent 会话、版本分支和可导出的逐镜生产台账已完成；项目成员邀请、审批分配、角色权限和团队操作记录仍待开发 |
| 订阅与支付 | 📋 | 套餐、订单、计费、额度充值、退款和发票能力尚未开发 |
| 原生 App | 📋 | Web/PWA 已具备；原生工作区仍需合并当前 Web 基线，并补 Keychain/Keystore、401 单飞刷新、深链、原生推送、相机/相册和离线草稿 |
| 图生视频与成片交付 | ✅ | 镜头视频、跨镜身份锁定、TTS、BGM、不可变时间线、SRT、manifest、单集成片、一键智能成片、预览 / 交付档位、平台画幅、基础后期、审核流转与逐集串行队列已完成；真实 MiniMax 付费视频、1080×1920 交付成片和审核链路均已验收，仍待首批用户片质验收 |
| 交付中心与轻量发布 | ✅ | 单集 / 整季发布包、字幕烧录、封面、平台预检、审片链接、发布记录、播放指标和台账汇总已完成；真实生产浏览器闭环、桌面与 390px 截图、ZIP 与 FFmpeg 测试通过 |
| 海外平台自动发布 | 📋 | 当前只输出 TikTok / ReelShort / DramaBox 等平台规格和文本交付包，不接私密上传 API、买量、支付或地区运营 |

发布顺序按“真实用户能否安全进入并持续使用”判断：邮箱登录生产配置与收件验收 → 审阅、通知和本地授权的发布验收 → 多实例与运维 → 团队、计费、合规。通用调用风控已覆盖当前单实例生产；短信和微信登录不再阻塞个人开发者的首轮上线。平台内成片已具备工程闭环，但仍需用真实项目和真实付费任务验收画质、时长与混音。

---

## 许可证与自建

### 为什么是 AGPL-3.0

不是随手挑的，和两条硬指标直接相关：

**「本地参考图不上传」这个承诺，只有代码可审计才有意义。** 服务端不接收本地图库参考图像素这件事，
闭源时用户只能选择相信我们；开源后可以直接读 `lib/assets/vault.ts` 和
`app/api/refs/route.ts`，自己确认没有接收图片的通道。

**AGPL 的网络条款挡住「闭源套壳」。** AGPL 第 13 条：通过网络提供服务也构成分发。
谁拿这份代码架站对外服务，就必须公开他的修改。MIT / Apache-2.0 都允许闭源套壳。

> 商标不随许可证授予。「成剧」「chengju」是项目名，改完请换名字。

### 自建（两种方式，按省事程度排）

自建意味着你用自己的 API Key，**不受托管版额度限制**。

#### 方式 A：Node 直接跑（推荐）

> 前置：**Node.js ≥ 22.5**（本地库用的是内置的 `node:sqlite`，所以没有任何
> 需要编译的原生依赖，不需要装数据库）

```bash
git clone https://github.com/felixfeng-ai/shortdrama-outline.git chengju
cd chengju

npm install

# 配置密钥（只填这一项就能跑）
cp .env.example .env.local
# 编辑 .env.local，填入 DEEPSEEK_API_KEY=sk-xxx

npm run dev
# 打开 http://localhost:3000
```

生产模式：

```bash
npm run build
npm start          # 默认 3000 端口
```

#### 方式 B：PM2 + Nginx（生产）

仓库里带了现成的配置：

```bash
npm run build
pm2 start ecosystem.config.cjs      # 应用跑在 3001（与同机其他服务错开）
```

Nginx 反代配置见 `deploy/nginx-veyatv.com.conf`。
**自建到这一步最容易踩的两个坑**（我们都踩过，写在这里免得你再踩一遍）：

1. **`proxy_read_timeout` 必须大于应用的模型超时**。单批模型超时是 240s，
   Nginx 默认只有 60s —— 表现是「本地正常，一上线生成分集就 504」。
   长集数分多批（整条流最长 600s），配置里已给到 660s。
2. **SSE 不能被缓冲**。应用侧在响应头带了 `X-Accel-Buffering: no`，
   Nginx 认这个头，所以配置里不用改。但 **`gzip_types` 里不能加
   `text/event-stream`**，否则流式会被攒成一坨再发，边生成边渲染的效果直接消失。

更详细的部署说明（含 HTTPS 证书、CI 自动部署）在下面的[部署](#部署)一节。

### 环境变量

| 变量 | 必填 | 默认 | 说明 |
|---|---|---|---|
| `DEEPSEEK_API_KEY` | ✅ | — | 模型密钥，自建时用你自己的 |
| `DEEPSEEK_BASE_URL` | | `https://api.deepseek.com/v1` | 兼容 OpenAI 协议的服务地址 |
| `DEEPSEEK_MODEL` | | `deepseek-chat` | 模型名 |
| `ALIYUN_DASHSCOPE_API_KEY` | ✅ | — | 通义万相服务端密钥；浏览器不接触 |
| `ALIYUN_IMAGE_MODEL` | | `wanx2.1-t2i-turbo` | 通义万相模型名 |
| `ALIYUN_IMAGE_EDIT_MODEL` | | `qwen-image-2.0-pro` | 带项目关键帧参考时使用的多图编辑模型 |
| `VIDEO_GENERATION_ENABLED` / `MINIMAX_API_KEY` | 视频开启时必填 | 关闭 | 开启镜头视频时必须提供服务端 MiniMax Key |
| `MINIMAX_VIDEO_MODEL` / `MINIMAX_VIDEO_RESOLUTION` | | `MiniMax-H3-Lite` / `768P` | 平台默认视频模型与分辨率 |
| `TTS_ENABLED` / `MINIMAX_TTS_API_KEY` | TTS 开启时必填 | 关闭 | 开启在线对白 TTS 时必须提供密钥与真实计价 |
| `MINIMAX_TTS_MODEL` | | `speech-02-hd` | 系统音色 TTS 模型 |
| `MINIMAX_TTS_PRICE_MICROS_PER_1K_CHARS` | TTS 开启时必填 | — | 每千字符采购价，单位微元 |
| `FFMPEG_PATH` / `FFPROBE_PATH` | | 内置二进制 | 可选覆盖为系统媒体工具路径 |
| `AUTH_SECRET` | 登录功能必填 | — | 生产环境必须设置强随机值；验证码与散列密钥分离保存 |
| `RESEND_API_KEY` | 邮箱登录必填 | — | Resend 邮件 API Key，只放服务端 |
| `AUTH_EMAIL_FROM` | 邮箱登录必填 | — | 已验证域名下的发件人，例如 `VeyaTV <login@chenju.work>` |
| `CHENGJU_SITE_URL` | 生产必填 | `https://veyatv.com` | canonical 站点地址；旧域只负责迁移跳转 |
| `CHENGJU_ALLOWED_ORIGINS` | 生产必填 | 见 `.env.example` | 迁移期同时允许 `veyatv.com` 与 `chenju.work` |
| `CHENGJU_DOMAIN_MIGRATION_ENABLED` | | `0` | DNS 与证书完成前保持关闭；切换时改为 `1` |
| `AUTH_CODE_IP_10M_LIMIT` | | `5` | 同一 IP 每 10 分钟验证码请求上限 |
| `AUTH_CODE_IP_DAILY_LIMIT` | | `20` | 同一 IP 每连续 24 小时验证码请求上限 |
| `AUTH_CODE_GLOBAL_DAILY_LIMIT` | | `200` | 全站每连续 24 小时验证码发送上限 |
| `API_*_IP_10M_LIMIT` | | 见 `.env.example` | 文本、场记、图像、导出、导入各自的 IP 十分钟上限 |
| `API_*_IDENTITY_10M_LIMIT` | | 见 `.env.example` | 各调用组按登录账号或匿名会话计算的十分钟上限 |
| `API_*_GLOBAL_DAILY_LIMIT` | | 见 `.env.example` | 各调用组的全站 24 小时预算；超限返回 429 和 `Retry-After` |
| `API_IMAGE_*` | | `120 / 60 / 2000` | 图像提交按批次计数：IP 十分钟 120 次、账号十分钟 60 次、全站每日 2000 个批次；一次批量提交只占一次 |
| `AUTH_ALLOW_DEV_CODE` | | `0` | 只在 localhost 配合开发验证码；生产域名即使误开也不会生效 |
| `CHENGJU_APP_RELEASE_FILE` | | `<CHENGJU_DATA_DIR>/app-release.json` | App 运行时发布清单；更新后下一次扫码立即生效，无需重新部署 Web |
| `CHENGJU_APP_ANDROID_URL` | | — | App 清单和环境变量都没有直链时使用 EAS 构建记录 |
| `CHENGJU_APP_IOS_URL` | | — | App 清单和环境变量都没有直链时使用 EAS 构建记录 |
| `CHENGJU_DATA_DIR` | | `./data` | SQLite 库所在目录（建议放仓库外） |
| `CHENGJU_GENERATED_DIR` | | `<CHENGJU_DATA_DIR>/generated` | 图片、视频、TTS 与成片文件目录；仅用户主动生成后写入 |
| `CHENGJU_DAILY_UNITS` | | `300` | 单个身份每天的**统一创作额度**；可覆盖一集图文样片、失败重跑和一轮局部返修。图片、视频、TTS、成片与 Agent 共用 |
| `CHENGJU_DAILY_UNITS_GLOBAL` | | `3900` | 全站每天熔断阈值（约 300 个项目/天） |
| `IMAGE_QUEUE_CONCURRENCY` | | `2` | 单机图像 Worker 的全局并发，建议与供应商配额匹配 |
| `IMAGE_MODEL_CONCURRENCY_JSON` | | `{}` | 按模型覆盖并发，例如 `{"wanx2.1-t2i-turbo":2}` |
| `IMAGE_AVERAGE_SECONDS` | | `45` | 队列预计剩余时间使用的单图平均耗时，仅用于展示估算 |
| `CHENGJU_TZ` | | `Asia/Shanghai` | 额度按哪个时区切日（服务器在 UTC 时尤其要留意） |
| `CHENGJU_CLAIM_LEGACY_PROJECTS` | | 关闭 | 升级到匿名会话隔离后，如需把旧版无 owner 项目归给首次访问会话，设为 `1`；localhost 会自动使用稳定开发会话 |

> 额度相关变量只对**托管版**有意义——自建时是你自己的 key，额度限制形同虚设，
> 想关掉就把两个值调到很大。

### App 发版不重新部署 Web

二维码永久指向 `https://veyatv.com/app/download/android`。该地址每次请求读取运行时
`app-release.json`；服务器已有托管 APK 时直接流式返回安装包
（`application/vnd.android.package-archive`），不再跳转到会过期的 EAS 临时链接。
不需要登录，也不需要更换二维码。

推荐发版流程：App 构建完成后，把 EAS 产物地址、版本号与 SHA-256 写入
`deploy/android-apk.json`，提交并推送 `main`。部署脚本会下载 APK、校验 ZIP、
`AndroidManifest.xml`、`classes.dex` 和 SHA-256，再原子替换生产数据目录里的
`app-releases/veyatv-android.apk` 并更新运行时清单；校验失败会保留当前线上版本并中止部署。

如需改用外部稳定 CDN，也可手工执行：

```bash
npm run app:release -- \
  --version 1.2.0 \
  --released-at 2026-11-12 \
  --android-url https://cdn.example.com/veyatv-1.2.0.apk \
  --notes "新的移动工作台|视频审片修复"
```

脚本会原子写入 `CHENGJU_DATA_DIR/app-release.json`。二维码和静态地址保持不变；
下一次扫码直接下载新 APK。

---

## 部署

生产环境部署在**腾讯云香港轻量服务器**（免备案），PM2 常驻，Nginx 反代。

```
GitHub main ──push──▶ GitHub Actions ──ssh──▶ /opt/chengju/deploy/cicd-deploy.sh
                                                    │
                                       停服 → 拉代码 → 构建 → 启动
                                                    │
                                        PM2: chengju @ 127.0.0.1:3001
                                                    │
                                       Nginx: veyatv.com ──443──▶ 公网
```

代码推到 `main` 就自动部署，不需要手动操作服务器。

`veyatv.com` 是唯一 canonical 站点。`chenju.work` 与 `www.chenju.work`
继续保留旧证书和 HTTPS，通过一次性加密 handoff 迁移匿名项目与登录态；
`www.veyatv.com` 永久跳转到 `veyatv.com`。

### 首次部署（一次性，共 7 步）

1. **DNS**：给 `veyatv.com` 和 `www.veyatv.com` 各加一条 A 记录，指向服务器公网 IP；旧域 `chenju.work` / `www.chenju.work` 继续指向同一服务器
2. **建目录并拉代码**（服务器上执行）
   ```bash
   sudo mkdir -p /opt/chengju && sudo chown "$USER:$USER" /opt/chengju
   git clone https://github.com/felixfeng-ai/shortdrama-outline.git /opt/chengju
   ```
3. **写环境变量**（服务器上，`/opt/chengju/.env`，这个文件不进仓库）
   ```bash
   cd /opt/chengju
   cat > .env <<'EOF'
   DEEPSEEK_API_KEY=sk-你的模型密钥
   ALIYUN_DASHSCOPE_API_KEY=sk-你的通义密钥
   AUTH_SECRET=至少 32 字节的随机值
   CHENGJU_SITE_URL=https://veyatv.com
   CHENGJU_ALLOWED_ORIGINS=https://veyatv.com,https://www.veyatv.com,https://chenju.work,https://www.chenju.work
   CHENGJU_DOMAIN_MIGRATION_ENABLED=0
   RESEND_API_KEY=re_你的邮件密钥
   AUTH_EMAIL_FROM=VeyaTV <login@chenju.work>
   AUTH_CODE_IP_10M_LIMIT=5
   AUTH_CODE_IP_DAILY_LIMIT=20
   AUTH_CODE_GLOBAL_DAILY_LIMIT=200
   # 可选：WEB_PUSH_PUBLIC_KEY=... / WEB_PUSH_PRIVATE_KEY=...
   EOF
   ```
4. **签 HTTPS 证书**（等 DNS 生效后）
   ```bash
   sudo bash deploy/bootstrap-veyatv-domain.sh
   ```
5. **验证新域与旧域**
   ```bash
   curl -I https://veyatv.com
   curl -I https://www.veyatv.com
   curl -I https://chenju.work
   ```
   `www.veyatv.com` 应返回 301 到 apex；`chenju.work` 应由应用层完成会话交接后进入新域。
   证书与新域验证完成前保持 `CHENGJU_DOMAIN_MIGRATION_ENABLED=0`；
   完成后再改为 `1` 并重新部署，正式启用旧域会话交接。
6. **首次启动**：服务器上执行 `bash /opt/chengju/deploy/cicd-deploy.sh`
7. **配 CI 密钥**：GitHub 仓库 → Settings → Secrets and variables → Actions，新增两个 secret
   - `CHENGJU_HOST` = 服务器公网 IP
   - `CHENGJU_SSH_KEY` = 部署用私钥全文（本地生成一对，公钥写进服务器的 `~/.ssh/authorized_keys`）

### 四个必须知道的坑

**🔴 禁止边构建边服务。** `npm run build` 会覆盖 `.next` 目录，如果 PM2 进程还在跑，它会读到写了一半的构建产物，直接 500。`cicd-deploy.sh` 已固定为「先 `pm2 stop` → 构建 → `pm2 start`」，手动操作时也必须照这个顺序。

**🔴 Nginx 超时必须大于模型超时。** `lib/deepseek.ts` 里 `TIMEOUT_MS = 240s`，而 Nginx 的 `proxy_read_timeout` 默认只有 60s。不改的表现是：本地怎么跑都正常，一上线第三步生成分集就 504。长集数会分多批（最多 600s），`deploy/nginx-veyatv.com.conf` 里已给到 660s。

> 第三步改流式之后这条的压力小了很多：`proxy_read_timeout` 计的是「两次读操作之间的**间隔**」，流式持续吐字会不断把它重置回去，不再是从头到尾累积。保留 660s 是为了兜住「模型迟迟不吐第一个字」和多批之间的空档。

**🔴 流式响应必须关掉 nginx 缓冲。** 默认的 `proxy_buffering` 会把 SSE 攒够一批再下发，流式效果直接消失，退化成改之前「等十几秒然后全部出现」的样子。应用侧在响应头里带了 `X-Accel-Buffering: no`，nginx 认这个头，**所以 nginx 配置一个字都不用改**——这一点在生产环境实测确认过（`Server: nginx/1.24.0` + `Content-Encoding: none`，分集帧间距 600ms~1s）。

> 同理，`gzip_types` 里**不能**加 `text/event-stream`：压缩同样要攒够数据才能开始。`deploy/nginx-veyatv.com.conf` 里的 `gzip_types` 只列了 `text/plain text/css application/javascript application/json application/xml image/svg+xml`，没有 `text/event-stream`，正好安全。

**端口是 3001。** 同一台服务器上还跑着另一个应用、占着 3000，两个不能混用；端口写在 `ecosystem.config.cjs` 的 `args` 里。

### 数据备份与恢复

生产备份会先通过 SQLite `VACUUM INTO` 生成一致性数据库快照，再复制 `generated/` 下的图片、视频、音频与成片，并写入包含 SHA-256 的 `manifest.json`：

```bash
cd /opt/chengju
CHENGJU_DATA_DIR=/opt/chengju/data \
CHENGJU_BACKUP_KEEP=7 \
node scripts/backup-data.mjs
```

默认输出到 `/opt/chengju/data/backups/<时间戳>/`。部署脚本会在生产构建前自动执行一次完整备份；备份失败会中止部署。

建议增加每日定时任务：

```cron
15 3 * * * cd /opt/chengju && CHENGJU_DATA_DIR=/opt/chengju/data CHENGJU_BACKUP_KEEP=7 node scripts/backup-data.mjs >> logs/backup.log 2>&1
```

恢复不会直接覆盖生产目录，而是先校验数据库和所有图片哈希，再恢复到新目录：

```bash
cd /opt/chengju
CHENGJU_RESTORE_CONFIRM=1 \
node scripts/restore-data.mjs \
  /opt/chengju/data/backups/20261028-030000-000 \
  /opt/chengju/data-restored
```

检查恢复目录后，停止 PM2 再人工替换数据目录。建议定期把 `data/backups/` 同步到另一台服务器或对象存储；只存在同一块磁盘上的备份无法抵御整盘故障。

### 手动部署 / 排查

CI 是主路径。要手动触发就在 GitHub Actions 页面点 **Run workflow**；排查问题直接 ssh 上去跑 `bash /opt/chengju/deploy/cicd-deploy.sh`，或 `pm2 logs chengju` 看日志。

### 备选：Vercel

不想维护服务器的话 Vercel 也能跑：

1. [vercel.com/new](https://vercel.com/new) 导入仓库，项目名填 `chengju`（子域名会是 `chengju.vercel.app`）
2. Settings → Environment Variables 加 `DEEPSEEK_API_KEY`、`ALIYUN_DASHSCOPE_API_KEY`、`AUTH_SECRET`；需要邮箱登录时再加 `RESEND_API_KEY` 与 `AUTH_EMAIL_FROM`，通知则补 Web Push 配置
3. Deploy

> Vercel 的可用时长取决于当前套餐和运行时。短集数可以试跑；60 集分 6 批、整条流最长 600 秒，
> 更适合部署在支持长连接和后台任务的 Node 环境。`*.vercel.app` 在国内访问也经常被污染或很慢。

---

## 常见问题

**点生成没反应 / 报「未配置 API Key」**
确认根目录有 `.env.local` 且填了密钥，然后**重启** `npm run dev`（改环境变量必须重启）。

**报「API Key 无效」**
密钥复制错了，或者账户余额不足。去服务商控制台确认。

**报「AI 生成超时」**
第三步生成分集内容较大（60 集分 6 批，耗时更长）。重试一次通常即可；持续超时可以把 `lib/deepseek.ts` 的 `TIMEOUT_MS` 调大。

**想换模型 / 换成其他厂商**
改 `.env.local` 里的 `DEEPSEEK_BASE_URL` 和 `DEEPSEEK_MODEL` 即可（需兼容 OpenAI 的 `/chat/completions` 协议）。Prompt 在 `lib/prompts.ts`，可以自由调整。

**刷新页面后项目还在吗？**
项目内容会保存在当前浏览器的匿名会话与服务端 SQLite 快照中，刷新页面、切换项目都能恢复。
但服务端认的是这个浏览器的 Cookie：换浏览器或设备、清理站点数据后，就看不到原来的项目。
登录后项目会归属到手机号账号，可在 Web 与 App 间恢复；未登录时仍按当前浏览器匿名会话保存。图片仍只在你自己的本地图库，不随登录或匿名会话上传。

**分集或分镜生成到一半失败了怎么办？**
直接再次点生成即可。服务端会按输入签名找到对应 checkpoint，从下一批继续；人物、大纲或场次改过之后，旧 checkpoint 会自动失效，从头生成。

**关键帧图片存在哪里？**
用户主动点击生成后，通义万相返回的图片会存进当前服务器的 `CHENGJU_DATA_DIR/generated`，元数据写入 SQLite。历史版本可以回选，删除项目时文件会一起清理。本地参考图像素仍然不进入服务端。

**登录后本地参考图会跨设备同步吗？**
不会。账号同步的是项目文本、快照、任务和生成结果，本地图库里的原图和目录授权仍是设备级的。

**为什么生成任务会显示“上次生成等待已中断”？**
服务重启、浏览器刷新或请求异常后，任务可能停在 queued/running。读取任务列表时，超过安全时限的任务会恢复为 failed，并提示可以重试；通义侧的远端任务可能仍会完成，但不会写入当前项目。

**通知为什么没有弹出来？**
通知必须由用户点击“开启完成通知”后请求权限，并需要 HTTPS、浏览器支持和服务器 VAPID 配置。取消生成不会推送；失败推送也不会包含密钥、完整 Prompt 或服务器路径。
