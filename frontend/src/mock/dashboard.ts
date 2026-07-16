/**
 * Mock 接口 —— 前端先跑起来用
 * 将来接 backend/ 时把这层换成 axios/fetch 真实请求即可
 */
export interface KpiCard {
  title: string
  value: string
  delta: string
  trend: 'up' | 'down'
}

export interface ActivityRow {
  id: number
  user: string
  action: string
  target: string
  time: string
  status: 'success' | 'warn' | 'danger'
}

export const fetchKpi = (): Promise<KpiCard[]> =>
  new Promise((resolve) =>
    setTimeout(
      () =>
        resolve([
          { title: '今日访问',  value: '12,348', delta: '较昨日 +8.2%', trend: 'up' },
          { title: '在线用户',  value: '1,026',  delta: '较昨日 +3.4%', trend: 'up' },
          { title: '新增订单',  value: '328',    delta: '较昨日 -1.6%', trend: 'down' },
          { title: '系统消息',  value: '14',     delta: '待处理',       trend: 'up' },
        ]),
      120,
    ),
  )

export const fetchRecentActivity = (): Promise<ActivityRow[]> =>
  new Promise((resolve) =>
    setTimeout(
      () =>
        resolve([
          { id: 1, user: '张三', action: '登录',     target: 'Web 后台',      time: '10:21', status: 'success' },
          { id: 2, user: '李四', action: '创建',     target: '订单 #A2031',   time: '10:18', status: 'success' },
          { id: 3, user: '王五', action: '更新',     target: '角色权限',       time: '10:09', status: 'warn' },
          { id: 4, user: '赵六', action: '删除',     target: '评论 #8821',    time: '09:52', status: 'danger' },
          { id: 5, user: '陈七', action: '导出',     target: '报表 6 月',      time: '09:30', status: 'success' },
          { id: 6, user: '周八', action: '登录失败', target: '尝试 3 次',      time: '09:14', status: 'danger' },
          { id: 7, user: '吴九', action: '审批',     target: '退款 #R119',    time: '08:58', status: 'success' },
        ]),
      150,
    ),
  )
