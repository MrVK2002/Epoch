/**
 * @FileName : router.js
 * @Description : 轻量 hash 路由 - 负责首页与 About 页之间的切换
 * @Author : LiangYuQiang
 * @Date : 2026-12-30
 */
import { nextTick, ref } from 'vue'

/** 解析当前地址栏 hash 对应的页面：'home' | 'about' */
const parseRoute = () => (window.location.hash.startsWith('#/about') ? 'about' : 'home')

/** 当前页面（响应式），默认首页 */
export const route = ref(parseRoute())

/** 根据地址栏同步页面状态（浏览器前进 / 后退时触发） */
const syncRoute = () => {
	const next = parseRoute()
	if (next === 'about' && route.value !== 'about') {
		window.scrollTo({ top: 0 })
	}
	route.value = next
}

window.addEventListener('hashchange', syncRoute)
window.addEventListener('popstate', syncRoute)

/** 写入地址栏 hash（不触发 hashchange，页面状态由调用方同步更新） */
const setHash = (hash) => {
	if (window.location.hash === hash) return
	window.history.pushState(null, '', hash)
}

/** 跳转到 About 页面并回到顶部 */
export const goAbout = () => {
	route.value = 'about'
	setHash('#/about')
	window.scrollTo({ top: 0 })
}

/** 返回首页并回到顶部 */
export const goHome = () => {
	route.value = 'home'
	setHash('#/')
	window.scrollTo({ top: 0 })
}

/** 回到首页并定位到精选作品区块 */
export const goWork = async () => {
	if (route.value !== 'home') {
		route.value = 'home'
		setHash('#/')
	}
	await nextTick()
	document.getElementById('work')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
