import {Router} from "express";
import multerUpload from "../middlewares/multer.middleware.js";
import authenticate from "../middlewares/authenticate.middleware.js";
import { Role } from "../types/enum.types.js";
import { 
         create,
         update,
         remove, 
         getByCategory, 
         getByBrand, 
         getNewArrival, 
         getFeatured, 
         getAllProducts, 
         getById } from "../controller/product.controller.js";



const router = Router();
const upload = multerUpload();

//Create category
// router.post("/",authenticate([Role.ADMIN]),upload.single("image"),create)
router.post(
    "/",
    authenticate([Role.USER]),
    upload.fields([
        {name:"cover_image",maxCount:1},
        {name:"image",maxCount:10},
    ]),
    create
)

router.put(
    "/:productId",
    authenticate([Role.ADMIN]),
    upload.fields([
        {name:"cover_image",maxCount:1},
        {name:"image",maxCount:10},
    ]),
    update
)

router.delete(
    "/:productId",
    authenticate([Role.ADMIN]),
    remove
);

//! GET NEW ARRIVAL PRODUCTS
router.get("/new-arrivals", getNewArrival);

//! GET ALL FEATURED PRODUCTS
router.get("/featured", getFeatured);

//! GET PRODUCTS BY category
router.get("/category/:categoryId",getByCategory)

//! GET PRODUCTS BY BRAND
router.get("/brand/:brandId", getByBrand);

// GET ALL PRODUCTS WITH PAGINATION
router.get("/", getAllProducts);

//* GET PRODUCT BY ID
router.get("/:productId", getById);


export default router;

