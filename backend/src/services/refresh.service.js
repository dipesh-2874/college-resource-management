import prisma from "../config/prisma.js";
import AppError from "../utils/AppError.js";

import {
  generateAccessToken,
  generateRefreshToken,
  hashRefreshToken,
  getRefreshTokenExpiry,
} from "../utils/token.js";

export const refreshLoginSession = async (rawToken) => {
  if (!rawToken) {
    throw new AppError("Refresh token is required.", 401);
  }

  const tokenHash = hashRefreshToken(rawToken);
  const now = new Date();

  const storedToken = await prisma.refreshToken.findUnique({
    where: { tokenHash },
    include: { user: true },
  });

  if (
    !storedToken ||
    storedToken.revokedAt ||
    storedToken.expiresAt <= now
  ) {
    throw new AppError("Invalid or expired refresh token.", 401);
  }

  const user = storedToken.user;

  if (!user.isActive || !user.registrationCompletedAt) {
    throw new AppError("Account is unavailable.", 403);
  }

  const newRefreshToken = generateRefreshToken();
  const newAccessToken = generateAccessToken(user);

  // Atomically revoke the old token and save the new one.
  await prisma.$transaction(async (tx) => {
    const revoked = await tx.refreshToken.updateMany({
      where: {
        id: storedToken.id,
        revokedAt: null,
        expiresAt: { gt: now },
      },
      data: { revokedAt: now },
    });

    if (revoked.count !== 1) {
      throw new AppError("Refresh token has already been used.", 401);
    }

    await tx.refreshToken.create({
      data: {
        tokenHash: hashRefreshToken(newRefreshToken),
        userId: user.id,
        expiresAt: getRefreshTokenExpiry(),
      },
    });
  });

  return {
    accessToken: newAccessToken,
    refreshToken: newRefreshToken,
  };
};
