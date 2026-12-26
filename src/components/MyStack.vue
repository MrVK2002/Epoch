<!--
  @FileName : MyStack.vue
  @Description : 技术栈展示组件 - 使用各技术栈官方图标，悬停恢复品牌色并放大
  @Author : LiangYuQiang
  @Date : 2026-12-26
-->
<script setup>
// 各技术栈官方图标（devicon / 官方站点矢量图）
import javaIcon from '../assets/tech/java.svg'
import springIcon from '../assets/tech/spring.svg'
import springbootIcon from '../assets/tech/springboot.svg'
import scaIcon from '../assets/tech/sca.svg'
import mavenIcon from '../assets/tech/maven.svg'
import javascriptIcon from '../assets/tech/javascript.svg'
import vueIcon from '../assets/tech/vue.svg'
import mysqlIcon from '../assets/tech/mysql.svg'
import redisIcon from '../assets/tech/redis.svg'
import mongodbIcon from '../assets/tech/mongodb.svg'
import dockerIcon from '../assets/tech/docker.svg'
import nginxIcon from '../assets/tech/nginx.svg'
import linuxIcon from '../assets/tech/linux.svg'
import gitIcon from '../assets/tech/git.svg'

/** 技术栈列表配置 */
const stackItems = [
  { name: 'Java', icon: javaIcon },
  { name: 'Spring', icon: springIcon },
  { name: 'Spring Boot', icon: springbootIcon },
  { name: 'Spring Cloud Alibaba', icon: scaIcon },
  { name: 'Maven', icon: mavenIcon },
  { name: 'JavaScript', icon: javascriptIcon },
  { name: 'Vue', icon: vueIcon },
  { name: 'MySQL', icon: mysqlIcon },
  { name: 'Redis', icon: redisIcon },
  { name: 'MongoDB', icon: mongodbIcon },
  { name: 'Docker', icon: dockerIcon },
  { name: 'Nginx', icon: nginxIcon },
  { name: 'Linux', icon: linuxIcon },
  { name: 'Git', icon: gitIcon },
]
</script>

<template>
  <section class="section">
    <div class="container">
      <h2 class="section__title stack__title">My stack</h2>

      <div class="stack-list">
        <div
          v-for="item in stackItems"
          :key="item.name"
          class="stack-item"
          :title="item.name"
          :aria-label="item.name"
        >
          <img
            :src="item.icon"
            :alt="item.name"
            class="stack-item__icon"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.stack__title {
  margin-bottom: var(--space-lg);
}

.stack-list {
  margin-top: var(--space-2xl);
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 20px;
  /* 通过负外边距向两侧扩展，与 work-grid 保持同宽（-30px） */
  margin-inline: -30px;
}

/* 视口较窄时取消扩展，避免横向溢出 */
@media (max-width: 1152px) {
  .stack-list {
    margin-inline: 0;
  }
}

.stack-item {
  width: 95px;
  height: 95px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-xl);
  background: #f4f4f4;
}

.stack-item__icon {
  width: 42px;
  height: 42px;
  object-fit: contain;
  filter: grayscale(1) opacity(0.55);
  transition: filter var(--transition-base), transform var(--transition-base);
}

/* 悬停：图标恢复原色并轻微放大 */
.stack-item:hover .stack-item__icon {
  filter: grayscale(0) opacity(1);
  transform: scale(1.15);
}
</style>
