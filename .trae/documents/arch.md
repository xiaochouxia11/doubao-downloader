
## 1. Architecture Design
```mermaid
graph TD
    A[Frontend React] --> B[Tailwind CSS]
    A --> C[Vite]
    B --> D[UI Components]
    D --> E[Navigation]
    D --> F[Hero Section]
    D --> G[Product Features]
```

## 2. Technology Description
- **Frontend**: React@18 + TypeScript + Tailwind CSS@3 + Vite
- **Styling**: Tailwind CSS 配合自定义动画
- **Animation**: CSS 原生动画 + React 组件状态管理
- **Icons**: lucide-react 图标库

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 高端吹风机详情页首屏 |

## 4. File Structure
```
/workspace
├── src/
│   ├── components/
│   │   ├── Navigation.tsx      # Apple 风格导航栏
│   │   ├── HeroSection.tsx     # Hero 区域
│   │   └── ProductFeatures.tsx # 产品特性展示
│   ├── pages/
│   │   └── HairDryerPage.tsx   # 主页面
│   └── App.tsx                 # 应用入口
```

## 5. Component Design
### 5.1 Navigation Component
- 功能：顶部导航栏，包含品牌 Logo 和菜单项
- 设计：半透明模糊背景，Apple 风格细体字
- 响应式：移动端适配

### 5.2 HeroSection Component
- 功能：产品主展示区，包含大型图片、标题、卖点、CTA 按钮
- 设计：大量留白，居中布局，优雅的动画效果
- 图片：使用 API 生成的高端吹风机图片

### 5.3 ProductFeatures Component
- 功能：核心功能特性展示
- 设计：网格布局，图标+文字组合
- 图标：使用 lucide-react 图标库

## 6. Styling Approach
- **Tailwind CSS 配置**：自定义主题颜色（深空灰、银色、金色）
- **动画实现**：使用 @keyframes 和 transition 实现页面加载和交互效果
- **响应式断点**：sm, md, lg, xl, 2xl
