export class UnexpectedContentError extends Error {
  constructor(message: string) {
    super();
    this.message = message;
  }
}
