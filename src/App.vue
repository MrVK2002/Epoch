<!--
  @FileName : App.vue
  @Description : 根组件 - 组装作品集网站的所有区块
  @Author : LiangYuQiang
  @Date : 2026-12-26
-->
<script setup>
import Navbar from './components/Navbar.vue'
import Hero from './components/Hero.vue'
import SelectedWork from './components/SelectedWork.vue'
import MyStack from './components/MyStack.vue'
import About from './components/About.vue'
import Experience from './components/Experience.vue'
import Footer from './components/Footer.vue'
import AboutPage from './pages/AboutPage.vue'
import { route } from './router'
</script>

<template>
  <div class="app">
    <Navbar />

    <!-- 首页 -->
    <template v-if="route === 'home'">
      <main>
        <Hero />
        <SelectedWork />
        <MyStack />
        <About />
        <Experience />
      </main>
      <Footer />
    </template>

    <!-- About 专用页面 -->
    <AboutPage v-else />

    <!-- 底部高斯模糊层：固定在视口底部，向上渐隐 -->
    <div class="app__bottom-blur" aria-hidden="true"></div>

    <!-- 顶部高斯模糊层：位于导航栏下方，向下渐隐 -->
    <div class="app__top-blur" aria-hidden="true"></div>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
}

.app__bottom-blur {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  height: 96px;
  z-index: 90;
  pointer-events: none;
  background: var(--gradient-bottom-blur);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  -webkit-mask-image: linear-gradient(to top, #000 0%, transparent 100%);
  mask-image: linear-gradient(to top, #000 0%, transparent 100%);
}

/* 顶部模糊层：向上延伸进入导航栏底部，让 blur 从 0 平滑渐增，消除硬边界 */
.app__top-blur {
  position: fixed;
  left: 0;
  right: 0;
  top: 48px;
  height: 84px;
  z-index: 90;
  pointer-events: none;
  /* 前 12px 透明（在导航栏内），然后从半透明主题色渐隐到透明，与导航栏背景衔接 */
  background: var(--gradient-top-blur);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  /* blur 在导航栏底部 12px 内从 0 渐增到 12px，然后向下渐隐 */
  -webkit-mask-image: linear-gradient(
    to bottom,
    transparent 0%,
    #000 14%,
    #000 45%,
    transparent 100%
  );
  mask-image: linear-gradient(
    to bottom,
    transparent 0%,
    #000 14%,
    #000 45%,
    transparent 100%
  );
}
</style>
