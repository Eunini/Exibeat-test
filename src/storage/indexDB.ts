export interface Stored<T> {
  id: string
  value: T
}

export class TrackFileStorageService<T> {
  private dbName: string
  private storeName: string
  private dbVersion: number
  private db: IDBDatabase | null = null

  constructor(dbName: string, storeName: string, dbVersion = 1) {
    this.dbName = dbName
    this.storeName = storeName
    this.dbVersion = dbVersion
  }

  private async open(): Promise<IDBDatabase> {
    if (this.db) return this.db

    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.dbVersion)

      request.onupgradeneeded = () => {
        const db = request.result
        if (!db.objectStoreNames.contains(this.storeName)) {
          db.createObjectStore(this.storeName, { keyPath: 'id' })
        }
      }

      request.onsuccess = () => {
        this.db = request.result
        resolve(this.db)
      }

      request.onerror = () => reject(request.error)
    })
  }

  private async handleTx(tx: IDBTransaction): Promise<void> {
    return new Promise((resolve, reject) => {
      tx.oncomplete = () => resolve()
      tx.onerror = () => reject(tx.error)
      tx.onabort = () => reject(tx.error)
    })
  }

  private async requestToPromise<T>(request: IDBRequest<T>): Promise<T> {
    return new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })
  }

  async save(id: string, value: T): Promise<void> {
  try {
    const db = await this.open()
    const tx = db.transaction(this.storeName, 'readwrite')
    tx.objectStore(this.storeName).put({ id, value })
    await this.handleTx(tx)
  } catch (error) {
    console.error('Error saving to storage', error)
    throw error
  }
}

  async get(id: string): Promise<T | undefined> {
    const db = await this.open()
    const tx = db.transaction(this.storeName, 'readonly')
    const result = await this.requestToPromise<Stored<T> | undefined>(
      tx.objectStore(this.storeName).get(id)
    )
    return result?.value
  }

  async delete(id: string): Promise<void> {
    const db = await this.open()
    const tx = db.transaction(this.storeName, 'readwrite')
    tx.objectStore(this.storeName).delete(id)
    await this.handleTx(tx)
  }

  async list(): Promise<Stored<T>[]> {
    const db = await this.open()
    const tx = db.transaction(this.storeName, 'readonly')
    return await this.requestToPromise(tx.objectStore(this.storeName).getAll())
  }

  async deleteDatabase(): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.deleteDatabase(this.dbName)

      request.onsuccess = () => {
        this.db = null
        console.log(`Database ${this.dbName} deleted successfully`)
        resolve()
      }

      request.onerror = () => {
        console.error(`Failed to delete database ${this.dbName}`, request.error)
        reject(request.error)
      }

      request.onblocked = () => {
        console.warn(`Delete blocked. Close all connections to ${this.dbName} and try again.`)
      }
    })
  }
}
