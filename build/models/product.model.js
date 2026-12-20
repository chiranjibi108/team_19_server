//import { IImage } from './../types/global.types';
//name,price,description,stock,discount,cover_image,
//image,brand,category,is_newarrival,is_featured
import mongoose from "mongoose";
import ImageSchema from "./image.model.js";
//* product schema
const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"],
        trim: true,
    },
    price: {
        type: Number,
        required: [true, "Price is required"],
        min: [0, "Price must be greater than or equal to 0"],
        default: 0,
    },
    description: {
        type: String,
        required: [true, "Description is required"],
        minLength: [50, "Description must be at least 50 characters"],
        trim: true,
    },
    cover_image: {
        type: ImageSchema,
        required: [true, "Cover image is required"],
    },
    stock: {
        type: Number,
        required: [true, "Stock is required"],
        min: [0, "Stock must be greater than or equal to 0"],
        default: 0,
    },
    discount: {
        type: Number,
        min: [0, "Discount must be greater than or equal to 0"],
        max: [100, "Discount cannot exceed 100"],
        default: 0,
    },
    images: {
        type: [ImageSchema],
        default: [],
    },
    //   brand: 6b17f236957d0ce642b09755; => {}
    brand: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "brand",
        required: [true, "Brand is required"],
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "category",
        required: [true, "Category is required"],
    },
    is_new_arrival: {
        type: Boolean,
        default: true,
    },
    is_featured: {
        type: Boolean,
        default: false,
    },
}, { timestamps: true });
//* product model
const Product = mongoose.model("Product", productSchema);
export default Product;
//# sourceMappingURL=product.model.js.map