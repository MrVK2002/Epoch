<!--
  @FileName : Navbar.vue
  @Description : 顶部导航栏组件 - 包含导航图标与右侧操作区
  @Author : LiangYuQiang
  @Date : 2026-12-26
-->
<script setup>
import { onMounted, ref, watch } from 'vue'
import { MorphIcon } from 'morphicons/vue'
import { aboutIcon, archiveIcon, githubIcon, homeIcon, moonIcon, sunIcon } from '../icons'
import { goAbout, goHome, goWork } from '../router'

/** 导航项配置：点击后分别回到首页顶部、定位精选作品、跳转 About 页面 */
const navItems = [
	{ id: 'home', label: 'Home', icon: homeIcon, action: goHome },
	{ id: 'project', label: 'Project', icon: archiveIcon, action: goWork },
	{ id: 'about', label: 'About', icon: aboutIcon, action: goAbout },
]

/** 本地存储中主题的键名 */
const THEME_STORAGE_KEY = 'epoch-theme'

/** 主题状态：点击主题按钮在浅色 / 深色模式间切换，太阳与月亮图标同步变形 */
const isDark = ref(localStorage.getItem(THEME_STORAGE_KEY) === 'dark')

/** 主题变化时同步根元素 data-theme 属性并持久化到本地存储 */
watch(
	isDark,
	(dark) => {
		document.documentElement.dataset.theme = dark ? 'dark' : 'light'
		localStorage.setItem(THEME_STORAGE_KEY, dark ? 'dark' : 'light')
	},
	{ immediate: true }
)

/** GitHub 主页地址 */
const GITHUB_HOME = 'https://github.com/MrVK2002'

/** 显示 Star 数量的最小门槛：低于该值时按钮展示引导文案 */
const STAR_DISPLAY_THRESHOLD = 1000

/** 用户仓库列表接口（用于汇总全部仓库的 Star 总数） */
const REPOS_API = 'https://api.github.com/users/MrVK2002/repos?per_page=100&type=owner'

/** GitHub 按钮展示文案：真实 Star 数不足 1K 时显示引导文案 */
const starText = ref('Star us')

/** 将 Star 总数格式化为简洁计数（如 11200 -> 11.2k），不足 1K 返回引导文案 */
const formatStarCount = (count) => {
	if (count < STAR_DISPLAY_THRESHOLD) return 'Star us'
	// 保留一位小数，整数时去掉 .0
	return `${(count / 1000).toFixed(1).replace(/\.0$/, '')}k`
}

/** 读取 GitHub 真实 Star 总数并更新按钮文案 */
const loadStarCount = async () => {
	try {
		let total = 0
		let page = 1
		// 逐页拉取全部仓库，累加 stargazers_count
		while (page <= 10) {
			const response = await fetch(`${REPOS_API}&page=${page}`)
			if (!response.ok) throw new Error(`GitHub 仓库接口请求失败：${response.status}`)
			const repos = await response.json()
			total += repos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0)
			// 不足一页说明已取完
			if (repos.length < 100) break
			page += 1
		}
		starText.value = formatStarCount(total)
	} catch (error) {
		console.warn('读取 GitHub Star 数据失败，展示默认引导文案', error)
	}
}

onMounted(loadStarCount)

/** 当前悬浮的图标提示信息，用于气泡定位 */
const hovered = ref(null)

/** 鼠标进入图标时记录提示文本与位置（气泡显示在图标下方） */
const onTipEnter = (label, event) => {
	const target = event.currentTarget
	hovered.value = {
		label,
		left: target.offsetLeft + target.offsetWidth / 2,
		top: target.offsetTop + target.offsetHeight,
	}
}

/** 鼠标离开图标时隐藏气泡 */
const onTipLeave = () => {
	hovered.value = null
}
</script>

