<!--
  @FileName : Hero.vue
  @Description : 首屏 Hero 区域 - 展示头像、姓名、简介与联系方式
  @Author : LiangYuQiang
  @Date : 2026-12-26
-->
<script setup>
/** 头像图片地址（通过文本生成图片 API 生成） */
const avatarUrl =
  'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=' +
  encodeURIComponent(
    'minimalist cartoon avatar of a young developer, flat vector illustration, black hair, red and black clothing, friendly expression, circular crop, clean white background, simple geometric shapes'
  ) +
  '&image_size=square'
</script>

<template>
  <section class="hero">
    <div class="container hero__inner">
      <!-- 头像 -->
      <div class="hero__avatar-wrapper">
        <img
          :src="avatarUrl"
          alt="Leo 的头像"
          class="hero__avatar"
          loading="eager"
        />
      </div>

      <!-- 姓名与简介 -->
      <h1 class="hero__name">Hi, I'm Leo</h1>
      <p class="hero__bio">
        Full-stack developer who loves building things from idea to launch.
      </p>

      <!-- 邮箱 -->
      <a href="mailto:hi@leo.me" class="hero__email mono">hi@leo.me</a>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding: var(--space-3xl) 0 var(--space-2xl);
}

.hero__inner {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-md);
}

.hero__avatar-wrapper {
  width: 70px;
  height: 70px;
  border-radius: var(--radius-full);
  overflow: hidden;
  border: 2px solid var(--color-border);
  margin-bottom: var(--space-md);
}

.hero__avatar {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero__name {
  font-size: 2.5rem;
  font-weight: 600;
  color: var(--color-text-primary);
  letter-spacing: -0.03em;
}

.hero__bio {
  font-size: 1.25rem;
  color: var(--color-text-secondary);
  max-width: 620px;
  line-height: 1.6;
}

.hero__email {
  display: inline-block;
  margin-top: var(--space-sm);
  padding: 4px 10px;
  font-size: 1rem;
  color: var(--color-text-primary);
  background: var(--color-surface-muted);
  border-radius: var(--radius-sm);
  transition: all var(--transition-fast);
}

.hero__email:hover {
  background: var(--color-border);
}

@media (max-width: 768px) {
  .hero {
    padding: var(--space-2xl) 0 var(--space-xl);
  }

  .hero__name {
    font-size: 1.75rem;
  }
}
</style>
