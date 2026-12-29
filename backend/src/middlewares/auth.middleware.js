import prisma from "../config/prisma.js";
import { verifyAccessToken } from "../utils/token.js";

const authenticate = async (req, res, next) => {
  try {
    // Read access token from HTTP-only cookie.
    const token = req.cookies?.accessToken;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Authentication required. Please log in.",
      });
    }

    // Verify JWT signature and claims.
    const decoded = verifyAccessToken(token);

    // Fetch the latest user information from database.
    const user = await prisma.user.findUnique({
      where: {
        id: decoded.sub,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        verificationStatus: true,
        isActive: true,
        registrationCompletedAt: true,
      },
    });

    if (!user || !user.isActive) {
      return res.status(401).json({
        success: false,
        message: "Your account is unavailable.",
      });
    }

    if (!user.registrationCompletedAt) {
      return res.status(403).json({
        success: false,
        message: "Please complete your registration first.",
      });
    }

    // Attach authenticated user to request.
    req.user = user;

    next();
  } catch (error) {
    if (
      error.name === "JsonWebTokenError" ||
      error.name === "TokenExpiredError" ||
      error.name === "NotBeforeError"
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired access token.",
      });
    }

    next(error);
  }
};

export default authenticate;
