export const getSessionStorage = () =>
  typeof window !== 'undefined' ? window.sessionStorage : null
