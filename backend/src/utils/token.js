import jwt from "jsonwebtoken";
import { randomBytes, createHash } from "node:crypto";

import env from "../config/env.js";

const ACCESS_TOKEN_EXPIRY = "15m";
const REFRESH_TOKEN_EXPIRY_DAYS = 7;

export const generateAccessToken = (user) => {
  return jwt.sign(
    {
      sub: user.id,
      role: user.role,
    },
    env.JWT_ACCESS_SECRET,
    {
      expiresIn: ACCESS_TOKEN_EXPIRY,
      issuer: "college-resource-management",
      audience: "college-resource-management-client",
    }
  );
};

export const generateRefreshToken = () => {
  return randomBytes(64).toString("hex");
};

export const hashRefreshToken = (token) => {
  return createHash("sha256")
    .update(token)
    .digest("hex");
};

export const getRefreshTokenExpiry = () => {
  const expiry = new Date();

  expiry.setDate(expiry.getDate() + REFRESH_TOKEN_EXPIRY_DAYS);

  return expiry;
};

export const verifyAccessToken = (token) => {
  return jwt.verify(token, env.JWT_ACCESS_SECRET, {
    issuer: "college-resource-management",
    audience: "college-resource-management-client",
  });
};
