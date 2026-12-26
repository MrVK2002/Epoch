<!--
  @FileName : SelectedWork.vue
  @Description : 精选作品展示组件 - 以 2x2 网格展示项目卡片
  @Author : LiangYuQiang
  @Date : 2026-12-26
-->
<script setup>
/** 图片生成基础地址 */
const imageBase = 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image'

/** Echo UI v3 封面：黑白艺术人像 */
const echoImage =
  imageBase +
  '?prompt=' +
  encodeURIComponent(
    'black and white artistic photograph of a person dancing, motion blur, minimalist, high contrast, studio lighting, grainy film aesthetic'
  ) +
  '&image_size=landscape_4_3'

/** Cactus Plant 封面：抽象故障艺术 */
const cactusImage =
  imageBase +
  '?prompt=' +
  encodeURIComponent(
    'abstract digital art with glitch effect, blue and gray tones, minimalist tech aesthetic, horizontal lines distortion, soft focus'
  ) +
  '&image_size=landscape_4_3'

/** 作品数据配置 */
const works = [
  {
    id: 'echo-ui',
    title: 'Echo UI v3',
    subtitle: 'Component library & design system',
    coverType: 'image',
    cover: echoImage,
  },
  {
    id: 'justos',
    title: 'JustOS',
    subtitle: 'Productivity OS for Creators',
    coverType: 'flower',
  },
  {
    id: 'happy-stats',
    title: 'Happy Stats',
    subtitle: 'Lightweight analytics dashboard',
    coverType: 'dashboard',
  },
  {
    id: 'cactus-plant',
    title: 'Cactus Plant',
    subtitle: 'Realtime collaboration framework',
    coverType: 'image',
    cover: cactusImage,
  },
]
</script>

<template>
  <section class="section" id="work">
    <div class="container">
      <!-- 区块标题 -->
      <div class="section__header">
        <h2 class="section__title">Selected work</h2>
        <a href="#" class="section__link">
          View all
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      </div>

      <!-- 作品网格 -->
      <div class="work-grid">
        <a
          v-for="work in works"
          :key="work.id"
          href="#"
          class="work-card"
          :aria-label="work.title"
        >
          <!-- 封面区域 -->
          <div class="work-card__cover">
            <!-- 图片型封面 -->
            <img
              v-if="work.coverType === 'image'"
              :src="work.cover"
              :alt="work.title"
              class="work-card__image"
              loading="lazy"
            />

            <!-- JustOS 花朵 Logo -->
            <div v-else-if="work.coverType === 'flower'" class="work-card__flower">
              <svg viewBox="0 0 100 100" class="flower-svg">
                <g fill="currentColor">
                  <ellipse cx="50" cy="25" rx="10" ry="18" transform="rotate(0 50 50)" />
                  <ellipse cx="50" cy="25" rx="10" ry="18" transform="rotate(45 50 50)" />
                  <ellipse cx="50" cy="25" rx="10" ry="18" transform="rotate(90 50 50)" />
                  <ellipse cx="50" cy="25" rx="10" ry="18" transform="rotate(135 50 50)" />
                  <ellipse cx="50" cy="25" rx="10" ry="18" transform="rotate(180 50 50)" />
                  <ellipse cx="50" cy="25" rx="10" ry="18" transform="rotate(225 50 50)" />
                  <ellipse cx="50" cy="25" rx="10" ry="18" transform="rotate(270 50 50)" />
                  <ellipse cx="50" cy="25" rx="10" ry="18" transform="rotate(315 50 50)" />
                  <circle cx="50" cy="50" r="8" fill="#fff" />
                </g>
              </svg>
            </div>

            <!-- Happy Stats 仪表盘 -->
            <div v-else-if="work.coverType === 'dashboard'" class="work-card__dashboard">
              <div class="dashboard-icons">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="dashboard-icon">
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                  <rect x="14" y="14" width="7" height="7" rx="1" />
                </svg>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="dashboard-icon">
                  <path d="M3 3v18h18" />
                  <path d="M7 14l4-4 4 4 5-6" />
                </svg>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="dashboard-icon">
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                  <path d="M3 9h18M8 4v16" />
                </svg>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="dashboard-icon">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 3a9 9 0 0 1 0 18" />
                  <path d="M12 12l5-3" />
                </svg>
              </div>
            </div>
          </div>

          <!-- 标题与副标题 -->
          <div class="work-card__info">
            <h3 class="work-card__title">{{ work.title }}</h3>
            <p class="work-card__subtitle">{{ work.subtitle }}</p>
          </div>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.work-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  /* 列间距与行间距分开控制：左右保持 16px，上下单独调 */
  column-gap: var(--space-md);
  row-gap: var(--space-2xl);
  /* 通过负外边距向两侧轻微扩展，突破 .container 的宽度限制 */
  margin-inline: -30px;
}

/* 视口较窄时取消扩展，避免横向溢出 */
@media (max-width: 1152px) {
  .work-grid {
    margin-inline: 0;
  }
}

.work-card {
  display: block;
  background: transparent;
  border: none;
}

.work-card__cover {
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: var(--color-surface-muted);
  position: relative;
  border-radius: var(--radius-xl);
  border: 1.5px solid oklch(91.8% 0 0);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.06);
  transition: transform var(--transition-base);
}

/* 仅封面在悬停时微微放大，下方标题与副标题不受影响 */
.work-card__cover:hover {
  transform: scale(1.03);
}

.work-card__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* JustOS 花朵封面 */
.work-card__flower {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-surface);
  color: var(--color-text-primary);
}

.flower-svg {
  width: 40%;
  height: 40%;
}

/* Happy Stats 仪表盘封面 */
.work-card__dashboard {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #0a0a0a;
}

.dashboard-icons {
  display: flex;
  align-items: center;
  gap: var(--space-xl);
  color: #fff;
}

.dashboard-icon {
  width: 32px;
  height: 32px;
  opacity: 0.9;
}

.work-card__info {
  padding: var(--space-lg) 0 0;
}

.work-card__title {
  font-size: 1.25rem;
  color: var(--color-text-primary);
  margin-bottom: var(--space-sm);
  margin-left: 50px;
  line-height: 1.3;
}

.work-card__subtitle {
  font-size: 1.125rem;
  font-weight: 500;
  color: var(--color-text-tertiary);
  margin-left: 50px;
  line-height: 1.5;
}

.section__link {
  font-size: 1rem;
}

@media (max-width: 640px) {
  .work-grid {
    grid-template-columns: 1fr;
  }

  .dashboard-icon {
    width: 26px;
    height: 26px;
  }
}
</style>
