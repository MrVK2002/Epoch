<!--
  @FileName : AboutPage.vue
  @Description : About 页面 - About me 大图、Story、喜好清单、技术栈、在建项目与页脚
  @Author : LiangYuQiang
  @Date : 2026-12-30
-->
<script setup>
import { onBeforeUnmount, ref } from 'vue'
import MyStack from '../components/MyStack.vue'
import SelectedWork from '../components/SelectedWork.vue'
import Footer from '../components/Footer.vue'

// 喜好清单数据（统一维护在 favorites.js）
import { favorites } from '../favorites.js'

/** About 页首屏大图（本地图片） */
import aboutHero from '../assets/about/about-page.png'
/** 在建项目封面（本地图片） */
import echoCover from '../assets/works/project-01-cover.png'
import justosCover from '../assets/works/project-02-cover.png'

/** Story 段落文本 */
const story = [
  "I've been writing software across backend and frontend for several years, mainly with Java, Spring Boot, Spring Cloud Alibaba, Vue, and a pragmatic set of data and deployment tools like MySQL, Redis, MongoDB, Docker, and Linux.",
  "I value clarity, simplicity, and restraint in engineering. I like lightweight, flexible tooling and architectures that stay out of the user's way — software that quietly handles complex work without feeling heavy.",
  "I'm Leo, a full-stack developer focused on tooling and industrial IoT. I enjoy exploring new technologies and turning complicated business requirements into systems that are genuinely practical, reliable, and pleasant to use.",
]

/** 缩略图高度（与样式中的宽度、宽高比保持一致），用于计算贴边时的位置限制 */
const PREVIEW_HEIGHTS = { movie: 252, car: 160 }

/** 阻尼跟随系数：值越大缩略图跟得越紧 */
const FOLLOW_DAMPING = 12

/** 当前跟随鼠标的缩略图信息（x/y 为渲染位置，通过阻尼逐步逼近鼠标位置） */
const favPreview = ref(null)

/** 缩略图的目标位置（即鼠标位置） */
const previewTarget = { x: 0, y: 0 }

let previewRafId = 0
let previewLastTime = 0

/** 根据鼠标位置计算缩略图目标坐标：垂直方向限制在视口内 */
const getPreviewPosition = (event, variant) => {
  const halfHeight = PREVIEW_HEIGHTS[variant] / 2
  return {
    x: event.clientX,
    y: Math.min(
      Math.max(event.clientY, halfHeight + 12),
      window.innerHeight - halfHeight - 12
    ),
  }
}

/** 阻尼跟随动画：每帧按时间间隔将渲染位置向目标位置逼近 */
const stepPreviewFollow = (now) => {
  const preview = favPreview.value
  if (!preview) return
  const delta = previewLastTime ? Math.min((now - previewLastTime) / 1000, 0.05) : 0.016
  previewLastTime = now
  const progress = 1 - Math.exp(-FOLLOW_DAMPING * delta)
  preview.x += (previewTarget.x - preview.x) * progress
  preview.y += (previewTarget.y - preview.y) * progress
  previewRafId = requestAnimationFrame(stepPreviewFollow)
}

/** 启动阻尼跟随动画 */
const startPreviewFollow = () => {
  cancelAnimationFrame(previewRafId)
  previewLastTime = 0
  previewRafId = requestAnimationFrame(stepPreviewFollow)
}

/** 停止阻尼跟随动画 */
const stopPreviewFollow = () => {
  cancelAnimationFrame(previewRafId)
  previewRafId = 0
  previewLastTime = 0
}

/** 鼠标进入清单行时显示对应的缩略图（初始位置直接落在目标点） */
const onFavEnter = (item, group, event) => {
  const position = getPreviewPosition(event, group.variant)
  previewTarget.x = position.x
  previewTarget.y = position.y
  favPreview.value = {
    image: item.image,
    name: item.name,
    variant: group.variant,
    x: position.x,
    y: position.y,
  }
  startPreviewFollow()
}

/** 鼠标移动时只更新目标位置，由阻尼动画负责平滑靠近 */
const onFavMove = (event) => {
  if (!favPreview.value) return
  const { x, y } = getPreviewPosition(event, favPreview.value.variant)
  previewTarget.x = x
  previewTarget.y = y
}

/** 鼠标离开清单行时停止动画并隐藏缩略图 */
const onFavLeave = () => {
  stopPreviewFollow()
  favPreview.value = null
}

onBeforeUnmount(stopPreviewFollow)

/** 在建项目：复用作品卡片组件 */
const buildingWorks = [
  {
    id: 'echo-ui',
    title: 'Echo UI v3',
    subtitle: 'Component library & design system',
    coverType: 'image',
    cover: echoCover,
  },
  {
    id: 'justos',
    title: 'JustOS',
    subtitle: 'Productivity OS for Creators',
    coverType: 'image',
    cover: justosCover,
  },
]
</script>

