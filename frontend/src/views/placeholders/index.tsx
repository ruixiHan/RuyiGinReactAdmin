import { RyCard } from '../../components'

const titles: Record<string, { t: string; s: string }> = {
  users:    { t: '用户管理', s: '在此管理后台账号、权限与状态。' },
  roles:    { t: '角色权限', s: '配置角色与按钮级权限。' },
  settings: { t: '系统设置', s: '全局参数、主题、安全策略。' },
  logs:     { t: '操作日志', s: '查询关键操作的审计日志。' },
}

const styles = {
  page: { maxWidth: 1280, margin: '0 auto' as const },
  title: {
    fontSize: 22, fontWeight: 700, margin: '6px 0 4px',
    background: 'linear-gradient(120deg, var(--ry-primary-deep), var(--ry-primary-rich) 60%, var(--ry-accent))',
    WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
  } as React.CSSProperties,
  sub: { color: 'var(--ry-text-secondary)', margin: '0 0 20px', fontSize: 13 },
}

export default function Placeholder({ name }: { name: keyof typeof titles }) {
  const m = titles[name] ?? { t: name, s: '' }
  return (
    <div style={styles.page}>
      <h1 style={styles.title}>{m.t}</h1>
      <p style={styles.sub}>{m.s}</p>
      <RyCard>
        <p style={{ margin: 0, color: 'var(--ry-text-secondary)' }}>
          本模块待开发，接口预留中（src/api/）。
        </p>
      </RyCard>
    </div>
  )
}