<template>
	<header class="navbar">
		<div class="container navbar__inner">
			<!-- 左侧导航图标 -->
			<nav class="navbar__nav" aria-label="主导航">
				<button v-for="item in navItems" :key="item.id" class="navbar__icon-btn" :aria-label="item.label"
					@click="item.action" @mouseenter="onTipEnter(item.label, $event)" @mouseleave="onTipLeave">
					<MorphIcon class="navbar__icon" :icon="item.icon" :size="22" :stroke-width="1.8" />
				</button>
			</nav>

			<!-- 右侧操作区 -->
			<div class="navbar__actions">
				<button class="navbar__icon-btn" aria-label="Toggle theme" @click="isDark = !isDark"
					@mouseenter="onTipEnter('Toggle theme', $event)" @mouseleave="onTipLeave">
					<MorphIcon class="navbar__icon" :icon="isDark ? moonIcon : sunIcon" :size="22" :stroke-width="1.8" />
				</button>

				<a :href="GITHUB_HOME" target="_blank" rel="noopener noreferrer" class="navbar__star-btn"
					aria-label="GitHub 星标" @mouseenter="onTipEnter('Star us on GitHub', $event)" @mouseleave="onTipLeave">
					<MorphIcon class="navbar__icon" :icon="githubIcon" :size="22" :stroke-width="0" />
					<span class="navbar__star-count">{{ starText }}</span>
				</a>
			</div>
		</div>

		<!-- 悬浮气泡：显示图标对应的文字 -->
		<div v-if="hovered" class="navbar__tooltip" :style="{ left: hovered.left + 'px', top: hovered.top + 'px' }">
			<span class="navbar__tooltip-text">{{ hovered.label }}</span>
			<span class="navbar__tooltip-arrow" />
		</div>
	</header>
</template>

<style scoped>
.navbar {
	position: sticky;
	top: 0;
	z-index: 100;
	background: var(--color-navbar-bg);
	backdrop-filter: saturate(180%) blur(12px);
	-webkit-backdrop-filter: saturate(180%) blur(12px);
}

.navbar__inner {
	display: flex;
	align-items: center;
	justify-content: space-between;
	height: 60px;
}

.navbar__nav {
	display: flex;
	align-items: center;
	gap: var(--space-sm);
}

.navbar__actions {
	display: flex;
	align-items: center;
	gap: var(--space-sm);
}

.navbar__icon-btn {
	width: 36px;
	height: 36px;
	display: inline-flex;
	align-items: center;
	justify-content: center;
	border-radius: var(--radius-full);
	color: var(--color-text-secondary);
	transition: all var(--transition-fast);
}

.navbar__icon-btn:hover {
	background: var(--color-surface-muted);
	color: var(--color-text-primary);
}

.navbar__icon {
	width: 22px;
	height: 22px;
}

.navbar__star-btn {
	display: inline-flex;
	align-items: center;
	gap: 6px;
	height: 36px;
	padding: 0 12px;
	border-radius: var(--radius-full);
	background: var(--color-surface-muted);
	color: var(--color-text-secondary);
	font-size: 0.8125rem;
	font-weight: 500;
	transition: all var(--transition-fast);
}

.navbar__star-btn:hover {
	background: var(--color-border);
	color: var(--color-text-primary);
}

.navbar__star-count {
	font-variant-numeric: tabular-nums;
}

/* 悬浮气泡：显示在图标下方 */
.navbar__tooltip {
	position: absolute;
	transform: translate(-50%, 10px);
	z-index: 10;
	pointer-events: none;
	/* 出现动画：淡入 + 下移 */
	animation: navbar-tooltip-in 200ms cubic-bezier(0.16, 1, 0.3, 1) both;
}

.navbar__tooltip-text {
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

/* 气泡上方的小三角，指向悬浮的图标 */
.navbar__tooltip-arrow {
	position: absolute;
	left: 50%;
	bottom: 100%;
	transform: translateX(-50%);
	width: 0;
	height: 0;
	border-left: 5px solid transparent;
	border-right: 5px solid transparent;
	border-bottom: 5px solid var(--color-tooltip-bg);
}

/* 气泡出现动画 */
@keyframes navbar-tooltip-in {
	from {
		opacity: 0;
		transform: translate(-50%, 4px);
	}
	to {
		opacity: 1;
		transform: translate(-50%, 10px);
	}
}
</style>
