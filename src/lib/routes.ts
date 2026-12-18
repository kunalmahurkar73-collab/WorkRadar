export const routes = { dashboard: '/', priority: '/priority', search: '/search', workItem: (id: string): string => `/work-items/${encodeURIComponent(id)}` } as const;
