import { Router } from "express";
import { googleAuthentication } from "../controllers/auth.controller.js";

const router = Router();

router.post("/google", googleAuthentication);

export default router;