<template>
  <main class="about-page">
    <!-- 标题与首屏大图 -->
    <section class="section about-page__intro">
      <div class="container">
        <h1 class="about-page__title">About me</h1>
        <figure class="about-page__hero">
          <img
            :src="aboutHero"
            alt="Person in a red cap working on a laptop"
            loading="eager"
          />
        </figure>
      </div>
    </section>

    <!-- Story -->
    <section class="section about-page__story">
      <div class="container">
        <h2 class="section__title about-page__heading">Story</h2>
        <div class="about-page__story-text">
          <p v-for="(paragraph, index) in story" :key="index">{{ paragraph }}</p>
        </div>
      </div>
    </section>

    <!-- 喜好清单 -->
    <section class="section about-page__favorites">
      <div class="container about-page__favorites-inner" @mouseleave="onFavLeave">
        <div v-for="group in favorites" :key="group.title" class="about-page__fav">
          <h2 class="section__title">{{ group.title }}</h2>
          <ul class="about-page__fav-list">
            <li
              v-for="item in group.items"
              :key="item.name"
              @mouseenter="onFavEnter(item, group, $event)"
              @mousemove="onFavMove"
            >
              {{ item.name }}
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 技术栈：复用 MyStack 组件（与主页一致，使用默认列表） -->
    <MyStack />

    <!-- 在建项目：复用 SelectedWork 组件 -->
    <SelectedWork
      title="Currently building"
      :items="buildingWorks"
      section-id=""
    />
  </main>

  <!-- 页脚：复用贡献热力图，底部展示邮箱 -->
  <Footer>
    <p class="about-page__email">
      <a href="mailto:hi@leo.me">hi@leo.me</a>
    </p>
  </Footer>

  <!-- 悬停喜好清单时跟随鼠标的图片预览 -->
  <Teleport to="body">
    <Transition name="fav-preview">
      <div
        v-if="favPreview"
        :key="favPreview.name"
        class="fav-preview"
        :class="`fav-preview--${favPreview.variant}`"
        :style="{ left: `${favPreview.x}px`, top: `${favPreview.y}px` }"
        aria-hidden="true"
      >
        <img :src="favPreview.image" :alt="favPreview.name" class="fav-preview__img" />
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.about-page__title {
  font-size: 2.25rem;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.03em;
  color: var(--color-text-primary);
  margin-bottom: var(--space-4xl);
}

.about-page__hero {
  margin: 0 -30px;
  aspect-ratio: 16 / 9;
  border-radius: var(--radius-xl);
  overflow: hidden;
  background: var(--color-surface-muted);
}

.about-page__hero img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 视口较窄时取消扩展，避免横向溢出 */
@media (max-width: 1152px) {
  .about-page__hero {
    margin-inline: 0;
  }
}

.about-page__heading {
  margin-bottom: var(--space-xl);
}

.about-page__story-text {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.about-page__story-text p {
  font-size: 1.15rem;
  font-weight: 500;
  line-height: 1.7;
  color: var(--color-text-secondary);
}

/* 喜好清单与 Story 之间留出更大的间距，对齐设计稿 */
.about-page__favorites {
  padding-top: 128px;
}

.about-page__favorites-inner {
  display: flex;
  flex-direction: column;
  gap: var(--space-3xl);
}

.about-page__fav {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  column-gap: var(--space-xl);
  align-items: start;
}

.about-page__fav-list {
  display: flex;
  flex-direction: column;
  /* 让每行宽度贴合文字，点状下划线长度与文字一致 */
  align-items: flex-start;
}

.about-page__fav-list li {
  font-size: 1.15rem;
  font-weight: 500;
  line-height: 1.8;
  color: var(--color-text-primary);
  cursor: pointer;
  /* 点状下划线样式 */
  text-decoration-line: underline;
  text-decoration-style: dotted;
  text-decoration-color: var(--color-border);
  text-underline-offset: 4px;
  /* 缩进与透明度过渡：先快后慢的减速曲线，避免回弹 */
  transition: transform 700ms cubic-bezier(0.16, 1, 0.3, 1),
    opacity var(--transition-base), text-decoration-color 300ms ease;
}

/* 悬停某一行时，该行向右缩进且下划线颜色与文字一致 */
.about-page__fav-list li:hover {
  transform: translateX(10px);
  text-decoration-color: var(--color-text-primary);
}

/* 悬停某一行时，同一清单中的其他行淡化 */
.about-page__fav-list:hover li:not(:hover) {
  opacity: 0.5;
}

.about-page__email {
  font-size: 1rem;
  font-weight: 500;
  color: var(--color-text-primary);
}

/* 跟随鼠标的图片预览：始终显示在鼠标右侧并垂直居中 */
.fav-preview {
  position: fixed;
  z-index: 100;
  pointer-events: none;
  transform: translate(48px, -50%);
}

/* 电影封面：竖版海报比例 */
.fav-preview--movie {
  width: 168px;
  aspect-ratio: 2 / 3;
}

/* 汽车照片：横版照片比例 */
.fav-preview--car {
  width: 256px;
  aspect-ratio: 16 / 10;
}

.fav-preview__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 12px;
  background: var(--color-surface-muted);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.25);
}

/* 出现 / 切换 / 消失过渡：淡入 + 去高斯模糊 + 轻微放大，先快后慢的减速曲线 */
.fav-preview-enter-active,
.fav-preview-leave-active {
  transition: opacity 220ms ease, filter 260ms ease,
    scale 220ms cubic-bezier(0.16, 1, 0.3, 1);
}

/* 进入前与离开后：透明、高斯模糊并略微缩小 */
.fav-preview-enter-from,
.fav-preview-leave-to {
  opacity: 0;
  filter: blur(14px);
  scale: 0.92;
}

.about-page__email a:hover {
  color: var(--color-text-secondary);
}

@media (max-width: 640px) {
  .about-page__title {
    font-size: 1.75rem;
    margin-bottom: var(--space-2xl);
  }

  .about-page__favorites {
    padding-top: var(--space-3xl);
  }

  .about-page__fav {
    grid-template-columns: 1fr;
    row-gap: var(--space-sm);
  }
}
</style>
