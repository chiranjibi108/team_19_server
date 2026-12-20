import express from "express";
import authenticate from "../middlewares/authenticate.middleware.js";
import { addToCart, getCart, removeFromCart, updateCartQuantity } from "../controller/Cart.controller.js";
import { Role } from "../types/enum.types.js";
const router = express.Router();
//Add product to Cart
router.post("/add", authenticate([Role.USER]), addToCart);
// Get User Cart
router.get("/", authenticate([Role.USER]), getCart);
// Update Cart Quantity
router.put("/update/:productId", authenticate([Role.USER]), updateCartQuantity);
// Remove product from Cart
router.delete("/remove/:productId", authenticate([Role.USER]), removeFromCart);
export default router;
//# sourceMappingURL=Cart.routes.js.map