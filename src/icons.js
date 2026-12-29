/**
 * @FileName : icons.js
 * @Description : 图标数据集合 - 轮廓图标取自 Lucide（ISC），填充图标取自 Tabler Icons（MIT），配合 morphicons 使用
 * @Author : LiangYuQiang
 * @Date : 2026-12-29
 */
/** 导航图标：首页 / 作品（归档） / 关于（Lucide 轮廓图标） */
export { Archive as archiveIcon, House as homeIcon, User as aboutIcon } from 'lucide'

/** 单态图标：主题（太阳 / 月亮）与右箭头，直接复用 Lucide 图标数据 */
export { ArrowRight as arrowRightIcon, Moon as moonIcon, Sun as sunIcon } from 'lucide'

/** GitHub 品牌图标（填充） */
export const githubIcon = [
  [
    'path',
    {
      fill: 'currentColor',
      d: 'M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.66-.22.66-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.16.58.67.48A10 10 0 0 0 22 12c0-5.52-4.48-10-10-10z',
    },
  ],
]
