import env from "../config/env.js";

const errorHandler = (err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    let statusCode = 500;
    let message = "Internal Server Error";

    // Expected application errors
    if (err.isOperational) {
        statusCode = err.statusCode;
        message = err.message;
    }

    // Invalid JSON in request body
    else if (err.type === "entity.parse.failed") {
        statusCode = 400;
        message = "Invalid JSON request body";
    }

    // Request body exceeds the configured limit
    else if (err.type === "entity.too.large") {
        statusCode = 413;
        message = "Request body is too large";
    }

    if (env.NODE_ENV === "development") {
        console.error(err);
    }

    return res.status(statusCode).json({
        success: false,
        message,
        ...(env.NODE_ENV === "development" && {
            stack: err.stack
        })
    });
};

export default errorHandler;