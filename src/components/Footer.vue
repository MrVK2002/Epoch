<!--
  @FileName : Footer.vue
  @Description : 页脚组件 - 展示 GitHub 贡献热力图，悬浮显示贡献气泡
  @Author : LiangYuQiang
  @Date : 2026-12-26
-->
<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

/** 热力图每列天数（一周 7 天） */
const DAYS = 7

/** 铺开动画中相邻小方格的延迟步进（毫秒），按从左到右顺序依次递增 */
const CELL_STAGGER_MS = 3

/** 每个小方格的随机延迟抖动范围（毫秒），让铺开节奏不那么整齐 */
const CELL_DELAY_JITTER_MS = 24

/**
 * 基于格子索引生成稳定的伪随机数（0~1），保证同一格子每次渲染的随机参数一致
 */
const pseudoRandom = (weekIndex, dayIndex) => {
  const seed = Math.imul(weekIndex + 1, 374761393) ^ Math.imul(dayIndex + 1, 668265263)
  let value = Math.imul(seed ^ (seed >>> 13), 1274126177)
  value = (value ^ (value >>> 16)) >>> 0
  return value / 4294967296
}

/** 生成每个小方格的随机入场参数（延迟抖动、偏移与旋转），避免铺开动画过于机械 */
const getCellStyle = (cell, weekIndex, dayIndex) => {
  const order = weekIndex * DAYS + dayIndex
  const jitter = pseudoRandom(weekIndex, dayIndex)
  const drift = pseudoRandom(weekIndex + 11, dayIndex + 7)
  return {
    backgroundColor: cell.color,
    '--cell-delay': `${Math.round(order * CELL_STAGGER_MS + jitter * CELL_DELAY_JITTER_MS)}ms`,
    '--cell-offset-x': `${((drift - 0.5) * 10).toFixed(1)}px`,
    '--cell-offset-y': `${(4 + jitter * 6).toFixed(1)}px`,
    '--cell-rotate': `${((drift - 0.5) * 18).toFixed(1)}deg`,
  }
}

