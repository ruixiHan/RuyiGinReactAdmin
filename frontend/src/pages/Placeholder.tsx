import React from 'react'

const titles: Record<string, { t: string; s: string }> = {
  users:    { t: '用户管理', s: '在此管理后台账号、权限与状态。' },
  roles:    { t: '角色权限', s: '配置角色与按钮级权限。' },
  settings: { t: '系统设置', s: '全局参数、主题、安全策略。' },
  logs:     { t: '操作日志', s: '查询关键操作的审计日志。' },
}

export default function Placeholder({ name }: { name: keyof typeof titles }) {
  const m = titles[name] ?? { t: name, s: '' }
  return (
    <div className="ry-page">
      <h1 className="ry-page__title">{m.t}</h1>
      <p className="ry-page__sub">{m.s}</p>
      <div className="ry-card">
        <p style={{ margin: 0, color: 'var(--ry-text-secondary)' }}>
          本模块待开发，接口预留中。
        </p>
      </div>
    </div>
  )
}
