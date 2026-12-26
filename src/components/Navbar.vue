<!--
  @FileName : Navbar.vue
  @Description : 顶部导航栏组件 - 包含导航图标与右侧操作区
  @Author : LiangYuQiang
  @Date : 2026-12-26
-->
<script setup>
/** 导航项配置 */
const navItems = [
	{ id: 'home', label: '首页', icon: 'home' },
	{ id: 'work', label: '作品', icon: 'briefcase' },
	{ id: 'about', label: '关于', icon: 'user' },
]
</script>

<template>
	<header class="navbar">
		<div class="container navbar__inner">
			<!-- 左侧导航图标 -->
			<nav class="navbar__nav" aria-label="主导航">
				<button v-for="item in navItems" :key="item.id" class="navbar__icon-btn" :aria-label="item.label"
					:title="item.label">
					<svg v-if="item.icon === 'home'" class="navbar__icon" viewBox="0 0 24 24" fill="none"
						stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
						<path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V9.5z" />
					</svg>
					<svg v-else-if="item.icon === 'briefcase'" class="navbar__icon" viewBox="0 0 24 24" fill="none"
						stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
						<rect x="3" y="7" width="18" height="13" rx="2" />
						<path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
					</svg>
					<svg v-else-if="item.icon === 'user'" class="navbar__icon" viewBox="0 0 24 24" fill="none"
						stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
						<circle cx="12" cy="8" r="4" />
						<path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
					</svg>
				</button>
			</nav>

			<!-- 右侧操作区 -->
			<div class="navbar__actions">
				<button class="navbar__icon-btn" aria-label="切换主题" title="切换主题">
					<svg class="navbar__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
						stroke-linecap="round" stroke-linejoin="round">
						<circle cx="12" cy="12" r="4" />
						<path
							d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
					</svg>
				</button>

				<a href="#" class="navbar__star-btn" aria-label="GitHub 星标" title="GitHub">
					<svg class="navbar__icon" viewBox="0 0 24 24" fill="currentColor">
						<path
							d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.66-.22.66-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.16.58.67.48A10 10 0 0 0 22 12c0-5.52-4.48-10-10-10z" />
					</svg>
					<span class="navbar__star-count">11.2k</span>
				</a>
			</div>
		</div>
	</header>
</template>

<style scoped>
.navbar {
	position: sticky;
	top: 0;
	z-index: 100;
	background: rgba(255, 255, 255, 0.8);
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
</style>
