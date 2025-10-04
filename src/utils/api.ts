// Stub API helper removed for candidate test; candidates will implement actual calls
export class API {
  static async request(
    _endpoint: string,
    _body?: object | object[],
    _options?: RequestInit & { noAuth?: boolean }
  ) {
    // TODO: Candidate will implement a real API client or use fetch directly
    return {};
  }
  static async get<T>(_endpoint: string, _options?: RequestInit): Promise<T> {
    // TODO: Candidate will implement
    return {} as T;
  }
  static async post<T>(
    _endpoint: string,
    _body?: object | object[],
    _options?: RequestInit
  ): Promise<T> {
    // TODO: Candidate will implement
    return {} as T;
  }
  static async put<T>(
    _endpoint: string,
    _body?: object | object[],
    _options?: RequestInit
  ): Promise<T> {
    // TODO: Candidate will implement
    return {} as T;
  }
  static async patch<T>(
    _endpoint: string,
    _body?: object | object[],
    _options?: RequestInit
  ): Promise<T> {
    // TODO: Candidate will implement
    return {} as T;
  }
  static async delete<T>(
    _endpoint: string,
    _body?: object | object[],
    _options?: RequestInit
  ): Promise<T> {
    // TODO: Candidate will implement
    return {} as T;
  }
}
