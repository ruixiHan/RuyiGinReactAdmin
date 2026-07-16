import React from 'react'
import styles from './RyButton.module.css'

export type RyButtonVariant = 'primary' | 'ghost' | 'text' | 'danger'
export type RyButtonSize = 'sm' | 'md' | 'lg'

export interface RyButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  variant?: RyButtonVariant
  size?: RyButtonSize
  loading?: boolean
  block?: boolean
  type?: 'button' | 'submit' | 'reset'
}

/**
 * RyButton —— 通用后台按钮
 * - variant: primary | ghost | text | danger
 * - size: sm | md | lg
 * - loading: true 时显示菊花并禁用
 * - block: 100% 宽度
 */
export function RyButton(props: RyButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    loading = false,
    block = false,
    disabled,
    type = 'button',
    className,
    children,
    ...rest
  } = props

  const cls = [
    styles.btn,
    styles[`btn_${variant}`],
    styles[`btn_${size}`],
    block ? styles.btn_block : '',
    loading ? styles.btn_loading : '',
    className || '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button {...rest} type={type} disabled={disabled || loading} className={cls}>
      {loading && <span className={styles.spinner} aria-hidden />}
      <span>{children}</span>
    </button>
  )
}
