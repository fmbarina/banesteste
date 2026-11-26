export class ServiceError<Code extends string = string> extends Error {
  readonly code: Code;

  constructor(code: Code, message: string) {
    super(message);
    this.name = "ServiceError";
    this.code = code;
  }
}
