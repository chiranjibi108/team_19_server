import express from "express";
import cookieParser from "cookie-parser";
//* importing routes
import authRoutes from "./routes/auth.routes.js";
import { errorHandler } from "./middlewares/errorHandler.middleware.js";
import CustomError from "./utils/customError.util.js";
import brandRoutes from "./routes/brand.routes.js";
import categoryRoutes from "./routes/category.routes.js";
import productRoutes from "./routes/product.routes.js";
import cartRoutes from "./routes/Cart.routes.js";
import wishlistRoutes from "./routes/wishlist.route.js";
import userRoutes from "./routes/user.routes.js";
//? npm i --save-dev @types/package_name
//? npm i -D @types/<package_name>
//* express app instance
const app = express();
//* using middlewares
app.use(cookieParser());
app.use(express.json({ limit: "10mb" }));
//* ping route
app.get("/", (_, res) => {
    res.status(200).json({
        message: "server is up & running!!",
        status: "SUCCESS",
        success: true,
        data: null,
    });
});
//* using routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/brands", brandRoutes);
app.use("/api/category", categoryRoutes);
app.use("/api/product", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/user", userRoutes);
//* fallback route handing
app.use((req, _, next) => {
    // const message = `Can not ${req.method} on ${req.path}`;
    // const error: any = new Error(message);
    // error.statusCode = 404;
    // error.status = "FAIL";
    // error.success = false;
    const error = new CustomError(`Can not ${req.method} on ${req.path}`, 404);
    next(error);
});
//* error handler
app.use(errorHandler);
export default app;
//# sourceMappingURL=app.js.map