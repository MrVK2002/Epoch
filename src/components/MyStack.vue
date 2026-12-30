<!--
  @FileName : MyStack.vue
  @Description : 技术栈展示组件 - 使用各技术栈官方图标，悬停恢复品牌色并放大
  @Author : LiangYuQiang
  @Date : 2026-12-26
-->
<script setup>
import { computed, ref } from 'vue'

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

/** 组件属性：items 允许外部（如 About 页）传入自定义技术栈列表，不传时使用上面的默认列表 */
const props = defineProps({
  items: {
    type: Array,
    default: null,
  },
})

/** 实际渲染的技术栈列表 */
const shownItems = computed(() => props.items || stackItems)

/** 当前悬浮的技术栈信息，用于气泡定位 */
const hovered = ref(null)

/** 鼠标进入方块时记录名称与位置 */
const onItemEnter = (item, event) => {
  const target = event.currentTarget
  hovered.value = {
    name: item.name,
    left: target.offsetLeft + target.offsetWidth / 2,
    top: target.offsetTop,
  }
}

/** 鼠标离开方块时隐藏气泡 */
const onItemLeave = () => {
  hovered.value = null
}
</script>

<template>
  <section class="section">
    <div class="container">
      <h2 class="section__title stack__title">My stack</h2>

      <div class="stack-list">
        <div
          v-for="item in shownItems"
          :key="item.name"
          class="stack-item"
          :aria-label="item.name"
          @mouseenter="onItemEnter(item, $event)"
          @mouseleave="onItemLeave"
        >
          <img
            :src="item.icon"
            :alt="item.name"
            class="stack-item__icon"
            loading="lazy"
          />
        </div>

        <!-- 悬浮气泡：显示技术栈名称 -->
        <div
          v-if="hovered"
          class="stack__tooltip"
          :style="{ left: hovered.left + 'px', top: hovered.top + 'px' }"
        >
          <span class="stack__tooltip-text">{{ hovered.name }}</span>
          <span class="stack__tooltip-arrow" />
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
  position: relative;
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
  background: var(--color-surface-muted);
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

/* 悬浮气泡 */
.stack__tooltip {
  position: absolute;
  transform: translate(-50%, calc(-100% - 10px));
  z-index: 10;
  pointer-events: none;
  /* 出现动画：淡入 + 上移 */
  animation: tooltip-in 200ms cubic-bezier(0.16, 1, 0.3, 1) both;
}

.stack__tooltip-text {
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

/* 气泡下方的小三角，指向悬浮的方块 */
.stack__tooltip-arrow {
  position: absolute;
  left: 50%;
  top: 100%;
  transform: translateX(-50%);
  width: 0;
  height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 5px solid var(--color-tooltip-bg);
}

/* 气泡出现动画 */
@keyframes tooltip-in {
  from {
    opacity: 0;
    transform: translate(-50%, calc(-100% - 4px));
  }
  to {
    opacity: 1;
    transform: translate(-50%, calc(-100% - 10px));
  }
}
</style>
