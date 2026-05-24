## 1. Product Overview
高端吹风机产品详情页首屏，融合 Apple 和 Dyson 的设计语言，打造极致科技感与奢华体验的产品展示界面。
- 目标用户：追求高品质生活、注重产品设计感的消费者
- 市场价值：通过极致的视觉设计提升产品的高端定位和品牌价值

## 2. Core Features

### 2.2 Feature Module
1. **首屏 Hero 区域**：产品展示、核心文案、视觉特效

### 2.3 Page Details
| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| 首页 | Hero 区域 | 黑色背景，中央聚焦产品展示，金属反光效果，缓慢呼吸光效，极简文字，滚动时产品轻微旋转 |

## 3. Core Process
用户访问页面 → 看到动态加载的产品展示 → 滚动页面触发产品旋转交互 → 获得沉浸式产品体验

```mermaid
flowchart TD
    A[页面加载] --> B[展示产品首屏]
    B --> C[呼吸光效循环]
    C --> D[用户滚动]
    D --> E[产品轻微旋转]
```

## 4. User Interface Design
### 4.1 Design Style
- **主色调**：黑色背景 (#000000)
- **辅助色**：深灰色 (#121212)、金属银 (#E5E5E5)
- **字体**：SF Pro Display / Inter（现代无衬线字体）
- **布局风格**：全屏垂直居中，大量留白
- **动效**：缓慢呼吸光晕，平滑过渡动画

### 4.2 Page Design Overview
| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| 首页 | Hero 区域 | 黑色背景、产品图像居中、金属反光效果、呼吸光晕、极简标题文字、滚动旋转交互 |

### 4.3 Responsiveness
- Desktop 优先，支持移动设备适配
- 产品图像自适应屏幕尺寸
- 字体大小响应式调整

### 4.4 3D Scene Guidance
- **Environment**：纯黑背景，突出产品主体
- **Lighting**：柔和的顶部光 + 两侧反光，营造金属质感
- **Camera**：固定视角，滚动时轻微旋转
- **Animations**：缓慢呼吸光效（3秒周期）
- **Post-processing**：轻微辉光效果，增强科技感
