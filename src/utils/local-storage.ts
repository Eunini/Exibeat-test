export const getLocalStorage = () =>
  typeof window !== 'undefined' ? window.sessionStorage : null

