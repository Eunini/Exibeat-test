export class HttpException extends Error {
  public status: number;
  public message: string;
  public details?: string | object;

  constructor(status: number, message: string, details?: string | object) {
    super(message);
    this.status = status;
    this.message = message;
    this.details = details;
    Object.setPrototypeOf(this, HttpException.prototype);
  }
}