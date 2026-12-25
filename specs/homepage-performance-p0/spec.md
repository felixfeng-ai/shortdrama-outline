# Homepage Performance P0

> 本轮只优化首页静态资源的缓存、图片尺寸和首屏加载优先级。
> 不改变首页内容、信息层级、导航、工作流和视觉主题。

## R1 静态资源缓存

Given 用户访问首页和公共视觉资源
Then 首页 HTML 不能被永久禁止 CDN 缓存
And `/visuals/` 与 `/docs/` 图片使用长期浏览器缓存和 stale-while-revalidate
And `/og.png`、App 二维码和站点图标使用公共缓存
And `/api/` 必须继续保持不缓存
And `/_next/static/` 继续保持一年 immutable 缓存

## R2 响应式视觉资源

Given 首页展示 `estate-rain`、`umbrella-heir`、`night-letter`、`green-corridor`
Then 每张图至少提供 320px 与 640px WebP 变体
And 320px 变体不超过 55KB
And 640px 变体不超过 90KB
And 原始大图仍保留为高分辨率回退

## R3 首屏图片加载策略

- 第一张 Showcase 图片使用高优先级 eager 加载。
- 其余 Showcase 图片、右侧结果图和项目示例图使用懒加载和异步解码。
- 所有响应式图片提供 `srcset` 和 `sizes`，浏览器根据屏幕宽度与 DPR 选择。
- 首页 CSS 不再为已覆盖的背景规则提前请求无用的大图。
- 背景装饰引用 640px 变体，不能强制所有用户下载原始大图。

## R4 浏览器验收

- 本地生产构建在 1440px 与 390px 下保持与当前首页相同的内容和层级。
- 首屏无横向溢出、图片不拉伸、不改变原有裁切意图。
- 浏览器实际选择的图片小于原始大图。
- 浏览器控制台无错误。
- 现有首页视觉、导航和操作按钮回归通过。

## 非目标

- 本轮不拆 `app/page.tsx` 与完整工作台。
- 不修改首页结构或字体体系。
- 不拆全局 CSS。
- 不引入外部图片 CDN SDK。
- 不改变项目、额度和样本 API。
