import { authenticateWithGoogle } from "../services/auth.service.js";
import { createLoginSession } from "../services/session.service.js";
import { googleAuthSchema } from "../validators/auth.validator.js";

import { refreshLoginSession } from "../services/refresh.service.js";
import { generateAccessToken } from "../utils/token.js";

export const googleAuthentication = async (req, res, next) => {
  try {
    const validation = googleAuthSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid request data.",
        errors: validation.error.issues,
      });
    }

    const result = await authenticateWithGoogle(
      validation.data.idToken
    );

    // Existing registered user: create login session.
    if (result.status === "LOGIN_REQUIRED") {
      const user = await createLoginSession(result.user, res);

      return res.status(200).json({
        success: true,
        status: "AUTHENTICATED",
        message: "Login successful.",
        user,
      });
    }

    // New user: do not create a session yet.
    return res.status(200).json({
      success: true,
      status: "REGISTRATION_REQUIRED",
      message: "Please complete your registration.",
      email: result.email,
      studentInfo: result.studentInfo,
    });
  } catch (error) {
    next(error);
  }
};


export const refreshSession = async (req, res, next) => {
  try {
    const refreshToken = req.cookies?.refreshToken;

    const tokens = await refreshLoginSession(refreshToken);

    res.cookie("accessToken", tokens.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 15 * 60 * 1000,
    });

    res.cookie("refreshToken", tokens.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/api/v1/auth",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      message: "Session refreshed successfully.",
    });
  } catch (error) {
    next(error);
  }
};

