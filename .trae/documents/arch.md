## 1. Architecture Design
```mermaid
flowchart LR
    subgraph Frontend
        A[React] --> B[Hero 组件]
        B --> C[产品展示]
        B --> D[光效动画]
        B --> E[滚动交互]
    end
```

## 2. Technology Description
- **Frontend**: React@18 + TypeScript + Tailwind CSS@3 + Vite
- **动画库**: Framer Motion (用于流畅的交互动画)
- **3D 渲染**: 可选 Three.js / CSS 3D 变换
- **图标库**: Lucide React

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 首页 - 吹风机详情页首屏 |

## 4. File Structure
```
src/
├── components/
│   └── HeroDryer.tsx    # 吹风机 Hero 组件
├── App.tsx             # 主应用组件
└── index.css           # 全局样式
```

## 5. Component Structure
### 5.1 HeroDryer Component
- **Props**: 无
- **State**: scrollY (滚动位置)
- **Effects**: 
  - 呼吸光效动画 (CSS keyframes)
  - 滚动监听 (useEffect)
  - 产品旋转变换 (CSS transform)

### 5.2 Key Features Implementation
- **呼吸光效**: 使用 CSS `@keyframes` 实现 opacity 和 scale 的缓动变化
- **滚动旋转**: 使用 `useScroll` hook 监听滚动，通过 `transform: rotateY()` 实现
- **金属反光**: 使用 CSS `radial-gradient` 和 `box-shadow` 模拟
- **响应式设计**: 使用 Tailwind CSS 响应式工具类
