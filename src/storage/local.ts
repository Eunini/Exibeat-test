class LocalStorageService {
  private static localStorageService: LocalStorageService

  private constructor() {}

  public static getLocalStorage(): LocalStorageService {
    if (!this.localStorageService) {
      this.localStorageService = new LocalStorageService()
    }
    return this.localStorageService
  }

  setItem<T>(key: string, value: T) {
    const stringValue = JSON.stringify(value)
    localStorage.setItem(key, stringValue)
  }

  getItem<T>(key: string): T | null {
    const item = localStorage.getItem(key)
    return item ? (JSON.parse(item) as T) : null
  }

  removeItem(key: string) {
    localStorage.removeItem(key)
  }

  clear() {
    localStorage.clear()
  }
}

export const localService = LocalStorageService.getLocalStorage()
