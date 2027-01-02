# 🎉 Epoch - 极简风格个人网站

🔥 **写在最前面**

1. 开源不易，如果觉得这个项目还不错，欢迎点个免费的 `Star` 支持一下，在此万分感谢！
2. 如果这个项目对你有所启发，欢迎 `Fork`、提 `Issue` 或分享给同样喜欢设计与前端的朋友 ！
3. 项目目前仍在持续打磨中，功能和细节还在不断完善，如果你有好的建议，或发现了不足之处，欢迎随时提出 ！

<br />

🗂️ **项目预览：**  <http://localhost:5173>

<br />

🌈 **项目介绍：** Epoch 是一个极简、优雅、富有设计感的个人网站项目，使用 **Vue 3 + Vite** 构建。站点以单列居中的编辑式排版呈现，包含首页（Hero、精选作品、技术栈图标墙、关于我、工作经历、贡献热力图）与独立的 About 页（首屏大图、Story、喜好清单、在建项目），支持浅色 / 深色主题切换，并完整适配桌面与移动端。

<br />

🛠️ **技术架构：**

前端：Vue 3、Vite、原生 CSS 变量 + Scoped CSS、morphicons / lucide 图标

站点不使用 UI 框架与第三方路由库：页面切换由自写的轻量 hash 路由实现，所有交互、动效与响应式布局均基于原生能力实现，追求更轻的体积与更细腻的观感。

<br />

## ✨ 页面区块

### 首页

| 区块   | 组件                   | 说明                                          |
| ---- | -------------------- | ------------------------------------------- |
| 导航栏  | `Navbar.vue`         | 吸顶毛玻璃导航，图标按钮 + 主题切换 + GitHub 星标按钮            |
| 首屏   | `Hero.vue`           | 头像、姓名、一句话简介与邮箱                              |
| 精选作品 | `SelectedWork.vue`   | 2×2 网格展示 4 个作品，悬停封面轻微放大                     |
| 技术栈  | `MyStack.vue`        | 14 个技术栈图标，默认灰度、悬停恢复品牌色并放大，气泡显示名称            |
| 关于我  | `About.vue`          | 个人简介 + 三张倾斜照片，悬停反向摆动、角标滑动                   |
| 工作经历 | `Experience.vue`     | 左侧经历列表 + 右侧技能清单，悬停公司名整段缩进                   |
| 页脚   | `Footer.vue`         | GitHub 贡献热力图（真实数据），悬停展示贡献数与日期气泡，滚动进入视口时逐格铺开 |

### About 页

| 区块    | 说明                                                     |
| ----- | ------------------------------------------------------ |
| About me 首屏大图 | 本地大图展示，视口较窄时自动取消两侧扩展避免溢出                          |
| Story | 三段个人介绍文案                                               |
| 喜好清单  | 电影 / 汽车双列清单，悬停行缩进并淡化其他行；鼠标旁跟随显示对应封面 / 照片（阻尼跟随 + 高斯模糊切换） |
| 技术栈   | 复用 `MyStack.vue`，与首页数据一致                                 |
| 在建项目  | 复用 `SelectedWork.vue`，以 `Currently building` 为标题展示 2 个项目  |
| 页脚    | 复用 `Footer.vue`，底部展示邮箱                                  |

<br />

## 🚀 快速开始

```bash
npm install
npm run dev       # 本地开发
npm run build     # 构建到 dist/
npm run preview   # 预览构建结果
```

需要 **Node.js ≥ 20.19**（推荐 22 LTS）。

<br />

## 📁 目录结构

```
src/
├── pages/
│   └── AboutPage.vue      About 专用页面（首屏大图、Story、喜好清单、技术栈、在建项目）
├── components/            页面区块组件
│   ├── Navbar.vue         顶部毛玻璃导航栏（含主题切换与 GitHub 星标）
│   ├── Hero.vue           首屏头像、姓名与联系方式
│   ├── SelectedWork.vue   精选作品 2×2 网格（About 页复用为在建项目）
│   ├── MyStack.vue        技术栈图标墙
│   ├── About.vue          个人简介与三张倾斜生活照
│   ├── Experience.vue     工作经历与技能列表
│   └── Footer.vue         GitHub 贡献热力图与版权信息
├── assets/
│   ├── about/             About 页首屏大图与喜好清单缩略图
│   │   └── favorites/     电影封面 / 汽车照片
│   ├── works/             作品封面（PNG）
│   ├── tech/              技术栈官方图标（SVG）
│   └── fonts/             Funnel Sans 本地字体
├── icons.js               导航 / 主题 / GitHub 图标数据（Lucide + 自定义）
├── stack.js               技术栈数据（JSON 格式，含图标引用）
├── favorites.js           喜好清单数据（电影 / 汽车及对应缩略图）
├── router.js              轻量 hash 路由，负责首页与 About 页切换
├── style.css              全局设计令牌（含黑白主题）与基础样式
├── App.vue                根组件，按路由装配页面
└── main.js                应用入口
public/
├── favicon.svg            站点图标
└── icons.svg              图标雪碧图
```

