<!--
  @FileName : AboutPage.vue
  @Description : About 页面 - About me 大图、Story、喜好清单、技术栈、在建项目与页脚
  @Author : LiangYuQiang
  @Date : 2026-12-30
-->
<script setup>
import MyStack from '../components/MyStack.vue'
import SelectedWork from '../components/SelectedWork.vue'
import Footer from '../components/Footer.vue'

/** About 页首屏大图（本地图片） */
import aboutHero from '../assets/about/about-page.png'
/** 在建项目封面（本地图片） */
import echoCover from '../assets/works/project-01-cover.png'
import justosCover from '../assets/works/project-02-cover.png'

/** Story 段落文本 */
const story = [
  "I've been writing code for several years now, working across both frontend and backend. My focus is on creating products that balance clean design, solid architecture, and great user experience.",
  "I care about clarity, simplicity, and craftsmanship — not just in code, but in how things feel to use. I like tools that are lightweight and flexible, and I believe that the best products are the ones that stay out of the user's way.",
  "Hey — I'm Leo, a full-stack developer who loves turning ideas into real, working products. I enjoy the craft of building — the small details that make software feel thoughtful, fast, and alive.",
]

/** 喜好清单：电影 / 汽车 */
const favorites = [
  {
    title: 'Favorite movies',
    items: [
      'F1',
      'Home Alone',
      'Mission Impossible Franchise',
      'Rain Man',
      'Top Gun Maverick',
      'The Shawshank Redemption',
    ],
  },
  {
    title: 'Favorite cars',
    items: [
      'Nissan Skyline GT-R',
      'Honda Civic Type-R',
      'Audi R8',
      'BMW M5',
      'Xiaomi SU7',
      'Mercedes-Benz S-Class',
    ],
  },
]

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
      <div class="container about-page__favorites-inner">
        <div v-for="group in favorites" :key="group.title" class="about-page__fav">
          <h2 class="section__title">{{ group.title }}</h2>
          <ul class="about-page__fav-list">
            <li v-for="item in group.items" :key="item">{{ item }}</li>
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
}

.about-page__fav-list li {
  font-size: 1.15rem;
  font-weight: 500;
  line-height: 1.8;
  color: var(--color-text-primary);
}

.about-page__email {
  font-size: 1rem;
  font-weight: 500;
  color: var(--color-text-primary);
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
