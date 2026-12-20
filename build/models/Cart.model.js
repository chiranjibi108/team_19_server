import mongoose from "mongoose";
//! 3. CART SCHEMA
const CartSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        unique: true,
    },
    items: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Product",
                required: true,
            },
            quantity: {
                type: Number,
                required: true,
                min: 1,
                default: 1,
            },
        },
    ],
}, {
    timestamps: true,
});
//! 4. CART MODEL
export const Cart = mongoose.model("Cart", CartSchema);
//# sourceMappingURL=Cart.model.js.map