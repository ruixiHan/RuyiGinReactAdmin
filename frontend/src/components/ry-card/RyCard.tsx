import React from 'react'
import styles from './RyCard.module.css'

export interface RyCardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean
  glow?: boolean
  delay?: number
}

/**
 * RyCard —— 玻璃卡（KPI / 普通容器）
 * - hoverable=true：鼠标悬浮时 3D 上浮 + 渐变描边亮起
 * - glow=true：常驻描边 + 辉光
 * - delay：入场延迟（ms），用于错峰
 */
export function RyCard(props: RyCardProps) {
  const { hoverable, glow, delay = 0, className, style, children, ...rest } = props
  const cls = [
    styles.card,
    hoverable || glow ? styles.cardInter : '',
    glow ? styles.cardGlow : '',
    className || '',
  ]
    .filter(Boolean)
    .join(' ')
  const inlineStyle = delay ? { ...style, animationDelay: `${delay}ms` } : style
  return (
    <div {...rest} className={cls} style={inlineStyle}>
      {children}
    </div>
  )
}
