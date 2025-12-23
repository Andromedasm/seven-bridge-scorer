export type ErrorCode =
  | "VALIDATION_ERROR"
  | "UNAUTHORIZED"
  | "NOT_FOUND"
  | "RATE_LIMITED"
  | "CONFLICT"
  | "INTERNAL_ERROR";

export class AppError extends Error {
  code: ErrorCode;
  status: number;
  details?: unknown;

  constructor(code: ErrorCode, message: string, status: number, details?: unknown) {
    super(message);
    this.code = code;
    this.status = status;
    this.details = details;
  }
}

export const err = {
  validation: (message: string, details?: unknown) =>
    new AppError("VALIDATION_ERROR", message, 400, details),
  unauthorized: (message = "Unauthorized") => new AppError("UNAUTHORIZED", message, 401),
  notFound: (message = "Not found") => new AppError("NOT_FOUND", message, 404),
  conflict: (message: string, details?: unknown) => new AppError("CONFLICT", message, 409, details),
  rateLimited: (message = "Too many requests") => new AppError("RATE_LIMITED", message, 429)
};

