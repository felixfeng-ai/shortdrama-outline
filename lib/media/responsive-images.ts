export type PremiumImageName =
  | "estate-rain"
  | "umbrella-heir"
  | "night-letter"
  | "green-corridor"

interface PremiumImageAsset {
  originalWidth: number
  height: number
}

const PREMIUM_IMAGES: Record<PremiumImageName, PremiumImageAsset> = {
  "estate-rain": { originalWidth: 1200, height: 2134 },
  "umbrella-heir": { originalWidth: 1200, height: 2134 },
  "night-letter": { originalWidth: 1200, height: 2134 },
  "green-corridor": { originalWidth: 1600, height: 900 },
}

export interface ResponsivePremiumImage {
  src: string
  srcSet: string
  width: number
  height: number
}

export const PREMIUM_SHOWCASE_SIZES =
  "(max-width: 680px) 31vw, (max-width: 1080px) 150px, 190px"
export const PREMIUM_OUTCOME_SIZES = "(max-width: 900px) 82vw, 240px"
export const PREMIUM_CARD_SIZES = "(max-width: 680px) 31vw, 180px"

/**
 * 公共视觉图按实际容器提供轻量响应式候选。
 *
 * 首页卡片在桌面只显示约 150-190 CSS px，直接下载 1200-1600px 原图会浪费
 * 数十倍像素。保留原图作为高 DPR/宽屏回退，常规屏幕选择 320 或 640 变体。
 */
export function premiumImage(name: PremiumImageName): ResponsivePremiumImage {
  const asset = PREMIUM_IMAGES[name]
  const base = `/visuals/premium/${name}`
  return {
    src: `${base}.webp`,
    srcSet: [
      `${base}-320.webp 320w`,
      `${base}-640.webp 640w`,
      `${base}.webp ${asset.originalWidth}w`,
    ].join(", "),
    width: asset.originalWidth,
    height: asset.height,
  }
}

/** 固定背景或回退场景只需要指定尺寸，不再引用原始大图。 */
export function premiumVariant(name: PremiumImageName, width: 320 | 640): string {
  return `/visuals/premium/${name}-${width}.webp`
}
