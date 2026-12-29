import { OAuth2Client } from "google-auth-library";

import env from "../config/env.js";
import AppError from "../utils/AppError.js";

const googleClient = new OAuth2Client(env.GOOGLE_CLIENT_ID);

export const verifyGoogleIdToken = async (idToken) => {
  if (!idToken || typeof idToken !== "string") {
    throw new AppError("Google ID token is required.", 400);
  }

  try {
    const ticket = await googleClient.verifyIdToken({
      idToken,
      audience: env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    if (!payload || !payload.sub || !payload.email) {
      throw new AppError("Invalid Google account information.", 401);
    }

    if (payload.email_verified !== true) {
      throw new AppError("Google email is not verified.", 403);
    }

    return {
      googleId: payload.sub,
      email: payload.email.toLowerCase(),
      picture: payload.picture ?? null,
    };
  } catch (error) {
    if (error instanceof AppError) {
      throw error;
    }

    throw new AppError("Google authentication failed. Please try again.", 401);
  }
};
