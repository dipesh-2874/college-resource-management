import { Router } from "express";
import authenticate from "../middlewares/auth.middleware.js";
import authorize from "../middlewares/authorize.middleware.js";
import {
  googleAuthentication,
  refreshSession,
} from "../controllers/auth.controller.js";

const router = Router();

router.post("/google", googleAuthentication);

router.post("/refresh", refreshSession);

router.get("/me", authenticate, (req, res) => {
  return res.status(200).json({
    success: true,
    user: req.user,
  });
});

router.get(
  "/admin-test",
  authenticate,
  authorize("ADMIN"),
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "Admin authorization successful.",
    });
  }
);

export default router;