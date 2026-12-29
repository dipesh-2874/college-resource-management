import AppError from "../utils/AppError.js";

const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    // Authentication middleware must run first.
    if (!req.user) {
      return next(
        new AppError("Authentication required.", 401)
      );
    }

    // Check whether user's role is permitted.
    if (!allowedRoles.includes(req.user.role)) {
      return next(
        new AppError(
          "You do not have permission to perform this action.",
          403
        )
      );
    }

    next();
  };
};

export default authorize;
