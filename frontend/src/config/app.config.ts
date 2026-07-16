/**
 * app.config.ts —— fork 用户改这一处即可整体换皮的入口
 * 当前形态：只导出原始对象，未来可在 modules/ 下扩展成 defineAppConfig() 工厂
 */
export interface AppConfig {
  title: string
  shortName: string
  layout: 'side' | 'top'
  theme: 'aurora'
  features: {
    multiTab: boolean
    breadcrumb: boolean
  }
  permission: {
    mode: 'frontend' | 'backend'
    loginUrl: string
  }
}

export const appConfig: AppConfig = {
  title: 'Ruyi Admin',
  shortName: 'Ruyi',
  layout: 'side',
  theme: 'aurora',
  features: {
    multiTab: true,
    breadcrumb: true,
  },
  permission: {
    mode: 'backend',
    loginUrl: '/login',
  },
}
