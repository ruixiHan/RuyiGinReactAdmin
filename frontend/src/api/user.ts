/**
 * api/user.ts —— 占位：fork 后第一个要改的文件
 * 当前 mock 在 src/mock/dashboard.ts；正式接 Gin 时把这里的实现替换为 axios/fetch，
 * 业务调用方不感知。
 */
export interface UserListItem {
  id: number
  name: string
  email: string
  status: 'active' | 'disabled'
}

export async function listUsers(/* params */): Promise<UserListItem[]> {
  // TODO 接 Gin /api/v1/users 时改为
  // return request<UserListItem[]>({ url: '/api/v1/users', method: 'GET' })
  return []
}
