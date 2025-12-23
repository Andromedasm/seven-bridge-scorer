export class AppError extends Error {
    code;
    status;
    details;
    constructor(code, message, status, details) {
        super(message);
        this.code = code;
        this.status = status;
        this.details = details;
    }
}
export const err = {
    validation: (message, details) => new AppError("VALIDATION_ERROR", message, 400, details),
    unauthorized: (message = "Unauthorized") => new AppError("UNAUTHORIZED", message, 401),
    notFound: (message = "Not found") => new AppError("NOT_FOUND", message, 404),
    conflict: (message, details) => new AppError("CONFLICT", message, 409, details),
    rateLimited: (message = "Too many requests") => new AppError("RATE_LIMITED", message, 429)
};
//# sourceMappingURL=errors.js.map