/** GitHub 用户名与贡献数据接口（公开接口，已开启 CORS） */
const GITHUB_USERNAME = 'MrVK2002'
const CONTRIBUTIONS_API = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`

/** 用户仓库列表接口与仓库提交接口（用于实时统计当日提交，弥补 GitHub 贡献统计的延迟） */
const REPOS_API = `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&type=owner`
const REPO_COMMITS_API = 'https://api.github.com/repos'

/** 贡献热力图色板：0=无贡献 -> 4=最多贡献（无贡献色随主题切换） */
const HEATMAP_COLORS = [
  'var(--color-heatmap-empty)', // 无贡献
  '#aceebb', // 1 级
  '#4ac26b', // 2 级
  '#2da44e', // 3 级
  '#116329', // 4 级
]

/** 将 Date 格式化为 YYYY-MM-DD（本地时区） */
const formatDate = (date) => {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

/**
 * 将接口返回的每日贡献按周（周日起始）整理成列结构
 * 缺失日期按 0 贡献补齐，保证每列最多 7 天
 */
const groupByWeek = (contributions) => {
  if (!contributions.length) return []

  /** date -> 当日贡献数据 */
  const contributionMap = new Map(contributions.map((item) => [item.date, item]))
  const firstDate = new Date(`${contributions[0].date}T00:00:00`)
  const lastDate = new Date(`${contributions[contributions.length - 1].date}T00:00:00`)
  // 起点对齐到首周周日
  const cursor = new Date(firstDate)
  cursor.setDate(firstDate.getDate() - firstDate.getDay())

  const weeks = []
  let currentWeek = []

  while (cursor <= lastDate) {
    const date = formatDate(cursor)
    const item = contributionMap.get(date)
    const level = item ? item.level : 0
    currentWeek.push({
      week: weeks.length,
      day: currentWeek.length,
      color: HEATMAP_COLORS[level] || HEATMAP_COLORS[0],
      count: item ? item.count : 0,
      date,
    })

    if (currentWeek.length === DAYS) {
      weeks.push(currentWeek)
      currentWeek = []
    }

    cursor.setDate(cursor.getDate() + 1)
  }

  // 末尾不足一周的列也保留
  if (currentWeek.length) weeks.push(currentWeek)
  return weeks
}

/** 热力图数据：列方向为周，行方向为星期；初始为空，接口返回后填充真实数据 */
const cells = ref([])

/** 从 GitHub 读取近一年贡献数据（绕过边缘缓存以保证当日数据实时），失败时保持空白 */
const loadContributions = async () => {
  try {
    // 接口存在 CDN 边缘缓存（响应头 x-cache: HIT），附加时间戳参数 + no-store 确保拿到最新贡献
    const requestUrl = `${CONTRIBUTIONS_API}&_t=${Date.now()}`
    const response = await fetch(requestUrl, { cache: 'no-store' })
    if (!response.ok) throw new Error(`GitHub 贡献接口请求失败：${response.status}`)
    const data = await response.json()
    const weeks = groupByWeek(data.contributions || [])
    if (weeks.length) {
      cells.value = weeks
    }
  } catch (error) {
    console.warn('读取 GitHub 贡献数据失败', error)
  }
}

/** 计算全年单日最大贡献数，用于换算贡献等级 */
const getMaxCount = (weeks) =>
  weeks.reduce(
    (max, week) => Math.max(max, ...week.map((cell) => cell.count)),
    0
  )

/** 根据贡献数与全年最大值换算贡献等级（与 GitHub 的分档规则一致） */
const calcLevel = (count, maxCount) => {
  if (!count || !maxCount) return 0
  return Math.min(4, Math.ceil((count / maxCount) * 4))
}

/** 查询单个仓库当天由当前用户提交的次数 */
const fetchRepoTodayCommits = async (fullName, sinceIso) => {
  const url =
    `${REPO_COMMITS_API}/${fullName}/commits` +
    `?author=${GITHUB_USERNAME}&since=${encodeURIComponent(sinceIso)}&per_page=100`
  const response = await fetch(url, { cache: 'no-store' })
  if (!response.ok) return 0
  const commits = await response.json()
  return Array.isArray(commits) ? commits.length : 0
}

/** 实时统计当天在默认分支上的提交总数（GitHub 贡献统计存在延迟，用提交接口实时补齐） */
const fetchTodayCommitCount = async (sinceIso) => {
  const response = await fetch(REPOS_API, { cache: 'no-store' })
  if (!response.ok) throw new Error(`GitHub 仓库接口请求失败：${response.status}`)
  const repos = await response.json()
  // 仅统计自己的非 fork 仓库，与 GitHub 贡献统计口径保持一致
  const ownedRepos = repos.filter((repo) => !repo.fork)
  const counts = await Promise.all(
    ownedRepos.map((repo) => fetchRepoTodayCommits(repo.full_name, sinceIso))
  )
  return counts.reduce((sum, count) => sum + count, 0)
}

/** 用实时提交数校正热力图当天的格子（仅在高于接口返回值时覆盖） */
const patchTodayCount = async () => {
  const today = new Date()
  const todayKey = formatDate(today)
  const todayStart = new Date(today)
  todayStart.setHours(0, 0, 0, 0)

  try {
    const realCount = await fetchTodayCommitCount(todayStart.toISOString())
    const weeks = cells.value
    const target = weeks.flat().find((cell) => cell.date === todayKey)
    // 接口数据已是最新时无需覆盖
    if (!target || realCount <= target.count) return
    const maxCount = Math.max(getMaxCount(weeks), realCount)
    target.count = realCount
    target.color = HEATMAP_COLORS[calcLevel(realCount, maxCount)]
  } catch (error) {
    console.warn('实时校正当日贡献数失败，沿用 GitHub 统计结果', error)
  }
}

/** 热力图容器引用与可见状态，用于滚动到视口时触发铺开动画 */
const heatmapRef = ref(null)
const isHeatmapVisible = ref(false)
let heatmapObserver = null

/** 监听热力图进入视口，首次可见时标记状态并停止监听 */
const observeHeatmap = () => {
  if (!('IntersectionObserver' in window)) {
    isHeatmapVisible.value = true
    return
  }
  heatmapObserver = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        isHeatmapVisible.value = true
        heatmapObserver?.disconnect()
        heatmapObserver = null
      }
    },
    { threshold: 0.2 }
  )
  if (heatmapRef.value) heatmapObserver.observe(heatmapRef.value)
}

onMounted(async () => {
  observeHeatmap()
  await loadContributions()
  await patchTodayCount()
})

onBeforeUnmount(() => {
  heatmapObserver?.disconnect()
  heatmapObserver = null
})

/** 当前悬浮的格子信息，用于气泡定位 */
const hovered = ref(null)

/** 鼠标进入格子时记录位置与内容 */
const onCellEnter = (cell, event) => {
  const target = event.currentTarget
  hovered.value = {
    count: cell.count,
    date: cell.date,
    left: target.offsetLeft + target.offsetWidth / 2,
    top: target.offsetTop,
  }
}

/** 鼠标离开格子时隐藏气泡 */
const onCellLeave = () => {
  hovered.value = null
}
</script>

<template>
  <footer class="footer">
    <!-- GitHub 风格贡献热力图（滚动进入视口时从左到右依次铺开） -->
    <div
      ref="heatmapRef"
      class="footer__heatmap"
      :class="{ 'footer__heatmap--visible': isHeatmapVisible }"
    >
      <div
        v-for="(week, weekIndex) in cells"
        :key="`week-${week[0].week}`"
        class="footer__week"
      >
        <span
          v-for="(cell, dayIndex) in week"
          :key="`cell-${cell.week}-${cell.day}`"
          class="footer__cell"
          :style="getCellStyle(cell, weekIndex, dayIndex)"
          @mouseenter="onCellEnter(cell, $event)"
          @mouseleave="onCellLeave"
        />
      </div>

      <!-- 悬浮气泡：显示贡献数与日期 -->
      <div
        v-if="hovered"
        class="footer__tooltip"
        :style="{ left: hovered.left + 'px', top: hovered.top + 'px' }"
      >
        <span class="footer__tooltip-text">
          {{ hovered.count }} contributions on {{ hovered.date }}
        </span>
        <span class="footer__tooltip-arrow" />
      </div>
    </div>

    <!-- 底部信息：默认展示版权，可通过插槽替换（如 About 页展示邮箱） -->
    <div class="container footer__meta">
      <slot>
        <p class="footer__copyright">
          © 2026 Leo. Built with Vue & Vite.
        </p>
      </slot>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding-bottom: var(--space-2xl);
  overflow: hidden;
}

.footer__heatmap {
  position: relative;
  display: flex;
  flex-direction: row;
  gap: 5px;
  justify-content: center;
  padding: var(--space-2xl) var(--space-lg) var(--space-lg);
  margin-bottom: var(--space-3xl);
}

/* 每一周为一列，包含 7 天 */
.footer__week {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.footer__cell {
  width: 12px;
  height: 12px;
  border-radius: 2px;
  flex-shrink: 0;
  cursor: pointer;
  transition: transform 150ms ease;
}

/* 进入视口前先隐藏，避免动画触发前闪现 */
.footer__heatmap:not(.footer__heatmap--visible) .footer__cell {
  opacity: 0;
}

/* 进入视口后每个小方格按顺序从左到右依次铺开 */
.footer__heatmap--visible .footer__cell {
  animation: cell-tile-in 500ms cubic-bezier(0.16, 1, 0.3, 1) backwards;
  animation-delay: var(--cell-delay, 0ms);
}

@keyframes cell-tile-in {
  from {
    opacity: 0;
    transform: translate(var(--cell-offset-x, 0), var(--cell-offset-y, 5px))
      rotate(var(--cell-rotate, 0deg)) scale(0.7);
  }
  to {
    opacity: 1;
    transform: translate(0, 0) rotate(0deg) scale(1);
  }
}

.footer__cell:hover {
  transform: scale(1.25);
}

/* 悬浮气泡 */
.footer__tooltip {
  position: absolute;
  transform: translate(-50%, calc(-100% - 10px));
  z-index: 10;
  pointer-events: none;
  /* 出现动画：淡入 + 上移 */
  animation: tooltip-in 200ms cubic-bezier(0.16, 1, 0.3, 1) both;
}

.footer__tooltip-text {
  display: inline-block;
  padding: 6px 12px;
  background: var(--color-tooltip-bg);
  color: var(--color-tooltip-text);
  font-size: 0.8125rem;
  font-weight: 500;
  white-space: nowrap;
  border-radius: 6px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
}

/* 气泡下方的小三角，指向悬浮的格子 */
.footer__tooltip-arrow {
  position: absolute;
  left: 50%;
  top: 100%;
  transform: translateX(-50%);
  width: 0;
  height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 5px solid var(--color-tooltip-bg);
}

/* 气泡出现动画 */
@keyframes tooltip-in {
  from {
    opacity: 0;
    transform: translate(-50%, calc(-100% - 4px));
  }
  to {
    opacity: 1;
    transform: translate(-50%, calc(-100% - 10px));
  }
}

.footer__meta {
  text-align: center;
}

.footer__copyright {
  font-size: 0.8125rem;
  color: var(--color-text-tertiary);
}

@media (max-width: 768px) {
  .footer__cell {
    width: 6px;
    height: 6px;
  }

  .footer__week,
  .footer__heatmap {
    gap: 2px;
  }
}

/* 系统开启减弱动效时直接显示热力图，不播放铺开动画 */
@media (prefers-reduced-motion: reduce) {
  .footer__heatmap:not(.footer__heatmap--visible) .footer__cell {
    opacity: 1;
  }

  .footer__heatmap--visible .footer__cell {
    animation: none;
  }
}
</style>
