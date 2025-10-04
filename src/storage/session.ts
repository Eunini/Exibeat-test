class SessionStorageService {
  private static sessionStorageService: SessionStorageService

  private constructor() {}

  public static getSessionStorage(): SessionStorageService {
    if (!this.sessionStorageService) {
      this.sessionStorageService = new SessionStorageService()
    }
    return this.sessionStorageService
  }
  setItem<T>(key: string, value: T) {
    const stringValue = JSON.stringify(value)
    sessionStorage.setItem(key, stringValue)
  }

  getItem<T>(key: string): T | null {
    const item = sessionStorage.getItem(key)
    return item ? (JSON.parse(item) as T) : null
  }

  removeItem(key: string) {
    sessionStorage.removeItem(key)
  }

  clear() {
    sessionStorage.clear()
  }
}
export const sessionService = SessionStorageService.getSessionStorage()
