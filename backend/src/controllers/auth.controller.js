import { authenticateWithGoogle } from "../services/auth.service.js";
import { googleAuthSchema } from "../validators/auth.validator.js";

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

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    next(error);
  }
};