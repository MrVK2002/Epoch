<!--
  @FileName : About.vue
  @Description : 关于我组件 - 展示个人简介与生活照片
  @Author : LiangYuQiang
  @Date : 2026-12-26
-->
<script setup>
/** 图片生成基础地址 */
const imageBase = 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image'

/** 生活照片配置：rotate 初始角度、hoverRotate 悬停角度、badgeCorner 图标所在角 */
const photos = [
  {
    id: 'work',
    alt: '在笔记本电脑前工作',
    badge: '👩‍💻',
    rotate: -6,
    hoverRotate: 6,
    badgeCorner: 'top-right',
    src:
      imageBase +
      '?prompt=' +
      encodeURIComponent(
        'person wearing red beanie working on laptop, minimalist photography, warm tones, soft lighting, cozy workspace, side profile'
      ) +
      '&image_size=square',
  },
  {
    id: 'travel',
    alt: '金门大桥',
    badge: '🌉',
    rotate: 3,
    hoverRotate: -3,
    badgeCorner: 'bottom-right',
    src:
      imageBase +
      '?prompt=' +
      encodeURIComponent(
        'Golden Gate Bridge in San Francisco, minimalist photography, clear blue sky, iconic orange bridge, calm water'
      ) +
      '&image_size=square',
  },
  {
    id: 'pet',
    alt: '法国斗牛犬',
    badge: '🐶',
    rotate: 6,
    hoverRotate: -6,
    badgeCorner: 'top-left',
    src:
      imageBase +
      '?prompt=' +
      encodeURIComponent(
        'French bulldog sitting, cute, minimalist photography, soft natural lighting, cozy indoor setting'
      ) +
      '&image_size=square',
  },
]

/** 关于我段落文本 */
const paragraphs = [
  'I started coding out of curiosity — building small browser games and landing pages — and over time grew into developing complete products that balance design and engineering.',
  'My stack includes TypeScript, React, Next.js, Node, and PostgreSQL, but I love exploring new technologies that make the web better.',
  "Outside of coding, I enjoy writing, contributing to open source, and teaching others what I've learned.",
]
</script>

<template>
  <section class="section" id="about">
    <div class="container">
      <h2 class="section__title about__title">About</h2>

      <!-- 简介文本 -->
      <div class="about__text">
        <p v-for="(text, index) in paragraphs" :key="index" class="about__paragraph">
          {{ text }}
        </p>
      </div>

      <!-- 生活照片 -->
      <div class="about__photos">
        <div
          v-for="photo in photos"
          :key="photo.id"
          class="about__photo-wrapper"
          :style="{
            '--rotate': photo.rotate + 'deg',
            '--hover-rotate': photo.hoverRotate + 'deg',
          }"
        >
          <img
            :src="photo.src"
            :alt="photo.alt"
            class="about__photo"
            loading="lazy"
          />
          <span
            class="about__badge"
            :class="`about__badge--${photo.badgeCorner}`"
            :aria-hidden="true"
          >{{ photo.badge }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about__title {
  margin-bottom: var(--space-xl);
}

.about__text {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
  margin-bottom: var(--space-2xl);
}

.about__paragraph {
  font-weight: 500;
  font-size: 1.15rem;
  line-height: 1.7;
  color: var(--color-text-secondary);
}

.about__photos {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 70px;
  /* 为旋转与浮动角标预留空间，避免被裁切 */
  padding: var(--space-xl) var(--space-md);
  /* 通过负外边距向两侧扩展，突破 .container 的宽度限制，让照片更大 */
  margin-inline: -50px;
}

/* 视口较窄时取消扩展，避免横向溢出 */
@media (max-width: 1152px) {
  .about__photos {
    margin-inline: 0;
  }
}

.about__photo-wrapper {
  position: relative;
  aspect-ratio: 1;
  border-radius: var(--radius-lg);
  /* 允许角标浮动在图片外侧 */
  overflow: visible;
  background: var(--color-surface-muted);
  transform: rotate(var(--rotate));
  transition: transform var(--transition-base);
}

/* 悬停时图片旋转到相反角度 */
.about__photo-wrapper:hover {
  transform: rotate(var(--hover-rotate));
}

.about__photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: var(--radius-lg);
  display: block;
}

/* 角标基础样式：白色圆形，浮动在图片角外 */
.about__badge {
  position: absolute;
  width: 55px;
  height: 55px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-surface);
  border-radius: var(--radius-full);
  border: 1px solid var(--color-border);
  font-size: 2rem;
  box-shadow: var(--shadow-md);
  /* 角标水平滑动过渡：先快后慢，接近目标角落时减速缓慢停住 */
  transition: left 1550ms cubic-bezier(0.16, 1, 0.3, 1);
  z-index: 1;
}

/* 角标初始位置（100% - 32px 对应徽章 44px 宽，外侧溢出 12px） */
.about__badge--top-right {
  top: -12px;
  left: calc(100% - 32px);
}
.about__badge--bottom-right {
  top: calc(100% - 32px);
  left: calc(100% - 32px);
}
.about__badge--top-left {
  top: -12px;
  left: -12px;
}
.about__badge--bottom-left {
  top: calc(100% - 32px);
  left: -12px;
}

/* 悬停时角标沿水平方向滑到另一侧的角（如右上 -> 左上） */
.about__photo-wrapper:hover .about__badge--top-right {
  top: -12px;
  left: -12px;
}
.about__photo-wrapper:hover .about__badge--bottom-right {
  top: calc(100% - 32px);
  left: -12px;
}
.about__photo-wrapper:hover .about__badge--top-left {
  top: -12px;
  left: calc(100% - 32px);
}
.about__photo-wrapper:hover .about__badge--bottom-left {
  top: calc(100% - 32px);
  left: calc(100% - 32px);
}

@media (max-width: 640px) {
  .about__photos {
    gap: var(--space-md);
  }

  .about__badge {
    width: 36px;
    height: 36px;
    font-size: 1rem;
  }
}
</style>
