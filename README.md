# RuyiGinReactAdmin

> 通用后台管理系统模板 · Gin (Go) + React (Vite + TS) · 如意国风科技蓝主题

---

## §0 目录约定

```
backend/     # 后端代码（Go + Gin）
frontend/    # 前端代码（Vite + React + TypeScript）
```

后端代码目前为空目录占位；前端接口先用 mock 实现。

---

## §1 我是想用模板的人（30 分钟上手）

1. **克隆并启动**
   ```bash
   cd frontend
   npm install
   npm run dev      # 默认浏览器自动打开 http://127.0.0.1:5173/
   ```

2. **改标题与品牌** —— 只动 `frontend/src/config/app.config.ts`

3. **加一个业务模块**
   - 在 `frontend/src/api/` 加 `xxx.ts`，定义接口与类型
   - 在 `frontend/src/views/<module>/` 加 `index.tsx`（最简：复用 `src/components/` 里的 `RyCard / RyTable / RyTag / RyButton`）
   - 在 `frontend/src/layouts/AdminLayout.tsx` 的 `menuGroups` 里加菜单项
   - 在 `frontend/src/app/App.tsx` 的 `<Routes>` 加 `<Route>`

4. **什么时候接 Gin 后端**
   - 把 `src/api/*.ts` 里的 fetch 实现替换为 Axios 的 `request<T>`
   - 后端约定统一响应体：`{ code: 0, msg: '', data: T }`

---

## §2 我是想改组件库的人

`frontend/src/components/` 下，每个组件独立目录：

```
<name>/<Name>.tsx           # 组件实现
<name>/<Name>.module.css    # CSS Modules（命名空间 + BEM）
<name>/index.ts             # barrel export
```

### 已落地组件（v0）
- `RyButton` —— variant: primary | ghost | text | danger，size: sm | md | lg
- `RyCard` —— 玻璃卡 + 3D 上浮 + 描边辉光
- `RyStatistic` —— 标题/数值/趋势
- `RyTag` —— tone: primary | success | warn | danger | neutral
- `RyTable<T>` —— 泛型表格容器
- `RyEmpty` —— 空状态

### 即将落地（下一个迭代）
- `Modal` `Drawer` `Message` `Skeleton` `Pagination`
- 复合层：`QueryBar` `PageContainer`
- 表单基础：`Input` `Select` `Form`

### 设计 token
- 所有色值在 `frontend/src/styles/ryui.css` 以 CSS 变量暴露（`--ry-*`）
- **不要**在任何 `.tsx` 或 `.module.css` 里硬编码 `#xxx`

### 引入新组件检查清单
- [ ] PascalCase 组件名 + 文件名
- [ ] 品牌前缀 `Ry`
- [ ] `*.module.css` + BEM：`.RyFoo / .RyFoo__bar / .RyFoo--baz`
- [ ] props 命名：`size / variant / disabled / loading / block`
- [ ] 提供 `className / style` 透传
- [ ] 不依赖路由/全局状态
- [ ] 在 `components/index.ts` 的 barrel 里导出

---

## §3 演进路线

| 版本 | 重点 |
|---|---|
| v0.1 | 主题 v2 + 6 个组件 v0 + Dashboard 拼装 |
| v0.2 | Modal/Drawer/Skeleton/Pagination，第二批原子组件 |
| v0.3 | ProTable / ProForm 雏形 + react-hook-form + zod |
| v0.4 | RBAC + Zustand 切片 + 字典 |
| v0.5 | 第二套主题 light 切换器 |
| v1.0 | monorepo 拆分（packages/components / theme / hooks / utils） |

---

## §4 偏好 / 决策（自动记忆）

- 后台布局：固定顶栏 64px / 固定左侧 240px / 内容区自适应滚动 / 整体 100vw × 100vh
- 样式方案：**CSS Modules + CSS 变量**（永不使用 styled-components / Emotion / cssinjs）
- 组件品牌前缀：`Ry`（Ruyi）
- 命名：PascalCase 组件名 + kebab-case 目录 + BEM 类名
- 不拆 monorepo（v1.0 之前）
