import { Router } from "express";
import env from "../config/env.js";

const router = Router();

router.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "College Resource Management API is running",
        environment: env.NODE_ENV
    });
});

export default router;