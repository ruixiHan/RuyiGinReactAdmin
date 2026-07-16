import React from 'react'
import styles from './RyEmpty.module.css'

export interface RyEmptyProps {
  description?: React.ReactNode
  children?: React.ReactNode
}

/** RyEmpty —— 空状态占位 */
export function RyEmpty(props: RyEmptyProps) {
  const { description = '暂无数据', children } = props
  return (
    <div className={styles.empty}>
      <div className={styles.icon} aria-hidden>∅</div>
      <div className={styles.desc}>{description}</div>
      {children}
    </div>
  )
}
