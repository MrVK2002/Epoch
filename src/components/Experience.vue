<!--
  @FileName : Experience.vue
  @Description : 工作经历组件 - 左侧展示工作经历，右侧展示技能列表
  @Author : LiangYuQiang
  @Date : 2026-12-26
-->
<script setup>
/** 工作经历数据 */
const experiences = [
  {
    company: 'NovaTech Labs',
    role: 'Senior Full-stack Engineer',
    period: '2024 - Present',
  },
  {
    company: 'CloudForge',
    role: 'Backend Engineer',
    period: '2023 - 2024',
  },
  {
    company: 'PixelCraft Studio',
    role: 'Frontend Developer',
    period: '2021 - 2023',
  },
  {
    company: 'Independent Developer',
    role: 'Web Developer',
    period: '2019 - 2021',
  },
]

/** 技能列表数据 */
const skills = [
  'React / Next.js',
  'TypeScript / JavaScript (ES6+)',
  'State management (Zustand, Redux, Context)',
  'Responsive design & accessibility',
  'Motion & interaction (Framer Motion, GSAP)',
  'API integration & data fetching',
  'Node.js / Express / Fastify',
  'RESTful & GraphQL API design',
  'PostgreSQL / Prisma ORM',
  'Authentication & authorization',
  'WebSockets & real-time systems',
]
</script>

<template>
  <section class="section">
    <div class="container">
      <h2 class="section__title experience__title">Experience</h2>

      <div class="experience__grid">
        <!-- 工作经历 -->
        <div class="experience__column">
          <ul class="experience__list">
            <li
              v-for="exp in experiences"
              :key="exp.company"
              class="experience__item"
            >
              <h3 class="experience__company">{{ exp.company }}</h3>
              <p class="experience__role">{{ exp.role }}</p>
              <p class="experience__period">{{ exp.period }}</p>
            </li>
          </ul>
        </div>

        <!-- 技能列表 -->
        <div class="experience__column">
          <h3 class="experience__skills-title">Skills</h3>
          <ul class="experience__skills">
            <li
              v-for="skill in skills"
              :key="skill"
              class="experience__skill"
            >
              {{ skill }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.experience__title {
  margin-bottom: var(--space-xl);
}

.experience__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-3xl);
}

.experience__list {
  display: flex;
  flex-direction: column;
  gap: var(--space-xl);
}

.experience__item {
  /* 缩进位移动画：先快后慢的减速曲线，避免回弹 */
  transition: transform 700ms cubic-bezier(0.16, 1, 0.3, 1);
}

/* 悬停公司名称时，整段工作经历向右缩进 */
.experience__item:has(.experience__company:hover) {
  transform: translateX(10px);
}

.experience__company {
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: 4px;
  cursor: pointer;
}

.experience__role {
  font-size: 1.15rem;
  color: var(--color-text-tertiary);
  margin-bottom: 2px;
  font-weight: 500;
  opacity: 0.7;
  transition: opacity var(--transition-base);
}

.experience__period {
  font-size: 1.15rem;
  color: var(--color-text-tertiary);
  font-weight: 500;
  opacity: 0.7;
  transition: opacity var(--transition-base);
}

/* 悬停公司名称时，职位与任职时间高亮显示 */
.experience__item:has(.experience__company:hover) .experience__role,
.experience__item:has(.experience__company:hover) .experience__period {
  opacity: 1;
}

.experience__skills-title {
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: var(--space-md);
}

.experience__skills {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.experience__skill {
  font-size: 1.15rem;
  color: var(--color-text-secondary);
  line-height: 1.5;
  font-weight: 500;
}

@media (max-width: 640px) {
  .experience__grid {
    grid-template-columns: 1fr;
    gap: var(--space-2xl);
  }
}
</style>
