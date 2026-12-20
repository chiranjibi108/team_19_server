import express from "express";
import { changePassword, login, register, OTPGENERATE, verifyOtpPassword, resetPassword } from "../controller/auth.controller.js";
import { getProfile } from "../controller/auth.controller.js";
import authenticate from "../middlewares/authenticate.middleware.js";
import multerUpload from "../middlewares/multer.middleware.js";
import { Role } from "../types/enum.types.js";
import { validator } from "../middlewares/validator.middleware.js";
import { changePasswordSchema, getProfileSchema, loginSchema, otpGenerateSchema, registerSchema, resetPasswordSchema, verifyOtpPasswordSchema } from "../validators/auth.validators.js";
//* multer upload
const upload = multerUpload();
//* express router
const router = express.Router();
//register
router.post("/register", validator(registerSchema), upload.single("profile_image"), register);
//login
router.post("/login", validator(loginSchema), login);
//change password
router.put("/changepassword", validator(changePasswordSchema), authenticate([Role.ADMIN, Role.USER]), changePassword);
//get profile
router.get("/profile/:id", validator(getProfileSchema), getProfile);
//forgetpassword
router.post("/generate-otp-password", validator(otpGenerateSchema), OTPGENERATE);
//VerifyOtpPassword
router.post("/verify-otp-password", validator(verifyOtpPasswordSchema), verifyOtpPassword);
//After VerifyOtpPassword resetPassword
router.post("/reset-password", validator(resetPasswordSchema), resetPassword);
export default router;
//# sourceMappingURL=auth.routes.js.map