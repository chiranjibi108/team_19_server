//name,image,description,stock,discount,cover_image
//image,brand,category,is_new_arrival,is_feature
import mongoose from "mongoose";
import ImageSchema from "./image.model.js";
const categorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "name is required"],
        unique: [true, "name must be unique"],
        trim: true,
    },
    image: {
        type: ImageSchema,
        required: [true, "image is  required"],
    },
    description: {
        type: String,
        required: [true, "description is  required"],
        minLength: [50, "description must be at least 50 characters long"],
        trim: true,
    },
}, {
    timestamps: true,
});
//* category model */
const Category = mongoose.model("category", categorySchema);
export default Category;
//# sourceMappingURL=category.model.js.map