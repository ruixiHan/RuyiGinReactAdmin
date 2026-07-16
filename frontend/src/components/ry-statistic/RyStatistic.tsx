import React from 'react'
import styles from './RyStatistic.module.css'

export interface RyStatisticProps {
  title: React.ReactNode
  value: React.ReactNode
  delta?: React.ReactNode
  trend?: 'up' | 'down'
  dot?: boolean
}

/**
 * RyStatistic —— 数字 + 标题 + 趋势
 * 常与 RyCard 配合做 KPI 卡片
 */
export function RyStatistic(props: RyStatisticProps) {
  const { title, value, delta, trend, dot = true } = props
  return (
    <div>
      <div className={styles.title}>
        {dot && <span className={styles.dot} aria-hidden />}
        {title}
      </div>
      <div className={styles.value}>{value}</div>
      {delta != null && (
        <div className={'ry-stat-delta ' + (trend ? styles[`delta_${trend}`] : styles.delta)}>
          {trend === 'up' ? '▲ ' : trend === 'down' ? '▼ ' : ''}
          {delta}
        </div>
      )}
    </div>
  )
}
