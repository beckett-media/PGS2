export class ImportError extends Error {
  constructor(message, data) {
    super(message);
    this.name = 'ImportError';
    this.data = data;
  }
}
