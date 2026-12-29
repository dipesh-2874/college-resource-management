import AppError from "../utils/AppError.js";

const notFound = (req, res, next) => {
    next(
        new AppError(
            `Route not found: ${req.method} ${req.path}`,
            404
        )
    );
};

export default notFound;