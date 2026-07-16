import { Outlet, NavLink } from 'react-router-dom'
import styles from './AdminLayout.module.css'

type MenuItem = { to: string; label: string; icon: string; end?: boolean }

const menuGroups: { title: string; items: MenuItem[] }[] = [
  {
    title: '工作台',
    items: [{ to: '/', label: '首页概览', icon: '◉', end: true }],
  },
  {
    title: '系统管理',
    items: [
      { to: '/users',    label: '用户管理', icon: '☰' },
      { to: '/roles',    label: '角色权限', icon: '⌘' },
      { to: '/settings', label: '系统设置', icon: '⚙' },
    ],
  },
  {
    title: '数据',
    items: [{ to: '/logs', label: '操作日志', icon: '⌥' }],
  },
]

export default function AdminLayout() {
  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <div className={styles.brand}>
          <span className={styles.brandMark}>如</span>
          <span>如意国风 · 管理后台</span>
        </div>
        <div className={styles.spacer} />
        <div className={styles.userPill}>
          <span>管理员：admin</span>
          <span className={styles.avatar}>A</span>
        </div>
      </header>

      <aside className={styles.sidebar}>
        {menuGroups.map((g) => (
          <div key={g.title}>
            <div className={styles.groupTitle}>{g.title}</div>
            {g.items.map((it) => (
              <NavLink
                key={it.to}
                to={it.to}
                end={it.end}
                className={({ isActive }) =>
                  styles.menuItem + (isActive ? ' ' + styles.menuItemActive : '')
                }
              >
                <span className={styles.menuIcon}>{it.icon}</span>
                <span>{it.label}</span>
              </NavLink>
            ))}
          </div>
        ))}
      </aside>

      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  )
}
