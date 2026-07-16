import React, { useEffect, useState } from 'react'
import { fetchKpi, fetchRecentActivity, type KpiCard, type ActivityRow } from '../mock/dashboard'

const statusTag = (s: ActivityRow['status']) => {
  const map = {
    success: { cls: 'ry-tag ry-tag--success', text: '正常' },
    warn:    { cls: 'ry-tag ry-tag--warn',    text: '提示' },
    danger:  { cls: 'ry-tag ry-tag--danger',  text: '异常' },
  } as const
  const m = map[s]
  return <span className={m.cls}>{m.text}</span>
}

export default function Dashboard() {
  const [kpi, setKpi] = useState<KpiCard[]>([])
  const [rows, setRows] = useState<ActivityRow[]>([])

  useEffect(() => {
    fetchKpi().then(setKpi)
    fetchRecentActivity().then(setRows)
  }, [])

  return (
    <div className="ry-page">
      <h1 className="ry-page__title">首页概览</h1>
      <p className="ry-page__sub">欢迎回来，admin。今天是个好日子。</p>

      <section className="ry-grid">
        {kpi.map((c) => (
          <div className="ry-card" key={c.title}>
            <div className="ry-card__title">{c.title}</div>
            <div className="ry-card__value">{c.value}</div>
            <div className={'ry-card__delta ry-card__delta--' + c.trend}>{c.delta}</div>
          </div>
        ))}
      </section>

      <section className="ry-section">
        <h2 className="ry-section__title">最近活动</h2>
        <div className="ry-card" style={{ padding: 0 }}>
          <table className="ry-table">
            <thead>
              <tr>
                <th style={{ width: 80 }}>编号</th>
                <th>操作人</th>
                <th>动作</th>
                <th>对象</th>
                <th>时间</th>
                <th>状态</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td>#{r.id.toString().padStart(4, '0')}</td>
                  <td>{r.user}</td>
                  <td>{r.action}</td>
                  <td>{r.target}</td>
                  <td>{r.time}</td>
                  <td>{statusTag(r.status)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="ry-section">
        <h2 className="ry-section__title">欢迎使用</h2>
        <div className="ry-card">
          <p style={{ margin: 0, lineHeight: 1.8, color: 'var(--ry-text-secondary)' }}>
            这是「<strong style={{ color: 'var(--ry-primary)' }}>如意国风科技蓝</strong>」主题的后台管理系统首页。
            <br />
            - 顶部固定高 64px；- 左侧固定宽 240px；- 内容区自适应，超出可滚动；- 整体 100vw × 100vh。
            <br />
            接口使用本地 mock（<code style={{ background: 'var(--ry-primary-soft)', padding: '2px 6px', borderRadius: 4 }}>src/mock/</code>），
            后续接 backend/ 时在 <code style={{ background: 'var(--ry-primary-soft)', padding: '2px 6px', borderRadius: 4 }}>src/api/</code> 切换请求即可。
          </p>
        </div>
      </section>
    </div>
  )
}
