import { Router } from "express";
import env from "../config/env.js";
import prisma from "../config/prisma.js";

import authRoutes from "./auth.routes.js";

const router = Router();

router.get("/auth", authRoutes);

router.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "College Resource Management API is running",
        environment: env.NODE_ENV
    });
});

router.get("/health/database", async (req, res) => {
    await prisma.$queryRaw`SELECT 1`;

    res.status(200).json({
        success: true,
        message: "Database is connected"
    });
});

export default router;