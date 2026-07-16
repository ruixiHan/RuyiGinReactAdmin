# RuyiGinReactAdmin

## 目录约定

```
backend/     # 后端代码（Go + Gin）
frontend/    # 前端代码（Vite + React + TypeScript）
```

- 后端先不实现，前端优先
- 前端接口采用本地 mock，未来接入后端时切换 baseURL 即可

## 前端布局规范

- 顶部固定高度（header）
- 左侧固定宽度（sidebar）
- 内容区自适应，高度超出后可滚动
- 整体宽高 = 视口宽高（100vw x 100vh）
- 主题色：如意国风科技蓝（主色 #0E4DA4）
