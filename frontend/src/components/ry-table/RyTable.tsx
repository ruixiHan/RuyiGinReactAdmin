import React from 'react'
import styles from './RyTable.module.css'

export interface RyTableColumn<T> {
  /** 列标题 */
  title: React.ReactNode
  /** dataIndex：对象 key */
  dataIndex?: keyof T
  /** 自定义渲染 */
  render?: (value: unknown, row: T, index: number) => React.ReactNode
  /** 列宽度 */
  width?: number | string
  /** 列对齐 */
  align?: 'left' | 'center' | 'right'
}

export interface RyTableProps<T> {
  columns: RyTableColumn<T>[]
  dataSource: T[]
  rowKey?: keyof T
  empty?: React.ReactNode
}

function getByKey<T>(row: T, key: keyof T | undefined): unknown {
  if (!key) return undefined
  return (row as unknown as Record<string, unknown>)[key as string]
}

/**
 * RyTable v0 —— 通用后台表格容器
 * 用法：
 *   const cols: RyTableColumn<User>[] = [...]
 *   <RyTable columns={cols} dataSource={users} />
 * 后续 v1 计划：虚拟滚动 / 排序 / 列设置 / 受控分页；当前是结构骨架示范。
 */
export function RyTable<T>(props: RyTableProps<T>) {
  const { columns, dataSource, rowKey, empty } = props
  const hasRows = dataSource.length > 0
  return (
    <div className={styles.wrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            {columns.map((c, i) => (
              <th
                key={String(c.dataIndex ?? i)}
                style={{ width: c.width, textAlign: c.align ?? 'left' }}
              >
                {c.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {hasRows ? (
            dataSource.map((row, idx) => {
              const keyVal = rowKey ? getByKey(row, rowKey) : idx
              return (
                <tr key={String(keyVal)}>
                  {columns.map((c, i) => {
                    const v = getByKey(row, c.dataIndex)
                    return (
                      <td
                        key={String(c.dataIndex ?? i)}
                        style={{ textAlign: c.align ?? 'left' }}
                      >
                        {c.render ? c.render(v, row, idx) : (v as React.ReactNode)}
                      </td>
                    )
                  })}
                </tr>
              )
            })
          ) : (
            <tr>
              <td colSpan={columns.length} className={styles.emptyCell}>
                {empty ?? '暂无数据'}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
