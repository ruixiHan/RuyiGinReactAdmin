import React from 'react'
import styles from './RyTag.module.css'

export type RyTagTone = 'primary' | 'success' | 'warn' | 'danger' | 'neutral'

export interface RyTagProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: RyTagTone
}

/**
 * RyTag —— 标签
 * tone 默认 primary
 */
export function RyTag(props: RyTagProps) {
  const { tone = 'primary', className, children, ...rest } = props
  const cls = [styles.tag, styles[`tag_${tone}`], className || '']
    .filter(Boolean)
    .join(' ')
  return (
    <span {...rest} className={cls}>
      {children}
    </span>
  )
}
