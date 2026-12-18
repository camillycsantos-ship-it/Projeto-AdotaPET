export class AppErrors extends Error {
    statusCode;
    isOperacional;
    constructor(mensagem, statusCode = 400) {
        super(mensagem);
        this.statusCode = statusCode;
        this.isOperacional = true;
        this.name = "AppErrors";
        Error.captureStackTrace(this, this.constructor);
    }
}
//# sourceMappingURL=appErrors.js.map