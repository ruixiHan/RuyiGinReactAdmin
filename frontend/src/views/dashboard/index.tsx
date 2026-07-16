import { useEffect, useMemo, useState } from 'react'
import { RyCard, RyStatistic, RyTable, RyTag, type RyTableColumn } from '../../components'
import { fetchKpi, fetchRecentActivity, type KpiCard, type ActivityRow } from '../../mock/dashboard'
import styles from './dashboard.module.css'

const statusTone: Record<ActivityRow['status'], 'success' | 'warn' | 'danger'> = {
  success: 'success', warn: 'warn', danger: 'danger',
}
const statusText: Record<ActivityRow['status'], string> = {
  success: '正常', warn: '提示', danger: '异常',
}
const statusDot: Record<ActivityRow['status'], string> = {
  success: 'streamDotOk', warn: 'streamDotWarn', danger: 'streamDotErr',
}

/** sparkline —— 7 个固定数据点，按 KPI index 选不同的"波形" */
const SPARK = [
  [40, 60, 52, 78, 62, 84, 92],
  [30, 42, 38, 55, 60, 58, 70],
  [70, 55, 60, 48, 50, 42, 38],
  [10, 24, 18, 36, 28, 44, 38],
]

function Sparkline({ data, accent }: { data: number[]; accent: 'indigo' | 'cyan' | 'gold' | 'success' }) {
  const w = 100, h = 36
  const max = Math.max(...data)
  const min = Math.min(...data)
  const norm = (v: number) => h - ((v - min) / (max - min || 1)) * (h - 6) - 3
  const step = w / (data.length - 1)
  const points = data.map((v, i) => `${i * step},${norm(v)}`).join(' ')
  const fill = data.map((v, i) => `${i * step},${norm(v)}`).join(' ')
  const last = data[data.length - 1]
  const grad = {
    indigo: ['#a5b4fc', '#4f46e5'],
    cyan: ['#67e8f9', '#22d3ee'],
    gold: ['#f1d196', '#c9a876'],
    success: ['#86efac', '#10b981'],
  }[accent]
  return (
    <div className={styles.kpiSpark}>
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
        <defs>
          <linearGradient id={`sg-${accent}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={grad[0]} stopOpacity=".55" />
            <stop offset="100%" stopColor={grad[0]} stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon points={`0,${h} ${fill} ${w},${h}`} fill={`url(#sg-${accent})`} />
        <polyline points={points} fill="none" stroke={grad[1]} strokeWidth="1.5" />
        <circle cx={(data.length - 1) * step} cy={norm(last)} r="2" fill={grad[1]} />
      </svg>
    </div>
  )
}

/** 趋势双轴占位（CSS + SVG） */
function TrendChart() {
  const points1 = [40, 55, 48, 66, 60, 78, 88, 92, 86, 95]
  const points2 = [85, 80, 78, 70, 65, 60, 58, 52, 48, 42] // 昨日虚线
  const w = 100, h = 50
  const norm = (v: number, max: number) => h - (v / max) * (h - 4) - 2
  const step = w / (points1.length - 1)
  const path1 = points1.map((v, i) => `${i === 0 ? 'M' : 'L'} ${i * step} ${norm(v, 100)}`).join(' ')
  const path2 = points2.map((v, i) => `${i === 0 ? 'M' : 'L'} ${i * step} ${norm(v, 100)}`).join(' ')
  return (
    <div className={styles.trendChart}>
      <div className={styles.trendChartHead}>
        <div className={styles.trendChartTitle}>双轴趋势 · 近 10 日</div>
        <div className={styles.trendChartLegend}>
          <span><i className={styles.trendLegendDot} style={{ background: '#4f46e5' }} />订单量</span>
          <span><i className={styles.trendLegendDot} style={{ background: '#22d3ee' }} />转化率</span>
        </div>
      </div>
      <svg className={styles.trendChartSvg} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
        {/* 网格 */}
        <defs>
          <pattern id="trend-grid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(79,70,229,.07)" strokeWidth=".3" />
          </pattern>
          <linearGradient id="trend-area" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#4f46e5" stopOpacity=".35" />
            <stop offset="100%" stopColor="#4f46e5" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="100" height="50" fill="url(#trend-grid)" />
        {/* 昨日虚线 */}
        <path d={path2} fill="none" stroke="#22d3ee" strokeWidth=".6" strokeDasharray="1.5 1.2" />
        {/* 今日面积 */}
        <path d={`${path1} L ${w} ${h} L 0 ${h} Z`} fill="url(#trend-area)" />
        {/* 今日实线 */}
        <path d={path1} fill="none" stroke="#4f46e5" strokeWidth=".9" />
      </svg>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--text-muted)' }}>
        <span>08-07</span><span>08-09</span><span>08-11</span><span>08-13</span><span>08-15</span>
      </div>
    </div>
  )
}

/** 12 格直方分布 */
function TrendBars({ values }: { values: number[] }) {
  const max = Math.max(...values)
  return (
    <div className={styles.trendStatBars}>
      {values.map((v, i) => {
        const h = (v / max) * 100
        return <span key={i} className={styles.trendStatBar} style={{ height: `${h}%` }} />
      })}
    </div>
  )
}

export default function Dashboard() {
  const [kpi, setKpi] = useState<KpiCard[]>([])
  const [rows, setRows] = useState<ActivityRow[]>([])

  useEffect(() => {
    fetchKpi().then(setKpi)
    fetchRecentActivity().then(setRows)
  }, [])

  const accents: ('indigo' | 'cyan' | 'gold' | 'success')[] = ['indigo', 'cyan', 'gold', 'success']
  const sparkIdx = useMemo(() => (i: number) => i % SPARK.length, [])

  const columns: RyTableColumn<ActivityRow>[] = [
    { title: '编号', dataIndex: 'id', render: (v) => `#${String(v).padStart(4, '0')}`, width: 90 },
    { title: '操作人', dataIndex: 'user' },
    { title: '动作', dataIndex: 'action' },
    { title: '对象', dataIndex: 'target' },
    { title: '时间', dataIndex: 'time', width: 80 },
    {
      title: '状态', dataIndex: 'status', width: 110,
      render: (v) => {
        const s = v as ActivityRow['status']
        return <RyTag tone={statusTone[s]}>{statusText[s]}</RyTag>
      },
    },
  ]

  const stream = rows.slice(0, 3)
  const barSeed = [12, 18, 22, 14, 28, 24, 30, 26, 32, 34, 28, 36]

  return (
    <div className={styles.page}>
      <h1 className={styles.pageTitle}>首页概览</h1>
      <p className={styles.pageSub}>欢迎回来，admin。这里是今日的运营快照。</p>

      {/* HERO */}
      <div className={styles.heroBlock}>
        <div className={styles.heroMark}>如</div>
        <div className={styles.heroCenter}>
          <h1>以秩序，成就从容。</h1>
          <p>
            如意国风 · 科技蓝 · v3.
            模板采用分层 Design Token、CSS Modules、纯 CSS 玻璃/3D/极光背景；后续接 Gin 时只需切换 <code>src/api/</code> 的实现，UI 层不感知。
          </p>
        </div>
        <div className={styles.heroMeta}>
          <span><b>v0.1</b></span><hr />
          <span>env: <b>prod</b></span><hr />
          <span><b>{new Date().toISOString().slice(0, 10)}</b></span>
        </div>
      </div>

      {/* KPI 4 张 */}
      <section className={styles.kpiGrid}>
        {kpi.map((c, i) => (
          <RyCard key={c.title} delay={i * 80}>
            <div className={styles.kpiInner}>
              <RyStatistic
                title={c.title}
                value={c.value}
                delta={c.delta}
                trend={c.trend}
              />
              <Sparkline data={SPARK[sparkIdx(i)]} accent={accents[i % accents.length]} />
            </div>
          </RyCard>
        ))}
      </section>

      {/* 趋势双轴 + 12 格分布 */}
      <section className={styles.trendRow}>
        <TrendChart />
        <div className={styles.trendSide}>
          <div className={styles.trendStat}>
            <div className={styles.trendStatLabel}>Peak 当日订单</div>
            <div className={styles.trendStatValue}>428</div>
            <TrendBars values={barSeed} />
          </div>
          <div className={styles.trendStat}>
            <div className={styles.trendStatLabel}>转化率 (本日)</div>
            <div className={styles.trendStatValue}>3.42%</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              ▲ 较昨日 +0.18% · 近 7 日均 <b style={{ color: 'var(--status-success-fg)' }}>3.18%</b>
            </div>
          </div>
        </div>
      </section>

      {/* 最近活动表格 */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>最近活动</h2>
        <div className={styles.tableWrap}>
          <RyTable columns={columns} dataSource={rows} rowKey="id" />
        </div>
      </section>

      {/* 运维 / 活动流（最新 3 条） */}
      <section className={styles.section}>
        <div className={styles.streamHead}>
          <h2 className={styles.sectionTitle}>运维 · 活动流</h2>
          <span className={styles.streamLive}>
            <i className={styles.streamPulse} /> Live
          </span>
        </div>
        <div className={styles.stream}>
          {stream.map((r) => (
            <div key={r.id} className={styles.streamItem}>
              <span className={`${styles.streamDot} ${styles[statusDot[r.status]]}`} />
              <span className={styles.streamWho}>
                <b>{r.user}</b>
                <span>{statusText[r.status]}</span>
              </span>
              <span className={styles.streamWhat}>
                <b>{r.action}</b> · {r.target}
              </span>
              <span className={styles.streamWhen}>{r.time}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
