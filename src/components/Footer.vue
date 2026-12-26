<!--
  @FileName : Footer.vue
  @Description : 页脚组件 - 模拟 GitHub 贡献热力图，悬浮显示贡献气泡
  @Author : LiangYuQiang
  @Date : 2026-12-26
-->
<script setup>
import { ref } from 'vue'

/** 热力图列数（周数，52 周约为一年）与行数（一周 7 天） */
const WEEKS = 52
const DAYS = 7

/** GitHub 贡献热力图官方色板：0=无贡献 -> 4=最多贡献 */
const HEATMAP_COLORS = [
  '#ebedf0', // 无贡献
  '#9be9a8', // 1 级
  '#40c463', // 2 级
  '#30a14e', // 3 级
  '#216e39', // 4 级
]

/** 根据贡献等级换算贡献次数（与颜色深浅正相关） */
const LEVEL_TO_COUNT = [0, 2, 5, 9, 14]

/**
 * 带种子的伪随机数生成器（mulberry32），保证每次渲染图案一致
 */
const mulberry32 = (seed) => () => {
  seed |= 0
  seed = (seed + 0x6d2b79f5) | 0
  let t = seed
  t = Math.imul(t ^ (t >>> 15), t | 1)
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

/**
 * 根据位置与周活跃度计算贡献等级
 * 先按周生成活跃度基线，再叠加每日随机波动，模拟真实的贡献节律
 */
const rand = mulberry32(20240101)

/** 每一周的基础活跃度（0~1），决定这一周整体贡献的多少 */
const weekActivity = Array.from({ length: WEEKS }, () => {
  const base = rand()
  // 约 35% 的周为低活跃、50% 中等、15% 高活跃
  if (base < 0.35) return rand() * 0.3
  if (base < 0.85) return 0.3 + rand() * 0.4
  return 0.7 + rand() * 0.3
})

/** 计算某一天的贡献等级（0~4） */
const getLevel = (week, day) => {
  const activity = weekActivity[week]
  // 每天在周活跃度基础上叠加随机波动
  const value = activity * (0.5 + rand() * 0.7)
  // 按概率映射到 0~4 级：活跃度越低越可能为 0，越高越可能为 4
  if (value < 0.08) return 0
  if (value < 0.35) return 1
  if (value < 0.6) return 2
  if (value < 0.82) return 3
  return 4
}

/** 计算每个格子对应的日期（以今天为终点，向前推一年，按周日为一周起点对齐） */
const getDate = (week, day) => {
  const end = new Date()
  // 对齐到本周的周日
  const endDay = end.getDay()
  const sunday = new Date(end)
  sunday.setDate(end.getDate() - endDay)
  // 起点：向前推 (WEEKS - 1) 周
  const start = new Date(sunday)
  start.setDate(sunday.getDate() - (WEEKS - 1) * 7)
  const date = new Date(start)
  date.setDate(start.getDate() + week * 7 + day)
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

/** 生成热力图数据：列方向为周，行方向为星期 */
const cells = Array.from({ length: WEEKS }, (_, week) =>
  Array.from({ length: DAYS }, (_, day) => {
    const level = getLevel(week, day)
    return {
      week,
      day,
      color: HEATMAP_COLORS[level],
      count: LEVEL_TO_COUNT[level],
      date: getDate(week, day),
    }
  })
)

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
    <!-- GitHub 风格贡献热力图 -->
    <div class="footer__heatmap">
      <div
        v-for="week in cells"
        :key="`week-${week[0].week}`"
        class="footer__week"
      >
        <span
          v-for="cell in week"
          :key="`cell-${cell.week}-${cell.day}`"
          class="footer__cell"
          :style="{ backgroundColor: cell.color }"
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

    <!-- 版权信息 -->
    <div class="container footer__meta">
      <p class="footer__copyright">
        © 2026 Leo. Built with Vue & Vite.
      </p>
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
  background: #161b22;
  color: #fff;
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
  border-top: 5px solid #161b22;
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
</style>
