const configuredUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000'

export const API_URL = /^https?:\/\//i.test(configuredUrl)
  ? configuredUrl.replace(/\/$/, '')
  : `https://${configuredUrl.replace(/\/$/, '')}`
