import { useEffect, useState } from 'react'
import { RyCard, RyStatistic, RyTable, RyTag, type RyTableColumn } from '../../components'
import { fetchKpi, fetchRecentActivity, type KpiCard, type ActivityRow } from '../../mock/dashboard'
import styles from '../../app/app.module.css'

/** 把 status 映射到 RyTag 的 tone —— 这层属于业务，不属于组件库 */
const statusTone: Record<ActivityRow['status'], 'success' | 'warn' | 'danger'> = {
  success: 'success',
  warn: 'warn',
  danger: 'danger',
}
const statusText: Record<ActivityRow['status'], string> = {
  success: '正常',
  warn: '提示',
  danger: '异常',
}

export default function Dashboard() {
  const [kpi, setKpi] = useState<KpiCard[]>([])
  const [rows, setRows] = useState<ActivityRow[]>([])

  useEffect(() => {
    fetchKpi().then(setKpi)
    fetchRecentActivity().then(setRows)
  }, [])

  const columns: RyTableColumn<ActivityRow>[] = [
    { title: '编号', dataIndex: 'id', render: (v) => `#${String(v).padStart(4, '0')}`, width: 90 },
    { title: '操作人', dataIndex: 'user' },
    { title: '动作', dataIndex: 'action' },
    { title: '对象', dataIndex: 'target' },
    { title: '时间', dataIndex: 'time' },
    {
      title: '状态',
      dataIndex: 'status',
      width: 110,
      render: (v) => {
        const s = v as ActivityRow['status']
        return <RyTag tone={statusTone[s]}>{statusText[s]}</RyTag>
      },
    },
  ]

  return (
    <div className={styles.page}>
      <h1 className={styles.pageTitle}>首页概览</h1>
      <p className={styles.pageSub}>欢迎回来，admin。今天是个好日子。</p>

      <section className={styles.kpiGrid}>
        {kpi.map((c, i) => (
          <RyCard key={c.title} delay={i * 80}>
            <RyStatistic
              title={c.title}
              value={c.value}
              delta={c.delta}
              trend={c.trend}
            />
          </RyCard>
        ))}
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>最近活动</h2>
        <RyTable columns={columns} dataSource={rows} rowKey="id" />
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>欢迎使用</h2>
        <div className={styles.hero}>
          <div className={styles.heroSeal}>如</div>
          <div>
            <h3>如意国风 · 科技蓝 v2</h3>
            <p>
              本次升级加入了极光渐变背景、玻璃拟态、3D 微交互、霓虹辉光与错峰入场动画。
              <br />
              布局保持你之前定的偏好：顶部固定 64px、左侧固定 240px、内容区自适应滚动、整体 100vw × 100vh。
              <br />
              已抽离出 <code>src/components/</code> 通用组件库（品牌前缀 <code>Ry</code>），全部使用 CSS Modules + CSS 变量；后续 fork 即可二次开发。
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