<br />

## 🛠️ 内容维护

### 修改作品

作品定义在 `src/components/SelectedWork.vue` 的 `works` 数组中：

| 字段                   | 说明                                                  |
| -------------------- | --------------------------------------------------- |
| `id`                 | 唯一标识                                                |
| `title` / `subtitle` | 卡片标题与副标题                                            |
| `coverType`          | 封面类型：`image` 图片 / `flower` 花朵矢量 / `dashboard` 仪表盘矢量 |
| `cover`              | `image` 类型的封面图片地址                                   |

封面图片统一存放在 `src/assets/works/`，新增后在组件顶部静态导入即可。

### 修改技术栈

技术栈数据位于 `src/stack.js`，以 JSON 格式维护 `stackItems` 数组，每项为 `{ "name": ..., "icon": ... }`。图标存放在 `src/assets/tech/`，在 `stack.js` 顶部导入后追加一条记录即可。图标默认灰度显示，悬停恢复原色并显示名称气泡。

### 修改喜好清单

喜好清单数据位于 `src/favorites.js`，包含分组标题、`variant`（`movie` / `car`，决定悬停缩略图的尺寸比例）以及 `items`（名称与图片）。缩略图存放在 `src/assets/about/favorites/`，新增后在该文件顶部导入即可。

### 修改 About 页

- `src/pages/AboutPage.vue`：`story` 为 Story 段落，`buildingWorks` 为在建项目列表，页脚邮箱在模板中维护。
- 首屏大图位于 `src/assets/about/`。

### 修改关于我 / 工作经历 / 主题

- `src/components/About.vue`：`photos` 配置三张照片的 `rotate`（初始角度）、`hoverRotate`（悬停角度）、`badgeCorner`（角标所在角），`paragraphs` 为简介段落。
- `src/components/Experience.vue`：`experiences` 为工作经历（公司、职位、时间），`skills` 为技能清单。
- `src/components/Hero.vue`：头像地址、姓名、简介与邮箱。
- 主题：`Navbar.vue` 中通过 `document.documentElement.dataset.theme` 切换黑白主题，并持久化到 `localStorage` 的 `epoch-theme` 键。

### 贡献热力图与 GitHub 数据

贡献热力图为真实数据，不再使用模拟数据：

- `Footer.vue` 通过 `github-contributions-api.jogruber.de` 获取近一年贡献数据，失败时保持空白并输出警告；
- 同时通过 GitHub 仓库 / 提交接口实时统计当日提交数，高于接口返回值时校正当天格子；
- 热力图进入视口时，每个小方格按随机延迟与偏移逐个铺开（带阻尼随机感，并兼容 `prefers-reduced-motion`）；
- 鼠标悬停格子时，上方弹出 `{count} contributions on {date}` 气泡；
- 导航栏 GitHub 星标按钮实时汇总该账号全部仓库的 Star 数，不足 1K 时显示 `Star us`。

### 图标与主题细节

- 图标数据统一维护在 `src/icons.js`：导航图标保持静态轮廓，主题按钮使用 `morphicons` 实现太阳 / 月亮变形动画；
- 悬浮气泡统一为 GitHub 风格，并随黑白主题反色；
- 交互元素不再叠加原生 `title`，避免与自定义气泡重复提示。

### 其他

- 头像与生活照片通过文本生成图片 API 生成，仅作演示；作品封面与喜好清单图片来源于本地静态资源（电影封面 / 汽车照片来源于网络公开图片），仅作演示使用；
- 邮箱、经历与技能等内容为演示数据，可自行替换。

<br />

## 📄 License

代码以 MIT 协议开源。站内文字与图片仅供演示，版权归原作者所有。
