export default class CustomError extends Error {
    message;
    statusCode;
    details;
    status;
    success;
    constructor(message, statusCode, details) {
        super(message);
        this.message = message;
        this.statusCode = statusCode;
        this.details = details;
        this.statusCode = statusCode;
        this.status =
            this.statusCode >= 400 && this.statusCode < 500 ? "FAIL" : "ERROR";
        this.success = false;
        this.details = details;
        //*create a .stack property on targetObject, which when accessed returns
        //*a string representing the location in the code at which Error.captureStackTrace()
        //*was called.
        Error.captureStackTrace(this, CustomError);
    }
}
//# sourceMappingURL=customError.util.js.map