import express from "express";
import { getAll, getById, create, update, remove } from "../controller/category.controller.js";
import authenticate from "../middlewares/authenticate.middleware.js";
import multerUpload from "../middlewares/multer.middleware.js";
import { Role } from "../types/enum.types.js";
const router = express.Router();
const upload = multerUpload();
//Create category
router.post("/", authenticate([Role.ADMIN]), upload.single("image"), create);
//Get all categories
router.get("/", getAll);
//Get category by ID
router.get("/:id", getById);
//Update category
router.put("/:id", authenticate([Role.ADMIN]), upload.single("image"), update);
//Delete category
router.delete("/:id", authenticate([Role.ADMIN]), remove);
export default router;
//# sourceMappingURL=category.routes.js.map