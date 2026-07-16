import React from 'react'
import { Outlet, NavLink } from 'react-router-dom'

/**
 * 管理后台主布局
 * - 顶部固定 64px
 * - 左侧固定 240px
 * - 内容区自适应，内部可滚动
 * - 整体 100vw × 100vh
 */
const menuGroups: { title: string; items: { to: string; label: string; icon: string }[] }[] = [
  {
    title: '工作台',
    items: [
      { to: '/', label: '首页概览', icon: '◉' },
    ],
  },
  {
    title: '系统管理',
    items: [
      { to: '/users', label: '用户管理', icon: '☰' },
      { to: '/roles', label: '角色权限', icon: '⌘' },
      { to: '/settings', label: '系统设置', icon: '⚙' },
    ],
  },
  {
    title: '数据',
    items: [
      { to: '/logs', label: '操作日志', icon: '⌥' },
    ],
  },
]

export default function AdminLayout() {
  return (
    <div className="ry-app">
      <header className="ry-header">
        <div className="ry-header__brand">
          <span className="ry-header__brand-mark">如</span>
          <span>如意国风 · 管理后台</span>
        </div>
        <div className="ry-header__spacer" />
        <div className="ry-header__user">
          <span>管理员：admin</span>
          <span className="ry-header__avatar">A</span>
        </div>
      </header>

      <aside className="ry-sidebar">
        {menuGroups.map((g) => (
          <div key={g.title}>
            <div className="ry-sidebar__group-title">{g.title}</div>
            {g.items.map((it) => (
              <NavLink
                key={it.to}
                to={it.to}
                end
                className={({ isActive }) => 'ry-menu-item' + (isActive ? ' is-active' : '')}
              >
                <span className="ry-menu-item__icon">{it.icon}</span>
                <span>{it.label}</span>
              </NavLink>
            ))}
          </div>
        ))}
      </aside>

      <main className="ry-main">
        <Outlet />
      </main>
    </div>
  )
}
