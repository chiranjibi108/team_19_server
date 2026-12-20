import express from "express";
import authenticate from "../middlewares/authenticate.middleware.js";
import multerUpload from "../middlewares/multer.middleware.js";
import { createBrand, getAllBrands, getBrandById, updateBrand, deleteBrand } from "../controller/brand.controller.js";
//express router
const router = express.Router();
const upload = multerUpload();
//create company
router.post("/create", upload.single("logo"), createBrand);
//get all company
router.get("/getAllBrands", getAllBrands);
//get company by id
router.get("/:id", getBrandById);
//update company
router.put("/:id", authenticate(), upload.single("logo"), updateBrand);
//delete company
router.delete("/:id", authenticate(), deleteBrand);
export default router;
//# sourceMappingURL=brand.routes.js.map