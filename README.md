# 🎉 Epoch - 极简风格个人网站

🔥 **写在最前面**

1. 开源不易，如果觉得这个项目还不错，欢迎点个免费的 `Star` 支持一下，在此万分感谢！
2. 如果这个项目对你有所启发，欢迎 `Fork`、提 `Issue` 或分享给同样喜欢设计与前端的朋友 ！
3. 项目目前仍在持续打磨中，功能和细节还在不断完善，如果你有好的建议，或发现了不足之处，欢迎随时提出 ！

<br />

🗂️ **项目预览：**  <http://localhost:5173>

<br />

🌈 **项目介绍：** Epoch 是一个极简、优雅、富有设计感的个人网站项目，使用 **Vue 3 + Vite** 构建。站点以单列居中的编辑式排版呈现，包含顶部毛玻璃导航、首屏 Hero、精选作品、技术栈图标墙、关于我、工作经历与 GitHub 风格贡献热力图，并完整适配桌面与移动端。

<br />

🛠️ **技术架构：**

前端：Vue 3、Vite、原生 CSS 变量 + Scoped CSS

站点不使用 UI 框架与路由库，所有交互、动效与响应式布局均基于原生能力实现，追求更轻的体积与更细腻的观感。

<br />

## ✨ 页面区块

| 区块   | 组件                 | 说明                          |
| ---- | ------------------ | --------------------------- |
| 导航栏  | `Navbar.vue`       | 吸顶毛玻璃导航，图标按钮 + GitHub 星标按钮  |
| 首屏   | `Hero.vue`         | 头像、姓名、一句话简介与邮箱              |
| 精选作品 | `SelectedWork.vue` | 2×2 网格展示 4 个作品，悬停封面轻微放大     |
| 技术栈  | `MyStack.vue`      | 14 个技术栈图标，默认灰度、悬停恢复品牌色并放大   |
| 关于我  | `About.vue`        | 个人简介 + 三张倾斜照片，悬停反向摆动、角标滑动   |
| 工作经历 | `Experience.vue`   | 左侧经历列表 + 右侧技能清单，双栏排版        |
| 页脚   | `Footer.vue`       | GitHub 风格贡献热力图，悬停展示贡献数与日期气泡 |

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
├── components/            页面区块组件
│   ├── Navbar.vue         顶部毛玻璃导航栏
│   ├── Hero.vue           首屏头像、姓名与联系方式
│   ├── SelectedWork.vue   精选作品 2×2 网格
│   ├── MyStack.vue        技术栈图标墙
│   ├── About.vue          个人简介与三张倾斜生活照
│   ├── Experience.vue     工作经历与技能列表
│   └── Footer.vue         贡献热力图与版权信息
├── assets/
│   ├── fonts/             Funnel Sans 本地字体
│   └── tech/              技术栈官方图标（SVG）
├── style.css              全局设计令牌与基础样式
├── App.vue                根组件，装配所有区块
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

### 修改技术栈

`src/components/MyStack.vue` 的 `stackItems` 数组每项包含 `name` 与 `icon`。新增图标放入 `src/assets/tech/` 后追加一条即可，图标默认灰度显示，悬停恢复原色。

### 修改关于我 / 工作经历

- `src/components/About.vue`：`photos` 配置三张照片的 `rotate`（初始角度）、`hoverRotate`（悬停角度）、`badgeCorner`（角标所在角），`paragraphs` 为简介段落。
- `src/components/Experience.vue`：`experiences` 为工作经历（公司、职位、时间），`skills` 为技能清单。
- `src/components/Hero.vue`：头像地址、姓名、简介与邮箱。

### 贡献热力图

贡献热力图位于 `src/components/Footer.vue`，由 52 周 × 7 天的数据模拟生成：

- 使用固定种子 `mulberry32(20240101)`，每次刷新图案保持一致；
- 颜色取自 GitHub 官方 5 档色板，按等级换算为贡献次数 `[0, 2, 5, 9, 14]`；
- 格子日期以今天为终点向前推一年、按周日对齐；
- 鼠标悬停格子时，上方弹出 `{count} contributions on {date}` 气泡。

### 其他

- 头像、作品封面与生活照片均通过文本生成图片 API 生成，仅作演示；
- 邮箱、经历与技能等内容为演示数据，可自行替换。

<br />

## 📄 License

代码以 MIT 协议开源。站内文字与图片仅供演示，版权归作者所有。
